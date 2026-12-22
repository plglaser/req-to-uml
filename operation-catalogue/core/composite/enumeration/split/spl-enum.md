[Split](README.md) · [Catalogue](../../../../README.md)

# Split enumeration

[`SPL-ENUM`](spl-enum.yaml) (Enumeration, Split, composite, core)

Partition a value domain into separately typed domains.

**Requirement** Record a shipment’s mode (road or rail) and service (standard or express). Support all four combinations.

**Applicability** Each old literal has a defined destination and consumers can be updated.

**Original model**

![Original model](../../../../generated/examples/SPL-ENUM-before.svg)

### Valid — Retains every required option (`SPL-ENUM-V01`)

![Modified model](../../../../generated/examples/SPL-ENUM-V01-after.svg)

The two fields encode all four combinations.

### Invalid — Omits a required option (`SPL-ENUM-I01`)

![Modified model](../../../../generated/examples/SPL-ENUM-I01-after.svg)

Neither road nor rail shipments can use express service.
