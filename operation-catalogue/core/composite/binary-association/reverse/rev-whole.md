[Reverse](README.md) · [Catalogue](../../../../README.md)

# Reverse whole and part

[`REV-WHOLE`](rev-whole.yaml) (Binary association, Reverse, composite, core)

Transfer the whole designation to the opposite end.

**Requirement** A device owns its serial plate. A shared grouping of devices can be read in either direction and carries no lifetime constraint.

**Applicability** Both opposite ends admit whole ownership and the new direction is well formed.

**Original model**

![Original model](../../../../generated/examples/REV-WHOLE-before.svg)

### Valid — Preserves sharing without exclusive ownership (`REV-WHOLE-V01`)

![Modified model](../../../../generated/examples/REV-WHOLE-V01-after.svg)

Neither participant acquires exclusive ownership.

### Invalid — Reverses required ownership (`REV-WHOLE-I01`)

![Modified model](../../../../generated/examples/REV-WHOLE-I01-after.svg)

Removing the plate could now destroy the device.
