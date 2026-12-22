# Change multiplicity

[All families](coverage.md) / [Tree](../diagrams/multiplicity.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Change multiplicity operations and variants](../diagrams/multiplicity.svg)

## Decrease attribute maximum

[`MUL-ATTR-HIGH-DOWN`](../core/atomic/attribute/multiplicity/mul-attr-high-down.yaml) (Attribute, Multiplicity, atomic, core)

Lower the maximum number of values.

**Requirement** The directory must support contacts with one, two or three email addresses. Support for a fourth address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The new maximum is smaller than the current maximum and at least as large as the minimum.

**Original model**

![Original model](examples/MUL-ATTR-HIGH-DOWN-before.svg)

### Valid — Excludes only an optional count (`MUL-ATTR-HIGH-DOWN-V01`)

![Modified model](examples/MUL-ATTR-HIGH-DOWN-V01-after.svg)

Only the optional fourth address is lost. A contact can still have one, two or three addresses.

### Invalid — Excludes a required count (`MUL-ATTR-HIGH-DOWN-I01`)

![Modified model](examples/MUL-ATTR-HIGH-DOWN-I01-after.svg)

The new maximum rejects a contact with three addresses, which the directory must support.

## Increase attribute maximum

[`MUL-ATTR-HIGH-UP`](../core/atomic/attribute/multiplicity/mul-attr-high-up.yaml) (Attribute, Multiplicity, atomic, core)

Raise the maximum number of values or make it unlimited.

**Requirement** The directory must support contacts with one, two or three email addresses. Support for a fourth address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The current maximum is finite. The new maximum is larger or unlimited.

**Original model**

![Original model](examples/MUL-ATTR-HIGH-UP-before.svg)

### Valid — Admits an optional count (`MUL-ATTR-HIGH-UP-V01`)

![Modified model](examples/MUL-ATTR-HIGH-UP-V01-after.svg)

The directory now accepts a fourth address and still rejects a fifth.

### Invalid — Admits a forbidden count (`MUL-ATTR-HIGH-UP-I01`)

![Modified model](examples/MUL-ATTR-HIGH-UP-I01-after.svg)

A contact can now have five addresses, exceeding the limit of four.

## Decrease attribute minimum

[`MUL-ATTR-LOW-DOWN`](../core/atomic/attribute/multiplicity/mul-attr-low-down.yaml) (Attribute, Multiplicity, atomic, core)

Lower the minimum number of values.

**Requirement** The directory must support contacts with two, three or four email addresses. Support for a single address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The current minimum is positive. The new minimum is nonnegative and smaller.

**Original model**

![Original model](examples/MUL-ATTR-LOW-DOWN-before.svg)

### Valid — Admits an optional count (`MUL-ATTR-LOW-DOWN-V01`)

![Modified model](examples/MUL-ATTR-LOW-DOWN-V01-after.svg)

The directory now accepts a single address. Every contact still has at least one address.

### Invalid — Admits a forbidden count (`MUL-ATTR-LOW-DOWN-I01`)

![Modified model](examples/MUL-ATTR-LOW-DOWN-I01-after.svg)

A contact can now have no email address.

## Increase attribute minimum

[`MUL-ATTR-LOW-UP`](../core/atomic/attribute/multiplicity/mul-attr-low-up.yaml) (Attribute, Multiplicity, atomic, core)

Raise the minimum number of values.

**Requirement** The directory must support contacts with two, three or four email addresses. Support for a single address is optional. The directory must reject contacts with no addresses or more than four.

**Applicability** The new minimum exceeds the current minimum and does not exceed the maximum.

**Original model**

![Original model](examples/MUL-ATTR-LOW-UP-before.svg)

### Valid — Excludes only an optional count (`MUL-ATTR-LOW-UP-V01`)

![Modified model](examples/MUL-ATTR-LOW-UP-V01-after.svg)

Only contacts with a single address are excluded. The directory still accepts two, three and four addresses.

### Invalid — Excludes a required count (`MUL-ATTR-LOW-UP-I01`)

![Modified model](examples/MUL-ATTR-LOW-UP-I01-after.svg)

