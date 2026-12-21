import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, Maximize2 } from 'lucide-react';
import type { Diagram } from './data';
type Image = Diagram & { src: string; label: string; changes?: number[] };
// PlantUML numbers source lines from zero. Member edits belong to the enclosing class.
async function highlight({ src, changes = [], source }: Image) {
  const response = await fetch(src);
  if (!response.ok) throw Error('Missing diagram');
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  const lines = source.split('\n');
  for (const line of changes) {
    let index = line - 1;
    if (!lines[index]?.trim()) continue;
    while (index > 0 && /^\s/.test(lines[index])) index--;
    const group = svg.querySelector(`g[data-source-line="${index}"]`);
    if (!group) continue;
    for (const el of group.querySelectorAll<SVGElement>('rect,path,line,polygon')) {
      el.style.stroke = '#006d65';
      el.style.strokeWidth = '2';
    }
    for (const el of group.querySelectorAll<SVGElement>('rect')) el.style.fill = '#d5f3ed';
    for (const el of group.querySelectorAll<SVGElement>('text')) el.style.fill = '#006d65';
  }
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
}

function Preview({ image, zoom }: { image: Image; zoom: number }) {
  const [src, setSrc] = useState(image.src);
  const [error, setError] = useState('');
  useEffect(() => {
    let current = true;
    setSrc(image.src);
    setError('');
    if (image.changes?.length)
      highlight(image).then(
        (result) => {
          if (current) setSrc(result);
        },
        () => {
          if (current) setError('Highlights unavailable');
        },
      );
    return () => {
      current = false;
    };
  }, [image]);
  return (
    <figure>
      <figcaption>
        {image.label} {image.preview_may_be_stale ? 'Preview may be outdated' : error}
      </figcaption>
      <div className="viewport">
        <img
          src={src}
          style={{ width: zoom + '%', height: zoom + '%' }}
          alt={image.label}
          draggable={false}
          onError={() => setError('Diagram unavailable')}
        />
      </div>
    </figure>
  );
}
export function Diagrams({ images }: { images: Image[] }) {
  const [zoom, set] = useState(100);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="canvas">
      <div className="zoom">
        <button aria-label="Zoom out" disabled={zoom <= 50} onClick={() => set(zoom - 25)}>
          <Minus />
        </button>
        <button onClick={() => set(100)} title="Fit">
          <Maximize2 />
          {zoom}%
        </button>
        <button aria-label="Zoom in" disabled={zoom >= 500} onClick={() => set(zoom + 25)}>
          <Plus />
        </button>
      </div>
      <div
        className="diagrams"
        ref={ref}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button === 0) e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            ref.current
              ?.querySelectorAll('.viewport')
              .forEach((pane) => pane.scrollBy(-e.movementX, -e.movementY));
        }}
      >
        {images.map((image) => (
          <Preview key={image.src} image={image} zoom={zoom} />
        ))}
      </div>
    </div>
  );
}
