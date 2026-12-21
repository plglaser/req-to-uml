# Change invariant

[All families](coverage.md) / [Tree](../diagrams/invariant.svg) / [YAML files](../operations/invariant/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Change invariant operations and variants](../diagrams/invariant.svg)

## Change invariant predicate

[`CON-EDIT`](../operations/invariant/predicate.yaml) (Invariant, atomic, extended)

Replace a predicate in the same context and compare its truth conditions.

**Requirement** A customer may have one to five accounts inclusive.

**Applicability** Both predicates type-check in the same static context.

**Original model**

![Original model](examples/CON-EDIT-before.svg)

### Valid — Preserves all and only permitted states (`CON-EDIT-V01`)

![Modified model](examples/CON-EDIT-V01-after.svg)

For whole numbers this still permits exactly one through five.

### Invalid — Admits a forbidden state (`CON-EDIT-I01`)

![Modified model](examples/CON-EDIT-I01-after.svg)

A customer with no accounts is now permitted.

### Invalid — Excludes a permitted state (`CON-EDIT-I02`)

![Modified model](examples/CON-EDIT-I02-after.svg)

A customer with five accounts is now excluded.
