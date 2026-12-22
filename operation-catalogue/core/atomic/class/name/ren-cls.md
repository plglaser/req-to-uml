[Name](README.md) · [Catalogue](../../../../README.md)

# Rename class

[`REN-CLS`](ren-cls.yaml) (Class, Name, atomic, core)

Give an existing class a new name. Update every reference to it without changing its attributes or relationships.

**Requirement** A bank manages any number of customers.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-CLS-before.svg)

### Valid — Names the same concept (`REN-CLS-V01`)

![Modified model](../../../../generated/examples/REN-CLS-V01-after.svg)

The bank uses client and customer for the same people. Every customer is still represented.

### Invalid — Names a different concept (`REN-CLS-I01`)

![Modified model](../../../../generated/examples/REN-CLS-I01-after.svg)

A supplier provides goods or services. The bank has lost its only way to represent customers.
