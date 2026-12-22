[Extract](README.md) · [Catalogue](../../../../README.md)

# Extract value class

[`EXT-VALUE`](ext-value.yaml) (Class, Extract, composite, core)

Group attributes in a separate value class with an ownership path.

**Requirement** Every customer has both a first name and a last name.

**Applicability** The source class owns the fields and a new value type name is available.

**Original model**

![Original model](../../../../generated/examples/EXT-VALUE-before.svg)

### Valid — Requires a value object for each owner (`EXT-VALUE-V01`)

![Modified model](../../../../generated/examples/EXT-VALUE-V01-after.svg)

The two fields move together and every customer has one name object.

### Invalid — Makes a required value object optional (`EXT-VALUE-I01`)

![Modified model](../../../../generated/examples/EXT-VALUE-I01-after.svg)

A customer can now exist without either name.
