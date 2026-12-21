import { useEffect, useState } from 'react';

export type Diagram = { source: string; source_sha256: string; preview_may_be_stale: boolean };
export type Requirement = { id: string; requirement: string; source_quote: string };
export type Spec = {
  specification: string;
  requirements: Requirement[];
  specification_sha256: string;
  requirements_sha256: string;
};
export async function api<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(
    '/api/' + path,
    body
      ? { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
      : undefined,
  );
  const failure = `Request to /api/${path.split('?')[0]} failed (HTTP ${response.status}).`;
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw Error(failure + ' Expected a JSON response from the local API.');
  }
  const value = await response.json().catch(() => {
    throw Error(failure + ' The local API returned empty or malformed JSON.');
  });
  if (!response.ok) throw Error(value?.error || failure);
  return value;
}
export function useData<T>(path: string): { data?: T; error?: string } {
  const [result, set] = useState<{ path: string; data?: T; error?: string }>();
  useEffect(() => {
    let current = true;
    api<T>(path).then(
      (data) => {
        if (current) set({ path, data });
      },
      (error) => {
        if (current) set({ path, error: error.message });
      },
    );
    return () => {
      current = false;
    };
  }, [path]);
  return result?.path === path ? result : {};
}
