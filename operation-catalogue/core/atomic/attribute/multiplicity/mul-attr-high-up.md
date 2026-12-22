[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Increase attribute maximum

[`MUL-ATTR-HIGH-UP`](mul-attr-high-up.yaml) (Attribute, Multiplicity, atomic, core)

Raise the maximum number of values or make it unlimited.

**Requirement** The directory must support contacts with one, two or three email addresses. Support for a fourth address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The current maximum is finite. The new maximum is larger or unlimited.

**Original model**

![Original model](../../../../generated/examples/MUL-ATTR-HIGH-UP-before.svg)

### Valid — Admits an optional count (`MUL-ATTR-HIGH-UP-V01`)

![Modified model](../../../../generated/examples/MUL-ATTR-HIGH-UP-V01-after.svg)

The directory now accepts a fourth address and still rejects a fifth.

### Invalid — Admits a forbidden count (`MUL-ATTR-HIGH-UP-I01`)

![Modified model](../../../../generated/examples/MUL-ATTR-HIGH-UP-I01-after.svg)

A contact can now have five addresses, exceeding the limit of four.
