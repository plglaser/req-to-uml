[Membership](README.md) · [Catalogue](../../../../README.md)

# Remove generalization from set

[`DEL-MEMBER`](del-member.yaml) (Generalization set, Membership, atomic, extended)

Exclude a generalization from a set but retain the edge.

**Requirement** A savings account cannot also be a checking account.

**Applicability** The set can retain its other members.

### Valid — Keeps mutually exclusive subtypes disjoint (`DEL-MEMBER-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-MEMBER-V01-before.svg) | ![Modified model](../../../../generated/examples/DEL-MEMBER-V01-after.svg) |

The separate rule still prevents overlap.

### Invalid — Allows a forbidden subtype overlap (`DEL-MEMBER-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-MEMBER-before.svg) | ![Modified model](../../../../generated/examples/DEL-MEMBER-I01-after.svg) |

Savings is no longer subject to the exclusion.
