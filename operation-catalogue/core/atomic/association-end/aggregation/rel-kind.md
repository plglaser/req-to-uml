[Aggregation](README.md) · [Catalogue](../../../../README.md)

# Change aggregation kind

[`REL-KIND`](rel-kind.yaml) (Association end, Aggregation, atomic, core)

Set aggregation at one end to none, shared or composite.

**Requirement** Players may join several teams at once. An omitted team count places no additional restriction on membership.

**Applicability** The whole end is known and the new kind respects UML ownership rules.

**Original model**

![Original model](../../../../generated/examples/REL-KIND-before.svg)

### Valid — Allows parts to be shared (`REL-KIND-V01`)

![Modified model](../../../../generated/examples/REL-KIND-V01-after.svg)

Two teams can still share a player.

### Invalid — Imposes exclusive ownership (`REL-KIND-I01`)

![Modified model](../../../../generated/examples/REL-KIND-I01-after.svg)

A part cannot have two composite owners at the same time.
