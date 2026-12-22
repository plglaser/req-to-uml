[Change representation](README.md) · [Catalogue](../../../../README.md)

# Association class to linking class

[`REP-ACL-LINK`](rep-acl-link.yaml) (Association class, Change representation, composite, core)

Replace an association class by an ordinary linking class.

**Requirement** Each student can enroll in at most one course. Record the date of enrollment.

**Applicability** The link can be represented by an ordinary class with two associations.

**Original model**

![Original model](../../../../generated/examples/REP-ACL-LINK-before.svg)

### Valid — Retains the enrollment limit (`REP-ACL-LINK-V01`)

![Modified model](../../../../generated/examples/REP-ACL-LINK-V01-after.svg)

Each student still has at most one dated enrollment in a single course.

### Invalid — Allows multiple enrollments (`REP-ACL-LINK-I01`)

![Modified model](../../../../generated/examples/REP-ACL-LINK-I01-after.svg)

Two records can enroll the same student in two courses.
