[Presence](README.md) · [Catalogue](../../../../README.md)

# Add generalization

[`ADD-GEN`](add-gen.yaml) (Generalization, Presence, atomic, core)

Make one class a subtype of another so that it inherits the parent’s features.

**Requirement** Every student is a person. Students must be able to study without being employed.

**Applicability** The classifiers are distinct and the new edge creates no inheritance cycle.

**Original model**

![Original model](../../../../generated/examples/ADD-GEN-before.svg)

### Valid — Restates an inherited subtype relationship (`ADD-GEN-V01`)

![Modified model](../../../../generated/examples/ADD-GEN-V01-after.svg)

The new direct path repeats an existing inheritance fact.

### Invalid — Asserts a false subtype relationship (`ADD-GEN-I01`)

![Modified model](../../../../generated/examples/ADD-GEN-I01-after.svg)

An unemployed student would now count as an employee.
