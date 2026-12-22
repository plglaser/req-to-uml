# Change representation

[All families](coverage.md) / [Tree](../diagrams/representation.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Change representation operations and variants](../diagrams/representation.svg)

## Hierarchy to enumeration

[`REP-HIER-ENUM`](../core/composite/class/representation/rep-hier-enum.yaml) (Class, Change representation, composite, core)

Encode subtype choices as an enumeration.

**Requirement** A person can study, work, do both or do neither.

**Applicability** The subtype population can be described by a value domain.

**Original model**

![Original model](examples/REP-HIER-ENUM-before.svg)

### Valid — Retains every permitted subtype combination (`REP-HIER-ENUM-V01`)

![Modified model](examples/REP-HIER-ENUM-V01-after.svg)

The four choices preserve every combination of roles.

### Invalid — Forbids a permitted subtype overlap (`REP-HIER-ENUM-I01`)

![Modified model](examples/REP-HIER-ENUM-I01-after.svg)

There is no choice for a working student.

## Linking class to association class

[`REP-LINK-ACL`](../core/composite/class/representation/rep-link-acl.yaml) (Class, Change representation, composite, core)

Convert an ordinary linking class to an association class.

**Applicability** The linking objects have two identifiable participants.

### Valid — Preserves one record per participant pair (`REP-LINK-ACL-V01`)

**Requirement** A person can have at most one membership in total. Record the start and end dates of that membership.

| Original | Modified |
|---|---|
| ![Original model](examples/REP-LINK-ACL-before.svg) | ![Modified model](examples/REP-LINK-ACL-V01-after.svg) |

The dates remain attached to the same person and club.

### Invalid — Collapses repeated links between the same pair (`REP-LINK-ACL-I01`)

**Requirement** A person may rejoin the same club. Keep the start and end dates of every membership period. An association class stores one record per pair.

| Original | Modified |
|---|---|
| ![Original model](examples/REP-LINK-ACL-I01-before.svg) | ![Modified model](examples/REP-LINK-ACL-I01-after.svg) |

A second period cannot be recorded for the same pair.

## Attribute to association

[`REP-ATTR-ASSOC`](../core/composite/attribute/representation/rep-attr-assoc.yaml) (Attribute, Change representation, composite, core)

Replace a typed attribute by an explicit association.

**Requirement** Each department must have exactly one manager.

**Applicability** The attribute refers to a classifier.

**Original model**

![Original model](examples/REP-ATTR-ASSOC-before.svg)

### Valid — Keeps a required reference mandatory (`REP-ATTR-ASSOC-V01`)

![Modified model](examples/REP-ATTR-ASSOC-V01-after.svg)

The mandatory end still identifies one manager.

### Invalid — Makes a required reference optional (`REP-ATTR-ASSOC-I01`)

![Modified model](examples/REP-ATTR-ASSOC-I01-after.svg)

A department could have no manager.

## Association to association class

[`REP-ASSOC-ACL`](../core/composite/binary-association/representation/rep-assoc-acl.yaml) (Binary association, Change representation, composite, core)

Reify an existing association as an association class.

**Requirement** Students may enroll in courses but may also enroll in none.

**Applicability** An association can be extended with class features.

**Original model**

![Original model](examples/REP-ASSOC-ACL-before.svg)

### Valid — Keeps participation optional (`REP-ASSOC-ACL-V01`)

![Modified model](examples/REP-ASSOC-ACL-V01-after.svg)

A student can still have no courses.

### Invalid — Makes optional participation mandatory (`REP-ASSOC-ACL-I01`)

![Modified model](examples/REP-ASSOC-ACL-I01-after.svg)

A new student with no courses is excluded.

## Association to attribute

[`REP-ASSOC-ATTR`](../core/composite/binary-association/representation/rep-assoc-attr.yaml) (Binary association, Change representation, composite, core)

Encode an association as a typed attribute.

**Applicability** A typed reference can express the intended target.

### Valid — Preserves the inverse multiplicity (`REP-ASSOC-ATTR-V01`)

**Requirement** Every account has one owner. A customer may own any number of accounts.

| Original | Modified |
|---|---|
| ![Original model](examples/REP-ASSOC-ATTR-before.svg) | ![Modified model](examples/REP-ASSOC-ATTR-V01-after.svg) |

Each account has one owner and any number of accounts can refer to the same customer.

### Invalid — Loses a required inverse bound (`REP-ASSOC-ATTR-I01`)

**Requirement** Every account has one owner. A customer may own at most five accounts.

