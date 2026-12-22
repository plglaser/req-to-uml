# Split

[All families](coverage.md) / [Tree](../diagrams/split.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Split operations and variants](../diagrams/split.svg)

## Split class

[`SPL-CLS`](../core/composite/class/split/spl-cls.yaml) (Class, Split, composite, core)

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

[`SPL-ATTR`](../core/composite/attribute/split/spl-attr.yaml) (Attribute, Split, composite, core)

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

[`SPL-ASSOC`](../core/composite/binary-association/split/spl-assoc.yaml) (Binary association, Split, composite, core)

Partition a relationship into several distinct relationships.

**Applicability** One relationship can be partitioned using a known criterion.

### Valid — Preserves all attendance options (`SPL-ASSOC-V01`)

**Requirement** Record which events each member attends. Members may attend any number of events, online or in person.

| Original | Modified |
|---|---|
| ![Original model](examples/SPL-ASSOC-before.svg) | ![Modified model](examples/SPL-ASSOC-V01-after.svg) |

Combining the two lists recovers all attended events without limiting either list.

### Invalid — Loses the combined upper bound (`SPL-ASSOC-I01`)

**Requirement** Record which events each member attends. Each member can attend at most five events in total.

| Original | Modified |
|---|---|
| ![Original model](examples/SPL-ASSOC-I01-before.svg) | ![Modified model](examples/SPL-ASSOC-I01-after.svg) |

Three online and three different in-person events exceed the limit of five.

## Split enumeration

[`SPL-ENUM`](../core/composite/enumeration/split/spl-enum.yaml) (Enumeration, Split, composite, core)

Partition a value domain into separately typed domains.

**Requirement** Record a shipment’s mode (road or rail) and service (standard or express). Support all four combinations.

**Applicability** Each old literal has a defined destination and consumers can be updated.

**Original model**

![Original model](examples/SPL-ENUM-before.svg)

### Valid — Retains every required option (`SPL-ENUM-V01`)

![Modified model](examples/SPL-ENUM-V01-after.svg)

The two fields encode all four combinations.

### Invalid — Omits a required option (`SPL-ENUM-I01`)

![Modified model](examples/SPL-ENUM-I01-after.svg)

Neither road nor rail shipments can use express service.

## Split invariant

[`SPL-INV`](../extended/composite/invariant/split/spl-inv.yaml) (Invariant, Split, composite, extended)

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
