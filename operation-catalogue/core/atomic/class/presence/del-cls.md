[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete class

[`DEL-CLS`](del-cls.yaml) (Class, Presence, atomic, core)

Remove a class and record all dependent removals.

**Requirement** Record every account and its single customer owner. The bank does not require draft reporting.

**Applicability** All incident references and lost members are accounted for.

**Original model**

![Original model](../../../../generated/examples/DEL-CLS-before.svg)

### Valid — Removes an extra concept (`DEL-CLS-V01`)

![Modified model](../../../../generated/examples/DEL-CLS-V01-after.svg)

Removing the unused draft leaves ownership intact.

### Invalid — Removes a required concept (`DEL-CLS-I01`)

![Modified model](../../../../generated/examples/DEL-CLS-I01-after.svg)

The bank can no longer represent an account or its owner.
