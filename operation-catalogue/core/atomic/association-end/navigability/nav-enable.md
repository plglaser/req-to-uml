[Navigability](README.md) · [Catalogue](../../../../README.md)

# Enable navigation

[`NAV-ENABLE`](nav-enable.yaml) (Association end, Navigability, atomic, core)

Make a known non-navigable end navigable.

**Requirement** Staff may find tickets from a passenger. A public ticket must not expose the passenger.

**Applicability** The end is explicitly non-navigable and its ownership permits navigation.

**Original model**

![Original model](../../../../generated/examples/NAV-ENABLE-before.svg)

### Valid — Enables a permitted traversal (`NAV-ENABLE-V01`)

![Modified model](../../../../generated/examples/NAV-ENABLE-V01-after.svg)

The permitted lookup becomes available.

### Invalid — Enables a forbidden traversal (`NAV-ENABLE-I01`)

![Modified model](../../../../generated/examples/NAV-ENABLE-I01-after.svg)

A public ticket now exposes its passenger.
