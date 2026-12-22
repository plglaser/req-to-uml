[Name](README.md) · [Catalogue](../../../../README.md)

# Add set name

[`ADD-SET-NAME`](add-set-name.yaml) (Generalization set, Name, atomic, extended)

Name a previously unnamed set.

**Requirement** Every account is either savings or checking, never both.

**Applicability** The specialization set is unnamed.

**Original model**

![Original model](../../../../generated/examples/ADD-SET-NAME-before.svg)

### Valid — Preserves the classification rules (`ADD-SET-NAME-V01`)

![Modified model](../../../../generated/examples/ADD-SET-NAME-V01-after.svg)

Only the name changes. The set still requires exactly one account type.

**Invalid — N/A.** Changing the set name alone cannot change which accounts belong to the set.
