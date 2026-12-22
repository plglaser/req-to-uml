[Context](README.md) · [Catalogue](../../../../README.md)

# Move invariant

[`MOV-INV`](mov-inv.yaml) (Invariant, Context, atomic, extended)

Change the context of a predicate that remains well typed.

**Requirement** Every account must have a nonnegative balance.

**Applicability** The predicate type-checks in both contexts.

### Valid — Covers the same instances (`MOV-INV-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/MOV-INV-V01-before.svg) | ![Modified model](../../../../generated/examples/MOV-INV-V01-after.svg) |

Account is abstract and Savings is its only concrete subtype. The rule still covers every account.

### Invalid — Exempts instances subject to the rule (`MOV-INV-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/MOV-INV-before.svg) | ![Modified model](../../../../generated/examples/MOV-INV-I01-after.svg) |

A checking account could now have a negative balance.
