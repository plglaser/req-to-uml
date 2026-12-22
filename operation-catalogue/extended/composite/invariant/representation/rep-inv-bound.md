[Change representation](README.md) · [Catalogue](../../../../README.md)

# Invariant to end bound

[`REP-INV-BOUND`](rep-inv-bound.yaml) (Invariant, Change representation, composite, extended)

Encode a cardinality predicate as an end bound.

**Requirement** Student customers may have at most five accounts. Other customers may have more.

**Applicability** The predicate counts linked instances.

**Original model**

![Original model](../../../../generated/examples/REP-INV-BOUND-before.svg)

### Valid — Restricts the bound to the intended subtype (`REP-INV-BOUND-V01`)

![Modified model](../../../../generated/examples/REP-INV-BOUND-V01-after.svg)

Only the students are subject to the limit.

### Invalid — Applies the bound outside its intended scope (`REP-INV-BOUND-I01`)

![Modified model](../../../../generated/examples/REP-INV-BOUND-I01-after.svg)

An ordinary customer with six accounts is excluded.
