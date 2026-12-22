[Presence](README.md) · [Catalogue](../../../../README.md)

# Add association

[`ADD-ASSOC`](add-assoc.yaml) (Binary association, Presence, atomic, core)

Introduce a relationship with both ends and their bounds.

**Requirement** The student directory must never record which students rated which courses. The designer may include course bookmarks.

**Applicability** Both participant types exist and both ends can be specified.

**Original model**

![Original model](../../../../generated/examples/ADD-ASSOC-before.svg)

### Valid — Introduces a permitted relationship (`ADD-ASSOC-V01`)

![Modified model](../../../../generated/examples/ADD-ASSOC-V01-after.svg)

A bookmark reveals no rating history.

### Invalid — Introduces a relationship that violates a requirement (`ADD-ASSOC-I01`)

![Modified model](../../../../generated/examples/ADD-ASSOC-I01-after.svg)

A single link identifies a student who rated a particular course.
