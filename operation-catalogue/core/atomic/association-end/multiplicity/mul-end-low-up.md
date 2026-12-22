[Multiplicity](README.md) · [Catalogue](../../../../README.md)

# Increase end minimum

[`MUL-END-LOW-UP`](mul-end-low-up.yaml) (Association end, Multiplicity, atomic, core)

Raise the minimum number of linked instances at one end.

**Requirement** A workshop must accept bookings for two, three or four participants. The organizer may also accept solo bookings. Empty bookings and groups larger than four are forbidden.

**Applicability** The new minimum exceeds the current minimum and does not exceed the maximum.

**Original model**

![Original model](../../../../generated/examples/MUL-END-LOW-UP-before.svg)

### Valid — Excludes only an optional count (`MUL-END-LOW-UP-V01`)

![Modified model](../../../../generated/examples/MUL-END-LOW-UP-V01-after.svg)

Only solo bookings are excluded. Groups of two, three and four can still book.

### Invalid — Excludes a required count (`MUL-END-LOW-UP-I01`)

![Modified model](../../../../generated/examples/MUL-END-LOW-UP-I01-after.svg)

A booking for two participants is no longer possible because the new minimum is three.
