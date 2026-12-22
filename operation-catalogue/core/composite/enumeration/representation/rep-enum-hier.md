[Change representation](README.md) · [Catalogue](../../../../README.md)

# Enumeration to hierarchy

[`REP-ENUM-HIER`](rep-enum-hier.yaml) (Enumeration, Change representation, composite, core)

Represent literal choices as specializations.

**Requirement** A person may study, work, do both or do neither.

**Applicability** Each literal can correspond to a concrete subtype.

**Original model**

![Original model](../../../../generated/examples/REP-ENUM-HIER-before.svg)

### Valid — Retains every permitted role combination (`REP-ENUM-HIER-V01`)

![Modified model](../../../../generated/examples/REP-ENUM-HIER-V01-after.svg)

A concrete Person can hold neither role, and the two subtypes can overlap.

### Invalid — Excludes a permitted role combination (`REP-ENUM-HIER-I01`)

![Modified model](../../../../generated/examples/REP-ENUM-HIER-I01-after.svg)

A person who neither works nor studies has no concrete type.
