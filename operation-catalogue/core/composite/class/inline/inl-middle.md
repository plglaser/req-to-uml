[Inline](README.md) · [Catalogue](../../../../README.md)

# Remove intermediate class

[`INL-MIDDLE`](inl-middle.yaml) (Class, Inline, composite, core)

Bypass an intermediate superclass and redistribute its features.

**Requirement** Every employee has a name. Artists are the only creative employees and must also have an award count.

**Applicability** The intermediate class has an ancestor and at least one descendant.

**Original model**

![Original model](../../../../generated/examples/INL-MIDDLE-before.svg)

### Valid — Retains required inherited attributes (`INL-MIDDLE-V01`)

![Modified model](../../../../generated/examples/INL-MIDDLE-V01-after.svg)

If Artist is the only concrete kind of creative employee, every award count is retained.

### Invalid — Loses a required inherited attribute (`INL-MIDDLE-I01`)

![Modified model](../../../../generated/examples/INL-MIDDLE-I01-after.svg)

The number of awards for an artist is lost.
