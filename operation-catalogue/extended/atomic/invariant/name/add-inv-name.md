[Name](README.md) · [Catalogue](../../../../README.md)

# Add invariant name

[`ADD-INV-NAME`](add-inv-name.yaml) (Invariant, Name, atomic, extended)

Name a previously unnamed invariant.

**Requirement** Each customer owns at most five accounts.

**Applicability** The invariant is unnamed.

**Original model**

![Original model](../../../../generated/examples/ADD-INV-NAME-before.svg)

### Valid — Preserves the predicate (`ADD-INV-NAME-V01`)

![Modified model](../../../../generated/examples/ADD-INV-NAME-V01-after.svg)

The rule still limits each customer to five accounts.

**Invalid — N/A.** The identifier is administrative. A structural violation requires a change to the rule itself.
