[Name](README.md) · [Catalogue](../../../../README.md)

# Rename literal

[`REN-LIT`](ren-lit.yaml) (Enumeration literal, Name, atomic, core)

Rename one literal and update references within its domain.

**Requirement** Horror must be available as a film genre.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-LIT-before.svg)

### Valid — Names the same value (`REN-LIT-V01`)

![Modified model](../../../../generated/examples/REN-LIT-V01-after.svg)

Both names refer to the same category.

### Invalid — Names a different value (`REN-LIT-I01`)

![Modified model](../../../../generated/examples/REN-LIT-I01-after.svg)

Horror can no longer be selected.
