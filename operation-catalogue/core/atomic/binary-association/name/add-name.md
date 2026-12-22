[Name](README.md) · [Catalogue](../../../../README.md)

# Add association name

[`ADD-NAME`](add-name.yaml) (Binary association, Name, atomic, core)

Name a previously unnamed association.

**Requirement** Each account has exactly one customer as its owner. The Customer–Account link records ownership.

**Applicability** An unnamed association has an identifiable meaning.

**Original model**

![Original model](../../../../generated/examples/ADD-NAME-before.svg)

### Valid — Names the intended relationship (`ADD-NAME-V01`)

![Modified model](../../../../generated/examples/ADD-NAME-V01-after.svg)

The label states what the existing ownership link means.

### Invalid — Names a conflicting relationship (`ADD-NAME-I01`)

![Modified model](../../../../generated/examples/ADD-NAME-I01-after.svg)

An audit does not establish who owns the account.
