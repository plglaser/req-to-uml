import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { url, modelLabel, useData, type Case, type Model } from './data';
import { Panels, Loading } from '../../ui-shared/ui';
import { Diagrams } from '../../ui-shared/diagram';
import { lineDiff } from '../../ui-shared/diff.js';

const verdict = (model: Model) =>
  !model.parent_id
    ? 'Baseline'
    : model.intended_label === 'valid'
      ? 'Valid Variant'
      : 'Invalid Variant';

function ModelOptions({ models }: { models: Model[] }) {
  return (
    <>
      {(['Baseline', 'Valid Variant', 'Invalid Variant'] as const).map((group) => {
        const members = models.filter((m) => verdict(m) === group);
        return (
          members.length > 0 && (
            <optgroup key={group} label={group === 'Baseline' ? group : group + 's'}>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {modelLabel(m)}
                </option>
              ))}
            </optgroup>
          )
        );
      })}
    </>
  );
}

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
  const [affectedOnly, setAffectedOnly] = useState(false);
  if (!data) return <Loading error={error} />;
  const model = data.variants.find((m) => m.id === params.get('id')) || data.variants[0];
  const choices = data.variants.filter((m) => m !== model);
  const other = choices.find((m) => m.id === params.get('compare'));
  const parent = data.variants.find((m) => m.id === model.parent_id);
  const reference = other || parent;
  const diff = reference ? lineDiff(reference.source, model.source) : [];
  const images = (other ? [other, model] : [model]).map((m) => ({
    ...m,
    label: `${m.display_id} ${verdict(m)}`,
    src: `/api/cases/${name}/models/${m.id}/diagram.svg`,
    changes: highlight
      ? diff
          .filter((l) => l.type !== 'same')
          .map((l) => (m === model ? l.after : l.before))
          .filter((line): line is number => !!line)
      : [],
  }));
  const select = (id: string, compare = '') =>
    set({ page: 'models', case: name, id, ...(compare ? { compare } : {}) });
  return (
    <div className="workspace models-workspace">
      <h1>Models</h1>
      <p className="models-intro">Explore each model alongside its atomic requirements.</p>
      <div className="filters model-filters">
        <label>
          Case
          <select value={name} onChange={(e) => set({ page: 'models', case: e.target.value })}>
            {names.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Model
          <select
            value={model.id}
            onChange={(e) => select(e.target.value, other?.id === e.target.value ? '' : other?.id)}
          >
            <ModelOptions models={data.variants} />
          </select>
        </label>
        <label>
          Compare with
          <select value={other?.id || ''} onChange={(e) => select(model.id, e.target.value)}>
            <option value="">None</option>
            <ModelOptions models={choices} />
          </select>
        </label>
      </div>
      <details className="original-requirements">
        <summary>
          <ChevronRight size={16} aria-hidden="true" />
          Original Requirements
        </summary>
        <div className="original-requirements-content">
          {data.description
            .split(/\r?\n/)
            .map((paragraph) => paragraph.trim())
            .filter(Boolean)
            .map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
        </div>
      </details>
      <div className="models-layout">
        <section className="model-panel" aria-label="Selected model">
          <div className="row model-heading">
            <h2>
              {model.display_id} {model.operation_name?.toUpperCase() || 'Baseline'}
            </h2>
            {model.parent_id && (
              <span className={`model-verdict ${model.intended_label}`}>{verdict(model)}</span>
            )}
          </div>
          {model.parent_id && (
            <details className="model-evidence" key={`details:${model.id}`}>
              <summary>Change details</summary>
              <p>{model.change}</p>
              <p>{model.preservation_argument || model.failure_example}</p>
              {model.operation_id && (
                <Link to={url('catalogue', { op: model.operation_id })}>
                  View operation {model.variant_id}
                </Link>
              )}
            </details>
          )}
          <div className="row model-tools">
            {parent && other?.id !== parent.id && (
              <button onClick={() => select(model.id, parent.id)}>Compare with baseline</button>
            )}
            {reference && (
              <label className="highlight-toggle">
                <input
                  type="checkbox"
                  checked={highlight}
                  onChange={(e) => setHighlight(e.target.checked)}
                />
                Highlight changes{!other && ' from baseline'}
              </label>
            )}
          </div>
          <Panels
            key={`views:${model.id}:${other?.id || ''}`}
            items={{
              Diagram: <Diagrams images={images} />,
              ...(reference
                ? {
                    Changes: (
                      <>
                        <p className="muted">
                          {reference.display_id} → {model.display_id}
                        </p>
                        <pre>
                          {diff.map((line, i) => (
                            <span className={line.type} key={i}>
                              {line.type === 'added' ? '+' : line.type === 'removed' ? '−' : ' '}{' '}
                              {line.text}
                            </span>
                          ))}
                        </pre>
                      </>
                    ),
                  }
                : {}),
              Source: <pre>{model.source}</pre>,
            }}
          />
        </section>
        <Requirements
          key={model.id + (other?.id || '')}
          data={data}
          models={other ? [model, other] : [model]}
          affectedOnly={affectedOnly}
          setAffectedOnly={setAffectedOnly}
        />
      </div>
    </div>
  );
}

function Requirements({
  data,
  models,
  affectedOnly,
  setAffectedOnly,
}: {
  data: Case;
  models: Model[];
  affectedOnly: boolean;
  setAffectedOnly: (value: boolean) => void;
}) {
  const affected = new Set(models.flatMap((m) => m.affected_requirement_ids));
  const groups = [
    {
      name: 'Affected requirements',
      items: data.requirements.filter((r) => affected.has(r.id)),
    },
    {
      name: affected.size ? 'Other requirements' : 'All requirements',
      items: data.requirements.filter((r) => !affected.has(r.id)),
    },
  ];
  return (
    <aside className="requirements-panel" aria-labelledby="requirements-heading">
      <div className="row">
        <h2 id="requirements-heading">Atomic Requirements</h2>
        <span className="requirement-count">{data.requirements.length}</span>
      </div>
      <div className="requirements-controls" aria-label="Filter requirements">
        <button aria-pressed={!affectedOnly} onClick={() => setAffectedOnly(false)}>
          All ({data.requirements.length})
        </button>
        <button aria-pressed={affectedOnly} onClick={() => setAffectedOnly(true)}>
          Affected ({affected.size})
        </button>
      </div>
      <div
        className="requirements-scroll"
        tabIndex={0}
        role="region"
        aria-label="Atomic requirement list"
      >
        {!affected.size && (
          <p className="requirements-note">
            {models.every((m) => !m.parent_id)
              ? 'All requirements for the baseline.'
              : 'No directly affected requirements are recorded for this selection.'}
          </p>
        )}
        {groups
          .filter((g, i) => g.items.length && (!affectedOnly || i === 0))
          .map((group) => (
            <section className="requirement-group" key={group.name}>
              <h3>{group.name}</h3>
              {group.items.map((r) => (
                <article
                  className={`atomic-requirement${affected.has(r.id) ? ' affected' : ''}`}
                  key={r.id}
                >
                  <div className="requirement-meta">
                    <code>{r.id}</code>
                    {models
                      .filter((m) => m.affected_requirement_ids.includes(r.id))
                      .map((m) => (
                        <span key={m.id} className="affected-model">
                          Affected by {m.display_id}
                        </span>
                      ))}
                  </div>
                  <p>{r.requirement}</p>
                </article>
              ))}
            </section>
          ))}
      </div>
    </aside>
  );
}
