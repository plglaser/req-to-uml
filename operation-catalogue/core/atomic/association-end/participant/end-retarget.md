[Participant](README.md) · [Catalogue](../../../../README.md)

# Retarget association end

[`END-RETARGET`](end-retarget.yaml) (Association end, Participant, atomic, core)

Replace the classifier at one identified association end.

**Requirement** Any customer may own an account, including individuals.

**Applicability** Identify the end even when multiple links have the same endpoints.

**Original model**

![Original model](../../../../generated/examples/END-RETARGET-before.svg)

### Valid — Retains all eligible participants (`END-RETARGET-V01`)

![Modified model](../../../../generated/examples/END-RETARGET-V01-after.svg)

Every customer is already required to be registered, so no owner is excluded.

### Invalid — Excludes an eligible participant (`END-RETARGET-I01`)

![Modified model](../../../../generated/examples/END-RETARGET-I01-after.svg)

An individual customer can no longer own an account.
