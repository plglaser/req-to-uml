# Merge

[All families](coverage.md) / [Tree](../diagrams/merge.svg) / [YAML files](../operations/merge/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Merge operations and variants](../diagrams/merge.svg)

## Merge classes

[`MRG-CLS`](../operations/merge/class.yaml) (Class, composite, core)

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

[`MRG-ATTR`](../operations/merge/attribute.yaml) (Attribute, composite, core)

Combine properties into a single encoding.

**Requirement** Recover both the region code and the local code from each identifier. Both codes are variable-length strings of digits.

**Applicability** The source values admit a common representation.

**Original model**

![Original model](examples/MRG-ATTR-before.svg)

### Valid — Preserves component boundaries (`MRG-ATTR-V01`)

![Modified model](examples/MRG-ATTR-V01-after.svg)

The separator distinguishes 12-34 from 1-234. Both codes can be recovered.

### Invalid — Makes component boundaries ambiguous (`MRG-ATTR-I01`)

![Modified model](examples/MRG-ATTR-I01-after.svg)

The identifier 1234 could mean region 12 and local code 34, or region 1 and local code 234.

## Merge associations

[`MRG-ASSOC`](../operations/merge/association.yaml) (Binary association, composite, core)

Combine multiple relationships into one.

**Requirement** Identify exactly one departure airport and one different arrival airport for each flight.

**Applicability** Both relationships admit a shared participant representation.

**Original model**

![Original model](examples/MRG-ASSOC-before.svg)

### Valid — Keeps roles distinguishable (`MRG-ASSOC-V01`)

![Modified model](examples/MRG-ASSOC-V01-after.svg)

The role tells us which airport the flight leaves.

### Invalid — Makes roles indistinguishable (`MRG-ASSOC-I01`)

![Modified model](examples/MRG-ASSOC-I01-after.svg)

The return flight has the same pair. Its direction cannot be recovered.

## Merge enumerations

[`MRG-ENUM`](../operations/merge/enumeration.yaml) (Enumeration, composite, core)

Unify value domains and update typed uses.

**Requirement** An order is either paid or unpaid and independently either sent or pending. Each field must accept only its own values.

**Applicability** All typed uses can reference the combined domain.

**Original model**

![Original model](examples/MRG-ENUM-before.svg)

### Valid — Restricts each attribute to its original domain (`MRG-ENUM-V01`)

![Modified model](examples/MRG-ENUM-V01-after.svg)

Payment still accepts only Paid or Unpaid.

### Invalid — Admits values from another domain (`MRG-ENUM-I01`)

![Modified model](examples/MRG-ENUM-I01-after.svg)

A payment could now be marked Sent.

## Merge invariants

[`MRG-INV`](../operations/merge/invariant.yaml) (Invariant, composite, extended)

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
