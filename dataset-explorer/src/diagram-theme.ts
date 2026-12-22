import { useEffect, useState } from 'react';
import { lineDiff } from '../../ui-shared/diff.js';

const teal = '#087F8C';
const svgCache = new Map<string, Promise<string>>();
function loadSvg(url: string) {
  if (!svgCache.has(url))
    svgCache.set(
      url,
      fetch(url)
        .then(async (response) => {
          if (!response.ok) throw Error('Diagram unavailable');
          return response.text();
        })
        .catch((error) => {
          svgCache.delete(url);
          throw error;
        }),
    );
  return svgCache.get(url)!;
}

// Consecutive source edits distinguish replacements from pure additions and removals.
const semanticLine = (text: string) => !!text.trim() && !/^(?:[{}]|@|')/.test(text.trim());
export function editHunks(before: string, after: string) {
  const groups: ReturnType<typeof lineDiff>[] = [];
  let current: ReturnType<typeof lineDiff> = [];
  for (const line of lineDiff(before, after)) {
    if (line.type === 'same') {
      if (current.length) groups.push(current);
      current = [];
    } else current.push(line);
  }
  if (current.length) groups.push(current);
  return groups.map((group) => ({
    before: group.filter((line) => line.type === 'removed' && semanticLine(line.text)),
    after: group.filter((line) => line.type === 'added' && semanticLine(line.text)),
  }));
}

// Theme existing geometry; never rewrite or regenerate the canonical model source.
export function themeSvg(
  raw: string,
  source?: string,
  reference?: string,
  operation?: string,
  side: 'before' | 'after' = 'after',
) {
  const doc = new DOMParser().parseFromString(raw, 'image/svg+xml');
  const svg = doc.documentElement;
  if (svg.tagName !== 'svg') throw Error('Invalid diagram');
  const width = Number(svg.getAttribute('width')?.replace('px', '')) || 600;
  const height = Number(svg.getAttribute('height')?.replace('px', '')) || 400;
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.setAttribute('style', 'background:#fff');
  svg.querySelectorAll('[filter]').forEach((el) => el.removeAttribute('filter'));
  const catalogueHighlights = new Set<Element>();
  const classMarkers = new Set(
    [...svg.querySelectorAll('g.entity > ellipse')].filter((el) =>
      ['#add1b2', '#a9dcdf'].includes(el.getAttribute('fill')?.toLowerCase() || ''),
    ),
  );
  svg.querySelectorAll<SVGElement>('text,path,line,polygon,rect,ellipse').forEach((el) => {
    const colour = el.getAttribute('fill')?.toLowerCase();
    const stroke = (el.style.stroke || el.getAttribute('stroke'))?.toLowerCase();
    if ([colour, stroke].some((value) => ['#006b99', '#006d65', '#007f8b'].includes(value || '')))
      catalogueHighlights.add(el);
    if (el.tagName === 'text') {
      el.setAttribute('font-family', '-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif');
      el.setAttribute('fill', '#303744');
    } else {
      if (el.style.stroke || el.hasAttribute('stroke')) el.style.stroke = '#59616D';
      if (colour && colour !== 'none')
        el.setAttribute(
          'fill',
          ['#181818', '#000', '#000000'].includes(colour) ? '#59616D' : '#FFFFFF',
        );
    }
  });
  svg.querySelectorAll<SVGGElement>('g.entity').forEach((group) => {
    const rect = group.querySelector<SVGRectElement>('rect');
    const title = group.querySelector<SVGTextElement>('text');
    if (!rect || !title) return;
    const marker = group.querySelector('ellipse');
    // The marker and its letter are decorative. Abstract names keep their italic notation.
    if (marker && classMarkers.has(marker) && Number(marker.getAttribute('rx')) === 11) {
      const letter = marker.nextElementSibling;
      if (letter?.tagName === 'path') letter.remove();
      marker.remove();
      const x = Number(rect.getAttribute('x')) + Number(rect.getAttribute('width')) / 2;
      title.setAttribute('x', String(x));
      title.setAttribute('text-anchor', 'middle');
    }
    title.setAttribute('font-weight', '600');
    rect.setAttribute('fill', '#FFFFFF');
    const divider = group.querySelector('line');
    const header = rect.cloneNode() as SVGRectElement;
    header.removeAttribute('id');
    const top = Number(rect.getAttribute('y'));
    const bottom = divider
      ? Number(divider.getAttribute('y1'))
      : top + Number(rect.getAttribute('height'));
    header.setAttribute('height', String(Math.max(0, bottom - top)));
    header.setAttribute('fill', '#F3F4F6');
    header.style.stroke = 'none';
    rect.after(header);
    // Keep an outline above the header fill without covering text or UML members.
    const outline = rect.cloneNode() as SVGRectElement;
    outline.removeAttribute('id');
    outline.setAttribute('fill', 'none');
    group.append(outline);
  });
  const mark = (el: Element, kind: 'modified' | 'added' | 'removed' = 'modified') => {
    const colour = kind === 'removed' ? '#95651F' : teal;
    el.setAttribute('data-change', kind);
    if (el.tagName === 'text') {
      el.setAttribute('fill', colour);
      el.setAttribute('font-weight', '600');
      if (kind !== 'modified') {
        (el as SVGElement).style.textDecoration = 'underline';
        (el as SVGElement).style.textDecorationStyle = kind === 'removed' ? 'dashed' : 'solid';
      }
    } else {
      (el as SVGElement).style.stroke = colour;
      (el as SVGElement).style.strokeWidth = '1.6';
      // Preserve semantic connector dash patterns; only class outlines receive a removal dash.
      if (kind === 'removed' && el.tagName === 'rect')
        (el as SVGElement).style.strokeDasharray = '4 3';
    }
  };
  if (source !== undefined && reference !== undefined) {
    const sourceLines = source.split('\n');
    const classNames = (value: string) =>
      [...value.matchAll(/^\s*(?:abstract\s+)?class\s+(\w+)/gm)].map((match) => match[1]);
    const currentNames = classNames(source);
    const previousNames = classNames(reference);
    const renamedTo = currentNames.filter((name) => !previousNames.includes(name));
    const renamedFrom = previousNames.filter((name) => !currentNames.includes(name));
    // Ignore reference-only edits for an explicit rename, including comparisons with another operation.
    const referenceOnly = (text: string) => {
      if (
        operation !== 'REN-CLS' ||
        renamedTo.length !== 1 ||
        renamedFrom.length !== 1 ||
        /^(abstract\s+)?class\s/.test(text)
      )
        return false;
      const normalized = text.replace(new RegExp(`\\b${renamedTo[0]}\\b`, 'g'), renamedFrom[0]);
      return (
        normalized !== text && reference.split('\n').some((line) => line.trim() === normalized)
      );
    };
    for (const hunk of editHunks(reference, source)) {
      const kind = hunk.before.length ? 'modified' : side === 'before' ? 'removed' : 'added';
      for (const change of hunk.after) {
        const index = change.after! - 1;
        const text = sourceLines[index]?.trim();
        const direct = svg.querySelector(`g[data-source-line="${index}"]`);
        if (referenceOnly(text)) continue;
        if (direct?.classList.contains('entity')) {
          if (kind === 'modified') {
            const title = direct.querySelector('text');
            if (title) mark(title);
          } else direct.querySelectorAll('text,rect').forEach((el) => mark(el, kind));
        } else if (direct?.classList.contains('link')) {
          // Match edited labels or multiplicities before emphasizing a whole connector.
          const removed = hunk.before.map((line) => line.text).join('\n');
          const changedLabels = [...direct.querySelectorAll('text')].filter(
            (el) => !removed.includes(el.textContent || '\0'),
          );
          if (kind === 'modified' && changedLabels.length) changedLabels.forEach((el) => mark(el));
          else direct.querySelectorAll('text,path,line,polygon').forEach((el) => mark(el, kind));
        } else {
          let owner = index;
          while (owner >= 0 && !/^(abstract\s+)?class\s/.test(sourceLines[owner]?.trim() || ''))
            owner--;
          const group = svg.querySelector(`g.entity[data-source-line="${owner}"]`);
          const members = [...(group?.querySelectorAll('text') || [])];
          const match = members.find(
            (el) => el.textContent?.trim() === text.replace(/^[+\-#~]\s*/, ''),
          );
          if (match) mark(match, kind);
        }
      }
    }
  } else catalogueHighlights.forEach((el) => mark(el));
  return {
    src:
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(new XMLSerializer().serializeToString(svg)),
    width,
    height,
  };
}

export function useDiagram(
  url: string,
  source?: string,
  reference?: string,
  operation?: string,
  side: 'before' | 'after' = 'after',
) {
  const [result, setResult] = useState<{
    src: string;
    width: number;
    height: number;
    error?: string;
  }>();
  useEffect(() => {
    let current = true;
    setResult(undefined);
    loadSvg(url)
      .then((raw) => {
        const diagram = themeSvg(raw, source, reference, operation, side);
        if (current) setResult(diagram);
      })
      .catch(() => {
        if (current)
          setResult({
            src: '',
            width: 0,
            height: 0,
            error: 'Diagram unavailable',
          });
      });
    return () => {
      current = false;
    };
  }, [url, source, reference, operation, side]);
  return result;
}
