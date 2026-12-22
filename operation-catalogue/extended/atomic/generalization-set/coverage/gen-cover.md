[Coverage](README.md) · [Catalogue](../../../../README.md)

# Change set coverage

[`GEN-COVER`](gen-cover.yaml) (Generalization set, Coverage, atomic, extended)

Change whether every instance of the parent must belong to at least one subtype in the set.

**Requirement** Every account is savings or checking.

**Applicability** The set and all its members are known.

### Valid — Keeps every instance in a listed subtype (`GEN-COVER-V01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/GEN-COVER-V01-before.svg) | ![Modified model](../../../../generated/examples/GEN-COVER-V01-after.svg) |

The rule still excludes accounts of neither type.

### Invalid — Allows instances outside all listed subtypes (`GEN-COVER-I01`)

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/GEN-COVER-before.svg) | ![Modified model](../../../../generated/examples/GEN-COVER-I01-after.svg) |

An account can now belong to neither type.
