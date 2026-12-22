[Disjointness](README.md) · [Catalogue](../../../../README.md)

# Change set disjointness

[`GEN-DISJOINT`](gen-disjoint.yaml) (Generalization set, Disjointness, atomic, extended)

Change whether an instance may belong to several subtypes in the same set.

**Applicability** The generalization set has at least two members.

### Valid — Keeps mutually exclusive subtypes disjoint (`GEN-DISJOINT-V01`)

**Requirement** An account cannot be both savings and checking.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/GEN-DISJOINT-before.svg) | ![Modified model](../../../../generated/examples/GEN-DISJOINT-V01-after.svg) |

The independent rule still prevents dual membership.

### Invalid — Forbids a permitted subtype overlap (`GEN-DISJOINT-I01`)

**Requirement** A person may study and work at the same time.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/GEN-DISJOINT-I01-before.svg) | ![Modified model](../../../../generated/examples/GEN-DISJOINT-I01-after.svg) |

A working student is excluded.
