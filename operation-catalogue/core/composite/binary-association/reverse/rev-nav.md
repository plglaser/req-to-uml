[Reverse](README.md) · [Catalogue](../../../../README.md)

# Reverse navigation

[`REV-NAV`](rev-nav.yaml) (Binary association, Reverse, composite, core)

Swap the navigability of two ends with opposite known settings.

**Requirement** A ticket must identify its passenger. The direction of the route link is unrestricted.

**Applicability** Exactly one end is navigable and both settings can be changed.

**Original model**

![Original model](../../../../generated/examples/REV-NAV-before.svg)

### Valid — Reverses an unrestricted traversal (`REV-NAV-V01`)

![Modified model](../../../../generated/examples/REV-NAV-V01-after.svg)

Reversing the route link leaves the required passenger lookup intact.

### Invalid — Reverses a required traversal (`REV-NAV-I01`)

![Modified model](../../../../generated/examples/REV-NAV-I01-after.svg)

A ticket no longer leads to its passenger.
