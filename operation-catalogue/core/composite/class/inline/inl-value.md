[Inline](README.md) · [Catalogue](../../../../README.md)

# Inline value class

[`INL-VALUE`](inl-value.yaml) (Class, Inline, composite, core)

Absorb a value object into its owner.

**Applicability** The owner can receive the value fields without a naming conflict.

### Valid — Preserves values owned by one instance (`INL-VALUE-V01`)

**Requirement** Store a private street and city for each customer. Address records have no separate identity.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/INL-VALUE-before.svg) | ![Modified model](../../../../generated/examples/INL-VALUE-V01-after.svg) |

With one exclusive address per customer there is no shared identity to preserve.

### Invalid — Loses shared object identity (`INL-VALUE-I01`)

**Requirement** Every customer has an address. Customers may share one address record and must see changes to that record together.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/INL-VALUE-I01-before.svg) | ![Modified model](../../../../generated/examples/INL-VALUE-I01-after.svg) |

Updating one copy no longer updates the shared address.
