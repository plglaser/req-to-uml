[Presence](README.md) · [Catalogue](../../../../README.md)

# Add enumeration

[`ADD-ENUM`](add-enum.yaml) (Enumeration, Presence, atomic, core)

Declare a new enumeration.

**Requirement** A data exchange accepts new enumeration declarations only when every literal is an approved export format (PDF, CSV or XML).

**Applicability** The new type name is available.

**Original model**

![Original model](../../../../generated/examples/ADD-ENUM-before.svg)

### Valid — Introduces a permitted value domain (`ADD-ENUM-V01`)

![Modified model](../../../../generated/examples/ADD-ENUM-V01-after.svg)

The new type lists permitted formats.

### Invalid — Introduces a forbidden value domain (`ADD-ENUM-I01`)

![Modified model](../../../../generated/examples/ADD-ENUM-I01-after.svg)

DOCX is outside the approved formats, even in a newly declared enumeration.
