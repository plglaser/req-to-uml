# UML transformation catalogue

[**Core**](core/README.md) / [**Extended**](extended/README.md) / [**Coverage matrix**](generated/constructs.md) / [**By family**](generated/coverage.md)

The catalogue covers static conceptual class diagrams. Its directories follow scope, kind, construct and property. Each operation has a YAML definition and a Markdown page containing the requirement, original model, valid and invalid examples.

```text
core/ or extended/
├── atomic/
│   └── construct/
│       └── property/
│           ├── operation.yaml
│           └── operation.md
└── composite/
    └── primary-construct/
        └── family/
            ├── operation.yaml
            └── operation.md
```

Start with [Core](core/README.md) or [Extended](extended/README.md) and follow the directory READMEs. For example, [Attribute → Name → Rename](core/atomic/attribute/name/ren-attr.md). The [family view](generated/coverage.md) groups the same definitions by edit family.

| Scope | Atomic | Composite | Total |
|---|---:|---:|---:|
| Core structural constructs | 44 | 28 | 72 |
| Extended generalization sets and explicit predicates | 16 | 4 | 20 |

Atomic operations change one property or add or delete one element. Composite operations combine edits into a named transformation and are indexed by their primary construct and family.

Each example starts from a valid original. **Valid** means the result satisfies all stated requirements. **Invalid** means at least one fails. A compatible addition or redundant fact is allowed unless the requirements prohibit it. A feature that must be supported can have a lower bound of zero. Deleting that feature can still be invalid. A missing outcome is marked **N/A** with a reason. Independent review determines the verdict for each dataset model.

The [Draw.io file](diagrams/taxonomy.drawio) and [family tree](diagrams/taxonomy.svg) provide an alternative view. The first page groups all operations by family. Each subsequent page focuses on one family. In the standalone trees, hover over a variant for its requirement and rationale.

## Example branch

![Extract family, its four operations and eight intended variants](diagrams/extract.svg)

In [Extract linking class](core/composite/binary-association/extract/ext-link.yaml), introducing an Ownership object preserves the required owner when every account has exactly one such object and each object identifies a customer. Making the customer optional permits an ownerless account. The same kind of edit can have either effect.

## PlantUML examples

All 92 operations and 179 variants have PlantUML examples. The [Dataset Explorer](../dataset-explorer/README.md) and the family pages use the same SVGs. They illustrate the operations independently of the experimental models.

Start with the requirement and original model. If the starting models or requirements differ, read each variant with its own original and requirement. Blue labels and connectors emphasize changes. For deletions, look for the element named in the variant that disappears from the original.

- A yellow note states a constraint in braces or identifies a generalization set by listing its subtypes. A complete set covers every instance of the parent. A disjoint set prohibits membership in two listed subtypes at once.
- An italic class name indicates an abstract class. A hollow triangle points to a superclass.
- In navigation examples, an arrow points to a reachable end and a cross marks a blocked end. In ownership examples, a hollow diamond marks shared aggregation and a filled diamond marks composition.

| Example | What to compare |
|---|---|
| [Rename attribute](core/atomic/attribute/name/ren-attr.md) | Which name still denotes the current balance after a deposit |
| [Extract superclass](core/composite/class/extract/ext-super.md) | Which fields students inherit from Person |
| [Decrease attribute maximum](core/atomic/attribute/multiplicity/mul-attr-high-down.md) | Whether the directory still accepts three email addresses |
| [Decrease end minimum](core/atomic/association-end/multiplicity/mul-end-low-down.md) | Why solo bookings are optional and empty bookings are forbidden |
| [Inline linking class](core/composite/class/inline/inl-link.md) | Whether the direct link must retain weekly hours |

## Family guide

Each link opens a tree followed by the operation definitions, applicability conditions and variant examples.

| Atomic edits | Atomic edits | Composite transformations |
|---|---|---|
| [Rename](generated/rename.md) | [Redirect endpoint](generated/endpoint.md) | [Extract](generated/extract.md) |
| [Add](generated/add.md) | [Change aggregation](generated/aggregation.md) | [Inline](generated/inline.md) |
| [Delete](generated/delete.md) | [Change navigability](generated/navigability.md) | [Split](generated/split.md) |
| [Move](generated/move.md) | [Change generalization](generated/generalization.md) | [Merge](generated/merge.md) |
| [Change type](generated/type.md) | [Change abstraction](generated/abstraction.md) | [Change representation](generated/representation.md) |
| [Change multiplicity](generated/multiplicity.md) | [Change invariant](generated/invariant.md) | [Reverse](generated/reverse.md) |

