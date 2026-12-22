[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Decrease attribute minimum

[`MUL-ATTR-LOW-DOWN`](mul-attr-low-down.yaml) (Attribute, Multiplicity, atomic, core)

Lower the minimum number of values.

**Requirement** The directory must support contacts with two, three or four email addresses. Support for a single address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The current minimum is positive. The new minimum is nonnegative and smaller.

**Original model**

![Original model](../../../../generated/examples/MUL-ATTR-LOW-DOWN-before.svg)

### Valid — Admits an optional count (`MUL-ATTR-LOW-DOWN-V01`)

![Modified model](../../../../generated/examples/MUL-ATTR-LOW-DOWN-V01-after.svg)

The directory now accepts a single address. Every contact still has at least one address.

### Invalid — Admits a forbidden count (`MUL-ATTR-LOW-DOWN-I01`)

![Modified model](../../../../generated/examples/MUL-ATTR-LOW-DOWN-I01-after.svg)

A contact can now have no email address.
