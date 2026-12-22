[Owner](README.md) · [Catalogue](../../../../README.md)

# Move literal

[`MOV-LIT`](mov-lit.yaml) (Enumeration literal, Owner, atomic, core)

Transfer a literal between enumeration domains.

**Requirement** A traffic signal must support red. The designer may omit support for amber.

**Applicability** The source owns the literal and the destination admits it without collision.

**Original model**

![Original model](../../../../generated/examples/MOV-LIT-before.svg)

### Valid — Transfers an optional value (`MOV-LIT-V01`)

![Modified model](../../../../generated/examples/MOV-LIT-V01-after.svg)

Red remains available to traffic signals.

### Invalid — Transfers a required value (`MOV-LIT-I01`)

![Modified model](../../../../generated/examples/MOV-LIT-I01-after.svg)

A warning may be red but a traffic signal no longer can.
