[Split](README.md) · [Catalogue](../../../../README.md)

# Split attribute

[`SPL-ATTR`](spl-attr.yaml) (Attribute, Split, composite, core)

Decompose one property into multiple coordinated properties.

**Requirement** A timestamp must retain its date and time down to the minute.

**Applicability** The source value has an explicit component interpretation.

**Original model**

![Original model](../../../../generated/examples/SPL-ATTR-before.svg)

### Valid — Allows reconstruction of the original value (`SPL-ATTR-V01`)

![Modified model](../../../../generated/examples/SPL-ATTR-V01-after.svg)

The original minute can be reconstructed.

### Invalid — Discards a required component (`SPL-ATTR-I01`)

![Modified model](../../../../generated/examples/SPL-ATTR-I01-after.svg)

09:05 and 09:55 become indistinguishable.
