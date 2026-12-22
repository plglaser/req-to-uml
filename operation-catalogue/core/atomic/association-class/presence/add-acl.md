[Presence](README.md) · [Catalogue](../../../../README.md)

# Add association class

[`ADD-ACL`](add-acl.yaml) (Association class, Presence, atomic, core)

Create an association class with its two ends.

**Requirement** A school can choose whether to track course completions. If it does, every completion must record its date.

**Applicability** Two participants can be related by a new association class.

**Original model**

![Original model](../../../../generated/examples/ADD-ACL-before.svg)

### Valid — Records the required link information (`ADD-ACL-V01`)

![Modified model](../../../../generated/examples/ADD-ACL-V01-after.svg)

Each completed student–course pair has a date.

### Invalid — Omits required link information (`ADD-ACL-I01`)

![Modified model](../../../../generated/examples/ADD-ACL-I01-after.svg)

A completion with only the comment “passed” leaves its date unknown.
