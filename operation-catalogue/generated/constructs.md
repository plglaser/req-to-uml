# Operations by construct

[By family](coverage.md) · [Scope](../scope.md)

## Core (72)

### Atomic operations (44)

| Construct | Property | Operations |
|---|---|---|
| Class | Presence | [Add class](../core/atomic/class/presence/add-cls.md) · [Delete class](../core/atomic/class/presence/del-cls.md) |
| Class | Name | [Rename class](../core/atomic/class/name/ren-cls.md) |
| Class | Abstractness | [Make class abstract](../core/atomic/class/abstractness/abs-abstract.md) · [Make class concrete](../core/atomic/class/abstractness/abs-concrete.md) |
| Attribute | Presence | [Add attribute](../core/atomic/attribute/presence/add-attr.md) · [Delete attribute](../core/atomic/attribute/presence/del-attr.md) |
| Attribute | Name | [Rename attribute](../core/atomic/attribute/name/ren-attr.md) |
| Attribute | Type | [Change attribute type](../core/atomic/attribute/type/typ-attr.md) |
| Attribute | Owner | [Move attribute](../core/atomic/attribute/owner/mov-attr.md) |
| Attribute | Multiplicity | [Decrease attribute minimum](../core/atomic/attribute/multiplicity/mul-attr-low-down.md) · [Increase attribute minimum](../core/atomic/attribute/multiplicity/mul-attr-low-up.md) · [Decrease attribute maximum](../core/atomic/attribute/multiplicity/mul-attr-high-down.md) · [Increase attribute maximum](../core/atomic/attribute/multiplicity/mul-attr-high-up.md) |
| Binary association | Presence | [Add association](../core/atomic/binary-association/presence/add-assoc.md) · [Delete association](../core/atomic/binary-association/presence/del-assoc.md) |
| Binary association | Name | [Add association name](../core/atomic/binary-association/name/add-name.md) · [Delete association name](../core/atomic/binary-association/name/del-name.md) · [Rename association](../core/atomic/binary-association/name/ren-assoc.md) |
| Association end | Role name | [Add role name](../core/atomic/association-end/role-name/add-role.md) · [Delete role name](../core/atomic/association-end/role-name/del-role.md) · [Rename role](../core/atomic/association-end/role-name/ren-role.md) |
| Association end | Participant | [Retarget association end](../core/atomic/association-end/participant/end-retarget.md) |
| Association end | Multiplicity | [Decrease end minimum](../core/atomic/association-end/multiplicity/mul-end-low-down.md) · [Increase end minimum](../core/atomic/association-end/multiplicity/mul-end-low-up.md) · [Decrease end maximum](../core/atomic/association-end/multiplicity/mul-end-high-down.md) · [Increase end maximum](../core/atomic/association-end/multiplicity/mul-end-high-up.md) |
| Association end | Aggregation | [Change aggregation kind](../core/atomic/association-end/aggregation/rel-kind.md) |
| Association end | Navigability | [Enable navigation](../core/atomic/association-end/navigability/nav-enable.md) · [Disable navigation](../core/atomic/association-end/navigability/nav-disable.md) |
| Association class | Presence | [Add association class](../core/atomic/association-class/presence/add-acl.md) · [Delete association class](../core/atomic/association-class/presence/del-acl.md) |
| Association class | Name | [Rename association class](../core/atomic/association-class/name/ren-acl.md) |
| Generalization | Presence | [Add generalization](../core/atomic/generalization/presence/add-gen.md) · [Delete generalization](../core/atomic/generalization/presence/del-gen.md) |
| Generalization | Parent | [Change superclass](../core/atomic/generalization/parent/gen-parent.md) |
| Generalization | Child | [Change subclass](../core/atomic/generalization/child/gen-child.md) |
| Enumeration | Presence | [Add enumeration](../core/atomic/enumeration/presence/add-enum.md) · [Delete enumeration](../core/atomic/enumeration/presence/del-enum.md) |
| Enumeration | Name | [Rename enumeration](../core/atomic/enumeration/name/ren-enum.md) |
| Enumeration literal | Presence | [Add literal](../core/atomic/enumeration-literal/presence/add-lit.md) · [Delete literal](../core/atomic/enumeration-literal/presence/del-lit.md) |
| Enumeration literal | Name | [Rename literal](../core/atomic/enumeration-literal/name/ren-lit.md) |
| Enumeration literal | Owner | [Move literal](../core/atomic/enumeration-literal/owner/mov-lit.md) |

### Composite operations (28)

