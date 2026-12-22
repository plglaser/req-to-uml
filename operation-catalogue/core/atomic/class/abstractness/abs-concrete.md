[Abstractness](README.md) · [Catalogue](../../../../README.md)

# Make class concrete

[`ABS-CONCRETE`](abs-concrete.yaml) (Class, Abstractness, atomic, core)

Permit direct instantiation of an abstract class.

**Applicability** The target is abstract and all mandatory features can be realized.

**Original model**

![Original model](../../../../generated/examples/ABS-CONCRETE-before.svg)

### Valid — Permits a general account (`ABS-CONCRETE-V01`)

**Requirement** The bank must support savings and checking accounts and may also offer general accounts.

![Modified model](../../../../generated/examples/ABS-CONCRETE-V01-after.svg)

Both required account types remain available.

### Invalid — Allows instances without a required subtype (`ABS-CONCRETE-I01`)

**Requirement** Every account must belong to one of the two declared account types.

![Modified model](../../../../generated/examples/ABS-CONCRETE-I01-after.svg)

An account can now exist without either type.
