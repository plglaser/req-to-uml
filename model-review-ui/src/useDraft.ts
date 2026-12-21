import { useEffect, useRef, useState } from 'react';
import { api, type Draft, type Candidate, type Assignment } from './data';

export type Session = { name: string; reviewer: string; data: Assignment };
export function useDraft({ name, reviewer, data }: Session, candidate: Candidate) {
  const [draft, setDraft] = useState<Draft>(
    () =>
      candidate.review ?? {
        revision: 0,
        notes: '',
        decision: 'not_reviewed',
        extra_ids: [],
      },
  );
  const [message, setMessage] = useState(draft.revision ? 'Saved' : '');
  const [error, setError] = useState('');
  const writer = useRef<{
    latest: Draft;
    saved: Draft;
    revision: number;
    pending?: Promise<boolean>;
    timer?: number;
  }>({ latest: draft, saved: draft, revision: draft.revision }).current;
  function edit(next: Draft) {
    writer.latest = next;
    setDraft(next);
    setMessage('Saving…');
    clearTimeout(writer.timer);
    writer.timer = window.setTimeout(flush, 450);
  }
  async function write(state: 'draft' | 'complete') {
    const snapshot = writer.latest;
    try {
      const { revision } = await api<{ revision: number }>(`blind/${name}/${candidate.token}`, {
        revision: writer.revision,
        decision: snapshot.decision,
        extra_ids: snapshot.extra_ids,
        focus_ids: candidate.focus_ids,
        baseline_sha256: data.queue[0].source_sha256,
        notes: snapshot.notes,
        reviewer,
        state,
        source_sha256: candidate.source_sha256,
        requirements_sha256: data.requirements_sha256,
        specification_sha256: data.specification_sha256,
      });
      writer.revision = revision;
      writer.saved = snapshot;
      candidate.review = { ...snapshot, revision, state };
      setError('');
      if (writer.latest === snapshot) setMessage('Saved');
      return true;
    } catch (e) {
      setError((e as Error).message);
      setMessage('Save failed');
      return false;
    }
  }
  // Serialize writes so an edit during a save uses the returned revision.
  async function drain() {
    while (writer.saved !== writer.latest) if (!(await write('draft'))) return false;
    return true;
  }
  function flush() {
    clearTimeout(writer.timer);
    writer.pending ??= drain().finally(() => {
      writer.pending = undefined;
    });
    return writer.pending;
  }
  useEffect(() => {
    function warn(e: BeforeUnloadEvent) {
      if (writer.saved !== writer.latest) {
        e.preventDefault();
        e.returnValue = true;
      }
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        void flush();
      }
    }
    window.addEventListener('beforeunload', warn);
    window.addEventListener('keydown', shortcut);
    return () => {
      clearTimeout(writer.timer);
      window.removeEventListener('beforeunload', warn);
      window.removeEventListener('keydown', shortcut);
    };
  }, [writer]);
  return {
    draft,
    edit,
    flush,
    submit: async () => (await flush()) && (await write('complete')),
    message,
    error,
  };
}
