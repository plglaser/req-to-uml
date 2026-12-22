[Membership](README.md) · [Catalogue](../../../../README.md)

# Add generalization to set

[`ADD-MEMBER`](add-member.yaml) (Generalization set, Membership, atomic, extended)

Include a generalization in an existing set.

**Requirement** A tutor may also be a student.

**Applicability** An additional subtype edge shares the general classifier of the set.

### Valid — Allows the new subtype to overlap (`ADD-MEMBER-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/ADD-MEMBER-before.svg) | ![Modified model](../../../../generated/examples/ADD-MEMBER-V01-after.svg) |

The set still permits both roles.

### Invalid — Forbids a permitted subtype overlap (`ADD-MEMBER-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/ADD-MEMBER-I01-before.svg) | ![Modified model](../../../../generated/examples/ADD-MEMBER-I01-after.svg) |

Tutors can no longer enroll as students.
