[Merge](README.md) · [Catalogue](../../../../README.md)

# Merge enumerations

[`MRG-ENUM`](mrg-enum.yaml) (Enumeration, Merge, composite, core)

Unify value domains and update typed uses.

**Requirement** An order is either paid or unpaid and independently either sent or pending. All four combinations must be possible.

**Applicability** All typed uses can reference the combined domain.

**Original model**

![Original model](../../../../generated/examples/MRG-ENUM-before.svg)

### Valid — Represents all combinations (`MRG-ENUM-V01`)

![Modified model](../../../../generated/examples/MRG-ENUM-V01-after.svg)

Each status encodes one payment and one delivery state.

### Invalid — Loses a required combination (`MRG-ENUM-I01`)

![Modified model](../../../../generated/examples/MRG-ENUM-I01-after.svg)

An order sent before payment cannot be recorded.
