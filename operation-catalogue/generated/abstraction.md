# Change abstraction

[All families](coverage.md) / [Tree](../diagrams/abstraction.svg) / [YAML files](../operations/abstraction/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Change abstraction operations and variants](../diagrams/abstraction.svg)

## Make class abstract

[`ABS-ABSTRACT`](../operations/abstraction/abstract.yaml) (Class, atomic, core)

Prohibit direct instantiation of a concrete class.

**Requirement** Every account is either savings or checking. Both kinds must be available.

**Applicability** The target is concrete and has no incompatible references.

**Original model**

![Original model](examples/ABS-ABSTRACT-before.svg)

### Valid — Keeps all required types instantiable (`ABS-ABSTRACT-V01`)

![Modified model](examples/ABS-ABSTRACT-V01-after.svg)

Every permitted account still has a concrete type.

### Invalid — Prevents instantiation of a required type (`ABS-ABSTRACT-I01`)

![Modified model](examples/ABS-ABSTRACT-I01-after.svg)

Savings is abstract and has no subclasses. The bank cannot create a savings account.

## Make class concrete

[`ABS-CONCRETE`](../operations/abstraction/concrete.yaml) (Class, atomic, core)

Permit direct instantiation of an abstract class.

**Requirement** Every account must belong to one of the two declared account types.

**Applicability** The target is abstract and all mandatory features can be realized.

### Valid — Keeps subtype membership mandatory (`ABS-CONCRETE-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/ABS-CONCRETE-V01-before.svg) | ![Modified model](examples/ABS-CONCRETE-V01-after.svg) |

The separate coverage rule still requires every account to have a subtype.

### Invalid — Allows instances without a required subtype (`ABS-CONCRETE-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/ABS-CONCRETE-before.svg) | ![Modified model](examples/ABS-CONCRETE-I01-after.svg) |

An account can now exist without either type.
