import type { Spec, Diagram } from '../../ui-shared/data';
export { useData } from '../../ui-shared/data';
export type Variant = {
  id: string;
  name: string;
  effect: 'preserving' | 'violating';
  requirement?: string;
  before?: string;
  after: string;
  rationale: string;
};
export type Operation = {
  id: string;
  name: string;
  family: string;
  target: string;
  scope: 'core' | 'extended';
  property?: string;
  order?: number;
  definition: string;
  applies_when: string;
  format?: 'plantuml' | 'fragment';
  requirement: string;
  before: string;
  variants: Variant[];
  limitations?: Partial<Record<Variant['effect'], string>>;
};
export type Cell = {
  family: string;
  operation_id: string;
  applicable: boolean;
  realized: boolean;
  reason: string;
  applications: { model_id: string; variant_id: string; intended_label: string }[];
};
export type Catalogue = {
  families: Record<string, { name: string; kind: string }>;
  operations: Record<string, Operation>;
  targets: Record<string, string>;
  coverage: { baseline: string; case: string; operations: Cell[] }[];
};
export type Model = {
  id: string;
  parent_id: string | null;
  operation_id: string | null;
  variant_id: string | null;
  change: string;
  intended_label: string;
  preservation_argument?: string;
  failure_example?: string;
  affected_requirement_ids: string[];
};
export type Case = Spec & { id: string; variants: (Model & Diagram)[]; baseline_edits: { reason: string }[] };
export const url = (page: string, params: Record<string, string> = {}) =>
  '?' + new URLSearchParams({ page, ...params });
export const short = (id: string) => id.split('-').at(-1);
export const modelLabel = (model: Model) =>
  [short(model.id), model.operation_id && `[${model.operation_id}]`, model.change].filter(Boolean).join(' ');
