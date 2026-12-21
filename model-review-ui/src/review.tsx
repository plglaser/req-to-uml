import { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeft, Check, CircleHelp, X } from 'lucide-react';
import { api, useData, type Candidate, type Assignment } from './data';
import { Loading, Panels, Specification } from '../../ui-shared/ui';
import { Diagrams } from '../../ui-shared/diagram';
import { lineDiff } from '../../ui-shared/diff.js';
import { useDraft, type Session } from './useDraft';

const choices = [
  ['valid', 'Valid', Check],
  ['invalid', 'Invalid', X],
  ['undetermined', 'Unsure', CircleHelp],
] as const;
const pending = (c: Candidate) => !c.stale && c.review?.state !== 'complete';
const title = (c: Candidate) => (c.baseline ? 'Baseline' : 'Candidate ' + c.token.slice(0, 6).toUpperCase());
export function ReviewPage() {
  const names = useData<string[]>('case-names');
  const [session, start] = useState<Session>();
  const [error, fail] = useState('');
  const [loading, setLoading] = useState(false);
  if (session) return <Queue session={session} leave={() => start(undefined)} />;
  if (!names.data) return <Loading error={names.error} />;
  return (
    <form
      className="start"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const name = String(form.get('case')),
          reviewer = String(form.get('reviewer')).trim();
        if (!reviewer) return fail('Enter a reviewer name.');
        setLoading(true);
        try {
          const data = await api<Assignment>('blind/' + name + '?reviewer=' + encodeURIComponent(reviewer));
          setLoading(false);
          fail('');
          localStorage.reviewCase = name;
          start({ name, reviewer, data });
        } catch (e) {
          fail((e as Error).message);
          setLoading(false);
        }
      }}
    >
      <div>
        <h1>Independent review</h1>
        <p className="muted">
          Check the baseline once, then assess each change against the specification. Your drafts save
          locally.
        </p>
      </div>
      <label>
        Reviewer ID
        <input name="reviewer" required maxLength={100} placeholder="e.g. R01" autoComplete="off" />
        <span className="text-xs font-normal">Use a unique ID. Enter it again to resume your own file.</span>
      </label>
      <label>
        Case
        <select name="case" defaultValue={localStorage.reviewCase}>
          {names.data.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      {error && <p role="alert">{error}</p>}
      <button disabled={loading} className="primary">
        Open queue <ArrowRight />
      </button>
    </form>
  );
}
type Props = { session: Session; leave: () => void };
function Queue(props: Props) {
  const { queue } = props.session.data;
  const [candidate, select] = useState(
    () => queue.find((c) => pending(c) && c.review) || queue.find(pending) || queue[0],
  );
  const [finished, finish] = useState(false);
  if (finished)
    return (
      <div className="start">
        <h1>End of queue</h1>
        <p>
          {queue.filter((c) => !c.stale && c.review?.state === 'complete').length} of {queue.length} submitted
          for {props.session.name}. {queue.some((c) => c.stale) && 'Outdated reviews need attention.'}
        </p>
        <button className="primary" onClick={props.leave}>
          Choose another case
        </button>
        <button onClick={() => finish(false)}>View submissions</button>
      </div>
    );
  return (
    <Editor
      {...props}
      key={candidate.token}
      candidate={candidate}
      open={(next) => {
        const target = next || queue.find(pending);
        if (target) select(target);
        else finish(true);
      }}
    />
  );
}

function Comparison({ session, candidate }: { session: Session; candidate: Candidate }) {
  const { data, name, reviewer } = session;
  const baseline = data.queue[0];
  const diff = candidate.baseline ? [] : lineDiff(baseline.source, candidate.source);
  const images = (candidate.baseline ? [candidate] : [baseline, candidate]).map((c) => ({
    ...c,
    label: c.baseline ? 'Baseline' : 'Candidate',
    src: '/api/blind/' + name + '/' + c.token + '?reviewer=' + encodeURIComponent(reviewer),
    changes: diff
      .filter((l) => l.type !== 'same')
      .map((l) => (c.baseline ? l.before : l.after))
      .filter((l): l is number => !!l),
  }));
  return (
    <>
      <Panels
        items={{
          Diagrams: <Diagrams images={images} />,
          Source: <pre>{candidate.source}</pre>,
          Specification: <Specification text={data.specification} />,
        }}
      />
      {!candidate.baseline && (
        <section className="mt-4">
          <h2 className="mb-2">Changes from baseline</h2>
          <pre>
            {diff.map(
              (line, i) =>
                line.type !== 'same' && (
                  <span key={i} className={line.type}>
                    {line.type === 'added' ? '+ ' : '− '}
                    {line.text}
                  </span>
                ),
            )}
          </pre>
        </section>
      )}
    </>
  );
}

