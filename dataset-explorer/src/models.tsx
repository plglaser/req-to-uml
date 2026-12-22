import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftRight, ChevronRight, PanelRight, Plus } from 'lucide-react';
import { url, useData, sentenceCase, type Case, type Model } from './data';
import { Loading } from '../../ui-shared/ui';
import { lineDiff } from '../../ui-shared/diff.js';
import { editHunks } from './diagram-theme';
import {
  DiagramControls,
  DiagramWorkspace,
  ModelSelector,
  RequirementsInspector,
  ValidityIndicator,
  tabKeys,
} from './model-workspace';

export function Models() {
  const names = useData<string[]>('case-names');
  const [params] = useSearchParams();
  if (!names.data) return <Loading error={names.error} />;
  const name = names.data.find((n) => n === params.get('case')) || names.data[0];
  return <Browser key={name} name={name} names={names.data} />;
}
function Browser({ name, names }: { name: string; names: string[] }) {
  const { data, error } = useData<Case>('cases/' + name);
  const [params, set] = useSearchParams();
  const [highlight, setHighlight] = useState(true);
  const [inspector, setInspector] = useState(() => window.innerWidth > 1000);
  const [tab, setTab] = useState('Diagram');
  const [sync, setSync] = useState(true);
  const [swapped, setSwapped] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [reset, setReset] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  if (!data) return <Loading error={error} />;
  const model = data.variants.find((m) => m.id === params.get('id')) || data.variants[0];
  const other = data.variants.find((m) => m.id === params.get('compare') && m.id !== model.id);
  const parent = data.variants.find((m) => m.id === model.parent_id);
  // Preserve arbitrary comparisons while presenting baseline comparisons in reading order.
  const orderedModels = other
    ? !model.parent_id && other.parent_id
      ? [model, other]
      : [other, model]
    : [model];
  const models = swapped ? [...orderedModels].reverse() : orderedModels;
  const reference = other || parent;
  const diffReference = other ? models[0] : parent;
  const diffTarget = other ? models[1] : model;
  const diff = diffReference ? lineDiff(diffReference.source, diffTarget.source) : [];
  const hunks = diffReference ? editHunks(diffReference.source, diffTarget.source) : [];
  const hasAdditions = hunks.some((h) => h.after.length && !h.before.length);
  const hasRemovals = hunks.some((h) => h.before.length && !h.after.length);
  const variants = models.filter((m) => m.parent_id);
  const select = (id: string, compare = '') => {
    set({ page: 'models', case: name, id, ...(compare ? { compare } : {}) });
    setSwapped(false);
    setZoom(1);
    setReset((v) => v + 1);
  };
  const choosePane = (index: number, id: string) => {
    if (!other) select(id);
    else if (index === 0) select(models[1].id, id === models[1].id ? '' : id);
    else select(id, id === models[0].id ? '' : models[0].id);
  };
  const tabs = ['Diagram', ...(reference ? ['Changes'] : []), 'Source'];
  const activeTab = tabs.includes(tab) ? tab : 'Diagram';
  return (
    <div className={`models-workspace ${other ? 'is-comparing' : ''}`} ref={root}>
      <div className="selection-toolbar">
        <select
          className="case-selector"
          aria-label="Case"
          value={name}
          onChange={(e) => set({ page: 'models', case: e.target.value })}
        >
          {names.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <span className="toolbar-divider" />
        <div className="model-selections">
          {models.map((m, i) => (
            <div className="model-selection" key={i}>
              {i === 1 && (
                <button
                  className="swap-models"
                  aria-label="Swap compared models"
                  title="Swap compared models"
                  onClick={() => {
                    setSwapped(!swapped);
                    setReset((v) => v + 1);
                  }}
                >
                  <ArrowLeftRight size={15} />
                </button>
              )}
              <ModelSelector
                label={other ? (i === 0 ? 'Left model' : 'Right model') : 'Model'}
                model={m}
                models={data.variants}
                onSelect={(id) => choosePane(i, id)}
              />
              <ValidityIndicator model={m} />
            </div>
          ))}
        </div>
        <div className="selection-actions">
          {other ? (
            <button onClick={() => select(model.id)}>Exit comparison</button>
          ) : (
            <button
              disabled={data.variants.length < 2}
              onClick={() =>
                select(model.id, (parent || data.variants.find((m) => m.id !== model.id))!.id)
              }
            >
              <Plus size={14} />
              Compare
            </button>
          )}
          <button
            className="inspector-toggle"
            aria-label={inspector ? 'Collapse requirements' : 'Show requirements'}
            title={inspector ? 'Collapse requirements' : 'Show requirements'}
            aria-pressed={inspector}
            onClick={() => setInspector(!inspector)}
          >
            <PanelRight size={16} />
            <span>Requirements</span>
          </button>
        </div>
      </div>
      {variants.length > 0 && (
        <div className="change-summaries">
          {variants.map((m) => (
            <ChangeSummary key={m.id} model={m} attribution={variants.length > 1} />
          ))}
        </div>
      )}
      <div className={`inspection-layout ${inspector ? '' : 'inspector-hidden'}`}>
        <section className="inspection-main" aria-label="Model inspection workspace">
          <div className="diagram-toolbar">
            <div
              className="workspace-tabs"
              role="tablist"
              aria-label="Model view"
              onKeyDown={tabKeys}
            >
              {tabs.map((t) => (
                <button
                  key={t}
                  role="tab"
                  tabIndex={activeTab === t ? 0 : -1}
                  aria-selected={activeTab === t}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="diagram-tools">
              {reference && (
                <label className="check-control">
                  <input
                    type="checkbox"
                    checked={highlight}
                    onChange={(e) => setHighlight(e.target.checked)}
                  />
                  <span>Highlight changes</span>
                </label>
              )}
              {activeTab === 'Diagram' && (
                <DiagramControls
                  zoom={zoom}
                  setZoom={setZoom}
                  fit={() => {
                    setZoom(1);
                    setReset((v) => v + 1);
                  }}
                  comparing={!!other}
                  sync={sync}
                  setSync={setSync}
                  expand={() => {
                    if (document.fullscreenElement) void document.exitFullscreen();
                    else void root.current?.requestFullscreen();
                  }}
                />
              )}
            </div>
          </div>
          <div className="inspection-content" role="tabpanel" aria-label={activeTab}>
            {activeTab === 'Diagram' ? (
              <DiagramWorkspace
                name={name}
                models={models}
                references={models.map((m) => (other ? models.find((n) => n !== m) : parent))}
                highlight={highlight}
                scale={zoom}
                sync={!!other && sync}
                reset={reset}
              />
            ) : activeTab === 'Changes' ? (
              <div className="source-view">
                <div className="source-heading">
                  <code>
                    {diffReference?.display_id} → {diffTarget.display_id}
                  </code>
                  <span>Changes between selected models</span>
                </div>
                <pre className="model-diff">
                  {diff.map((line, i) => (
                    <span className={line.type} key={i}>
                      <b>{line.type === 'added' ? '+' : line.type === 'removed' ? '−' : ' '}</b>
                      {line.text || ' '}
                    </span>
                  ))}
                </pre>
              </div>
            ) : (
              <div className={`sources ${other ? 'source-comparison' : ''}`}>
                {models.map((m) => (
                  <div className="source-view" key={m.id}>
                    <div className="source-heading">
                      <code>{m.display_id}</code>
                      <span>PlantUML source</span>
                    </div>
                    <pre>{m.source}</pre>
                  </div>
                ))}
              </div>
            )}
          </div>
          {activeTab === 'Diagram' && (
            <div className="workspace-status">
              <span>Drag to pan{other && sync ? ' both diagrams' : ''}</span>
              {reference && highlight && (
                <span className="change-key">
                  <i />
                  {hasAdditions || hasRemovals ? 'Modified' : 'Modified elements'}{' '}
                  {hasAdditions && (
                    <span className="structural-key">
                      <i className="added-key" />
                      Added
                    </span>
                  )}
                  {hasRemovals && (
                    <span className="structural-key removed-key">
                      <i />
                      Removed{!other && ' in Changes'}
                    </span>
                  )}
                  <span className="status-context">
                    {other ? 'between selected models' : 'from baseline'}
                  </span>
                </span>
              )}
              <span className="status-end">
                SVG
                {zoom !== 1 ? ` / ${Math.round(zoom * 100)}% of fit` : ' / Fit to view'}
              </span>
            </div>
          )}
        </section>
        {inspector && (
          <RequirementsInspector data={data} models={models} close={() => setInspector(false)} />
        )}
      </div>
    </div>
  );
}
function ChangeSummary({ model, attribution }: { model: Model; attribution: boolean }) {
  return (
    <details className="change-summary" key={model.id}>
      <summary>
        {attribution && <code>{model.display_id}</code>}
        <span className="change-operation">{sentenceCase(model.operation_name || '')}</span>
        <span className="change-description" title={model.change}>
          {model.change}
        </span>
        <span className="change-disclosure">
          Change details
          <ChevronRight size={13} />
        </span>
      </summary>
      <div className="change-evidence">
        <p>{model.change}</p>
        <p>{model.preservation_argument || model.failure_example}</p>
        <div className="evidence-links">
          <span>{model.affected_requirement_ids.length} affected requirements</span>
          {model.operation_id && (
            <Link to={url('catalogue', { op: model.operation_id })}>
              View operation <code>{model.variant_id || model.operation_id}</code>
            </Link>
          )}
        </div>
      </div>
    </details>
  );
}
