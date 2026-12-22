[Presence](README.md) · [Catalogue](../../../../README.md)

# Add attribute

[`ADD-ATTR`](add-attr.yaml) (Attribute, Presence, atomic, core)

Declare a new attribute on a class and specify its type and multiplicity.

**Requirement** Registration requires only a first and last name. The bank allows designers to include a middle name field and forbids collecting dates of birth.

**Applicability** An owner exists and the new property is distinct.

**Original model**

![Original model](../../../../generated/examples/ADD-ATTR-before.svg)

### Valid — Records optional information (`ADD-ATTR-V01`)

![Modified model](../../../../generated/examples/ADD-ATTR-V01-after.svg)

A customer can still register without a middle name.

### Invalid — Records forbidden information (`ADD-ATTR-I01`)

![Modified model](../../../../generated/examples/ADD-ATTR-I01-after.svg)

Even an optional field allows the bank to record a prohibited birth date.
