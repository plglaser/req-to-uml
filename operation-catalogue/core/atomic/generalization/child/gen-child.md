[Child](README.md) · [Catalogue](../../../../README.md)

# Change subclass

[`GEN-CHILD`](gen-child.yaml) (Generalization, Child, atomic, core)

Change which class inherits from the parent in an existing generalization.

**Requirement** Students and teachers are people.

**Applicability** The new subtype edge is acyclic and no membership or feature conflict follows.

### Valid — Retains the original subtype relationship (`GEN-CHILD-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/GEN-CHILD-V01-before.svg) | ![Modified model](../../../../generated/examples/GEN-CHILD-V01-after.svg) |

Student and Teacher still inherit from Person through Member. Neither needs the direct path.

### Invalid — Loses a required subtype relationship (`GEN-CHILD-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/GEN-CHILD-before.svg) | ![Modified model](../../../../generated/examples/GEN-CHILD-I01-after.svg) |

A student is no longer guaranteed to be a person.
