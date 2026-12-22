[Split](README.md) · [Catalogue](../../../../README.md)

# Split invariant

[`SPL-INV`](spl-inv.yaml) (Invariant, Split, composite, extended)

Replace a single predicate with multiple obligations.

**Requirement** A customer must supply at least one contact method.

**Applicability** The context supports multiple well-typed predicates.

**Original model**

![Original model](../../../../generated/examples/SPL-INV-before.svg)

### Valid — Preserves the choice between alternatives (`SPL-INV-V01`)

![Modified model](../../../../generated/examples/SPL-INV-V01-after.svg)

Either method still suffices.

### Invalid — Requires all alternatives at once (`SPL-INV-I01`)

![Modified model](../../../../generated/examples/SPL-INV-I01-after.svg)

Customers who have only a phone are excluded.