The new minimum rejects a contact with two addresses, which the directory must support.

## Decrease end maximum

[`MUL-END-HIGH-DOWN`](../core/atomic/association-end/multiplicity/mul-end-high-down.yaml) (Association end, Multiplicity, atomic, core)

Lower the maximum number of linked instances at one end.

**Requirement** A workshop must accept bookings for one, two or three participants. The organizer may also accept groups of four. Empty bookings and groups larger than four are forbidden.

**Applicability** The new maximum is smaller than the current maximum and at least as large as the minimum.

**Original model**

![Original model](examples/MUL-END-HIGH-DOWN-before.svg)

### Valid — Excludes only an optional count (`MUL-END-HIGH-DOWN-V01`)

![Modified model](examples/MUL-END-HIGH-DOWN-V01-after.svg)

Only the optional group of four is excluded. Bookings for one, two and three participants remain possible.

### Invalid — Excludes a required count (`MUL-END-HIGH-DOWN-I01`)

![Modified model](examples/MUL-END-HIGH-DOWN-I01-after.svg)

Three participants can no longer share a booking because the new maximum is two.

## Increase end maximum

[`MUL-END-HIGH-UP`](../core/atomic/association-end/multiplicity/mul-end-high-up.yaml) (Association end, Multiplicity, atomic, core)

Raise the maximum number of linked instances or make it unlimited.

**Requirement** A workshop must accept bookings for one, two or three participants. The organizer may also accept groups of four. Empty bookings and groups larger than four are forbidden.

**Applicability** The current maximum is finite. The new maximum is larger or unlimited.

**Original model**

![Original model](examples/MUL-END-HIGH-UP-before.svg)

### Valid — Admits an optional count (`MUL-END-HIGH-UP-V01`)

![Modified model](examples/MUL-END-HIGH-UP-V01-after.svg)

Groups of four can now book. A group of five still exceeds the maximum.

### Invalid — Admits a forbidden count (`MUL-END-HIGH-UP-I01`)

![Modified model](examples/MUL-END-HIGH-UP-I01-after.svg)

A group of five can now book despite the four-person limit.

## Decrease end minimum

[`MUL-END-LOW-DOWN`](../core/atomic/association-end/multiplicity/mul-end-low-down.yaml) (Association end, Multiplicity, atomic, core)

Lower the minimum number of linked instances at one end.

**Requirement** A workshop must accept bookings for two, three or four participants. The organizer may also accept solo bookings. Empty bookings and groups larger than four are forbidden.

**Applicability** The current minimum is positive. The new minimum is nonnegative and smaller.

**Original model**

![Original model](examples/MUL-END-LOW-DOWN-before.svg)

### Valid — Admits an optional count (`MUL-END-LOW-DOWN-V01`)

![Modified model](examples/MUL-END-LOW-DOWN-V01-after.svg)

Solo bookings become possible. Each booking still needs at least one participant.

### Invalid — Admits a forbidden count (`MUL-END-LOW-DOWN-I01`)

![Modified model](examples/MUL-END-LOW-DOWN-I01-after.svg)

A booking can now exist without any participants.

## Increase end minimum

[`MUL-END-LOW-UP`](../core/atomic/association-end/multiplicity/mul-end-low-up.yaml) (Association end, Multiplicity, atomic, core)

Raise the minimum number of linked instances at one end.

**Requirement** A workshop must accept bookings for two, three or four participants. The organizer may also accept solo bookings. Empty bookings and groups larger than four are forbidden.

**Applicability** The new minimum exceeds the current minimum and does not exceed the maximum.

**Original model**

![Original model](examples/MUL-END-LOW-UP-before.svg)

### Valid — Excludes only an optional count (`MUL-END-LOW-UP-V01`)

![Modified model](examples/MUL-END-LOW-UP-V01-after.svg)

Only solo bookings are excluded. Groups of two, three and four can still book.

### Invalid — Excludes a required count (`MUL-END-LOW-UP-I01`)

![Modified model](examples/MUL-END-LOW-UP-I01-after.svg)

A booking for two participants is no longer possible because the new minimum is three.
