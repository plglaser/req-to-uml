# Split

[All families](coverage.md) / [Tree](../diagrams/split.svg) / [YAML files](../operations/split/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Split operations and variants](../diagrams/split.svg)

## Split class

[`SPL-CLS`](../operations/split/class.yaml) (Class, composite, core)

Partition a concept into separately related concepts.

**Requirement** Every membership identifies exactly one person.

**Applicability** One concept contains two coherent groups of facts.

**Original model**

![Original model](examples/SPL-CLS-before.svg)

### Valid — Links the new classes one to one (`SPL-CLS-V01`)

![Modified model](examples/SPL-CLS-V01-after.svg)

Each membership still identifies a single person.

### Invalid — Allows multiple matches where one is required (`SPL-CLS-I01`)

![Modified model](examples/SPL-CLS-I01-after.svg)

The same membership can now name two people.

## Split attribute

[`SPL-ATTR`](../operations/split/attribute.yaml) (Attribute, composite, core)

Decompose one property into multiple coordinated properties.

**Requirement** A timestamp must retain its date and time down to the minute.

**Applicability** The source value has an explicit component interpretation.

**Original model**

![Original model](examples/SPL-ATTR-before.svg)

### Valid — Allows reconstruction of the original value (`SPL-ATTR-V01`)

![Modified model](examples/SPL-ATTR-V01-after.svg)

The original minute can be reconstructed.

### Invalid — Discards a required component (`SPL-ATTR-I01`)

![Modified model](examples/SPL-ATTR-I01-after.svg)

09:05 and 09:55 become indistinguishable.

## Split association

[`SPL-ASSOC`](../operations/split/association.yaml) (Binary association, composite, core)

Partition a relationship into several distinct relationships.

**Requirement** Each account is either savings or checking and has one owner. A customer may own at most five accounts in total.

**Applicability** One relationship can be partitioned using a known criterion.

**Original model**

![Original model](examples/SPL-ASSOC-before.svg)

### Valid — Preserves the combined upper bound (`SPL-ASSOC-V01`)

![Modified model](examples/SPL-ASSOC-V01-after.svg)

The total still includes both types.

### Invalid — Loses the combined upper bound (`SPL-ASSOC-I01`)

![Modified model](examples/SPL-ASSOC-I01-after.svg)

Three savings and three checking accounts pass both limits.

## Split enumeration

[`SPL-ENUM`](../operations/split/enumeration.yaml) (Enumeration, composite, core)

Partition a value domain into separately typed domains.

**Requirement** A shipment travels by exactly one of road, rail, air or sea.

**Applicability** Each old literal has a defined destination and consumers can be updated.

**Original model**

![Original model](examples/SPL-ENUM-before.svg)

### Valid — Retains every required option (`SPL-ENUM-V01`)

![Modified model](examples/SPL-ENUM-V01-after.svg)

All four choices remain available exactly once.

### Invalid — Omits a required option (`SPL-ENUM-I01`)

![Modified model](examples/SPL-ENUM-I01-after.svg)

A shipment by sea cannot be recorded.

## Split invariant

[`SPL-INV`](../operations/split/invariant.yaml) (Invariant, composite, extended)

Replace a single predicate with multiple obligations.

**Requirement** A customer must supply at least one contact method.

**Applicability** The context supports multiple well-typed predicates.

**Original model**

![Original model](examples/SPL-INV-before.svg)

### Valid — Preserves the choice between alternatives (`SPL-INV-V01`)

![Modified model](examples/SPL-INV-V01-after.svg)

Either method still suffices.

### Invalid — Requires all alternatives at once (`SPL-INV-I01`)

![Modified model](examples/SPL-INV-I01-after.svg)

Customers who have only a phone are excluded.
