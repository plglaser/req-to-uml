[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Increase attribute minimum

[`MUL-ATTR-LOW-UP`](mul-attr-low-up.yaml) (Attribute, Multiplicity, atomic, core)

Raise the minimum number of values.

**Requirement** The directory must support contacts with two, three or four email addresses. Support for a single address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The new minimum exceeds the current minimum and does not exceed the maximum.

**Original model**

![Original model](../../../../generated/examples/MUL-ATTR-LOW-UP-before.svg)

### Valid — Excludes only an optional count (`MUL-ATTR-LOW-UP-V01`)

![Modified model](../../../../generated/examples/MUL-ATTR-LOW-UP-V01-after.svg)

Only contacts with a single address are excluded. The directory still accepts two, three and four addresses.

### Invalid — Excludes a required count (`MUL-ATTR-LOW-UP-I01`)

![Modified model](../../../../generated/examples/MUL-ATTR-LOW-UP-I01-after.svg)

The new minimum rejects a contact with two addresses, which the directory must support.
