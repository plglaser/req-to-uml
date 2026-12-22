[Presence](README.md) · [Catalogue](../../../../README.md)

# Delete enumeration

[`DEL-ENUM`](del-enum.yaml) (Enumeration, Presence, atomic, core)

Remove an enumeration and account for all typed uses.

**Requirement** An exchange must publish its supported currency codes. The exchange leaves the choice of whether to publish print formats to the designer.

**Applicability** No unresolved typed uses or literal references will remain.

**Original model**

![Original model](../../../../generated/examples/DEL-ENUM-before.svg)

### Valid — Removes an optional value domain (`DEL-ENUM-V01`)

![Modified model](../../../../generated/examples/DEL-ENUM-V01-after.svg)

No currency information is lost.

### Invalid — Removes a required value domain (`DEL-ENUM-I01`)

![Modified model](../../../../generated/examples/DEL-ENUM-I01-after.svg)

The exchange no longer publishes a currency domain.
