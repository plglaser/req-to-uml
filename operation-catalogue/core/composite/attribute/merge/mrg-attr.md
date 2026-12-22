[Merge](README.md) · [Catalogue](../../../../README.md)

# Merge attributes

[`MRG-ATTR`](mrg-attr.yaml) (Attribute, Merge, composite, core)

Combine properties into a single encoding.

**Requirement** Every visit has a date and a time of day. Preserve both to the minute.

**Applicability** The source values admit a common representation.

**Original model**

![Original model](../../../../generated/examples/MRG-ATTR-before.svg)

### Valid — Preserves both components (`MRG-ATTR-V01`)

![Modified model](../../../../generated/examples/MRG-ATTR-V01-after.svg)

The timestamp contains both the date and the time of day.

### Invalid — Loses one component (`MRG-ATTR-I01`)

![Modified model](../../../../generated/examples/MRG-ATTR-I01-after.svg)

Visits at noon and midnight on the same day become indistinguishable.
