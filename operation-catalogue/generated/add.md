# Add

[All families](coverage.md) / [Tree](../diagrams/add.svg) / [YAML files](../operations/add/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Add operations and variants](../diagrams/add.svg)

## Add class

[`ADD-CLS`](../operations/add/class.yaml) (Class, atomic, core)

Introduce a distinct class with a name that is available in the model.

**Requirement** The billing system may store receipts but must never represent biometric profiles.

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

[`ADD-ATTR`](../operations/add/attribute.yaml) (Attribute, atomic, core)

Declare a new attribute on a class and specify its type and multiplicity.

**Requirement** Customers can register with just a first and last name. A middle name is optional. The bank must never store birth dates.

**Applicability** An owner exists and the new property is distinct.

**Original model**

![Original model](examples/ADD-ATTR-before.svg)

### Valid — Records optional information (`ADD-ATTR-V01`)

![Modified model](examples/ADD-ATTR-V01-after.svg)

A customer can still register without a middle name.

### Invalid — Records forbidden information (`ADD-ATTR-I01`)

![Modified model](examples/ADD-ATTR-I01-after.svg)

The new field stores prohibited information.

## Add association

[`ADD-ASSOC`](../operations/add/association.yaml) (Binary association, atomic, core)

Introduce a relationship with both ends and their bounds.

**Requirement** Students can study alone. If the school records mentoring, each student may have at most one mentor.

**Applicability** Both participant types exist and both ends can be specified.

**Original model**

![Original model](examples/ADD-ASSOC-before.svg)

### Valid — Keeps participation optional (`ADD-ASSOC-V01`)

![Modified model](examples/ADD-ASSOC-V01-after.svg)

Zero mentors is permitted.

### Invalid — Makes optional participation mandatory (`ADD-ASSOC-I01`)

![Modified model](examples/ADD-ASSOC-I01-after.svg)

A student who studies alone cannot be represented.

## Name an association

[`ADD-NAME`](../operations/add/association-name.yaml) (Binary association, atomic, core)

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

## Name an association end

[`ADD-ROLE`](../operations/add/role.yaml) (Association end, atomic, core)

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

[`ADD-ACL`](../operations/add/association-class.yaml) (Association class, atomic, core)

Create an association class with its two ends.

**Requirement** A school may let students bookmark courses. A student must be able to enroll without any bookmarks.

**Applicability** Two participants can be related by a new association class.

**Original model**

![Original model](examples/ADD-ACL-before.svg)

### Valid — Keeps participation optional (`ADD-ACL-V01`)

![Modified model](examples/ADD-ACL-V01-after.svg)

The minimum of zero lets a student enroll without bookmarking a course.

### Invalid — Makes optional participation mandatory (`ADD-ACL-I01`)

![Modified model](examples/ADD-ACL-I01-after.svg)

A new student with no bookmarks is excluded.

## Add generalization

[`ADD-GEN`](../operations/add/generalization.yaml) (Generalization, atomic, core)

Make one class a subtype of another so that it inherits the parent’s features.

**Requirement** Every student is a person. Employment is optional.

**Applicability** The classifiers are distinct and the new edge creates no inheritance cycle.

**Original model**

![Original model](examples/ADD-GEN-before.svg)

### Valid — Restates an inherited subtype relationship (`ADD-GEN-V01`)

![Modified model](examples/ADD-GEN-V01-after.svg)

The new direct path repeats an existing inheritance fact.

### Invalid — Asserts a false subtype relationship (`ADD-GEN-I01`)

![Modified model](examples/ADD-GEN-I01-after.svg)

An unemployed student would now count as an employee.

## Add generalization to set

[`ADD-MEMBER`](../operations/add/set-member.yaml) (Generalization set, atomic, core)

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

[`ADD-SET`](../operations/add/generalization-set.yaml) (Generalization set, atomic, core)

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

[`ADD-SET-NAME`](../operations/add/set-name.yaml) (Generalization set, atomic, core)

Name a previously unnamed set.

**Requirement** Every account is either savings or checking, never both.

**Applicability** The specialization set is unnamed.

**Original model**

![Original model](examples/ADD-SET-NAME-before.svg)

### Valid — Preserves the classification rules (`ADD-SET-NAME-V01`)

![Modified model](examples/ADD-SET-NAME-V01-after.svg)

Only the name changes. The set still requires exactly one account type.

**No violating variant.** Changing the set name alone cannot change which accounts belong to the set.

## Add enumeration

[`ADD-ENUM`](../operations/add/enumeration.yaml) (Enumeration, atomic, core)

Declare a new enumeration.

**Requirement** A reporting schema may define print formats. It must never define risk classifications.

**Applicability** The new type name is available.

**Original model**

![Original model](examples/ADD-ENUM-before.svg)

### Valid — Introduces a permitted value domain (`ADD-ENUM-V01`)

![Modified model](examples/ADD-ENUM-V01-after.svg)

The new type lists permitted formats.

### Invalid — Introduces a forbidden value domain (`ADD-ENUM-I01`)

![Modified model](examples/ADD-ENUM-I01-after.svg)

The schema now defines a prohibited classification.

## Add literal

[`ADD-LIT`](../operations/add/literal.yaml) (Enumeration literal, atomic, core)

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

## Add invariant

[`ADD-INV`](../operations/add/invariant.yaml) (Invariant, atomic, extended)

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

[`ADD-INV-NAME`](../operations/add/invariant-name.yaml) (Invariant, atomic, extended)

Name a previously unnamed invariant.

**Requirement** Each customer owns at most five accounts.

**Applicability** The invariant is unnamed.

**Original model**

![Original model](examples/ADD-INV-NAME-before.svg)

### Valid — Preserves the predicate (`ADD-INV-NAME-V01`)

![Modified model](examples/ADD-INV-NAME-V01-after.svg)

The rule still limits each customer to five accounts.

**No violating variant.** The identifier is administrative. A structural violation requires a change to the rule itself.
