import { useState } from 'react';
import { Examples } from './examples';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { url, useData, sentenceCase, type Catalogue, type Operation, type Cell } from './data';
import { Loading, SearchBox } from '../../ui-shared/ui';
import { FamilySymbol } from './FamilySymbol';

const kinds = [
  ['atomic', 'Atomic operations'],
  ['composite', 'Composite operations'],
];
const count = (ops: Operation[]) => ops.reduce((n, o) => n + o.variants.length, 0);
const quantity = (n: number, noun: string) => n + ' ' + noun + (n === 1 ? '' : 's');
const detail = (op: string) => url('catalogue', { op });

function groupsFor(data: Catalogue, rows: Operation[], byConstruct: boolean) {
  return kinds.map(([kind, label]) => {
    const ops = rows.filter((o) => data.families[o.family].kind === kind);
    const entries = byConstruct
      ? Object.entries(data.targets)
      : Object.entries(data.families).map(([id, f]) => [id, f.name]);
    const groups = entries
      .map(([id, name]) => {
        const members = ops.filter((o) => (byConstruct ? o.target : o.family) === id);
        if (byConstruct && kind === 'atomic') {
          members.sort((a, b) => a.order! - b.order!);
        }
        const sections = new Map<string, Operation[]>();
        for (const op of members) {
          const heading = byConstruct ? (op.property ?? data.families[op.family].name) : '';
          if (!sections.has(heading)) sections.set(heading, []);
          sections.get(heading)!.push(op);
        }
        return {
          id,
          name,
          key: kind + '-' + id,
          members,
          sections: [...sections],
        };
      })
      .filter((group) => group.members.length);
    return { kind, label, groups, total: ops.length };
  });
}

function ViewSwitch({
  byConstruct,
  change,
}: {
  byConstruct: boolean;
  change: (value: string) => void;
}) {
  return (
    <div className="catalogue-switch" role="group" aria-label="Group operations">
      <button aria-pressed={!byConstruct} onClick={() => change('family')}>
        By family
      </button>
      <button aria-pressed={byConstruct} onClick={() => change('construct')}>
        By construct
      </button>
    </div>
  );
}

