# Change representation

[All families](coverage.md) / [Tree](../diagrams/representation.svg) / [YAML files](../operations/representation/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Change representation operations and variants](../diagrams/representation.svg)

## Hierarchy to enumeration

[`REP-HIER-ENUM`](../operations/representation/hierarchy-to-enumeration.yaml) (Class, composite, core)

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

[`REP-LINK-ACL`](../operations/representation/link-to-association-class.yaml) (Class, composite, core)

Convert an ordinary linking class to an association class.

**Applicability** The linking objects have two identifiable participants.

### Valid — Preserves one record per participant pair (`REP-LINK-ACL-V01`)

**Requirement** A person can join a given club only once. Record the start and end dates of that membership.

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

[`REP-ATTR-ASSOC`](../operations/representation/attribute-to-association.yaml) (Attribute, composite, core)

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

[`REP-ASSOC-ACL`](../operations/representation/association-to-association-class.yaml) (Binary association, composite, core)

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

[`REP-ASSOC-ATTR`](../operations/representation/association-to-attribute.yaml) (Binary association, composite, core)

Encode an association as a typed attribute.

**Requirement** Every account has one owner. A customer may own at most five accounts.

**Applicability** A typed reference can express the intended target.

**Original model**

![Original model](examples/REP-ASSOC-ATTR-before.svg)

### Valid — Preserves the inverse multiplicity (`REP-ASSOC-ATTR-V01`)

![Modified model](examples/REP-ASSOC-ATTR-V01-after.svg)

The reference identifies the owner and the rule preserves the inverse limit.

### Invalid — Loses a required inverse bound (`REP-ASSOC-ATTR-I01`)

![Modified model](examples/REP-ASSOC-ATTR-I01-after.svg)

Six accounts could refer to the same customer.

## Association class to association

[`REP-ACL-ASSOC`](../operations/representation/association-class-to-association.yaml) (Association class, composite, core)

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

[`REP-ACL-LINK`](../operations/representation/association-class-to-link.yaml) (Association class, composite, core)

Replace an association class by an ordinary linking class.

**Requirement** A student may enroll in the same course only once. Each association-class link is unique for its student–course pair.

**Applicability** The link can be represented by an ordinary class with two associations.

**Original model**

![Original model](examples/REP-ACL-LINK-before.svg)

### Valid — Enforces uniqueness of each participant pair (`REP-ACL-LINK-V01`)

![Modified model](examples/REP-ACL-LINK-V01-after.svg)

A duplicate is still rejected.

### Invalid — Allows duplicate links for the same pair (`REP-ACL-LINK-I01`)

![Modified model](examples/REP-ACL-LINK-I01-after.svg)

Two distinct records can enroll the same student twice.

## Enumeration to hierarchy

[`REP-ENUM-HIER`](../operations/representation/enumeration-to-hierarchy.yaml) (Enumeration, composite, core)

Represent literal choices as specializations.

**Requirement** Each film must have exactly one genre, either horror or drama.

**Applicability** Each literal can correspond to a concrete subtype.

**Original model**

![Original model](examples/REP-ENUM-HIER-before.svg)

### Valid — Requires exactly one subtype (`REP-ENUM-HIER-V01`)

![Modified model](examples/REP-ENUM-HIER-V01-after.svg)

Each film belongs to exactly one subtype.

### Invalid — Allows mutually exclusive subtypes to overlap (`REP-ENUM-HIER-I01`)

![Modified model](examples/REP-ENUM-HIER-I01-after.svg)

A film can now have two genres.

## End bound to invariant

[`REP-BOUND-INV`](../operations/representation/bound-to-invariant.yaml) (Association end, composite, extended)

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

[`REP-INV-BOUND`](../operations/representation/invariant-to-bound.yaml) (Invariant, composite, extended)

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
