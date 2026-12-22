[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete invariant

[`DEL-INV`](del-inv.yaml) (Invariant, Presence, atomic, extended)

Remove an invariant from its context.

**Requirement** No customer may have more than five accounts.

**Applicability** An explicit invariant already constrains that context.

### Valid — Removes a redundant restriction (`DEL-INV-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-INV-V01-before.svg) | ![Modified model](../../../../generated/examples/DEL-INV-V01-after.svg) |

The association still blocks a sixth account.

### Invalid — Loses a required restriction (`DEL-INV-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-INV-before.svg) | ![Modified model](../../../../generated/examples/DEL-INV-I01-after.svg) |

A customer can now own six accounts.
