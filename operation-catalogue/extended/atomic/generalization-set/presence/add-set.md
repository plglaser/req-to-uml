[Presence](README.md) · [Catalogue](../../../../README.md)

# Add generalization set

[`ADD-SET`](add-set.yaml) (Generalization set, Presence, atomic, extended)

Group existing generalizations sharing a general classifier.

**Requirement** A person may study and work at the same time, or do neither.

**Applicability** Existing subtype edges share one parent.

**Original model**

![Original model](../../../../generated/examples/ADD-SET-before.svg)

### Valid — Allows membership in both subtypes or neither (`ADD-SET-V01`)

![Modified model](../../../../generated/examples/ADD-SET-V01-after.svg)

The set allows both roles and also allows neither.

### Invalid — Forbids a permitted subtype overlap (`ADD-SET-I01`)

![Modified model](../../../../generated/examples/ADD-SET-I01-after.svg)

A working student cannot hold both roles.
