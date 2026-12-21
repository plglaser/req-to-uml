# Redirect endpoint

[All families](coverage.md) / [Tree](../diagrams/endpoint.svg) / [YAML files](../operations/endpoint/)

These examples assume a valid parent. The effects are provisional and depend on the stated requirements. Extended entries require explicit constraint support.

![Redirect endpoint operations and variants](../diagrams/endpoint.svg)

## Retarget association end

[`END-RETARGET`](../operations/endpoint/retarget.yaml) (Association end, atomic, core)

Replace the classifier at one identified association end.

**Requirement** Any customer may own an account, including individuals.

**Applicability** Identify the end even when multiple links have the same endpoints.

**Original model**

![Original model](examples/END-RETARGET-before.svg)

### Valid — Retains all eligible participants (`END-RETARGET-V01`)

![Modified model](examples/END-RETARGET-V01-after.svg)

Every customer is already required to be registered, so no owner is excluded.

### Invalid — Excludes an eligible participant (`END-RETARGET-I01`)

![Modified model](examples/END-RETARGET-I01-after.svg)

An individual customer can no longer own an account.
