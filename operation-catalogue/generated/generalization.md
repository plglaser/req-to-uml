# Change generalization

[All families](coverage.md) / [Tree](../diagrams/generalization.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Change generalization operations and variants](../diagrams/generalization.svg)

## Change subclass

[`GEN-CHILD`](../core/atomic/generalization/child/gen-child.yaml) (Generalization, Child, atomic, core)

Change which class inherits from the parent in an existing generalization.

**Requirement** Students and teachers are people.

**Applicability** The new subtype edge is acyclic and no membership or feature conflict follows.

### Valid — Retains the original subtype relationship (`GEN-CHILD-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/GEN-CHILD-V01-before.svg) | ![Modified model](examples/GEN-CHILD-V01-after.svg) |

Student and Teacher still inherit from Person through Member. Neither needs the direct path.

### Invalid — Loses a required subtype relationship (`GEN-CHILD-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/GEN-CHILD-before.svg) | ![Modified model](examples/GEN-CHILD-I01-after.svg) |

A student is no longer guaranteed to be a person.

## Change superclass

[`GEN-PARENT`](../core/atomic/generalization/parent/gen-parent.yaml) (Generalization, Parent, atomic, core)

Change the superclass of an existing generalization while keeping the subclass.

**Requirement** Students must be people. All students at this school are registered, so the school may classify them as registered people.

**Applicability** The new parent creates no cycle, feature conflict or ill-formed set.

**Original model**

![Original model](examples/GEN-PARENT-before.svg)

### Valid — Retains the required ancestor (`GEN-PARENT-V01`)

![Modified model](examples/GEN-PARENT-V01-after.svg)

RegisteredPerson specializes Person and every student is registered.

### Invalid — Loses the required ancestor (`GEN-PARENT-I01`)

![Modified model](examples/GEN-PARENT-I01-after.svg)

Record has no connection to Person, so students lose that ancestry.

## Change set coverage

[`GEN-COVER`](../extended/atomic/generalization-set/coverage/gen-cover.yaml) (Generalization set, Coverage, atomic, extended)

Change whether every instance of the parent must belong to at least one subtype in the set.

**Requirement** Every account is savings or checking.

**Applicability** The set and all its members are known.

### Valid — Keeps every instance in a listed subtype (`GEN-COVER-V01`)

| Original | Modified |
|---|---|
| ![Original model](examples/GEN-COVER-V01-before.svg) | ![Modified model](examples/GEN-COVER-V01-after.svg) |

The rule still excludes accounts of neither type.

### Invalid — Allows instances outside all listed subtypes (`GEN-COVER-I01`)

| Original | Modified |
|---|---|
| ![Original model](examples/GEN-COVER-before.svg) | ![Modified model](examples/GEN-COVER-I01-after.svg) |

An account can now belong to neither type.

## Change set disjointness

[`GEN-DISJOINT`](../extended/atomic/generalization-set/disjointness/gen-disjoint.yaml) (Generalization set, Disjointness, atomic, extended)

Change whether an instance may belong to several subtypes in the same set.

**Applicability** The generalization set has at least two members.

### Valid — Keeps mutually exclusive subtypes disjoint (`GEN-DISJOINT-V01`)

**Requirement** An account cannot be both savings and checking.

| Original | Modified |
|---|---|
| ![Original model](examples/GEN-DISJOINT-before.svg) | ![Modified model](examples/GEN-DISJOINT-V01-after.svg) |

The independent rule still prevents dual membership.

### Invalid — Forbids a permitted subtype overlap (`GEN-DISJOINT-I01`)

**Requirement** A person may study and work at the same time.

| Original | Modified |
|---|---|
| ![Original model](examples/GEN-DISJOINT-I01-before.svg) | ![Modified model](examples/GEN-DISJOINT-I01-after.svg) |

A working student is excluded.
