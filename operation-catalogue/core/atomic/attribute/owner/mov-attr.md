[Owner](README.md) · [Catalogue](../../../../README.md)

# Move attribute

[`MOV-ATTR`](mov-attr.yaml) (Attribute, Owner, atomic, core)

Change the owner of an attribute while retaining its name and type.

**Requirement** Every account has a current balance.

**Applicability** Both owners exist and the destination has no feature conflict.

**Original model**

![Original model](../../../../generated/examples/MOV-ATTR-before.svg)

### Valid — Retains a value for every instance (`MOV-ATTR-V01`)

![Modified model](../../../../generated/examples/MOV-ATTR-V01-after.svg)

Every account has exactly one private details record, so its balance remains available.

### Invalid — Limits the value to a subset of instances (`MOV-ATTR-I01`)

![Modified model](../../../../generated/examples/MOV-ATTR-I01-after.svg)

Checking accounts lose their balance.
