import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, X, ChevronDown, Minus, Plus, Maximize, Scan, Search } from 'lucide-react';
import { sentenceCase, type Case, type Model } from './data';
import { useDiagram } from './diagram-theme';

type CaseModel = Case['variants'][number];
export function tabKeys(event: KeyboardEvent<HTMLDivElement>) {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? tabs.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
  event.preventDefault();
  tabs[next]?.focus();
  tabs[next]?.click();
}

export function ValidityIndicator({ model }: { model: Model }) {
  if (!model.parent_id) return null;
  return (
    <span className={`validity ${model.intended_label}`} title="Dataset intended validity">
      {model.intended_label === 'valid' ? <Check size={14} /> : <X size={14} />}
      {model.intended_label === 'valid' ? 'Valid' : 'Invalid'}
    </span>
  );
}
export function ModelSelector({
  model,
  models,
  onSelect,
  label,
}: {
  model: Model;
  models: Model[];
  onSelect: (id: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const matches = models.filter((m) =>
    `${m.display_id} ${m.operation_name || 'Baseline'} ${m.parent_id ? m.intended_label : ''}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <div
      className="model-selector"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          ref.current?.querySelector<HTMLButtonElement>('.selector-trigger')?.focus();
        }
        if (open && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
          e.preventDefault();
          const options = [
            ...(ref.current?.querySelectorAll<HTMLButtonElement>('.model-options button') || []),
          ];
          const index = options.indexOf(document.activeElement as HTMLButtonElement);
          options[
            (index + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length
          ]?.focus();
        }
      }}
    >
      <button
        className="selector-trigger"
        aria-label={`${label}: ${model.display_id} ${model.operation_name || 'Baseline'}`}
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
          setQuery('');
        }}
      >
        <code>{model.display_id}</code>
        <span>{sentenceCase(model.operation_name || 'Baseline')}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className="model-menu" aria-label={label}>
          <label className="menu-search">
            <Search size={14} />
            <input
              autoFocus
              aria-label="Search models"
              placeholder="Find a model…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="model-options">
            {matches.map((m) => (
              <button
                key={m.id}
                aria-pressed={model.id === m.id}
                onClick={() => {
                  onSelect(m.id);
                  setOpen(false);
                  ref.current?.querySelector<HTMLButtonElement>('.selector-trigger')?.focus();
                }}
              >
                <code>{m.display_id}</code>
                <span>{sentenceCase(m.operation_name || 'Baseline')}</span>
                <ValidityIndicator model={m} />
              </button>
            ))}
            {!matches.length && <p className="empty-results">No matching models.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export function RequirementsInspector({
  data,
  models,
  close,
}: {
  data: Case;
  models: Model[];
  close: () => void;
}) {
  const [view, setView] = useState('Atomic');
  const [affectedOnly, setAffectedOnly] = useState(false);
  const affected = new Set(models.flatMap((m) => m.affected_requirement_ids));
  const variants = models.filter((m) => m.parent_id);
  return (
    <aside className="requirements-inspector" aria-label="Requirements inspector">
      <div className="inspector-heading">
        <h2>
          Requirements <span>{data.requirements.length}</span>
        </h2>
        <button aria-label="Collapse requirements" title="Collapse requirements" onClick={close}>
          <X size={15} />
        </button>
      </div>
      <div
        className="workspace-tabs inspector-tabs"
        role="tablist"
        aria-label="Requirement view"
        onKeyDown={tabKeys}
      >
        {['Atomic', 'Original'].map((tab) => (
          <button
            key={tab}
            role="tab"
            tabIndex={view === tab ? 0 : -1}
            aria-selected={view === tab}
            onClick={() => setView(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {view === 'Atomic' && (
        <div className="requirement-filters" aria-label="Filter requirements">
          <button
            aria-pressed={!affectedOnly || !affected.size}
            onClick={() => setAffectedOnly(false)}
          >
            All ({data.requirements.length})
          </button>
          {variants.length > 0 && (
            <button
              aria-pressed={affectedOnly && !!affected.size}
              disabled={!affected.size}
              onClick={() => setAffectedOnly(true)}
            >
              Affected ({affected.size})
            </button>
          )}
        </div>
      )}
      <div
        className="inspector-scroll"
        tabIndex={0}
        role="region"
        aria-label={
          view === 'Original' ? 'Original natural language requirements' : 'Atomic requirement list'
        }
      >
        {view === 'Original' ? (
          <div className="original-text">
            {data.description
              .split(/\r?\n/)
              .map((p) => p.trim())
              .filter(Boolean)
              .map((p, i) => (
                <p key={i}>{p}</p>
              ))}
          </div>
        ) : (
          <>
            {variants.length > 0 && !affected.size && (
              <p className="inspector-note">No directly affected requirements are recorded.</p>
            )}
            {data.requirements
              .filter((r) => !affectedOnly || !affected.size || affected.has(r.id))
              .map((r) => (
                <article
                  className={`requirement-row ${affected.has(r.id) ? 'is-affected' : ''}`}
                  key={r.id}
                >
                  <div className="requirement-meta">
                    <code>{r.id}</code>
                    {affected.has(r.id) && (
                      <span>
                        {variants.length > 1
                          ? variants
                              .filter((m) => m.affected_requirement_ids.includes(r.id))
                              .map((m) => m.display_id)
                              .join(', ')
                          : 'Affected'}
                      </span>
                    )}
                  </div>
                  <p>{r.requirement}</p>
                </article>
              ))}
          </>
        )}
      </div>
    </aside>
  );
}

export function DiagramControls({
  zoom,
  setZoom,
  fit,
  comparing,
  sync,
  setSync,
  expand,
}: {
  zoom: number;
  setZoom: (v: number) => void;
  fit: () => void;
  comparing: boolean;
  sync: boolean;
  setSync: (v: boolean) => void;
  expand: () => void;
}) {
  return (
    <div className="diagram-controls">
      {comparing && (
        <label className="check-control">
          <input type="checkbox" checked={sync} onChange={(e) => setSync(e.target.checked)} />
          Sync
        </label>
      )}
      <div className="zoom-controls">
        <button
          aria-label="Zoom out"
          title="Zoom out"
          disabled={zoom <= 0.25}
          onClick={() => setZoom(Math.max(0.25, zoom - 0.25))}
        >
          <Minus size={15} />
        </button>
        <button className="fit-control" onClick={fit} title="Fit diagrams to a common scale">
          <Scan size={14} />
          Fit
        </button>
        <button
          aria-label="Zoom in"
          title="Zoom in"
          disabled={zoom >= 5}
          onClick={() => setZoom(Math.min(5, zoom + 0.25))}
        >
          <Plus size={15} />
        </button>
        <button
          aria-label="Expand diagram workspace"
          title="Expand diagram workspace"
          onClick={expand}
        >
          <Maximize size={14} />
        </button>
      </div>
    </div>
  );
}

export function DiagramWorkspace({
  name,
  models,
  references,
  highlight,
  scale,
  sync,
  reset,
}: {
  name: string;
  models: CaseModel[];
  references: (CaseModel | undefined)[];
  highlight: boolean;
  scale: number;
  sync: boolean;
  reset: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const syncing = useRef(false);
  const [fits, setFits] = useState<Record<string, number>>({});
  const reportFit = useCallback(
    (id: string, value: number) =>
      setFits((current) => (current[id] === value ? current : { ...current, [id]: value })),
    [],
  );
  const fit = Math.min(...models.map((m) => fits[m.id] || 1));
  useEffect(() => {
    root.current?.querySelectorAll('.diagram-viewport').forEach((p) => {
      p.scrollTop = 0;
      p.scrollLeft = 0;
    });
  }, [reset]);
  return (
    <div
      className={`diagram-workspace ${models.length > 1 ? 'diagram-comparison' : ''}`}
      ref={root}
    >
      {models.map((model, i) => (
        <DiagramPane
          key={model.id}
          name={name}
          model={model}
          reference={references[i]}
          highlight={highlight}
          side={models.length > 1 && i === 0 ? 'before' : 'after'}
          scale={fit * scale}
          reportFit={reportFit}
          comparing={models.length > 1}
          onScroll={(pane) => {
            if (sync && !syncing.current) {
              syncing.current = true;
              root.current?.querySelectorAll<HTMLElement>('.diagram-viewport').forEach((other) => {
                if (other !== pane) {
                  other.scrollLeft = pane.scrollLeft;
                  other.scrollTop = pane.scrollTop;
                }
              });
              requestAnimationFrame(() => {
                syncing.current = false;
              });
            }
          }}
        />
      ))}
    </div>
  );
}
function DiagramPane({
  name,
  model,
  reference,
  highlight,
  scale,
  reportFit,
  comparing,
  side,
  onScroll,
}: {
  name: string;
  model: CaseModel;
  reference?: CaseModel;
  highlight: boolean;
  scale: number;
  reportFit: (id: string, n: number) => void;
  comparing: boolean;
  side: 'before' | 'after';
  onScroll: (pane: HTMLDivElement) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const diagram = useDiagram(
    `/api/cases/${name}/models/${model.id}/diagram.svg`,
    model.source,
    highlight ? reference?.source : undefined,
    model.operation_id === 'REN-CLS' || reference?.operation_id === 'REN-CLS'
      ? 'REN-CLS'
      : model.operation_id || reference?.operation_id || undefined,
    side,
  );
  useEffect(() => {
    if (!ref.current || !diagram?.width) return;
    const observer = new ResizeObserver(([entry]) =>
      reportFit(
        model.id,
        Math.min(
          (entry.contentRect.width - 64) / diagram.width,
          (entry.contentRect.height - 64) / diagram.height,
          1.65,
        ),
      ),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [diagram?.width, diagram?.height, model.id, reportFit]);
  return (
    <section
      className="diagram-pane"
      aria-label={`${model.display_id} ${model.operation_name || 'Baseline'} diagram`}
    >
      {comparing && (
        <div className="pane-heading">
          <code>{model.display_id}</code>
          <span>{sentenceCase(model.operation_name || 'Baseline')}</span>
          <ValidityIndicator model={model} />
        </div>
      )}
      <div
        className="diagram-viewport"
        ref={ref}
        onScroll={(e) => onScroll(e.currentTarget)}
        onPointerDown={(e) => {
          if (e.button === 0) e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            e.currentTarget.scrollBy(-e.movementX, -e.movementY);
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            e.currentTarget.releasePointerCapture(e.pointerId);
        }}
      >
        <div className="diagram-sheet">
          {!diagram ? (
            <p role="status">Loading diagram…</p>
          ) : diagram.error ? (
            <p role="alert">{diagram.error}. Use Source to inspect this model.</p>
          ) : (
            <img
              alt={`${model.display_id} ${model.operation_name || 'Baseline'} UML class diagram`}
              src={diagram.src}
              width={diagram.width * scale}
              height={diagram.height * scale}
              draggable={false}
            />
          )}
        </div>
      </div>
      {model.preview_may_be_stale && (
        <p className="preview-note" role="status">
          Preview may be outdated.
        </p>
      )}
    </section>
  );
}