| Construct | Family | Operations |
|---|---|---|
| Class | Extract | [Extract superclass](../core/composite/class/extract/ext-super.md) · [Extract value class](../core/composite/class/extract/ext-value.md) |
| Class | Inline | [Inline linking class](../core/composite/class/inline/inl-link.md) · [Remove intermediate class](../core/composite/class/inline/inl-middle.md) · [Inline superclass](../core/composite/class/inline/inl-super.md) · [Inline value class](../core/composite/class/inline/inl-value.md) |
| Class | Split | [Split class](../core/composite/class/split/spl-cls.md) |
| Class | Merge | [Merge classes](../core/composite/class/merge/mrg-cls.md) |
| Class | Change representation | [Hierarchy to enumeration](../core/composite/class/representation/rep-hier-enum.md) · [Linking class to association class](../core/composite/class/representation/rep-link-acl.md) |
| Attribute | Split | [Split attribute](../core/composite/attribute/split/spl-attr.md) |
| Attribute | Merge | [Merge attributes](../core/composite/attribute/merge/mrg-attr.md) |
| Attribute | Change representation | [Attribute to association](../core/composite/attribute/representation/rep-attr-assoc.md) |
| Binary association | Extract | [Extract linking class](../core/composite/binary-association/extract/ext-link.md) |
| Binary association | Split | [Split association](../core/composite/binary-association/split/spl-assoc.md) |
| Binary association | Merge | [Merge associations](../core/composite/binary-association/merge/mrg-assoc.md) |
| Binary association | Change representation | [Association to association class](../core/composite/binary-association/representation/rep-assoc-acl.md) · [Association to attribute](../core/composite/binary-association/representation/rep-assoc-attr.md) |
| Binary association | Reverse | [Reverse navigation](../core/composite/binary-association/reverse/rev-nav.md) · [Exchange participant roles](../core/composite/binary-association/reverse/rev-roles.md) · [Reverse whole and part](../core/composite/binary-association/reverse/rev-whole.md) |
| Association class | Change representation | [Association class to association](../core/composite/association-class/representation/rep-acl-assoc.md) · [Association class to linking class](../core/composite/association-class/representation/rep-acl-link.md) |
| Generalization | Extract | [Insert intermediate class](../core/composite/generalization/extract/ext-middle.md) |
| Generalization | Reverse | [Reverse generalization](../core/composite/generalization/reverse/rev-gen.md) |
| Enumeration | Split | [Split enumeration](../core/composite/enumeration/split/spl-enum.md) |
| Enumeration | Merge | [Merge enumerations](../core/composite/enumeration/merge/mrg-enum.md) |
| Enumeration | Change representation | [Enumeration to hierarchy](../core/composite/enumeration/representation/rep-enum-hier.md) |

## Extended (20)

### Atomic operations (16)

| Construct | Property | Operations |
|---|---|---|
| Generalization set | Presence | [Add generalization set](../extended/atomic/generalization-set/presence/add-set.md) · [Delete generalization set](../extended/atomic/generalization-set/presence/del-set.md) |
| Generalization set | Name | [Add set name](../extended/atomic/generalization-set/name/add-set-name.md) · [Delete set name](../extended/atomic/generalization-set/name/del-set-name.md) · [Rename generalization set](../extended/atomic/generalization-set/name/ren-set.md) |
| Generalization set | Membership | [Add generalization to set](../extended/atomic/generalization-set/membership/add-member.md) · [Remove generalization from set](../extended/atomic/generalization-set/membership/del-member.md) |
| Generalization set | Coverage | [Change set coverage](../extended/atomic/generalization-set/coverage/gen-cover.md) |
| Generalization set | Disjointness | [Change set disjointness](../extended/atomic/generalization-set/disjointness/gen-disjoint.md) |
| Invariant | Presence | [Add invariant](../extended/atomic/invariant/presence/add-inv.md) · [Delete invariant](../extended/atomic/invariant/presence/del-inv.md) |
| Invariant | Name | [Add invariant name](../extended/atomic/invariant/name/add-inv-name.md) · [Delete invariant name](../extended/atomic/invariant/name/del-inv-name.md) · [Rename invariant](../extended/atomic/invariant/name/ren-inv.md) |
| Invariant | Context | [Move invariant](../extended/atomic/invariant/context/mov-inv.md) |
| Invariant | Predicate | [Change invariant predicate](../extended/atomic/invariant/predicate/con-edit.md) |

### Composite operations (4)

| Construct | Family | Operations |
|---|---|---|
| Association end | Change representation | [End bound to invariant](../extended/composite/association-end/representation/rep-bound-inv.md) |
| Invariant | Split | [Split invariant](../extended/composite/invariant/split/spl-inv.md) |
| Invariant | Merge | [Merge invariants](../extended/composite/invariant/merge/mrg-inv.md) |
| Invariant | Change representation | [Invariant to end bound](../extended/composite/invariant/representation/rep-inv-bound.md) |
