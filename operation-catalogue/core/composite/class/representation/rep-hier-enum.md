[Change representation](README.md) · [Catalogue](../../../../README.md)

# Hierarchy to enumeration

[`REP-HIER-ENUM`](rep-hier-enum.yaml) (Class, Change representation, composite, core)

Encode subtype choices as an enumeration.

**Requirement** A person can study, work, do both or do neither.

**Applicability** The subtype population can be described by a value domain.

**Original model**

![Original model](../../../../generated/examples/REP-HIER-ENUM-before.svg)

### Valid — Retains every permitted subtype combination (`REP-HIER-ENUM-V01`)

![Modified model](../../../../generated/examples/REP-HIER-ENUM-V01-after.svg)

The four choices preserve every combination of roles.

### Invalid — Forbids a permitted subtype overlap (`REP-HIER-ENUM-I01`)

![Modified model](../../../../generated/examples/REP-HIER-ENUM-I01-after.svg)

There is no choice for a working student.
