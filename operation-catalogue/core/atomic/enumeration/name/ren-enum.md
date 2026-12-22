[Name](README.md) · [Catalogue](../../../../README.md)

# Rename enumeration

[`REN-ENUM`](ren-enum.yaml) (Enumeration, Name, atomic, core)

Rename the enumeration and update its type references.

**Requirement** Each film has a genre.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-ENUM-before.svg)

### Valid — Names the same value domain (`REN-ENUM-V01`)

![Modified model](../../../../generated/examples/REN-ENUM-V01-after.svg)

The type still classifies films.

### Invalid — Names a different value domain (`REN-ENUM-I01`)

![Modified model](../../../../generated/examples/REN-ENUM-I01-after.svg)

What a viewer likes is a different fact from the genre of a film.
