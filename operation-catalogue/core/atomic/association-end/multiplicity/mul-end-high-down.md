[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Decrease end maximum

[`MUL-END-HIGH-DOWN`](mul-end-high-down.yaml) (Association end, Multiplicity, atomic, core)

Lower the maximum number of linked instances at one end.

**Requirement** A workshop must accept bookings for one, two or three participants. The organizer may also accept groups of four. Empty bookings and groups larger than four are forbidden.

**Applicability** The new maximum is smaller than the current maximum and at least as large as the minimum.

**Original model**

![Original model](../../../../generated/examples/MUL-END-HIGH-DOWN-before.svg)

### Valid — Excludes only an optional count (`MUL-END-HIGH-DOWN-V01`)

![Modified model](../../../../generated/examples/MUL-END-HIGH-DOWN-V01-after.svg)

Only the optional group of four is excluded. Bookings for one, two and three participants remain possible.

### Invalid — Excludes a required count (`MUL-END-HIGH-DOWN-I01`)

![Modified model](../../../../generated/examples/MUL-END-HIGH-DOWN-I01-after.svg)

Three participants can no longer share a booking because the new maximum is two.
