[Name](README.md) · [Catalogue](../../../../README.md)

# Delete association name

[`DEL-NAME`](del-name.yaml) (Binary association, Name, atomic, core)

Delete the name while retaining the association.

**Requirement** Each flight has one departure airport and one arrival airport. The other link identifies arrival when departure is known.

**Applicability** The relationship has a label and remains structurally well formed without it.

### Valid — Keeps parallel relationships distinguishable (`DEL-NAME-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-NAME-V01-before.svg) | ![Modified model](../../../../generated/examples/DEL-NAME-V01-after.svg) |

The role identifies which airport the flight leaves.

### Invalid — Makes parallel relationships indistinguishable (`DEL-NAME-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/DEL-NAME-before.svg) | ![Modified model](../../../../generated/examples/DEL-NAME-I01-after.svg) |

After the last distinguishing name is removed, the two ends cannot be told apart.
