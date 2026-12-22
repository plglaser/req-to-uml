[Presence](README.md) · [Catalogue](../../../../README.md)

# Add literal

[`ADD-LIT`](add-lit.yaml) (Enumeration literal, Presence, atomic, core)

Introduce a distinct literal in an enumeration.

**Requirement** The system may support more genres, but a review is either open or closed.

**Applicability** The enumeration admits a distinct new literal.

**Original model**

![Original model](../../../../generated/examples/ADD-LIT-before.svg)

### Valid — Extends an open value domain (`ADD-LIT-V01`)

![Modified model](../../../../generated/examples/ADD-LIT-V01-after.svg)

The genre list is open to additional choices.

### Invalid — Extends a closed value domain (`ADD-LIT-I01`)

![Modified model](../../../../generated/examples/ADD-LIT-I01-after.svg)

Pending introduces a third state where exactly two are allowed.
