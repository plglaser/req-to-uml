[Role name](README.md) · [Catalogue](../../../../README.md)

# Delete role name

[`DEL-ROLE`](del-role.yaml) (Association end, Role name, atomic, core)

Delete the role name while retaining the end.

**Requirement** A family record distinguishes a parent from a child.

**Applicability** The end has a name and the link remains structurally well formed without it.

### Valid — Keeps participant roles distinguishable (`DEL-ROLE-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-ROLE-V01-before.svg) | ![Modified model](../../../../generated/examples/DEL-ROLE-V01-after.svg) |

Read isParentOf in the direction of the triangle. The first person is still the parent.

### Invalid — Makes participant roles indistinguishable (`DEL-ROLE-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-ROLE-before.svg) | ![Modified model](../../../../generated/examples/DEL-ROLE-I01-after.svg) |

With equal bounds and no other labels, either person could be the parent.
