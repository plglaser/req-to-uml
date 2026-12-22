# Merge

[All families](coverage.md) / [Tree](../diagrams/merge.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Merge operations and variants](../diagrams/merge.svg)

## Merge classes

[`MRG-CLS`](../core/composite/class/merge/mrg-cls.yaml) (Class, Merge, composite, core)

Combine concepts and reconcile identities and references.

**Requirement** Every customer has a private profile with an email address. A customer may hold multiple accounts, each with its own number.

**Applicability** Identities and all references can be mapped to the new class.

**Original model**

![Original model](examples/MRG-CLS-before.svg)

### Valid — Combines objects paired one to one (`MRG-CLS-V01`)

![Modified model](examples/MRG-CLS-V01-after.svg)

Each profile belongs to just one customer, so its fields still identify the same person.

### Invalid — Collapses distinct object identities (`MRG-CLS-I01`)

![Modified model](examples/MRG-CLS-I01-after.svg)

A second account cannot be recorded separately.

## Merge attributes

[`MRG-ATTR`](../core/composite/attribute/merge/mrg-attr.yaml) (Attribute, Merge, composite, core)

Combine properties into a single encoding.

**Requirement** Every visit has a date and a time of day. Preserve both to the minute.

**Applicability** The source values admit a common representation.

**Original model**

![Original model](examples/MRG-ATTR-before.svg)

### Valid — Preserves both components (`MRG-ATTR-V01`)

![Modified model](examples/MRG-ATTR-V01-after.svg)

The timestamp contains both the date and the time of day.

### Invalid — Loses one component (`MRG-ATTR-I01`)

![Modified model](examples/MRG-ATTR-I01-after.svg)

Visits at noon and midnight on the same day become indistinguishable.

## Merge associations

[`MRG-ASSOC`](../core/composite/binary-association/merge/mrg-assoc.yaml) (Binary association, Merge, composite, core)

Combine multiple relationships into one.

**Applicability** Both relationships admit a shared participant representation.

**Original model**

![Original model](examples/MRG-ASSOC-before.svg)

### Valid — Retains all required information (`MRG-ASSOC-V01`)

**Requirement** Record which events each member attends. The organiser does not need the attendance mode.

![Modified model](examples/MRG-ASSOC-V01-after.svg)

The combined list still identifies every event the member attends.

### Invalid — Loses required distinctions (`MRG-ASSOC-I01`)

**Requirement** Record online attendance and in-person attendance separately for each member and event.

![Modified model](examples/MRG-ASSOC-I01-after.svg)

The link cannot tell an online attendee from an in-person attendee.

## Merge enumerations

[`MRG-ENUM`](../core/composite/enumeration/merge/mrg-enum.yaml) (Enumeration, Merge, composite, core)

Unify value domains and update typed uses.

**Requirement** An order is either paid or unpaid and independently either sent or pending. All four combinations must be possible.

**Applicability** All typed uses can reference the combined domain.

**Original model**

![Original model](examples/MRG-ENUM-before.svg)

### Valid — Represents all combinations (`MRG-ENUM-V01`)

![Modified model](examples/MRG-ENUM-V01-after.svg)

Each status encodes one payment and one delivery state.

### Invalid — Loses a required combination (`MRG-ENUM-I01`)

![Modified model](examples/MRG-ENUM-I01-after.svg)

An order sent before payment cannot be recorded.

## Merge invariants

[`MRG-INV`](../extended/composite/invariant/merge/mrg-inv.yaml) (Invariant, Merge, composite, extended)

Combine multiple obligations into a single predicate.

**Requirement** Each customer owns between one and five accounts.

**Applicability** The obligations have a common context.

**Original model**

![Original model](examples/MRG-INV-before.svg)

### Valid — Requires all original conditions (`MRG-INV-V01`)

![Modified model](examples/MRG-INV-V01-after.svg)

Both bounds must still hold.

### Invalid — Accepts any one of the original conditions (`MRG-INV-I01`)

![Modified model](examples/MRG-INV-I01-after.svg)

Six accounts satisfy the first condition and pass the combined rule.
