# Inline

[All families](coverage.md) / [Tree](../diagrams/inline.svg) / [YAML files](../operations/inline/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Inline operations and variants](../diagrams/inline.svg)

## Inline linking class

[`INL-LINK`](../operations/inline/link.yaml) (Class, composite, core)

Contract a linking class into a direct association.

**Applicability** Each link object identifies two participants and a direct relationship is expressible.

### Valid — Retains all required link information (`INL-LINK-V01`)

**Requirement** Record which schools each teacher works at. A teacher has at most one assignment per school.

| Original | Modified |
|---|---|
| ![Original model](examples/INL-LINK-before.svg) | ![Modified model](examples/INL-LINK-V01-after.svg) |

Each assignment records just one teacher–school pair. The direct link preserves every pair.

### Invalid — Loses required link attributes (`INL-LINK-I01`)

**Requirement** Record which schools each teacher works at and their weekly hours at each school. A teacher has at most one assignment per school.

| Original | Modified |
|---|---|
| ![Original model](examples/INL-LINK-I01-before.svg) | ![Modified model](examples/INL-LINK-I01-after.svg) |

The direct link shows where a teacher works. It cannot distinguish 10 hours a week at a school from 20.

## Remove intermediate class

[`INL-MIDDLE`](../operations/inline/intermediate.yaml) (Class, composite, core)

Bypass an intermediate superclass and redistribute its features.

**Requirement** Every employee has a name. Artists are the only creative employees and must also have an award count.

**Applicability** The intermediate class has an ancestor and at least one descendant.

**Original model**

![Original model](examples/INL-MIDDLE-before.svg)

### Valid — Retains required inherited attributes (`INL-MIDDLE-V01`)

![Modified model](examples/INL-MIDDLE-V01-after.svg)

If Artist is the only concrete kind of creative employee, every award count is retained.

### Invalid — Loses a required inherited attribute (`INL-MIDDLE-I01`)

![Modified model](examples/INL-MIDDLE-I01-after.svg)

The number of awards for an artist is lost.

## Inline superclass

[`INL-SUPER`](../operations/inline/superclass.yaml) (Class, composite, core)

Distribute inherited features and remove the superclass.

**Requirement** Students and teachers must each have a name.

**Applicability** Child classes can receive inherited fields and all parent references can be resolved.

**Original model**

![Original model](examples/INL-SUPER-before.svg)

### Valid — Distributes attributes to all required subtypes (`INL-SUPER-V01`)

![Modified model](examples/INL-SUPER-V01-after.svg)

Both concrete subtypes retain the inherited field when Person is removed.

### Invalid — Omits a required attribute from a subtype (`INL-SUPER-I01`)

![Modified model](examples/INL-SUPER-I01-after.svg)

The student’s name disappears with the superclass.

## Inline value class

[`INL-VALUE`](../operations/inline/value.yaml) (Class, composite, core)

Absorb a value object into its owner.

**Applicability** The owner can receive the value fields without a naming conflict.

### Valid — Preserves values owned by one instance (`INL-VALUE-V01`)

**Requirement** Store a private street and city for each customer. Address records have no separate identity.

| Original | Modified |
|---|---|
| ![Original model](examples/INL-VALUE-before.svg) | ![Modified model](examples/INL-VALUE-V01-after.svg) |

With one exclusive address per customer there is no shared identity to preserve.

### Invalid — Loses shared object identity (`INL-VALUE-I01`)

**Requirement** Every customer has an address. Customers may share one address record and must see changes to that record together.

| Original | Modified |
|---|---|
| ![Original model](examples/INL-VALUE-I01-before.svg) | ![Modified model](examples/INL-VALUE-I01-after.svg) |

Updating one copy no longer updates the shared address.
