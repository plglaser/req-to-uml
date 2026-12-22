# Add

[All families](coverage.md) / [Tree](../diagrams/add.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Add operations and variants](../diagrams/add.svg)

## Add class

[`ADD-CLS`](../core/atomic/class/presence/add-cls.yaml) (Class, Presence, atomic, core)

Introduce a distinct class with a name that is available in the model.

**Requirement** The billing schema must include invoices and must exclude biometric profiles. The designer may include receipts.

**Applicability** A fresh classifier name is available.

**Original model**

![Original model](examples/ADD-CLS-before.svg)

### Valid — Introduces an optional concept (`ADD-CLS-V01`)

![Modified model](examples/ADD-CLS-V01-after.svg)

Receipts are permitted and no invoice is required to have one.

### Invalid — Introduces a forbidden concept (`ADD-CLS-I01`)

![Modified model](examples/ADD-CLS-I01-after.svg)

Even an unused profile class violates the explicit ban.

## Add attribute

[`ADD-ATTR`](../core/atomic/attribute/presence/add-attr.yaml) (Attribute, Presence, atomic, core)

Declare a new attribute on a class and specify its type and multiplicity.

**Requirement** Registration requires only a first and last name. The bank allows designers to include a middle name field and forbids collecting dates of birth.

**Applicability** An owner exists and the new property is distinct.

**Original model**

![Original model](examples/ADD-ATTR-before.svg)

### Valid — Records optional information (`ADD-ATTR-V01`)

![Modified model](examples/ADD-ATTR-V01-after.svg)

A customer can still register without a middle name.

### Invalid — Records forbidden information (`ADD-ATTR-I01`)

![Modified model](examples/ADD-ATTR-I01-after.svg)

Even an optional field allows the bank to record a prohibited birth date.

## Add association

[`ADD-ASSOC`](../core/atomic/binary-association/presence/add-assoc.yaml) (Binary association, Presence, atomic, core)

Introduce a relationship with both ends and their bounds.

**Requirement** The student directory must never record which students rated which courses. The designer may include course bookmarks.

**Applicability** Both participant types exist and both ends can be specified.

**Original model**

![Original model](examples/ADD-ASSOC-before.svg)

### Valid — Introduces a permitted relationship (`ADD-ASSOC-V01`)

![Modified model](examples/ADD-ASSOC-V01-after.svg)

A bookmark reveals no rating history.

### Invalid — Introduces a relationship that violates a requirement (`ADD-ASSOC-I01`)

![Modified model](examples/ADD-ASSOC-I01-after.svg)

A single link identifies a student who rated a particular course.

## Add association name

[`ADD-NAME`](../core/atomic/binary-association/name/add-name.yaml) (Binary association, Name, atomic, core)

Name a previously unnamed association.

**Requirement** Each account has exactly one customer as its owner. The Customer–Account link records ownership.

**Applicability** An unnamed association has an identifiable meaning.

**Original model**

![Original model](examples/ADD-NAME-before.svg)

### Valid — Names the intended relationship (`ADD-NAME-V01`)

![Modified model](examples/ADD-NAME-V01-after.svg)

The label states what the existing ownership link means.

### Invalid — Names a conflicting relationship (`ADD-NAME-I01`)

![Modified model](examples/ADD-NAME-I01-after.svg)

An audit does not establish who owns the account.

## Add role name

[`ADD-ROLE`](../core/atomic/association-end/role-name/add-role.yaml) (Association end, Role name, atomic, core)

Name a previously unnamed end.

**Requirement** Everyone linked to a company by employment must be an employee of that company.

**Applicability** An identified end has no role name.

**Original model**

![Original model](examples/ADD-ROLE-before.svg)

### Valid — Names the intended participant role (`ADD-ROLE-V01`)

![Modified model](examples/ADD-ROLE-V01-after.svg)

The role identifies a person who works for the company.

### Invalid — Names a conflicting participant role (`ADD-ROLE-I01`)

![Modified model](examples/ADD-ROLE-I01-after.svg)

Someone may apply without being employed.

## Add association class

[`ADD-ACL`](../core/atomic/association-class/presence/add-acl.yaml) (Association class, Presence, atomic, core)

Create an association class with its two ends.

**Requirement** A school can choose whether to track course completions. If it does, every completion must record its date.

**Applicability** Two participants can be related by a new association class.

**Original model**

![Original model](examples/ADD-ACL-before.svg)

### Valid — Records the required link information (`ADD-ACL-V01`)

![Modified model](examples/ADD-ACL-V01-after.svg)

Each completed student–course pair has a date.

### Invalid — Omits required link information (`ADD-ACL-I01`)

![Modified model](examples/ADD-ACL-I01-after.svg)

A completion with only the comment “passed” leaves its date unknown.

## Add generalization

[`ADD-GEN`](../core/atomic/generalization/presence/add-gen.yaml) (Generalization, Presence, atomic, core)

Make one class a subtype of another so that it inherits the parent’s features.

**Requirement** Every student is a person. Students must be able to study without being employed.

**Applicability** The classifiers are distinct and the new edge creates no inheritance cycle.

**Original model**

![Original model](examples/ADD-GEN-before.svg)

### Valid — Restates an inherited subtype relationship (`ADD-GEN-V01`)

![Modified model](examples/ADD-GEN-V01-after.svg)

