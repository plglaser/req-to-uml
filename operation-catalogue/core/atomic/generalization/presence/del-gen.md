[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete generalization

[`DEL-GEN`](del-gen.yaml) (Generalization, Presence, atomic, core)

Remove one subtype edge.

**Requirement** Students are people and inherit a name from Person.

**Applicability** Removing the edge leaves references and specialization sets well formed.

### Valid — Retains an alternative inheritance path (`DEL-GEN-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-GEN-V01-before.svg) | ![Modified model](../../../../generated/examples/DEL-GEN-V01-after.svg) |

The name still reaches Student through Learner.

### Invalid — Loses required inheritance (`DEL-GEN-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-GEN-before.svg) | ![Modified model](../../../../generated/examples/DEL-GEN-I01-after.svg) |

A student loses the inherited name.
