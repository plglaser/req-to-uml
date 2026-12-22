[Abstractness](README.md) · [Catalogue](../../../../README.md)

# Make class abstract

[`ABS-ABSTRACT`](abs-abstract.yaml) (Class, Abstractness, atomic, core)

Prohibit direct instantiation of a concrete class.

**Requirement** The bank must support both savings and checking accounts. It need not offer other accounts.

**Applicability** The target is concrete and has no incompatible references.

**Original model**

![Original model](../../../../generated/examples/ABS-ABSTRACT-before.svg)

### Valid — Keeps all required types instantiable (`ABS-ABSTRACT-V01`)

![Modified model](../../../../generated/examples/ABS-ABSTRACT-V01-after.svg)

Savings and checking accounts both remain instantiable.

### Invalid — Prevents instantiation of a required type (`ABS-ABSTRACT-I01`)

![Modified model](../../../../generated/examples/ABS-ABSTRACT-I01-after.svg)

Savings is abstract and has no subclasses. The bank cannot create a savings account.
