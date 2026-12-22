[Reverse](README.md) · [Catalogue](../../../../README.md)

# Exchange participant roles

[`REV-ROLES`](rev-roles.yaml) (Binary association, Reverse, composite, core)

Exchange the domain roles of two participants while retaining association identity.

**Requirement** Friendship between customers is mutual. Customers borrow from the bank, which lends to them.

**Applicability** Both role assignments remain type-correct and the links have identifiable participants.

**Original model**

![Original model](../../../../generated/examples/REV-ROLES-before.svg)

### Valid — Swaps roles in a symmetric relationship (`REV-ROLES-V01`)

![Modified model](../../../../generated/examples/REV-ROLES-V01-after.svg)

The same two people are still friends.

### Invalid — Swaps roles in an asymmetric relationship (`REV-ROLES-I01`)

![Modified model](../../../../generated/examples/REV-ROLES-I01-after.svg)

The model now says the bank owes money to the customer.
