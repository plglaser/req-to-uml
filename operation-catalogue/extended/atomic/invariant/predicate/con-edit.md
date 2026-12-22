[Predicate](README.md) · [Catalogue](../../../../README.md)

# Change invariant predicate

[`CON-EDIT`](con-edit.yaml) (Invariant, Predicate, atomic, extended)

Replace a predicate in the same context and compare its truth conditions.

**Requirement** A customer may have one to five accounts inclusive.

**Applicability** Both predicates type-check in the same static context.

**Original model**

![Original model](../../../../generated/examples/CON-EDIT-before.svg)

### Valid — Preserves all and only permitted states (`CON-EDIT-V01`)

![Modified model](../../../../generated/examples/CON-EDIT-V01-after.svg)

For whole numbers this still permits exactly one through five.

### Invalid — Admits a forbidden state (`CON-EDIT-I01`)

![Modified model](../../../../generated/examples/CON-EDIT-I01-after.svg)

A customer with no accounts is now permitted.

### Invalid — Excludes a permitted state (`CON-EDIT-I02`)

![Modified model](../../../../generated/examples/CON-EDIT-I02-after.svg)

A customer with five accounts is now excluded.
