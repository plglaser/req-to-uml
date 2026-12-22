[Extract](README.md) · [Catalogue](../../../../README.md)

# Insert intermediate class

[`EXT-MIDDLE`](ext-middle.yaml) (Generalization, Extract, composite, core)

Insert an intermediate superclass into a hierarchy.

**Requirement** Every account is either a savings or a checking account.

**Applicability** An existing inheritance path can be subdivided.

**Original model**

![Original model](../../../../generated/examples/EXT-MIDDLE-before.svg)

### Valid — Prevents direct instances of the new class (`EXT-MIDDLE-V01`)

![Modified model](../../../../generated/examples/EXT-MIDDLE-V01-after.svg)

No one can create a deposit account without a concrete subtype.

### Invalid — Allows direct instances of the new class (`EXT-MIDDLE-I01`)

![Modified model](../../../../generated/examples/EXT-MIDDLE-I01-after.svg)

A direct instance of DepositAccount would be neither savings nor checking.
