[Presence](README.md) · [Catalogue](../../../../README.md)

# Add class

[`ADD-CLS`](add-cls.yaml) (Class, Presence, atomic, core)

Introduce a distinct class with a name that is available in the model.

**Requirement** The billing schema must include invoices and must exclude biometric profiles. The designer may include receipts.

**Applicability** A fresh classifier name is available.

**Original model**

![Original model](../../../../generated/examples/ADD-CLS-before.svg)

### Valid — Introduces an optional concept (`ADD-CLS-V01`)

![Modified model](../../../../generated/examples/ADD-CLS-V01-after.svg)

Receipts are permitted and no invoice is required to have one.

### Invalid — Introduces a forbidden concept (`ADD-CLS-I01`)

![Modified model](../../../../generated/examples/ADD-CLS-I01-after.svg)

Even an unused profile class violates the explicit ban.
