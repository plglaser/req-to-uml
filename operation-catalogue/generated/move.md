# Move

[All families](coverage.md) / [Tree](../diagrams/move.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Move operations and variants](../diagrams/move.svg)

## Move attribute

[`MOV-ATTR`](../core/atomic/attribute/owner/mov-attr.yaml) (Attribute, Owner, atomic, core)

Change the owner of an attribute while retaining its name and type.

**Requirement** Every account has a current balance.

**Applicability** Both owners exist and the destination has no feature conflict.

**Original model**

![Original model](examples/MOV-ATTR-before.svg)

### Valid — Retains a value for every instance (`MOV-ATTR-V01`)

![Modified model](examples/MOV-ATTR-V01-after.svg)

Every account has exactly one private details record, so its balance remains available.

### Invalid — Limits the value to a subset of instances (`MOV-ATTR-I01`)

![Modified model](examples/MOV-ATTR-I01-after.svg)

Checking accounts lose their balance.

## Move literal

[`MOV-LIT`](../core/atomic/enumeration-literal/owner/mov-lit.yaml) (Enumeration literal, Owner, atomic, core)

Transfer a literal between enumeration domains.

**Requirement** A traffic signal must support red. The designer may omit support for amber.

**Applicability** The source owns the literal and the destination admits it without collision.

**Original model**

![Original model](examples/MOV-LIT-before.svg)

### Valid — Transfers an optional value (`MOV-LIT-V01`)

![Modified model](examples/MOV-LIT-V01-after.svg)

Red remains available to traffic signals.

### Invalid — Transfers a required value (`MOV-LIT-I01`)

![Modified model](examples/MOV-LIT-I01-after.svg)

A warning may be red but a traffic signal no longer can.

## Move invariant

[`MOV-INV`](../extended/atomic/invariant/context/mov-inv.yaml) (Invariant, Context, atomic, extended)

Change the context of a predicate that remains well typed.

**Requirement** Every account must have a nonnegative balance.

**Applicability** The predicate type-checks in both contexts.

### Valid — Covers the same instances (`MOV-INV-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/MOV-INV-V01-before.svg) | ![Modified model](examples/MOV-INV-V01-after.svg) |

Account is abstract and Savings is its only concrete subtype. The rule still covers every account.

### Invalid — Exempts instances subject to the rule (`MOV-INV-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/MOV-INV-before.svg) | ![Modified model](examples/MOV-INV-I01-after.svg) |

A checking account could now have a negative balance.
