# Extract

[All families](coverage.md) / [Tree](../diagrams/extract.svg)

Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.

![Extract operations and variants](../diagrams/extract.svg)

## Extract superclass

[`EXT-SUPER`](../core/composite/class/extract/ext-super.yaml) (Class, Extract, composite, core)

Factor shared features into a new superclass.

**Requirement** Students and teachers must have names. Teachers must have a staff number. Students can enroll without one.

**Applicability** The proposed parent can be inserted without cycles or duplicate inherited features.

**Original model**

![Original model](examples/EXT-SUPER-before.svg)

### Valid — Generalizes only shared attributes (`EXT-SUPER-V01`)

![Modified model](examples/EXT-SUPER-V01-after.svg)

Both classes inherit name from Person. Only Teacher requires a staff number.

### Invalid — Extends a requirement to other subtypes (`EXT-SUPER-I01`)

![Modified model](examples/EXT-SUPER-I01-after.svg)

Student now inherits the mandatory staffNumber field. A student without one cannot enroll.

## Extract value class

[`EXT-VALUE`](../core/composite/class/extract/ext-value.yaml) (Class, Extract, composite, core)

Group attributes in a separate value class with an ownership path.

**Requirement** Every customer has both a first name and a last name.

**Applicability** The source class owns the fields and a new value type name is available.

**Original model**

![Original model](examples/EXT-VALUE-before.svg)

### Valid — Requires a value object for each owner (`EXT-VALUE-V01`)

![Modified model](examples/EXT-VALUE-V01-after.svg)

The two fields move together and every customer has one name object.

### Invalid — Makes a required value object optional (`EXT-VALUE-I01`)

![Modified model](examples/EXT-VALUE-I01-after.svg)

A customer can now exist without either name.

## Extract linking class

[`EXT-LINK`](../core/composite/binary-association/extract/ext-link.yaml) (Binary association, Extract, composite, core)

Replace a direct association with a linking class and two associations.

**Requirement** Each customer owns one to five accounts. Each account has exactly one customer as its owner.

**Applicability** Identify both ends, their bounds and any uniqueness or link identity requirements.

**Original model**

![Original model](examples/EXT-LINK-before.svg)

### Valid — Requires both participants on every link (`EXT-LINK-V01`)

![Modified model](examples/EXT-LINK-V01-after.svg)

Following an account’s single ownership record always leads to one customer.

### Invalid — Allows a link to lack a required participant (`EXT-LINK-I01`)

![Modified model](examples/EXT-LINK-I01-after.svg)

An ownership record can lack a customer. Its account then has no owner.

## Insert intermediate class

[`EXT-MIDDLE`](../core/composite/generalization/extract/ext-middle.yaml) (Generalization, Extract, composite, core)

Insert an intermediate superclass into a hierarchy.

**Requirement** Every account is either a savings or a checking account.

**Applicability** An existing inheritance path can be subdivided.

**Original model**

![Original model](examples/EXT-MIDDLE-before.svg)

### Valid — Prevents direct instances of the new class (`EXT-MIDDLE-V01`)

![Modified model](examples/EXT-MIDDLE-V01-after.svg)

No one can create a deposit account without a concrete subtype.

### Invalid — Allows direct instances of the new class (`EXT-MIDDLE-I01`)

![Modified model](examples/EXT-MIDDLE-I01-after.svg)

A direct instance of DepositAccount would be neither savings nor checking.
