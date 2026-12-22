[Merge](README.md) · [Catalogue](../../../../README.md)

# Merge invariants

[`MRG-INV`](mrg-inv.yaml) (Invariant, Merge, composite, extended)

Combine multiple obligations into a single predicate.

**Requirement** Each customer owns between one and five accounts.

**Applicability** The obligations have a common context.

**Original model**

![Original model](../../../../generated/examples/MRG-INV-before.svg)

### Valid — Requires all original conditions (`MRG-INV-V01`)

![Modified model](../../../../generated/examples/MRG-INV-V01-after.svg)

Both bounds must still hold.

### Invalid — Accepts any one of the original conditions (`MRG-INV-I01`)

![Modified model](../../../../generated/examples/MRG-INV-I01-after.svg)

Six accounts satisfy the first condition and pass the combined rule.
