[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Decrease attribute maximum

[`MUL-ATTR-HIGH-DOWN`](mul-attr-high-down.yaml) (Attribute, Multiplicity, atomic, core)

Lower the maximum number of values.

**Requirement** The directory must support contacts with one, two or three email addresses. Support for a fourth address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The new maximum is smaller than the current maximum and at least as large as the minimum.

**Original model**

![Original model](../../../../generated/examples/MUL-ATTR-HIGH-DOWN-before.svg)

### Valid — Excludes only an optional count (`MUL-ATTR-HIGH-DOWN-V01`)

![Modified model](../../../../generated/examples/MUL-ATTR-HIGH-DOWN-V01-after.svg)

Only the optional fourth address is lost. A contact can still have one, two or three addresses.

### Invalid — Excludes a required count (`MUL-ATTR-HIGH-DOWN-I01`)

![Modified model](../../../../generated/examples/MUL-ATTR-HIGH-DOWN-I01-after.svg)

The new maximum rejects a contact with three addresses, which the directory must support.
