[Reverse](README.md) · [Catalogue](../../../../README.md)

# Reverse generalization

[`REV-GEN`](rev-gen.yaml) (Generalization, Reverse, composite, core)

Exchange the general and specific classifiers.

**Applicability** The reversed edge is acyclic and leaves inherited features well formed.

### Valid — Retains both required inheritance paths (`REV-GEN-V01`)

**Requirement** Both editor roles must inherit a name from User. The application designer chooses which role specializes the other.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REV-GEN-before.svg) | ![Modified model](../../../../generated/examples/REV-GEN-V01-after.svg) |

Both types still inherit the name directly from User.

### Invalid — Misclassifies instances of the former superclass (`REV-GEN-I01`)

**Requirement** Every savings account is an account. Checking accounts must be possible without being savings accounts.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REV-GEN-I01-before.svg) | ![Modified model](../../../../generated/examples/REV-GEN-I01-after.svg) |

Every checking account is now classified as a savings account.
