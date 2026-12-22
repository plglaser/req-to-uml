[Name](README.md) · [Catalogue](../../../../README.md)

# Rename association

[`REN-ASSOC`](ren-assoc.yaml) (Binary association, Name, atomic, core)

Rename the whole association.

**Requirement** Each account has exactly one customer as its owner. The Customer–Account link records ownership.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-ASSOC-before.svg)

### Valid — Names the same relationship (`REN-ASSOC-V01`)

![Modified model](../../../../generated/examples/REN-ASSOC-V01-after.svg)

An account holder is its owner in this bank.

### Invalid — Names a different relationship (`REN-ASSOC-I01`)

![Modified model](../../../../generated/examples/REN-ASSOC-I01-after.svg)

An auditor can inspect an account without owning it.