function Editor({
  session,
  candidate,
  open,
  leave,
}: Props & { candidate: Candidate; open: (next?: Candidate) => void }) {
  const { name, reviewer, data } = session;
  const { queue, requirements } = data;
  const { draft, edit, flush, submit, message, error } = useDraft(session, candidate);
  const [busy, setBusy] = useState(false);
  const locked = !pending(candidate);
  const submitted = queue.filter((c) => !c.stale && c.review?.state === 'complete').length;
  const comparison = useMemo(
    () => <Comparison session={session} candidate={candidate} />,
    [session, candidate],
  );
  const focus = requirements.filter((r) => candidate.focus_ids.includes(r.id));
  const others = requirements.filter((r) => !candidate.focus_ids.includes(r.id));
  async function navigate(action: () => void) {
    setBusy(true);
    if (await flush()) action();
    else setBusy(false);
  }
  return (
    <div className="workspace" inert={busy}>
      <div className="row">
        <button onClick={() => navigate(leave)}>
          <ArrowLeft />
          Switch queue
        </button>
        <h1>
          {name} <span>{reviewer}</span>
        </h1>
        <select
          aria-label="Candidate"
          value={candidate.token}
          onChange={(e) => {
            const next = queue.find((c) => c.token === e.target.value);
            if (next) void navigate(() => open(next));
          }}
        >
          {queue.map((c) => (
            <option key={c.token} value={c.token}>
              {title(c)} · {c.stale ? 'Outdated' : c.review?.state || 'New'}
            </option>
          ))}
        </select>
        <div>
          <span className="text-xs muted">
            {submitted} / {queue.length} submitted
          </span>
          <progress className="block h-1 mt-1 w-full accent-accent" value={submitted} max={queue.length} />
        </div>
      </div>
      <div className="split mt-5">
        <div className="min-w-0">{comparison}</div>
        <aside className="inspector">
          <h2>{candidate.baseline ? 'Baseline requirements' : 'Requirements in focus'}</h2>
          <p className="muted">
            {candidate.baseline
              ? 'Check the full model against the specification before reviewing individual changes.'
              : focus.length
                ? 'These links are suggestions. Check for other effects of the change.'
                : 'No requirement is linked. Check whether the change conflicts with the specification.'}
          </p>
          <div className="focus-list">
            {focus.map((r) => (
              <div key={r.id} className="requirement">
                <code>{r.id}</code>
                <p>{r.requirement}</p>
                <details>
                  <summary>Original wording</summary>
                  <p>{r.source_quote}</p>
                </details>
              </div>
            ))}
          </div>
          {!!others.length && (
            <details className="my-4">
              <summary>
                Other requirements ({others.length})
                {draft.extra_ids.length > 0 && ' · ' + draft.extra_ids.length + ' flagged'}
              </summary>
              <p className="muted text-xs">Flag any additional requirements affected by the change.</p>
              {others.map((r) => (
                <label key={r.id} className="extra">
                  <input
                    type="checkbox"
                    disabled={locked}
                    checked={draft.extra_ids.includes(r.id)}
                    onChange={(e) =>
                      edit({
                        ...draft,
                        extra_ids: e.target.checked
                          ? [...draft.extra_ids, r.id]
                          : draft.extra_ids.filter((id) => id !== r.id),
                      })
                    }
                  />
                  <span>
                    <code>{r.id}</code> {r.requirement}
                  </span>
                </label>
              ))}
            </details>
          )}
          <hr />
          <fieldset disabled={locked}>
            <legend className="font-semibold text-base mb-3">
              Does the {candidate.baseline ? 'baseline' : 'candidate'} satisfy the specification?
            </legend>
            <div className="choices">
              {choices.map(([value, label, Icon]) => (
                <button
                  key={value}
                  aria-pressed={draft.decision === value}
                  onClick={() => edit({ ...draft, decision: value })}
                >
                  <Icon />
                  {label}
                </button>
              ))}
            </div>
            <label>
              Notes (optional)
              <textarea
                value={draft.notes}
                maxLength={20000}
                placeholder="What changed or needs discussion?"
                onChange={(e) => edit({ ...draft, notes: e.target.value })}
              />
            </label>
          </fieldset>
          {error && <p role="alert">{error}</p>}
          <div className="row">
            <span role="status">
              {candidate.stale ? 'Outdated review' : locked ? 'Submitted and locked' : message}
            </span>
            {!locked && (
              <button
                className="primary"
                disabled={draft.decision === 'not_reviewed'}
                onClick={async () => {
                  setBusy(true);
                  if (await submit()) {
                    open();
                    window.scrollTo(0, 0);
                  } else setBusy(false);
                }}
              >
                Submit &amp; lock <ArrowRight />
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
