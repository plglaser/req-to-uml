[Name](README.md) · [Catalogue](../../../../README.md)

# Rename generalization set

[`REN-SET`](ren-set.yaml) (Generalization set, Name, atomic, extended)

Rename a named generalization set.

**Requirement** Each account is either a savings account or a checking account, never both.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-SET-before.svg)

### Valid — Preserves the classification rules (`REN-SET-V01`)

![Modified model](../../../../generated/examples/REN-SET-V01-after.svg)

The set still covers both types and excludes overlap.

**Invalid — N/A.** A pure identifier change cannot falsify a structural requirement under this policy.
