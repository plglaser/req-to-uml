[Role name](README.md) · [Catalogue](../../../../README.md)

# Rename role

[`REN-ROLE`](ren-role.yaml) (Association end, Role name, atomic, core)

Rename the role at one identified end.

**Requirement** Each game area has one enemy designated as its boss.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-ROLE-before.svg)

### Valid — Names the same participant role (`REN-ROLE-V01`)

![Modified model](../../../../generated/examples/REN-ROLE-V01-after.svg)

The role still identifies the boss of the area.

### Invalid — Names a different participant role (`REN-ROLE-I01`)

![Modified model](../../../../generated/examples/REN-ROLE-I01-after.svg)

The first enemy encountered may be different from the boss.