The new direct path repeats an existing inheritance fact.

### Invalid — Asserts a false subtype relationship (`ADD-GEN-I01`)

![Modified model](examples/ADD-GEN-I01-after.svg)

An unemployed student would now count as an employee.

## Add enumeration

[`ADD-ENUM`](../core/atomic/enumeration/presence/add-enum.yaml) (Enumeration, Presence, atomic, core)

Declare a new enumeration.

**Requirement** A data exchange accepts new enumeration declarations only when every literal is an approved export format (PDF, CSV or XML).

**Applicability** The new type name is available.

**Original model**

![Original model](examples/ADD-ENUM-before.svg)

### Valid — Introduces a permitted value domain (`ADD-ENUM-V01`)

![Modified model](examples/ADD-ENUM-V01-after.svg)

The new type lists permitted formats.

### Invalid — Introduces a forbidden value domain (`ADD-ENUM-I01`)

![Modified model](examples/ADD-ENUM-I01-after.svg)

DOCX is outside the approved formats, even in a newly declared enumeration.

## Add literal

[`ADD-LIT`](../core/atomic/enumeration-literal/presence/add-lit.yaml) (Enumeration literal, Presence, atomic, core)

Introduce a distinct literal in an enumeration.

**Requirement** The system may support more genres, but a review is either open or closed.

**Applicability** The enumeration admits a distinct new literal.

**Original model**

![Original model](examples/ADD-LIT-before.svg)

### Valid — Extends an open value domain (`ADD-LIT-V01`)

![Modified model](examples/ADD-LIT-V01-after.svg)

The genre list is open to additional choices.

### Invalid — Extends a closed value domain (`ADD-LIT-I01`)

![Modified model](examples/ADD-LIT-I01-after.svg)

Pending introduces a third state where exactly two are allowed.

## Add generalization to set

[`ADD-MEMBER`](../extended/atomic/generalization-set/membership/add-member.yaml) (Generalization set, Membership, atomic, extended)

Include a generalization in an existing set.

**Requirement** A tutor may also be a student.

**Applicability** An additional subtype edge shares the general classifier of the set.

### Valid — Allows the new subtype to overlap (`ADD-MEMBER-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/ADD-MEMBER-before.svg) | ![Modified model](examples/ADD-MEMBER-V01-after.svg) |

The set still permits both roles.

### Invalid — Forbids a permitted subtype overlap (`ADD-MEMBER-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/ADD-MEMBER-I01-before.svg) | ![Modified model](examples/ADD-MEMBER-I01-after.svg) |

Tutors can no longer enroll as students.

## Add generalization set

[`ADD-SET`](../extended/atomic/generalization-set/presence/add-set.yaml) (Generalization set, Presence, atomic, extended)

Group existing generalizations sharing a general classifier.

**Requirement** A person may study and work at the same time, or do neither.

**Applicability** Existing subtype edges share one parent.

**Original model**

![Original model](examples/ADD-SET-before.svg)

### Valid — Allows membership in both subtypes or neither (`ADD-SET-V01`)

![Modified model](examples/ADD-SET-V01-after.svg)

The set allows both roles and also allows neither.

### Invalid — Forbids a permitted subtype overlap (`ADD-SET-I01`)

![Modified model](examples/ADD-SET-I01-after.svg)

A working student cannot hold both roles.

## Add set name

[`ADD-SET-NAME`](../extended/atomic/generalization-set/name/add-set-name.yaml) (Generalization set, Name, atomic, extended)

Name a previously unnamed set.

**Requirement** Every account is either savings or checking, never both.

**Applicability** The specialization set is unnamed.

**Original model**

![Original model](examples/ADD-SET-NAME-before.svg)

### Valid — Preserves the classification rules (`ADD-SET-NAME-V01`)

![Modified model](examples/ADD-SET-NAME-V01-after.svg)

Only the name changes. The set still requires exactly one account type.

**Invalid — N/A.** Changing the set name alone cannot change which accounts belong to the set.

## Add invariant

[`ADD-INV`](../extended/atomic/invariant/presence/add-inv.yaml) (Invariant, Presence, atomic, extended)

State a predicate over a specified context.

**Requirement** A customer may own any number of accounts from one to five inclusive.

**Applicability** The predicate is meaningful and well typed in the target context.

**Original model**

![Original model](examples/ADD-INV-before.svg)

### Valid — Restates an existing restriction (`ADD-INV-V01`)

![Modified model](examples/ADD-INV-V01-after.svg)

The association already enforces this limit.

### Invalid — Excludes a permitted state (`ADD-INV-I01`)

![Modified model](examples/ADD-INV-I01-after.svg)

A customer with five accounts is wrongly excluded.

## Add invariant name

[`ADD-INV-NAME`](../extended/atomic/invariant/name/add-inv-name.yaml) (Invariant, Name, atomic, extended)

Name a previously unnamed invariant.

**Requirement** Each customer owns at most five accounts.

**Applicability** The invariant is unnamed.

**Original model**

![Original model](examples/ADD-INV-NAME-before.svg)

### Valid — Preserves the predicate (`ADD-INV-NAME-V01`)

![Modified model](examples/ADD-INV-NAME-V01-after.svg)

The rule still limits each customer to five accounts.

**Invalid — N/A.** The identifier is administrative. A structural violation requires a change to the rule itself.
