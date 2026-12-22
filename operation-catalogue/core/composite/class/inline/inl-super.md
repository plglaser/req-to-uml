[Inline](README.md) · [Catalogue](../../../../README.md)

# Inline superclass

[`INL-SUPER`](inl-super.yaml) (Class, Inline, composite, core)

Distribute inherited features and remove the superclass.

**Requirement** Students and teachers must each have a name.

**Applicability** Child classes can receive inherited fields and all parent references can be resolved.

**Original model**

![Original model](../../../../generated/examples/INL-SUPER-before.svg)

### Valid — Distributes attributes to all required subtypes (`INL-SUPER-V01`)

![Modified model](../../../../generated/examples/INL-SUPER-V01-after.svg)

Both concrete subtypes retain the inherited field when Person is removed.

### Invalid — Omits a required attribute from a subtype (`INL-SUPER-I01`)

![Modified model](../../../../generated/examples/INL-SUPER-I01-after.svg)

The student’s name disappears with the superclass.
