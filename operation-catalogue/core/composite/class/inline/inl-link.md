[Inline](README.md) · [Catalogue](../../../../README.md)

# Inline linking class

[`INL-LINK`](inl-link.yaml) (Class, Inline, composite, core)

Contract a linking class into a direct association.

**Applicability** Each link object identifies two participants and a direct relationship is expressible.

### Valid — Retains all required link information (`INL-LINK-V01`)

**Requirement** Record which schools each teacher works at. Each teacher has at most one assignment in total.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/INL-LINK-before.svg) | ![Modified model](../../../../generated/examples/INL-LINK-V01-after.svg) |

Each assignment records just one teacher–school pair. The direct link preserves every pair.

### Invalid — Loses required link attributes (`INL-LINK-I01`)

**Requirement** Record which schools each teacher works at and their weekly hours at each school. Each teacher has at most one assignment in total.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/INL-LINK-I01-before.svg) | ![Modified model](../../../../generated/examples/INL-LINK-I01-after.svg) |

The direct link shows where a teacher works. It cannot distinguish 10 hours a week at a school from 20.
