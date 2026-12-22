[Merge](README.md) · [Catalogue](../../../../README.md)

# Merge classes

[`MRG-CLS`](mrg-cls.yaml) (Class, Merge, composite, core)

Combine concepts and reconcile identities and references.

**Requirement** Every customer has a private profile with an email address. A customer may hold multiple accounts, each with its own number.

**Applicability** Identities and all references can be mapped to the new class.

**Original model**

![Original model](../../../../generated/examples/MRG-CLS-before.svg)

### Valid — Combines objects paired one to one (`MRG-CLS-V01`)

![Modified model](../../../../generated/examples/MRG-CLS-V01-after.svg)

Each profile belongs to just one customer, so its fields still identify the same person.

### Invalid — Collapses distinct object identities (`MRG-CLS-I01`)

![Modified model](../../../../generated/examples/MRG-CLS-I01-after.svg)

A second account cannot be recorded separately.
