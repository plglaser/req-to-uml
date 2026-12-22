[Extract](README.md) · [Catalogue](../../../../README.md)

# Extract linking class

[`EXT-LINK`](ext-link.yaml) (Binary association, Extract, composite, core)

Replace a direct association with a linking class and two associations.

**Requirement** Each customer owns one to five accounts. Each account has exactly one customer as its owner.

**Applicability** Identify both ends, their bounds and any uniqueness or link identity requirements.

**Original model**

![Original model](../../../../generated/examples/EXT-LINK-before.svg)

### Valid — Requires both participants on every link (`EXT-LINK-V01`)

![Modified model](../../../../generated/examples/EXT-LINK-V01-after.svg)

Following an account’s single ownership record always leads to one customer.

### Invalid — Allows a link to lack a required participant (`EXT-LINK-I01`)

![Modified model](../../../../generated/examples/EXT-LINK-I01-after.svg)

An ownership record can lack a customer. Its account then has no owner.
