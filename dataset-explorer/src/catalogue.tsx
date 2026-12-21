import { Examples } from './examples';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { url, useData, short, type Catalogue, type Operation, type Cell } from './data';
import { Loading, SearchBox } from '../../ui-shared/ui';
import { FamilySymbol } from './FamilySymbol';

const detail = (op: string, q = '') => url('catalogue', { op, ...(q && { q }) });
const kinds = [
  ['atomic', 'Atomic edits'],
  ['composite', 'Composite transformations'],
];
const count = (ops: Operation[]) => ops.reduce((n, o) => n + o.variants.length, 0);
const ordered = (data: Catalogue) => data.coverage[0].operations.map((r) => data.operations[r.operation_id]);
const quantity = (n: number, noun: string) => n + ' ' + noun + (n === 1 ? '' : 's');

export function CataloguePage() {
  const { data, error } = useData<Catalogue>('operations');
  const [params, setParams] = useSearchParams();
  if (!data) return <Loading error={error} />;
  const rows = ordered(data);
  const active = rows.find((o) => o.id === params.get('op'));
  const search = params.get('q') ?? '';
  if (active) {
    return (
      <div className="container-width operation-layout">
        <OperationMenu data={data} rows={rows} active={active} search={search} />
        <OperationPage key={active.id} op={active} data={data} />
      </div>
    );
  }
  const query = search.trim().toLowerCase();
  const matches = rows.filter((o) =>
    [o.id, o.name, data.targets[o.target], data.families[o.family].name]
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
            {rows.length} operations on UML class diagrams across {Object.keys(data.families).length} families
            with {count(rows)} variants
          </p>
        </div>
        {/* Keep the controlled input in sync with keystrokes while the router updates the query. */}
        <SearchBox
          label="Search operations"
          value={search}
          onChange={(q) =>
            setParams({ page: 'catalogue', ...(q && { q }) }, { replace: true, flushSync: true })
          }
        />
      </div>
      {query ? (
        <section>
          <h2 aria-live="polite">{quantity(matches.length, 'matching operation')}</h2>
          {!matches.length && <p>Try a different name, operation ID, family or target.</p>}
          {matches.map((o) => (
            <Link key={o.id} to={detail(o.id, search)} className="search-result">
              <div>
                <strong>{o.name}</strong> <code>{o.id}</code>
                <p>{o.definition}</p>
              </div>
              <ChevronRight size={16} />
            </Link>
          ))}
        </section>
      ) : (
        kinds.map(([key, label]) => (
          <section key={key}>
            <h2>{label}</h2>
            <div className="family-list">
              {Object.entries(data.families)
                .filter(([, f]) => f.kind === key)
                .map(([id, f]) => {
                  const ops = rows.filter((o) => o.family === id);
                  return (
                    <Link key={id} className="family-link" to={detail(ops[0].id)}>
                      <FamilySymbol id={id} />
                      <div>
                        <strong>{f.name}</strong>
                        <span>
                          {quantity(ops.length, 'operation')}, {quantity(count(ops), 'variant')}
                        </span>
                      </div>
                      <ChevronRight size={16} />
                    </Link>
                  );
                })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

function OperationMenu({
  data,
  rows,
  active,
  search,
}: {
  data: Catalogue;
  rows: Operation[];
  active: Operation;
  search: string;
}) {
  const navigate = useNavigate();
  const ops = rows.filter((o) => o.family === active.family);
  return (
    <aside className="operation-menu" aria-label="Browse operations">
      <Link to={url('catalogue', search ? { q: search } : {})} className="return-link">
        <ArrowLeft size={15} />
        {search ? 'Search results' : 'All families'}
      </Link>
      <label className="family-picker">
        <select
          aria-label="Family"
          value={active.family}
          onChange={(e) => navigate(detail(rows.find((o) => o.family === e.target.value)!.id, search))}
        >
          {kinds.map(([key, label]) => (
            <optgroup key={key} label={label}>
              {Object.entries(data.families)
                .filter(([, f]) => f.kind === key)
                .map(([id, f]) => (
                  <option key={id} value={id}>
                    {f.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown size={16} />
      </label>
      <div className="operation-list">
        {ops.map((o) => (
          <Link key={o.id} to={detail(o.id, search)} aria-current={active === o ? 'page' : undefined}>
            {o.name}
          </Link>
        ))}
      </div>
      <label className="operation-picker">
        {data.families[active.family].name}
        <ChevronDown size={16} />
        <select
          aria-label="Browse operations"
          value={active.id}
          onChange={(e) => navigate(detail(e.target.value, search))}
        >
          {Object.entries(data.families).map(([id, f]) => (
            <optgroup key={id} label={f.name}>
              {rows
                .filter((o) => o.family === id)
                .map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
            </optgroup>
          ))}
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
      <div className="op-meta">
        <code>{op.id}</code>
        <span>{data.families[op.family].kind === 'atomic' ? 'Atomic' : 'Composite'}</span>
        <span>{data.targets[op.target]}</span>
        {op.scope === 'extended' && <span>Extended scope</span>}
      </div>
      <h1>{op.name}</h1>
      <p className="definition">{op.definition}</p>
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
          {cases.length > 0 && <h2>Model Examples</h2>}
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
                          to={url('models', { case: c.name, id: a.model_id, compare: c.baseline })}
                        >
                          {short(a.model_id)}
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
              {short(a.model_id)}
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
  const rows = ordered(data).filter((o) => !family || o.family === family);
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
