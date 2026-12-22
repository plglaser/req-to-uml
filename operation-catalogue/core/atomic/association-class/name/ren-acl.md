[Name](README.md) · [Catalogue](../../../../README.md)

# Rename association class

[`REN-ACL`](ren-acl.yaml) (Association class, Name, atomic, core)

Change the name shared by the association and its class, updating all references.

**Requirement** The school records the hours each teacher is assigned to teach there.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-ACL-before.svg)

### Valid — Names the same kind of link (`REN-ACL-V01`)

![Modified model](../../../../generated/examples/REN-ACL-V01-after.svg)

Hours still belong to a teaching assignment.

### Invalid — Names a different kind of link (`REN-ACL-I01`)

![Modified model](../../../../generated/examples/REN-ACL-I01-after.svg)

Applying for a job does not mean the teacher has been assigned hours.
