[Parent](README.md) · [Catalogue](../../../../README.md)

# Change superclass

[`GEN-PARENT`](gen-parent.yaml) (Generalization, Parent, atomic, core)

Change the superclass of an existing generalization while keeping the subclass.

**Requirement** Students must be people. All students at this school are registered, so the school may classify them as registered people.

**Applicability** The new parent creates no cycle, feature conflict or ill-formed set.

**Original model**

![Original model](../../../../generated/examples/GEN-PARENT-before.svg)

### Valid — Retains the required ancestor (`GEN-PARENT-V01`)

![Modified model](../../../../generated/examples/GEN-PARENT-V01-after.svg)

RegisteredPerson specializes Person and every student is registered.

### Invalid — Loses the required ancestor (`GEN-PARENT-I01`)

![Modified model](../../../../generated/examples/GEN-PARENT-I01-after.svg)

Record has no connection to Person, so students lose that ancestry.
