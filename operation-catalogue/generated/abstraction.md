# Change abstraction

[All families](coverage.md) / [Tree](../diagrams/abstraction.svg) / [YAML files](../operations/abstraction/)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Change abstraction operations and variants](../diagrams/abstraction.svg)

## Make class abstract

[`ABS-ABSTRACT`](../operations/abstraction/abstract.yaml) (Class, Abstractness, atomic, core)

Prohibit direct instantiation of a concrete class.

**Requirement** The bank must support both savings and checking accounts. It need not offer other accounts.

**Applicability** The target is concrete and has no incompatible references.

**Original model**

![Original model](examples/ABS-ABSTRACT-before.svg)

### Valid — Keeps all required types instantiable (`ABS-ABSTRACT-V01`)

![Modified model](examples/ABS-ABSTRACT-V01-after.svg)

Savings and checking accounts both remain instantiable.

### Invalid — Prevents instantiation of a required type (`ABS-ABSTRACT-I01`)

![Modified model](examples/ABS-ABSTRACT-I01-after.svg)

Savings is abstract and has no subclasses. The bank cannot create a savings account.

## Make class concrete

[`ABS-CONCRETE`](../operations/abstraction/concrete.yaml) (Class, Abstractness, atomic, core)

Permit direct instantiation of an abstract class.

**Applicability** The target is abstract and all mandatory features can be realized.

**Original model**

![Original model](examples/ABS-CONCRETE-before.svg)

### Valid — Permits a general account (`ABS-CONCRETE-V01`)

**Requirement** The bank must support savings and checking accounts and may also offer general accounts.

![Modified model](examples/ABS-CONCRETE-V01-after.svg)

Both required account types remain available.

### Invalid — Allows instances without a required subtype (`ABS-CONCRETE-I01`)

**Requirement** Every account must belong to one of the two declared account types.

![Modified model](examples/ABS-CONCRETE-I01-after.svg)

An account can now exist without either type.
