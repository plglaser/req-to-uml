[Name](README.md) · [Catalogue](../../../../README.md)

# Delete invariant name

[`DEL-INV-NAME`](del-inv-name.yaml) (Invariant, Name, atomic, extended)

Clear the name while retaining the predicate.

**Requirement** Each customer owns at most five accounts.

**Applicability** The invariant has an optional identifier.

**Original model**

![Original model](../../../../generated/examples/DEL-INV-NAME-before.svg)

### Valid — Preserves the predicate (`DEL-INV-NAME-V01`)

![Modified model](../../../../generated/examples/DEL-INV-NAME-V01-after.svg)

The rule still limits each customer to five accounts.

**Invalid — N/A.** The identifier is administrative. A structural violation requires a change to the rule itself.
