[Change representation](README.md) · [Catalogue](../../../../README.md)

# Association to association class

[`REP-ASSOC-ACL`](rep-assoc-acl.yaml) (Binary association, Change representation, composite, core)

Reify an existing association as an association class.

**Requirement** Students may enroll in courses but may also enroll in none.

**Applicability** An association can be extended with class features.

**Original model**

![Original model](../../../../generated/examples/REP-ASSOC-ACL-before.svg)

### Valid — Keeps participation optional (`REP-ASSOC-ACL-V01`)

![Modified model](../../../../generated/examples/REP-ASSOC-ACL-V01-after.svg)

A student can still have no courses.

### Invalid — Makes optional participation mandatory (`REP-ASSOC-ACL-I01`)

![Modified model](../../../../generated/examples/REP-ASSOC-ACL-I01-after.svg)

A new student with no courses is excluded.
