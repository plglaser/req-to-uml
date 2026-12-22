[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete association class

[`DEL-ACL`](del-acl.yaml) (Association class, Presence, atomic, core)

Remove the association class including its link.

**Requirement** Record the hours for each teacher–school assignment. The school leaves bookmark support to the designer.

**Applicability** The link and its features can be removed together.

**Original model**

![Original model](../../../../generated/examples/DEL-ACL-before.svg)

### Valid — Removes an extra relationship (`DEL-ACL-V01`)

![Modified model](../../../../generated/examples/DEL-ACL-V01-after.svg)

The assignment and its hours remain available.

### Invalid — Loses required link attributes (`DEL-ACL-I01`)

![Modified model](../../../../generated/examples/DEL-ACL-I01-after.svg)

There is no longer a place for hours per teacher and school.
