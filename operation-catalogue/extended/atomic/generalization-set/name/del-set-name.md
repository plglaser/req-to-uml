[Name](README.md) · [Catalogue](../../../../README.md)

# Delete set name

[`DEL-SET-NAME`](del-set-name.yaml) (Generalization set, Name, atomic, extended)

Clear the name while retaining the set.

**Requirement** Every account is either savings or checking, never both.

**Applicability** The specialization set has an optional identifier.

**Original model**

![Original model](../../../../generated/examples/DEL-SET-NAME-before.svg)

### Valid — Preserves the classification rules (`DEL-SET-NAME-V01`)

![Modified model](../../../../generated/examples/DEL-SET-NAME-V01-after.svg)

Only the name changes. The set still requires exactly one account type.

**Invalid — N/A.** Changing the set name alone cannot change which accounts belong to the set.