The [coverage matrix](generated/coverage.md) counts definitions by target and distinguishes the two intended effects. The [scope](scope.md) documents exclusions and the extended operations. The [inventory](generated/inventory.md) records notation found in the 45 original diagrams. The [methodology](methodology.md) and [literature mapping](evidence.md) explain the classification criteria.

## Editing the catalogue

[Taxonomy YAML](taxonomy.yaml) registers the families, their kinds, the target codes and the atomic property matrix. List each atomic ID exactly once under its construct and property. Store its YAML file at `scope/atomic/construct/property/id.yaml`. Store composites at `scope/composite/primary-construct/family/id.yaml`. The builder checks these locations against the registry. Family folder values in the registry name generated pages and diagrams. For example, [ren-attr.yaml](core/atomic/attribute/name/ren-attr.yaml) contains one preserving and one violating variant. [del-set-name.yaml](extended/atomic/generalization-set/name/del-set-name.yaml) explains why clearing an administrative identifier has no violating variant under its assumptions.

Edit YAML definitions and regenerate the adjacent Markdown pages and directory READMEs. Keep operation IDs stable. Give each variant a unique ID, an intended effect, a name and a rationale. Use `V01`, `V02` and so on for preserving variants and `I01`, `I02` for violating ones. If an effect is inapplicable, explain it under `limitations`. Set `scope: extended` for generalization sets, explicit invariants and conversions involving them. Keep core examples free of explicit predicates and set annotations. A named case in an example supplies context. Examples without a case are illustrative.

### Name a variant

Start with a present-tense verb and describe the effect in terms that apply across domains. Use parallel wording within a pair. For [Rename role](core/atomic/association-end/role-name/ren-role.yaml), “Names the same participant role” and “Names a different participant role” apply to any association end. The requirement, diagrams and rationale explain how the first opponent can differ from the boss.

Give variants separate IDs when a reviewer needs different evidence to distinguish them. A synonym and a recognized abbreviation both name the same property. [Change invariant](extended/atomic/invariant/predicate/con-edit.yaml) has two violating variants because admitting a forbidden state and excluding a permitted state require different counterexamples.

### Write a diagram example

1. Set `format: plantuml` and write the operation’s `requirement` and `before` model. Use YAML literal blocks (`|-`) for PlantUML bodies. The builder adds `@startuml`, styling and `@enduml`.
2. Give each variant a complete `after` model. Include the unchanged context needed to interpret it. The optional `highlight` list names exact visible labels to emphasize in the modified SVG. Use `"link(Ticket,Passenger)"` to highlight a connector by its two endpoints in source order.
3. Use a shared starting model and requirement where possible. Override `before` when the initial model differs. In [Delete role name](core/atomic/association-end/role-name/del-role.yaml), only one starting model has an association name that also identifies the parent.
4. Override `requirement` with the full wording when a variant needs a different obligation. It applies to both diagrams in that variant. In [Inline linking class](core/composite/class/inline/inl-link.yaml), the example that requires weekly hours begins with a field for them.
5. Check that the original satisfies its requirement and explain why the result preserves it or give a counterexample.

For an association, use PlantUML syntax such as `Customer "1" - "1..5" Account`. Declare an isolated class explicitly if removing or redirecting a connector would otherwise make it disappear.

### Build and check

Run from the repository root with Python and PyYAML. Regenerating example SVGs also requires Java, Graphviz and a local PlantUML jar. The committed examples use PlantUML 1.2026.9. Save manual edits to a separate copy of the Draw.io file before regenerating the trees.

```sh
python3 operation-catalogue/scripts/build.py --diagrams --plantuml /path/to/plantuml.jar
python3 operation-catalogue/scripts/build.py --check
python3 -m pytest test/catalogue
```

The first command rebuilds Markdown, taxonomy trees and example SVGs. Omit `--diagrams` to leave the trees alone. Omit `--plantuml` to reuse existing example SVGs. The default `--check` verifies the generated documentation, trees and checksums of the example sources and previews without Java. Add `--plantuml /path/to/plantuml.jar` to `--check` to compare fresh renders as well.
