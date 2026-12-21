# Operation coverage

[By construct and property](constructs.md) · [By family](#operation-coverage)

18 families, 92 operations, 92 preserving and 87 violating patterns. These are intended effects under stated assumptions. [Review guidance](../methodology.md) / [Scope](../scope.md) / [Complete tree](../diagrams/taxonomy.svg)

Select a family for examples and reasons, or a tree to see its branches. A missing effect has an explanation in the operation file.

| Family | Tree | Operations | Preserving | Violating |
|---|---|---:|---:|---:|
| [Rename](rename.md) | [REN](../diagrams/rename.svg) | 9 | 9 | 7 |
| [Add](add.md) | [ADD](../diagrams/add.svg) | 14 | 14 | 12 |
| [Delete](delete.md) | [DEL](../diagrams/delete.svg) | 14 | 14 | 12 |
| [Move](move.md) | [MOV](../diagrams/move.svg) | 3 | 3 | 3 |
| [Change type](type.md) | [TYP](../diagrams/type.svg) | 1 | 1 | 1 |
| [Change multiplicity](multiplicity.md) | [MUL](../diagrams/multiplicity.svg) | 8 | 8 | 8 |
| [Redirect endpoint](endpoint.md) | [END](../diagrams/endpoint.svg) | 1 | 1 | 1 |
| [Change aggregation](aggregation.md) | [REL](../diagrams/aggregation.svg) | 1 | 1 | 1 |
| [Change navigability](navigability.md) | [NAV](../diagrams/navigability.svg) | 2 | 2 | 2 |
| [Change generalization](generalization.md) | [GEN](../diagrams/generalization.svg) | 4 | 4 | 4 |
| [Change abstraction](abstraction.md) | [ABS](../diagrams/abstraction.svg) | 2 | 2 | 2 |
| [Change invariant](invariant.md) | [CON](../diagrams/invariant.svg) | 1 | 1 | 2 |
| [Extract](extract.md) | [EXT](../diagrams/extract.svg) | 4 | 4 | 4 |
| [Inline](inline.md) | [INL](../diagrams/inline.svg) | 4 | 4 | 4 |
| [Split](split.md) | [SPL](../diagrams/split.svg) | 5 | 5 | 5 |
| [Merge](merge.md) | [MRG](../diagrams/merge.svg) | 5 | 5 | 5 |
| [Change representation](representation.md) | [REP](../diagrams/representation.svg) | 10 | 10 | 10 |
| [Reverse](reverse.md) | [REV](../diagrams/reverse.svg) | 4 | 4 | 4 |

The matrices count operations by primary target. A dash means there is no separate definition at that intersection. Select a count for the corresponding family.

## Atomic operations (60)

| Target | REN | ADD | DEL | MOV | TYP | MUL | END | REL | NAV | GEN | ABS | CON | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Class | [1](rename.md) | [1](add.md) | [1](delete.md) | — | — | — | — | — | — | — | [2](abstraction.md) | — | **5** |
| Attribute | [1](rename.md) | [1](add.md) | [1](delete.md) | [1](move.md) | [1](type.md) | [4](multiplicity.md) | — | — | — | — | — | — | **9** |
| Binary association | [1](rename.md) | [2](add.md) | [2](delete.md) | — | — | — | — | — | — | — | — | — | **5** |
| Association end | [1](rename.md) | [1](add.md) | [1](delete.md) | — | — | [4](multiplicity.md) | [1](endpoint.md) | [1](aggregation.md) | [2](navigability.md) | — | — | — | **11** |
| Association class | [1](rename.md) | [1](add.md) | [1](delete.md) | — | — | — | — | — | — | — | — | — | **3** |
| Generalization | — | [1](add.md) | [1](delete.md) | — | — | — | — | — | — | [2](generalization.md) | — | — | **4** |
| Generalization set | [1](rename.md) | [3](add.md) | [3](delete.md) | — | — | — | — | — | — | [2](generalization.md) | — | — | **9** |
| Enumeration | [1](rename.md) | [1](add.md) | [1](delete.md) | — | — | — | — | — | — | — | — | — | **3** |
| Enumeration literal | [1](rename.md) | [1](add.md) | [1](delete.md) | [1](move.md) | — | — | — | — | — | — | — | — | **4** |
| Invariant | [1](rename.md) | [2](add.md) | [2](delete.md) | [1](move.md) | — | — | — | — | — | — | — | [1](invariant.md) | **7** |

## Composite operations (32)

| Target | EXT | INL | SPL | MRG | REP | REV | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| Class | [2](extract.md) | [4](inline.md) | [1](split.md) | [1](merge.md) | [2](representation.md) | — | **10** |
| Attribute | — | — | [1](split.md) | [1](merge.md) | [1](representation.md) | — | **3** |
| Binary association | [1](extract.md) | — | [1](split.md) | [1](merge.md) | [2](representation.md) | [3](reverse.md) | **8** |
| Association end | — | — | — | — | [1](representation.md) | — | **1** |
| Association class | — | — | — | — | [2](representation.md) | — | **2** |
| Generalization | [1](extract.md) | — | — | — | — | [1](reverse.md) | **2** |
| Generalization set | — | — | — | — | — | — | **0** |
| Enumeration | — | — | [1](split.md) | [1](merge.md) | [1](representation.md) | — | **3** |
| Enumeration literal | — | — | — | — | — | — | **0** |
| Invariant | — | — | [1](split.md) | [1](merge.md) | [1](representation.md) | — | **3** |
