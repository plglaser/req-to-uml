[Change representation](README.md) · [Catalogue](../../../../README.md)

# Association to attribute

[`REP-ASSOC-ATTR`](rep-assoc-attr.yaml) (Binary association, Change representation, composite, core)

Encode an association as a typed attribute.

**Applicability** A typed reference can express the intended target.

### Valid — Preserves the inverse multiplicity (`REP-ASSOC-ATTR-V01`)

**Requirement** Every account has one owner. A customer may own any number of accounts.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REP-ASSOC-ATTR-before.svg) | ![Modified model](../../../../generated/examples/REP-ASSOC-ATTR-V01-after.svg) |

Each account has one owner and any number of accounts can refer to the same customer.

### Invalid — Loses a required inverse bound (`REP-ASSOC-ATTR-I01`)

**Requirement** Every account has one owner. A customer may own at most five accounts.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REP-ASSOC-ATTR-I01-before.svg) | ![Modified model](../../../../generated/examples/REP-ASSOC-ATTR-I01-after.svg) |

Six accounts could refer to the same customer.
