# Delete

[All families](coverage.md) / [Tree](../diagrams/delete.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Delete operations and variants](../diagrams/delete.svg)

## Delete class

[`DEL-CLS`](../core/atomic/class/presence/del-cls.yaml) (Class, Presence, atomic, core)

Remove a class and record all dependent removals.

**Requirement** Record every account and its single customer owner. The bank does not require draft reporting.

**Applicability** All incident references and lost members are accounted for.

**Original model**

![Original model](examples/DEL-CLS-before.svg)

### Valid — Removes an extra concept (`DEL-CLS-V01`)

![Modified model](examples/DEL-CLS-V01-after.svg)

Removing the unused draft leaves ownership intact.

### Invalid — Removes a required concept (`DEL-CLS-I01`)

![Modified model](examples/DEL-CLS-I01-after.svg)

The bank can no longer represent an account or its owner.

## Delete attribute

[`DEL-ATTR`](../core/atomic/attribute/presence/del-attr.yaml) (Attribute, Presence, atomic, core)

Remove a declared attribute.

**Requirement** Every customer must have a first and last name. The designer may omit email support.

**Applicability** A declared field exists and its uses can be resolved.

**Original model**

![Original model](examples/DEL-ATTR-before.svg)

### Valid — Removes extra information (`DEL-ATTR-V01`)

![Modified model](examples/DEL-ATTR-V01-after.svg)

Both required names remain available.

### Invalid — Loses a required value (`DEL-ATTR-I01`)

![Modified model](examples/DEL-ATTR-I01-after.svg)

An email address cannot establish the customer’s last name.

## Delete association

[`DEL-ASSOC`](../core/atomic/binary-association/presence/del-assoc.yaml) (Binary association, Presence, atomic, core)

Remove a binary association including both ends.

**Requirement** Record each student’s single school. The designer may omit the list of schools the student follows.

**Applicability** The association and its ends are identified independently of parallel links.

**Original model**

![Original model](examples/DEL-ASSOC-before.svg)

### Valid — Removes an extra relationship (`DEL-ASSOC-V01`)

![Modified model](examples/DEL-ASSOC-V01-after.svg)

The attendance link still identifies exactly one school.

### Invalid — Loses a required relationship (`DEL-ASSOC-I01`)

![Modified model](examples/DEL-ASSOC-I01-after.svg)

Following a school gives no evidence that the student attends it.

## Delete association name

[`DEL-NAME`](../core/atomic/binary-association/name/del-name.yaml) (Binary association, Name, atomic, core)

Delete the name while retaining the association.

**Requirement** Each flight has one departure airport and one arrival airport. The other link identifies arrival when departure is known.

**Applicability** The relationship has a label and remains structurally well formed without it.

### Valid — Keeps parallel relationships distinguishable (`DEL-NAME-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-NAME-V01-before.svg) | ![Modified model](examples/DEL-NAME-V01-after.svg) |

The role identifies which airport the flight leaves.

### Invalid — Makes parallel relationships indistinguishable (`DEL-NAME-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-NAME-before.svg) | ![Modified model](examples/DEL-NAME-I01-after.svg) |

After the last distinguishing name is removed, the two ends cannot be told apart.

## Delete role name

[`DEL-ROLE`](../core/atomic/association-end/role-name/del-role.yaml) (Association end, Role name, atomic, core)

Delete the role name while retaining the end.

**Requirement** A family record distinguishes a parent from a child.

**Applicability** The end has a name and the link remains structurally well formed without it.

### Valid — Keeps participant roles distinguishable (`DEL-ROLE-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-ROLE-V01-before.svg) | ![Modified model](examples/DEL-ROLE-V01-after.svg) |

Read isParentOf in the direction of the triangle. The first person is still the parent.

### Invalid — Makes participant roles indistinguishable (`DEL-ROLE-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-ROLE-before.svg) | ![Modified model](examples/DEL-ROLE-I01-after.svg) |

With equal bounds and no other labels, either person could be the parent.

## Delete association class

[`DEL-ACL`](../core/atomic/association-class/presence/del-acl.yaml) (Association class, Presence, atomic, core)

Remove the association class including its link.

**Requirement** Record the hours for each teacher–school assignment. The school leaves bookmark support to the designer.

**Applicability** The link and its features can be removed together.

**Original model**

![Original model](examples/DEL-ACL-before.svg)

### Valid — Removes an extra relationship (`DEL-ACL-V01`)

![Modified model](examples/DEL-ACL-V01-after.svg)

The assignment and its hours remain available.

### Invalid — Loses required link attributes (`DEL-ACL-I01`)

![Modified model](examples/DEL-ACL-I01-after.svg)

There is no longer a place for hours per teacher and school.

## Delete generalization

[`DEL-GEN`](../core/atomic/generalization/presence/del-gen.yaml) (Generalization, Presence, atomic, core)

Remove one subtype edge.

**Requirement** Students are people and inherit a name from Person.

**Applicability** Removing the edge leaves references and specialization sets well formed.

### Valid — Retains an alternative inheritance path (`DEL-GEN-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-GEN-V01-before.svg) | ![Modified model](examples/DEL-GEN-V01-after.svg) |

The name still reaches Student through Learner.

