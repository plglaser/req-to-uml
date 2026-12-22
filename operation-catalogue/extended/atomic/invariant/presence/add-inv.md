[Presence](README.md) · [Catalogue](../../../../README.md)

# Add invariant

[`ADD-INV`](add-inv.yaml) (Invariant, Presence, atomic, extended)

State a predicate over a specified context.

**Requirement** A customer may own any number of accounts from one to five inclusive.

**Applicability** The predicate is meaningful and well typed in the target context.

**Original model**

![Original model](../../../../generated/examples/ADD-INV-before.svg)

### Valid — Restates an existing restriction (`ADD-INV-V01`)

![Modified model](../../../../generated/examples/ADD-INV-V01-after.svg)

The association already enforces this limit.

### Invalid — Excludes a permitted state (`ADD-INV-I01`)

![Modified model](../../../../generated/examples/ADD-INV-I01-after.svg)

A customer with five accounts is wrongly excluded.
