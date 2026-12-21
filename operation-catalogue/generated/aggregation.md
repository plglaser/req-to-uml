# Change aggregation

[All families](coverage.md) / [Tree](../diagrams/aggregation.svg) / [YAML files](../operations/aggregation/)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Change aggregation operations and variants](../diagrams/aggregation.svg)

## Change aggregation kind

[`REL-KIND`](../operations/aggregation/kind.yaml) (Association end, Aggregation, atomic, core)

Set aggregation at one end to none, shared or composite.

**Requirement** Players may join several teams at once. An omitted team count places no additional restriction on membership.

**Applicability** The whole end is known and the new kind respects UML ownership rules.

**Original model**

![Original model](examples/REL-KIND-before.svg)

### Valid — Allows parts to be shared (`REL-KIND-V01`)

![Modified model](examples/REL-KIND-V01-after.svg)

Two teams can still share a player.

### Invalid — Imposes exclusive ownership (`REL-KIND-I01`)

![Modified model](examples/REL-KIND-I01-after.svg)

A part cannot have two composite owners at the same time.
