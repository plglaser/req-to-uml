[Change representation](README.md) · [Catalogue](../../../../README.md)

# Attribute to association

[`REP-ATTR-ASSOC`](rep-attr-assoc.yaml) (Attribute, Change representation, composite, core)

Replace a typed attribute by an explicit association.

**Requirement** Each department must have exactly one manager.

**Applicability** The attribute refers to a classifier.

**Original model**

![Original model](../../../../generated/examples/REP-ATTR-ASSOC-before.svg)

### Valid — Keeps a required reference mandatory (`REP-ATTR-ASSOC-V01`)

![Modified model](../../../../generated/examples/REP-ATTR-ASSOC-V01-after.svg)

The mandatory end still identifies one manager.

### Invalid — Makes a required reference optional (`REP-ATTR-ASSOC-I01`)

![Modified model](../../../../generated/examples/REP-ATTR-ASSOC-I01-after.svg)

A department could have no manager.
