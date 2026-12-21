# Change navigability

[All families](coverage.md) / [Tree](../diagrams/navigability.svg) / [YAML files](../operations/navigability/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Change navigability operations and variants](../diagrams/navigability.svg)

## Disable navigation

[`NAV-DISABLE`](../operations/navigability/disable.yaml) (Association end, atomic, core)

Make a known navigable end non-navigable.

**Requirement** Staff must be able to reach a passenger from a ticket. Reverse navigation is optional.

**Applicability** The end is explicitly navigable and can be marked non-navigable.

**Original model**

![Original model](examples/NAV-DISABLE-before.svg)

### Valid — Removes an optional traversal (`NAV-DISABLE-V01`)

![Modified model](examples/NAV-DISABLE-V01-after.svg)

A ticket still leads to its passenger.

### Invalid — Removes a required traversal (`NAV-DISABLE-I01`)

![Modified model](examples/NAV-DISABLE-I01-after.svg)

Starting at a ticket no longer leads to its passenger.

## Enable navigation

[`NAV-ENABLE`](../operations/navigability/enable.yaml) (Association end, atomic, core)

Make a known non-navigable end navigable.

**Requirement** Staff may find tickets from a passenger. A public ticket must not expose the passenger.

**Applicability** The end is explicitly non-navigable and its ownership permits navigation.

**Original model**

![Original model](examples/NAV-ENABLE-before.svg)

### Valid — Enables a permitted traversal (`NAV-ENABLE-V01`)

![Modified model](examples/NAV-ENABLE-V01-after.svg)

The permitted lookup becomes available.

### Invalid — Enables a forbidden traversal (`NAV-ENABLE-I01`)

![Modified model](examples/NAV-ENABLE-I01-after.svg)

A public ticket now exposes its passenger.
