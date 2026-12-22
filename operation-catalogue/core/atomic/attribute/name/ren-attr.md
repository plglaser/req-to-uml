[Name](README.md) · [Catalogue](../../../../README.md)

# Rename attribute

[`REN-ATTR`](ren-attr.yaml) (Attribute, Name, atomic, core)

Rename an attribute within its owner.

**Requirement** Every account records its current balance. In the bank’s glossary, “balance” and “accountBalance” refer to the current amount. “initialBalance” refers to the opening amount.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-ATTR-before.svg)

### Valid — Names the same property (`REN-ATTR-V01`)

![Modified model](../../../../generated/examples/REN-ATTR-V01-after.svg)

After a deposit, accountBalance still gives the amount currently in the account.

### Invalid — Names a different property (`REN-ATTR-I01`)

![Modified model](../../../../generated/examples/REN-ATTR-I01-after.svg)

Two accounts open with 100 each. Only one receives a deposit of 20. Both record 100 as initialBalance, so the model cannot distinguish their current balances of 100 and 120.
