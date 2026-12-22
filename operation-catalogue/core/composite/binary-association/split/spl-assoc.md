[Split](README.md) · [Catalogue](../../../../README.md)

# Split association

[`SPL-ASSOC`](spl-assoc.yaml) (Binary association, Split, composite, core)

Partition a relationship into several distinct relationships.

**Applicability** One relationship can be partitioned using a known criterion.

### Valid — Preserves all attendance options (`SPL-ASSOC-V01`)

**Requirement** Record which events each member attends. Members may attend any number of events, online or in person.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/SPL-ASSOC-before.svg) | ![Modified model](../../../../generated/examples/SPL-ASSOC-V01-after.svg) |

Combining the two lists recovers all attended events without limiting either list.

### Invalid — Loses the combined upper bound (`SPL-ASSOC-I01`)

**Requirement** Record which events each member attends. Each member can attend at most five events in total.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/SPL-ASSOC-I01-before.svg) | ![Modified model](../../../../generated/examples/SPL-ASSOC-I01-after.svg) |

Three online and three different in-person events exceed the limit of five.