| Original | Modified |
|---|---|
| ![Original model](examples/REP-ASSOC-ATTR-I01-before.svg) | ![Modified model](examples/REP-ASSOC-ATTR-I01-after.svg) |

Six accounts could refer to the same customer.

## Association class to association

[`REP-ACL-ASSOC`](../core/composite/association-class/representation/rep-acl-assoc.yaml) (Association class, Change representation, composite, core)

Replace an association class by an ordinary association.

**Applicability** The two participants can be related directly.

### Valid — Retains all required link information (`REP-ACL-ASSOC-V01`)

**Requirement** Record which teachers teach at each school.

| Original | Modified |
|---|---|
| ![Original model](examples/REP-ACL-ASSOC-before.svg) | ![Modified model](examples/REP-ACL-ASSOC-V01-after.svg) |

Each pair still identifies the same teaching relationship.

### Invalid — Loses required link attributes (`REP-ACL-ASSOC-I01`)

**Requirement** Record each school where a teacher teaches and how many hours the teacher works there.

| Original | Modified |
|---|---|
| ![Original model](examples/REP-ACL-ASSOC-I01-before.svg) | ![Modified model](examples/REP-ACL-ASSOC-I01-after.svg) |

The school can no longer recover the hours for each teacher.

## Association class to linking class

[`REP-ACL-LINK`](../core/composite/association-class/representation/rep-acl-link.yaml) (Association class, Change representation, composite, core)

Replace an association class by an ordinary linking class.

**Requirement** Each student can enroll in at most one course. Record the date of enrollment.

**Applicability** The link can be represented by an ordinary class with two associations.

**Original model**

![Original model](examples/REP-ACL-LINK-before.svg)

### Valid — Retains the enrollment limit (`REP-ACL-LINK-V01`)

![Modified model](examples/REP-ACL-LINK-V01-after.svg)

Each student still has at most one dated enrollment in a single course.

### Invalid — Allows multiple enrollments (`REP-ACL-LINK-I01`)

![Modified model](examples/REP-ACL-LINK-I01-after.svg)

Two records can enroll the same student in two courses.

## Enumeration to hierarchy

[`REP-ENUM-HIER`](../core/composite/enumeration/representation/rep-enum-hier.yaml) (Enumeration, Change representation, composite, core)

Represent literal choices as specializations.

**Requirement** A person may study, work, do both or do neither.

**Applicability** Each literal can correspond to a concrete subtype.

**Original model**

![Original model](examples/REP-ENUM-HIER-before.svg)

### Valid — Retains every permitted role combination (`REP-ENUM-HIER-V01`)

![Modified model](examples/REP-ENUM-HIER-V01-after.svg)

A concrete Person can hold neither role, and the two subtypes can overlap.

### Invalid — Excludes a permitted role combination (`REP-ENUM-HIER-I01`)

![Modified model](examples/REP-ENUM-HIER-I01-after.svg)

A person who neither works nor studies has no concrete type.

## End bound to invariant

[`REP-BOUND-INV`](../extended/composite/association-end/representation/rep-bound-inv.yaml) (Association end, Change representation, composite, extended)

Replace an end bound with a predicate over linked instances.

**Requirement** Each customer must have between one and five accounts.

**Applicability** An explicit invariant can count links at the chosen end.

**Original model**

![Original model](examples/REP-BOUND-INV-before.svg)

### Valid — Preserves both bounds for each instance (`REP-BOUND-INV-V01`)

![Modified model](examples/REP-BOUND-INV-V01-after.svg)

The rule enforces both bounds for each customer.

### Invalid — Omits the required minimum (`REP-BOUND-INV-I01`)

![Modified model](examples/REP-BOUND-INV-I01-after.svg)

Zero accounts now satisfies the rule.

## Invariant to end bound

[`REP-INV-BOUND`](../extended/composite/invariant/representation/rep-inv-bound.yaml) (Invariant, Change representation, composite, extended)

Encode a cardinality predicate as an end bound.

**Requirement** Student customers may have at most five accounts. Other customers may have more.

**Applicability** The predicate counts linked instances.

**Original model**

![Original model](examples/REP-INV-BOUND-before.svg)

### Valid — Restricts the bound to the intended subtype (`REP-INV-BOUND-V01`)

![Modified model](examples/REP-INV-BOUND-V01-after.svg)

Only the students are subject to the limit.

### Invalid — Applies the bound outside its intended scope (`REP-INV-BOUND-I01`)

![Modified model](examples/REP-INV-BOUND-I01-after.svg)

An ordinary customer with six accounts is excluded.
