# Reverse

[All families](coverage.md) / [Tree](../diagrams/reverse.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Reverse operations and variants](../diagrams/reverse.svg)

## Reverse navigation

[`REV-NAV`](../core/composite/binary-association/reverse/rev-nav.yaml) (Binary association, Reverse, composite, core)

Swap the navigability of two ends with opposite known settings.

**Requirement** A ticket must identify its passenger. The direction of the route link is unrestricted.

**Applicability** Exactly one end is navigable and both settings can be changed.

**Original model**

![Original model](examples/REV-NAV-before.svg)

### Valid — Reverses an unrestricted traversal (`REV-NAV-V01`)

![Modified model](examples/REV-NAV-V01-after.svg)

Reversing the route link leaves the required passenger lookup intact.

### Invalid — Reverses a required traversal (`REV-NAV-I01`)

![Modified model](examples/REV-NAV-I01-after.svg)

A ticket no longer leads to its passenger.

## Exchange participant roles

[`REV-ROLES`](../core/composite/binary-association/reverse/rev-roles.yaml) (Binary association, Reverse, composite, core)

Exchange the domain roles of two participants while retaining association identity.

**Requirement** Friendship between customers is mutual. Customers borrow from the bank, which lends to them.

**Applicability** Both role assignments remain type-correct and the links have identifiable participants.

**Original model**

![Original model](examples/REV-ROLES-before.svg)

### Valid — Swaps roles in a symmetric relationship (`REV-ROLES-V01`)

![Modified model](examples/REV-ROLES-V01-after.svg)

The same two people are still friends.

### Invalid — Swaps roles in an asymmetric relationship (`REV-ROLES-I01`)

![Modified model](examples/REV-ROLES-I01-after.svg)

The model now says the bank owes money to the customer.

## Reverse whole and part

[`REV-WHOLE`](../core/composite/binary-association/reverse/rev-whole.yaml) (Binary association, Reverse, composite, core)

Transfer the whole designation to the opposite end.

**Requirement** A device owns its serial plate. A shared grouping of devices can be read in either direction and carries no lifetime constraint.

**Applicability** Both opposite ends admit whole ownership and the new direction is well formed.

**Original model**

![Original model](examples/REV-WHOLE-before.svg)

### Valid — Preserves sharing without exclusive ownership (`REV-WHOLE-V01`)

![Modified model](examples/REV-WHOLE-V01-after.svg)

Neither participant acquires exclusive ownership.

### Invalid — Reverses required ownership (`REV-WHOLE-I01`)

![Modified model](examples/REV-WHOLE-I01-after.svg)

Removing the plate could now destroy the device.

## Reverse generalization

[`REV-GEN`](../core/composite/generalization/reverse/rev-gen.yaml) (Generalization, Reverse, composite, core)

Exchange the general and specific classifiers.

**Applicability** The reversed edge is acyclic and leaves inherited features well formed.

### Valid — Retains both required inheritance paths (`REV-GEN-V01`)

**Requirement** Both editor roles must inherit a name from User. The application designer chooses which role specializes the other.

| Original | Modified |
|---|---|
| ![Original model](examples/REV-GEN-before.svg) | ![Modified model](examples/REV-GEN-V01-after.svg) |

Both types still inherit the name directly from User.

### Invalid — Misclassifies instances of the former superclass (`REV-GEN-I01`)

**Requirement** Every savings account is an account. Checking accounts must be possible without being savings accounts.

| Original | Modified |
|---|---|
| ![Original model](examples/REV-GEN-I01-before.svg) | ![Modified model](examples/REV-GEN-I01-after.svg) |

Every checking account is now classified as a savings account.
