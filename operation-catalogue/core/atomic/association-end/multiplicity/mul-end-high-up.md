[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Increase end maximum

[`MUL-END-HIGH-UP`](mul-end-high-up.yaml) (Association end, Multiplicity, atomic, core)

Raise the maximum number of linked instances or make it unlimited.

**Requirement** A workshop must accept bookings for one, two or three participants. The organizer may also accept groups of four. Empty bookings and groups larger than four are forbidden.

**Applicability** The current maximum is finite. The new maximum is larger or unlimited.

**Original model**

![Original model](../../../../generated/examples/MUL-END-HIGH-UP-before.svg)

### Valid — Admits an optional count (`MUL-END-HIGH-UP-V01`)

![Modified model](../../../../generated/examples/MUL-END-HIGH-UP-V01-after.svg)

Groups of four can now book. A group of five still exceeds the maximum.

### Invalid — Admits a forbidden count (`MUL-END-HIGH-UP-I01`)

![Modified model](../../../../generated/examples/MUL-END-HIGH-UP-I01-after.svg)

A group of five can now book despite the four-person limit.
