[Role name](README.md) · [Catalogue](../../../../README.md)

# Add role name

[`ADD-ROLE`](add-role.yaml) (Association end, Role name, atomic, core)

Name a previously unnamed end.

**Requirement** Everyone linked to a company by employment must be an employee of that company.

**Applicability** An identified end has no role name.

**Original model**

![Original model](../../../../generated/examples/ADD-ROLE-before.svg)

### Valid — Names the intended participant role (`ADD-ROLE-V01`)

![Modified model](../../../../generated/examples/ADD-ROLE-V01-after.svg)

The role identifies a person who works for the company.

### Invalid — Names a conflicting participant role (`ADD-ROLE-I01`)

![Modified model](../../../../generated/examples/ADD-ROLE-I01-after.svg)

Someone may apply without being employed.
