import type { Spec, Diagram } from '../../ui-shared/data';
export { api, useData } from '../../ui-shared/data';
export type Draft = {
  revision: number;
  notes: string;
  decision: 'not_reviewed' | 'valid' | 'invalid' | 'undetermined';
  extra_ids: string[];
};
export type Candidate = Diagram & {
  token: string;
  baseline: boolean;
  focus_ids: string[];
  stale: boolean;
  review?: Draft & { state: string };
};
export type Assignment = Spec & { queue: Candidate[] };
