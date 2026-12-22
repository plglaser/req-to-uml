[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete generalization set

[`DEL-SET`](del-set.yaml) (Generalization set, Presence, atomic, extended)

Dissolve a set while retaining its subtype edges.

**Requirement** An account cannot be both savings and checking.

**Applicability** The set exists and the subtype edges will remain.

### Valid — Keeps mutually exclusive subtypes disjoint (`DEL-SET-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-SET-V01-before.svg) | ![Modified model](../../../../generated/examples/DEL-SET-V01-after.svg) |

The rule still excludes dual membership.

### Invalid — Allows a forbidden subtype overlap (`DEL-SET-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-SET-before.svg) | ![Modified model](../../../../generated/examples/DEL-SET-I01-after.svg) |

Both types can now apply to a single account.
