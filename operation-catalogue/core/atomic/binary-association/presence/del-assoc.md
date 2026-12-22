[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete association

[`DEL-ASSOC`](del-assoc.yaml) (Binary association, Presence, atomic, core)

Remove a binary association including both ends.

**Requirement** Record each student’s single school. The designer may omit the list of schools the student follows.

**Applicability** The association and its ends are identified independently of parallel links.

**Original model**

![Original model](../../../../generated/examples/DEL-ASSOC-before.svg)

### Valid — Removes an extra relationship (`DEL-ASSOC-V01`)

![Modified model](../../../../generated/examples/DEL-ASSOC-V01-after.svg)

The attendance link still identifies exactly one school.

### Invalid — Loses a required relationship (`DEL-ASSOC-I01`)

![Modified model](../../../../generated/examples/DEL-ASSOC-I01-after.svg)

Following a school gives no evidence that the student attends it.
