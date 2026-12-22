[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete literal

[`DEL-LIT`](del-lit.yaml) (Enumeration literal, Presence, atomic, core)

Remove one literal from the domain.

**Requirement** The genre list must include Horror. The designer chooses which additional genres to include.

**Applicability** The literal exists and remaining references are valid.

**Original model**

![Original model](../../../../generated/examples/DEL-LIT-before.svg)

### Valid — Removes an optional value (`DEL-LIT-V01`)

![Modified model](../../../../generated/examples/DEL-LIT-V01-after.svg)

Only an optional choice disappears.

### Invalid — Removes a required value (`DEL-LIT-I01`)

![Modified model](../../../../generated/examples/DEL-LIT-I01-after.svg)

A horror film can no longer be classified correctly.
