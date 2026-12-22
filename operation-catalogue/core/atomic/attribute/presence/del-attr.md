[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete attribute

[`DEL-ATTR`](del-attr.yaml) (Attribute, Presence, atomic, core)

Remove a declared attribute.

**Requirement** Every customer must have a first and last name. The designer may omit email support.

**Applicability** A declared field exists and its uses can be resolved.

**Original model**

![Original model](../../../../generated/examples/DEL-ATTR-before.svg)

### Valid — Removes extra information (`DEL-ATTR-V01`)

![Modified model](../../../../generated/examples/DEL-ATTR-V01-after.svg)

Both required names remain available.

### Invalid — Loses a required value (`DEL-ATTR-I01`)

![Modified model](../../../../generated/examples/DEL-ATTR-I01-after.svg)

An email address cannot establish the customer’s last name.
