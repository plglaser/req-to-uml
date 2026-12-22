[Type](README.md) · [Catalogue](../../../../README.md)

# Change attribute type

[`TYP-ATTR`](typ-attr.yaml) (Attribute, Type, atomic, core)

Substitute the declared value type of one attribute.

**Requirement** Every account has a current balance of type double.

**Applicability** The replacement type is defined and all dependent expressions remain well typed.

**Original model**

![Original model](../../../../generated/examples/TYP-ATTR-before.svg)

### Valid — Uses an alias for the same type (`TYP-ATTR-V01`)

![Modified model](../../../../generated/examples/TYP-ATTR-V01-after.svg)

The modeling policy treats Double and double as the same numeric type.

### Invalid — Excludes required values (`TYP-ATTR-I01`)

![Modified model](../../../../generated/examples/TYP-ATTR-I01-after.svg)

A truth value cannot represent balances such as 12.50 or 42.00.
