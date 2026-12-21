import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PanelRight } from 'lucide-react';
import { url, modelLabel, useData, type Case } from './data';
import { Panels, Loading, Specification } from '../../ui-shared/ui';
import { Diagrams } from '../../ui-shared/diagram';
import { lineDiff } from '../../ui-shared/diff.js';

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
  const [inspect, toggle] = useState(true);
  if (!data) return <Loading error={error} />;
  const model = data.variants.find((m) => m.id === params.get('id')) || data.variants[0];
  const choices = data.variants.filter((m) => m !== model);
  const other = choices.find((m) => m.id === params.get('compare'));
  const diff = other ? lineDiff(other.source, model.source) : [];
  const images = (other ? [other, model] : [model]).map((m) => ({
    ...m,
    label: m.id,
    src: `/api/cases/${name}/models/${m.id}/diagram.svg`,
    changes: diff
      .filter((l) => l.type !== 'same')
      .map((l) => (m === model ? l.after : l.before))
      .filter((line): line is number => !!line),
  }));
  const select = (id: string, compare = '') =>
    set({ page: 'models', case: name, id, ...(compare ? { compare } : {}) });
  return (
    <div className="workspace">
      <div className="row">
        <h1>Models</h1>
        <button aria-pressed={inspect} onClick={() => toggle(!inspect)}>
          <PanelRight />
          Details
        </button>
      </div>
      <div className="filters">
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
          <select value={model.id} onChange={(e) => select(e.target.value)}>
            {data.variants.map((m) => (
              <option key={m.id} value={m.id}>
                {modelLabel(m)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Compare with
          <select value={other?.id || ''} onChange={(e) => select(model.id, e.target.value)}>
            <option value="">None</option>
            {choices.map((m) => (
              <option key={m.id} value={m.id}>
                {modelLabel(m)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={inspect ? 'split' : ''}>
        <div className="min-w-0">
          <Panels
            key={model.id + other?.id}
            items={{
              Diagram: <Diagrams images={images} />,
              ...(other
                ? {
                    Changes: (
                      <>
                        <p>
                          {other.id} → {model.id}
                        </p>
                        <pre>
                          {diff.map((line, i) => (
                            <span className={line.type} key={i}>
                              {line.type === 'added' ? '+' : line.type === 'removed' ? '−' : ' '} {line.text}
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
        </div>
        {inspect && (
          <aside className="inspector">
            <h2>{model.id}</h2>
            <p>{model.change}</p>
            {model.operation_id ? (
              <Link to={url('catalogue', { op: model.operation_id })}>{model.variant_id}</Link>
            ) : (
              data.baseline_edits.map((e) => <p key={e.reason}>{e.reason}</p>)
            )}
            <h3>Intended verdict: {model.intended_label}</h3>
            <p>{model.preservation_argument || model.failure_example}</p>
            {model.parent_id && other?.id !== model.parent_id && (
              <button onClick={() => select(model.id, model.parent_id!)}>Compare with baseline</button>
            )}
            {model.affected_requirement_ids.length > 0 && <h3>Targeted requirements</h3>}
            {data.requirements
              .filter((r) => model.affected_requirement_ids.includes(r.id))
              .map((r) => (
                <p key={r.id}>
                  <code>{r.id}</code> {r.requirement}
                </p>
              ))}
            <h3>Specification</h3>
            <Specification text={data.specification} />
          </aside>
        )}
      </div>
    </div>
  );
}
