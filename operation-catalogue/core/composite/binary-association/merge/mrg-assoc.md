[Merge](README.md) · [Catalogue](../../../../README.md)

# Merge associations

[`MRG-ASSOC`](mrg-assoc.yaml) (Binary association, Merge, composite, core)

Combine multiple relationships into one.

**Applicability** Both relationships admit a shared participant representation.

**Original model**

![Original model](../../../../generated/examples/MRG-ASSOC-before.svg)

### Valid — Retains all required information (`MRG-ASSOC-V01`)

**Requirement** Record which events each member attends. The organiser does not need the attendance mode.

![Modified model](../../../../generated/examples/MRG-ASSOC-V01-after.svg)

The combined list still identifies every event the member attends.

### Invalid — Loses required distinctions (`MRG-ASSOC-I01`)

**Requirement** Record online attendance and in-person attendance separately for each member and event.

![Modified model](../../../../generated/examples/MRG-ASSOC-I01-after.svg)

The link cannot tell an online attendee from an in-person attendee.
