[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Decrease end minimum

[`MUL-END-LOW-DOWN`](mul-end-low-down.yaml) (Association end, Multiplicity, atomic, core)

Lower the minimum number of linked instances at one end.

**Requirement** A workshop must accept bookings for two, three or four participants. The organizer may also accept solo bookings. Empty bookings and groups larger than four are forbidden.

**Applicability** The current minimum is positive. The new minimum is nonnegative and smaller.

**Original model**

![Original model](../../../../generated/examples/MUL-END-LOW-DOWN-before.svg)

### Valid — Admits an optional count (`MUL-END-LOW-DOWN-V01`)

![Modified model](../../../../generated/examples/MUL-END-LOW-DOWN-V01-after.svg)

Solo bookings become possible. Each booking still needs at least one participant.

### Invalid — Admits a forbidden count (`MUL-END-LOW-DOWN-I01`)

![Modified model](../../../../generated/examples/MUL-END-LOW-DOWN-I01-after.svg)

A booking can now exist without any participants.
