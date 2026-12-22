[Extract](README.md) · [Catalogue](../../../../README.md)

# Extract superclass

[`EXT-SUPER`](ext-super.yaml) (Class, Extract, composite, core)

Factor shared features into a new superclass.

**Requirement** Students and teachers must have names. Teachers must have a staff number. Students can enroll without one.

**Applicability** The proposed parent can be inserted without cycles or duplicate inherited features.

**Original model**

![Original model](../../../../generated/examples/EXT-SUPER-before.svg)

### Valid — Generalizes only shared attributes (`EXT-SUPER-V01`)

![Modified model](../../../../generated/examples/EXT-SUPER-V01-after.svg)

Both classes inherit name from Person. Only Teacher requires a staff number.

### Invalid — Extends a requirement to other subtypes (`EXT-SUPER-I01`)

![Modified model](../../../../generated/examples/EXT-SUPER-I01-after.svg)

Student now inherits the mandatory staffNumber field. A student without one cannot enroll.
