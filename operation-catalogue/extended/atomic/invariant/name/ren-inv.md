[Name](README.md) · [Catalogue](../../../../README.md)

# Rename invariant

[`REN-INV`](ren-inv.yaml) (Invariant, Name, atomic, extended)

Rename a named invariant without editing its predicate.

**Requirement** A customer can own at most five accounts.

**Applicability** The target has a name and a distinct replacement is available. Update references consistently.

**Original model**

![Original model](../../../../generated/examples/REN-INV-before.svg)

### Valid — Preserves the predicate (`REN-INV-V01`)

![Modified model](../../../../generated/examples/REN-INV-V01-after.svg)

Only the rule’s name changes. The limit stays at five.

**Invalid — N/A.** Changing the predicate would be CON-EDIT. An identifier change alone has no violating case here.
