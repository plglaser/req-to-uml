[Change representation](README.md) · [Catalogue](../../../../README.md)

# Linking class to association class

[`REP-LINK-ACL`](rep-link-acl.yaml) (Class, Change representation, composite, core)

Convert an ordinary linking class to an association class.

**Applicability** The linking objects have two identifiable participants.

### Valid — Preserves one record per participant pair (`REP-LINK-ACL-V01`)

**Requirement** A person can have at most one membership in total. Record the start and end dates of that membership.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REP-LINK-ACL-before.svg) | ![Modified model](../../../../generated/examples/REP-LINK-ACL-V01-after.svg) |

The dates remain attached to the same person and club.

### Invalid — Collapses repeated links between the same pair (`REP-LINK-ACL-I01`)

**Requirement** A person may rejoin the same club. Keep the start and end dates of every membership period. An association class stores one record per pair.

| Original | Modified |
|---|---|
| ![Original model](../../../../generated/examples/REP-LINK-ACL-I01-before.svg) | ![Modified model](../../../../generated/examples/REP-LINK-ACL-I01-after.svg) |

A second period cannot be recorded for the same pair.
