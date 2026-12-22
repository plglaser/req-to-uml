[Change representation](README.md) · [Catalogue](../../../../README.md)

# End bound to invariant

[`REP-BOUND-INV`](rep-bound-inv.yaml) (Association end, Change representation, composite, extended)

Replace an end bound with a predicate over linked instances.

**Requirement** Each customer must have between one and five accounts.

**Applicability** An explicit invariant can count links at the chosen end.

**Original model**

![Original model](../../../../generated/examples/REP-BOUND-INV-before.svg)

### Valid — Preserves both bounds for each instance (`REP-BOUND-INV-V01`)

![Modified model](../../../../generated/examples/REP-BOUND-INV-V01-after.svg)

The rule enforces both bounds for each customer.

### Invalid — Omits the required minimum (`REP-BOUND-INV-I01`)

![Modified model](../../../../generated/examples/REP-BOUND-INV-I01-after.svg)

Zero accounts now satisfies the rule.
