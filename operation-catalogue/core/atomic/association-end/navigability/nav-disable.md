[Navigability](README.md) · [Catalogue](../../../../README.md)

# Disable navigation

[`NAV-DISABLE`](nav-disable.yaml) (Association end, Navigability, atomic, core)

Make a known navigable end non-navigable.

**Requirement** Staff must be able to reach a passenger from a ticket. The designer may omit reverse navigation.

**Applicability** The end is explicitly navigable and can be marked non-navigable.

**Original model**

![Original model](../../../../generated/examples/NAV-DISABLE-before.svg)

### Valid — Removes an optional traversal (`NAV-DISABLE-V01`)

![Modified model](../../../../generated/examples/NAV-DISABLE-V01-after.svg)

A ticket still leads to its passenger.

### Invalid — Removes a required traversal (`NAV-DISABLE-I01`)

![Modified model](../../../../generated/examples/NAV-DISABLE-I01-after.svg)

Starting at a ticket no longer leads to its passenger.
