[Change representation](README.md) · [Catalogue](../../../../README.md)

# Association class to association

[`REP-ACL-ASSOC`](rep-acl-assoc.yaml) (Association class, Change representation, composite, core)

Replace an association class by an ordinary association.

**Applicability** The two participants can be related directly.

### Valid — Retains all required link information (`REP-ACL-ASSOC-V01`)

**Requirement** Record which teachers teach at each school.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REP-ACL-ASSOC-before.svg) | ![Modified model](../../../../generated/examples/REP-ACL-ASSOC-V01-after.svg) |

Each pair still identifies the same teaching relationship.

### Invalid — Loses required link attributes (`REP-ACL-ASSOC-I01`)

**Requirement** Record each school where a teacher teaches and how many hours the teacher works there.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REP-ACL-ASSOC-I01-before.svg) | ![Modified model](../../../../generated/examples/REP-ACL-ASSOC-I01-after.svg) |

The school can no longer recover the hours for each teacher.
