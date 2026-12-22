[Split](README.md) · [Catalogue](../../../../README.md)

# Split class

[`SPL-CLS`](spl-cls.yaml) (Class, Split, composite, core)

Partition a concept into separately related concepts.

**Requirement** Every membership identifies exactly one person.

**Applicability** One concept contains two coherent groups of facts.

**Original model**

![Original model](../../../../generated/examples/SPL-CLS-before.svg)

### Valid — Links the new classes one to one (`SPL-CLS-V01`)

![Modified model](../../../../generated/examples/SPL-CLS-V01-after.svg)

Each membership still identifies a single person.

### Invalid — Allows multiple matches where one is required (`SPL-CLS-I01`)

![Modified model](../../../../generated/examples/SPL-CLS-I01-after.svg)

The same membership can now name two people.