export function CataloguePage() {
  const { data, error } = useData<Catalogue>('operations');
  const [params, setParams] = useSearchParams();
  if (!data) return <Loading error={error} />;
  const all = Object.values(data.operations);
  const active = all.find((o) => o.id === params.get('op'));
  const byConstruct = params.get('view') === 'construct';
  const scope = active?.scope ?? (params.get('scope') === 'extended' ? 'extended' : 'core');
  const rows = all.filter((o) => o.scope === scope);
  const search = params.get('q') ?? '';
  const state = {
    page: 'catalogue',
    view: byConstruct ? 'construct' : 'family',
    scope,
    q: search,
    op: active?.id ?? '',
  };
  function route(changes: Partial<typeof state>) {
    return new URLSearchParams(
      Object.entries({ ...state, ...changes }).filter(([, value]) => value),
    );
  }
  const link = (op = '') => '?' + route({ op });
  const switcher = (
    <ViewSwitch byConstruct={byConstruct} change={(view) => setParams(route({ view }))} />
  );
  const groups = groupsFor(data, rows, byConstruct);
  if (active) {
    return (
      <div className="container-width operation-layout">
        <OperationMenu
          groups={groups}
          active={active}
          link={link}
          byConstruct={byConstruct}
          back={
            search
              ? 'Back to search results'
              : byConstruct
                ? 'Back to all constructs'
                : 'Back to all families'
          }
        >
          {switcher}
        </OperationMenu>
        <OperationPage key={active.id} op={active} data={data} />
      </div>
    );
  }
  const query = search.trim().toLowerCase();
  const matches = rows.filter((o) =>
    [o.id, o.name, data.targets[o.target], o.property, data.families[o.family].name]
      .join(' ')
      .toLowerCase()
      .includes(query),
  );
  return (
    <div className="container-width catalogue">
      <div className="catalogue-intro">
        <div>
          <h1>Operation catalogue</h1>
          <p>
            {scope === 'core'
              ? 'Structural edits to UML class diagrams, including multiplicities and inheritance.'
              : 'Operations involving generalization sets and explicit predicates.'}
          </p>
        </div>
        <SearchBox
          label="Search operations"
          value={search}
          onChange={(q) => setParams(route({ q }), { replace: true, flushSync: true })}
        />
      </div>
      <div className="row catalogue-controls">
        {switcher}
        <div className="catalogue-switch" role="group" aria-label="Scope">
          {(['core', 'extended'] as const).map((s) => (
            <button
              key={s}
              aria-pressed={scope === s}
              onClick={() => setParams(route({ scope: s }))}
            >
              {s === 'core' ? 'Core' : 'Extended'}{' '}
              <span>{all.filter((o) => o.scope === s).length}</span>
            </button>
          ))}
        </div>
      </div>
      {query ? (
        <section>
          <h2 aria-live="polite">{quantity(matches.length, 'matching operation')}</h2>
          {!matches.length && (
            <p>Try the other scope or search by name, ID, family, construct or property.</p>
          )}
          {matches.map((o) => (
            <Link key={o.id} to={link(o.id)} className="search-result">
              <div>
                <strong>{sentenceCase(o.name)}</strong> <code>{o.id}</code>
                <p>{o.definition}</p>
              </div>
              <ChevronRight size={16} />
            </Link>
          ))}
        </section>
      ) : (
        groups.map(({ kind, label, groups, total }) => (
          <section key={kind}>
            <h2>
              {label} <span>{total}</span>
            </h2>
            {byConstruct ? (
              <div className="construct-list">
                {groups.map((group) => (
                  <div key={group.key} className="construct">
                    <h3>{group.name}</h3>
                    <dl>
                      {group.sections.map(([heading, ops]) => (
                        <div key={heading}>
                          <dt>{heading}</dt>
                          <dd>
                            {ops.map((op) => (
                              <Link key={op.id} to={link(op.id)}>
                                {sentenceCase(op.name)}
                              </Link>
                            ))}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            ) : (
              <div className="family-list">
                {groups.map(({ id, name, members }) => (
                  <Link key={id} className="family-link" to={link(members[0].id)}>
                    <FamilySymbol id={id} />
                    <div>
                      <strong>{sentenceCase(name)}</strong>
                      <span>
                        {quantity(members.length, 'operation')},{' '}
                        {quantity(count(members), 'example')}
                      </span>
                    </div>
                    <ChevronRight size={16} />
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))
      )}
    </div>
  );
}

function OperationMenu({
  groups,
  active,
  link,
  byConstruct,
  back,
  children,
}: {
  groups: ReturnType<typeof groupsFor>;
  active: Operation;
  link: (id?: string) => string;
  byConstruct: boolean;
  back: string;
  children: React.ReactNode;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const all = groups.flatMap((section) => section.groups);
  const current = all.find((group) => group.members.includes(active))!;
  const sections: [string, Operation[]][] = query
    ? [
        [
          '',
          all
            .flatMap((g) => g.members)
            .filter((o) => `${o.id} ${o.name}`.toLowerCase().includes(query.toLowerCase())),
        ],
      ]
    : current.sections;
  return (
    <aside className="operation-menu" aria-label="Browse operations">
      <Link to={link()} className="return-link">
        <ArrowLeft size={15} />
        {back}
      </Link>
      {children}
      <label className="family-picker">
        <select
          aria-label={byConstruct ? 'Construct' : 'Family'}
          value={current.key}
          onChange={(e) => navigate(link(all.find((g) => g.key === e.target.value)!.members[0].id))}
        >
          {groups.map(({ kind, label, groups }) => (
            <optgroup key={kind} label={label}>
              {groups.map((g) => (
                <option key={g.key} value={g.key}>
                  {g.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown size={16} />
      </label>
      <SearchBox label="Filter operations" value={query} onChange={setQuery} />
      <div className="operation-list">
        {query && !sections[0][1].length && (
          <p className="empty-results">No matching operations.</p>
        )}
        {sections.map(([heading, ops]) => (
          <div key={heading}>
            {heading && <h3>{heading}</h3>}
            {ops.map((o) => (
              <Link key={o.id} to={link(o.id)} aria-current={active === o ? 'page' : undefined}>
                {sentenceCase(o.name)}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <label className="operation-picker">
        {current.name}
        <ChevronDown size={16} />
        <select
          aria-label="Browse operations"
          value={active.id}
          onChange={(e) => navigate(link(e.target.value))}
        >
          {groups.flatMap(({ label, groups }) =>
            groups.map((group) => (
              <optgroup key={group.key} label={group.name + ' ' + label}>
                {group.members.map((o) => (
                  <option key={o.id} value={o.id}>
                    {sentenceCase(o.name)}
                  </option>
                ))}
              </optgroup>
            )),
          )}
        </select>
      </label>
    </aside>
  );
}

function OperationPage({ op, data }: { op: Operation; data: Catalogue }) {
  const cases = data.coverage
    .map((c) => ({
      name: c.case,
      baseline: c.baseline,
      applications: c.operations.find((row) => row.operation_id === op.id)?.applications ?? [],
    }))
    .filter((c) => c.applications.length);
  return (
    <article className="operation">
      <div className="operation-title">
        <h1>{sentenceCase(op.name)}</h1>
        <code>{op.id}</code>
      </div>
      <p className="definition">{op.definition}</p>
      <dl className="operation-metadata">
        <div>
          <dt>Type</dt>
          <dd>{data.families[op.family].kind === 'atomic' ? 'Atomic' : 'Composite'}</dd>
        </div>
        <div>
          <dt>Construct</dt>
          <dd>{data.targets[op.target]}</dd>
        </div>
        {op.property && (
          <div>
            <dt>Property</dt>
            <dd>{op.property}</dd>
          </div>
        )}
        <div>
          <dt>Scope</dt>
          <dd>{op.scope === 'extended' ? 'Extended' : 'Core'}</dd>
        </div>
      </dl>
      <details className="conditions">
        <summary>
          <ChevronRight size={14} />
          Preconditions
        </summary>
        <p>{op.applies_when}</p>
      </details>
      <Examples op={op} />
      <section className="model-links">
        <div className="row">
          {cases.length > 0 && <h2>Model examples</h2>}
          <Link to={url('coverage', { family: op.family, op: op.id })}>
            View family coverage <ArrowRight size={15} />
          </Link>
        </div>
        {cases.length > 0 && (
          <table className="applications">
            <thead>
              <tr>
                <th>Case</th>
                <th>Valid</th>
                <th>Invalid</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  {(['valid', 'invalid'] as const).map((label) => {
                    const links = c.applications
                      .filter((a) => a.intended_label === label)
                      .map((a) => (
                        <Link
                          key={a.model_id}
                          title={a.variant_id}
                          to={url('models', {
                            case: c.name,
                            id: a.model_id,
                            compare: c.baseline,
                          })}
                        >
                          <code>{a.display_id}</code>
                        </Link>
                      ));
                    return <td key={label}>{links.length ? links : '—'}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </article>
  );
}

function CoverageCells({ row, name }: { row: Cell; name: string }) {
  if (!row.realized)
    return (
      <td colSpan={2}>
        <details>
          <summary>{row.applicable ? 'Unrealized' : 'Not applicable'}</summary>
          <p>{row.reason}</p>
        </details>
      </td>
    );
  return (
    <>
      {['valid', 'invalid'].map((label) => {
        const links = row.applications
          .filter((a) => a.intended_label === label)
          .map((a) => (
            <Link
              key={a.model_id}
              className="block"
              to={url('models', { case: name, id: a.model_id })}
              title={a.variant_id}
            >
              {a.display_id}
            </Link>
          ));
        return <td key={label}>{links.length ? links : '—'}</td>;
      })}
    </>
  );
}
export function Coverage() {
  const { data, error } = useData<Catalogue>('operations');
  const [params, set] = useSearchParams();
  if (!data) return <Loading error={error} />;
  const family = params.get('family') || '';
  const rows = data.coverage[0].operations
    .map((r) => data.operations[r.operation_id])
    .filter((o) => !family || o.family === family);
  const cases = data.coverage.map((c) => ({
    name: c.case,
    rows: c.operations.filter((r) => !family || r.family === family),
  }));
  const realized = cases.flatMap((c) => c.rows.filter((r) => r.realized));
  const n = new Set(realized.map((r) => r.operation_id)).size;
  const v = new Set(realized.flatMap((r) => r.applications.map((a) => a.variant_id))).size;
  return (
    <div className="wide">
      <div className="row">
        <h1>Coverage</h1>
        <select
          aria-label="Family"
          value={family}
          onChange={(e) => set({ page: 'coverage', family: e.target.value })}
        >
          <option value="">All families</option>
          {Object.entries(data.families).map(([id, f]) => (
            <option key={id} value={id}>
              {f.name}
            </option>
          ))}
        </select>
      </div>
      <p className="muted">
        Models cover {n} of {rows.length} operations and {v} of {count(rows)} semantic variants.
      </p>
      <div className="matrix scroll">
        <table>
          <thead>
            <tr>
              <th rowSpan={2}>Operation</th>
              {cases.map((c) => (
                <th key={c.name} colSpan={2}>
                  {c.name}
                  <span>
                    {c.rows.filter((r) => r.realized).length} of {c.rows.filter((r) => r.applicable).length}{' '}
                    applicable operations
                  </span>
                </th>
              ))}
            </tr>
            <tr>
              {cases.flatMap((c) =>
                ['Intended valid', 'Intended invalid'].map((label) => <th key={c.name + label}>{label}</th>),
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id} className={params.get('op') === o.id ? 'selected' : ''}>
                <td>
                  <Link to={detail(o.id)}>{o.name}</Link>
                  <code>{o.id}</code>
                </td>
                {cases.map((c) => (
                  <CoverageCells
                    key={c.name}
                    name={c.name}
                    row={c.rows.find((r) => r.operation_id === o.id)!}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