### Invalid — Loses required inheritance (`DEL-GEN-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-GEN-before.svg) | ![Modified model](examples/DEL-GEN-I01-after.svg) |

A student loses the inherited name.

## Delete enumeration

[`DEL-ENUM`](../core/atomic/enumeration/presence/del-enum.yaml) (Enumeration, Presence, atomic, core)

Remove an enumeration and account for all typed uses.

**Requirement** An exchange must publish its supported currency codes. The exchange leaves the choice of whether to publish print formats to the designer.

**Applicability** No unresolved typed uses or literal references will remain.

**Original model**

![Original model](examples/DEL-ENUM-before.svg)

### Valid — Removes an optional value domain (`DEL-ENUM-V01`)

![Modified model](examples/DEL-ENUM-V01-after.svg)

No currency information is lost.

### Invalid — Removes a required value domain (`DEL-ENUM-I01`)

![Modified model](examples/DEL-ENUM-I01-after.svg)

The exchange no longer publishes a currency domain.

## Delete literal

[`DEL-LIT`](../core/atomic/enumeration-literal/presence/del-lit.yaml) (Enumeration literal, Presence, atomic, core)

Remove one literal from the domain.

**Requirement** The genre list must include Horror. The designer chooses which additional genres to include.

**Applicability** The literal exists and remaining references are valid.

**Original model**

![Original model](examples/DEL-LIT-before.svg)

### Valid — Removes an optional value (`DEL-LIT-V01`)

![Modified model](examples/DEL-LIT-V01-after.svg)

Only an optional choice disappears.

### Invalid — Removes a required value (`DEL-LIT-I01`)

![Modified model](examples/DEL-LIT-I01-after.svg)

A horror film can no longer be classified correctly.

## Remove generalization from set

[`DEL-MEMBER`](../extended/atomic/generalization-set/membership/del-member.yaml) (Generalization set, Membership, atomic, extended)

Exclude a generalization from a set but retain the edge.

**Requirement** A savings account cannot also be a checking account.

**Applicability** The set can retain its other members.

### Valid — Keeps mutually exclusive subtypes disjoint (`DEL-MEMBER-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-MEMBER-V01-before.svg) | ![Modified model](examples/DEL-MEMBER-V01-after.svg) |

The separate rule still prevents overlap.

### Invalid — Allows a forbidden subtype overlap (`DEL-MEMBER-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-MEMBER-before.svg) | ![Modified model](examples/DEL-MEMBER-I01-after.svg) |

Savings is no longer subject to the exclusion.

## Delete generalization set

[`DEL-SET`](../extended/atomic/generalization-set/presence/del-set.yaml) (Generalization set, Presence, atomic, extended)

Dissolve a set while retaining its subtype edges.

**Requirement** An account cannot be both savings and checking.

**Applicability** The set exists and the subtype edges will remain.

### Valid — Keeps mutually exclusive subtypes disjoint (`DEL-SET-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-SET-V01-before.svg) | ![Modified model](examples/DEL-SET-V01-after.svg) |

The rule still excludes dual membership.

### Invalid — Allows a forbidden subtype overlap (`DEL-SET-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-SET-before.svg) | ![Modified model](examples/DEL-SET-I01-after.svg) |

Both types can now apply to a single account.

## Delete set name

[`DEL-SET-NAME`](../extended/atomic/generalization-set/name/del-set-name.yaml) (Generalization set, Name, atomic, extended)

Clear the name while retaining the set.

**Requirement** Every account is either savings or checking, never both.

**Applicability** The specialization set has an optional identifier.

**Original model**

![Original model](examples/DEL-SET-NAME-before.svg)

### Valid — Preserves the classification rules (`DEL-SET-NAME-V01`)

![Modified model](examples/DEL-SET-NAME-V01-after.svg)

Only the name changes. The set still requires exactly one account type.

**Invalid — N/A.** Changing the set name alone cannot change which accounts belong to the set.

## Delete invariant

[`DEL-INV`](../extended/atomic/invariant/presence/del-inv.yaml) (Invariant, Presence, atomic, extended)

Remove an invariant from its context.

**Requirement** No customer may have more than five accounts.

**Applicability** An explicit invariant already constrains that context.

### Valid — Removes a redundant restriction (`DEL-INV-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-INV-V01-before.svg) | ![Modified model](examples/DEL-INV-V01-after.svg) |

The association still blocks a sixth account.

### Invalid — Loses a required restriction (`DEL-INV-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/DEL-INV-before.svg) | ![Modified model](examples/DEL-INV-I01-after.svg) |

A customer can now own six accounts.

## Delete invariant name

[`DEL-INV-NAME`](../extended/atomic/invariant/name/del-inv-name.yaml) (Invariant, Name, atomic, extended)

Clear the name while retaining the predicate.

**Requirement** Each customer owns at most five accounts.

**Applicability** The invariant has an optional identifier.

**Original model**

![Original model](examples/DEL-INV-NAME-before.svg)

### Valid — Preserves the predicate (`DEL-INV-NAME-V01`)

![Modified model](examples/DEL-INV-NAME-V01-after.svg)

The rule still limits each customer to five accounts.

**Invalid — N/A.** The identifier is administrative. A structural violation requires a change to the rule itself.
