# Rename

[All families](coverage.md) / [Tree](../diagrams/rename.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Rename operations and variants](../diagrams/rename.svg)

## Rename class

[`REN-CLS`](../core/atomic/class/name/ren-cls.yaml) (Class, Name, atomic, core)

Give an existing class a new name. Update every reference to it without changing its attributes or relationships.

**Requirement** A bank manages any number of customers.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-CLS-before.svg)

### Valid — Names the same concept (`REN-CLS-V01`)

![Modified model](examples/REN-CLS-V01-after.svg)

The bank uses client and customer for the same people. Every customer is still represented.

### Invalid — Names a different concept (`REN-CLS-I01`)

![Modified model](examples/REN-CLS-I01-after.svg)

A supplier provides goods or services. The bank has lost its only way to represent customers.

## Rename attribute

[`REN-ATTR`](../core/atomic/attribute/name/ren-attr.yaml) (Attribute, Name, atomic, core)

Rename an attribute within its owner.

**Requirement** Every account records its current balance. In the bank’s glossary, “balance” and “accountBalance” refer to the current amount. “initialBalance” refers to the opening amount.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-ATTR-before.svg)

### Valid — Names the same property (`REN-ATTR-V01`)

![Modified model](examples/REN-ATTR-V01-after.svg)

After a deposit, accountBalance still gives the amount currently in the account.

### Invalid — Names a different property (`REN-ATTR-I01`)

![Modified model](examples/REN-ATTR-I01-after.svg)

Two accounts open with 100 each. Only one receives a deposit of 20. Both record 100 as initialBalance, so the model cannot distinguish their current balances of 100 and 120.

## Rename association

[`REN-ASSOC`](../core/atomic/binary-association/name/ren-assoc.yaml) (Binary association, Name, atomic, core)

Rename the whole association.

**Requirement** Each account has exactly one customer as its owner. The Customer–Account link records ownership.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-ASSOC-before.svg)

### Valid — Names the same relationship (`REN-ASSOC-V01`)

![Modified model](examples/REN-ASSOC-V01-after.svg)

An account holder is its owner in this bank.

### Invalid — Names a different relationship (`REN-ASSOC-I01`)

![Modified model](examples/REN-ASSOC-I01-after.svg)

An auditor can inspect an account without owning it.

## Rename role

[`REN-ROLE`](../core/atomic/association-end/role-name/ren-role.yaml) (Association end, Role name, atomic, core)

Rename the role at one identified end.

**Requirement** Each game area has one enemy designated as its boss.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-ROLE-before.svg)

### Valid — Names the same participant role (`REN-ROLE-V01`)

![Modified model](examples/REN-ROLE-V01-after.svg)

The role still identifies the boss of the area.

### Invalid — Names a different participant role (`REN-ROLE-I01`)

![Modified model](examples/REN-ROLE-I01-after.svg)

The first enemy encountered may be different from the boss.

## Rename association class

[`REN-ACL`](../core/atomic/association-class/name/ren-acl.yaml) (Association class, Name, atomic, core)

Change the name shared by the association and its class, updating all references.

**Requirement** The school records the hours each teacher is assigned to teach there.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-ACL-before.svg)

### Valid — Names the same kind of link (`REN-ACL-V01`)

![Modified model](examples/REN-ACL-V01-after.svg)

Hours still belong to a teaching assignment.

### Invalid — Names a different kind of link (`REN-ACL-I01`)

![Modified model](examples/REN-ACL-I01-after.svg)

Applying for a job does not mean the teacher has been assigned hours.

## Rename enumeration

[`REN-ENUM`](../core/atomic/enumeration/name/ren-enum.yaml) (Enumeration, Name, atomic, core)

Rename the enumeration and update its type references.

**Requirement** Each film has a genre.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-ENUM-before.svg)

### Valid — Names the same value domain (`REN-ENUM-V01`)

![Modified model](examples/REN-ENUM-V01-after.svg)

The type still classifies films.

### Invalid — Names a different value domain (`REN-ENUM-I01`)

![Modified model](examples/REN-ENUM-I01-after.svg)

What a viewer likes is a different fact from the genre of a film.

## Rename literal

[`REN-LIT`](../core/atomic/enumeration-literal/name/ren-lit.yaml) (Enumeration literal, Name, atomic, core)

Rename one literal and update references within its domain.

**Requirement** Horror must be available as a film genre.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-LIT-before.svg)

### Valid — Names the same value (`REN-LIT-V01`)

![Modified model](examples/REN-LIT-V01-after.svg)

Both names refer to the same category.

### Invalid — Names a different value (`REN-LIT-I01`)

![Modified model](examples/REN-LIT-I01-after.svg)

Horror can no longer be selected.

## Rename generalization set

[`REN-SET`](../extended/atomic/generalization-set/name/ren-set.yaml) (Generalization set, Name, atomic, extended)

Rename a named generalization set.

**Requirement** Each account is either a savings account or a checking account, never both.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-SET-before.svg)

### Valid — Preserves the classification rules (`REN-SET-V01`)

![Modified model](examples/REN-SET-V01-after.svg)

The set still covers both types and excludes overlap.

**Invalid — N/A.** A pure identifier change cannot falsify a structural requirement under this policy.

## Rename invariant

[`REN-INV`](../extended/atomic/invariant/name/ren-inv.yaml) (Invariant, Name, atomic, extended)

Rename a named invariant without editing its predicate.

**Requirement** A customer can own at most five accounts.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](examples/REN-INV-before.svg)

### Valid — Preserves the predicate (`REN-INV-V01`)

![Modified model](examples/REN-INV-V01-after.svg)

Only the rule’s name changes. The limit stays at five.

**Invalid — N/A.** Changing the predicate would be CON-EDIT. An identifier change alone has no violating case here.
