# Operations by construct

[By family](coverage.md) · [Scope](../scope.md)

## Core (72)

### Atomic operations (44)

| Construct | Property | Operations |
|---|---|---|
| Class | Presence | [Add class](add.md#add-class) · [Delete class](delete.md#delete-class) |
| Class | Name | [Rename class](rename.md#rename-class) |
| Class | Abstractness | [Make class abstract](abstraction.md#make-class-abstract) · [Make class concrete](abstraction.md#make-class-concrete) |
| Attribute | Presence | [Add attribute](add.md#add-attribute) · [Delete attribute](delete.md#delete-attribute) |
| Attribute | Name | [Rename attribute](rename.md#rename-attribute) |
| Attribute | Type | [Change attribute type](type.md#change-attribute-type) |
| Attribute | Owner | [Move attribute](move.md#move-attribute) |
| Attribute | Multiplicity | [Decrease attribute minimum](multiplicity.md#decrease-attribute-minimum) · [Increase attribute minimum](multiplicity.md#increase-attribute-minimum) · [Decrease attribute maximum](multiplicity.md#decrease-attribute-maximum) · [Increase attribute maximum](multiplicity.md#increase-attribute-maximum) |
| Binary association | Presence | [Add association](add.md#add-association) · [Delete association](delete.md#delete-association) |
| Binary association | Name | [Add association name](add.md#add-association-name) · [Delete association name](delete.md#delete-association-name) · [Rename association](rename.md#rename-association) |
| Association end | Role name | [Add role name](add.md#add-role-name) · [Delete role name](delete.md#delete-role-name) · [Rename role](rename.md#rename-role) |
| Association end | Participant | [Retarget association end](endpoint.md#retarget-association-end) |
| Association end | Multiplicity | [Decrease end minimum](multiplicity.md#decrease-end-minimum) · [Increase end minimum](multiplicity.md#increase-end-minimum) · [Decrease end maximum](multiplicity.md#decrease-end-maximum) · [Increase end maximum](multiplicity.md#increase-end-maximum) |
| Association end | Aggregation | [Change aggregation kind](aggregation.md#change-aggregation-kind) |
| Association end | Navigability | [Enable navigation](navigability.md#enable-navigation) · [Disable navigation](navigability.md#disable-navigation) |
| Association class | Presence | [Add association class](add.md#add-association-class) · [Delete association class](delete.md#delete-association-class) |
| Association class | Name | [Rename association class](rename.md#rename-association-class) |
| Generalization | Presence | [Add generalization](add.md#add-generalization) · [Delete generalization](delete.md#delete-generalization) |
| Generalization | Parent | [Change superclass](generalization.md#change-superclass) |
| Generalization | Child | [Change subclass](generalization.md#change-subclass) |
| Enumeration | Presence | [Add enumeration](add.md#add-enumeration) · [Delete enumeration](delete.md#delete-enumeration) |
| Enumeration | Name | [Rename enumeration](rename.md#rename-enumeration) |
| Enumeration literal | Presence | [Add literal](add.md#add-literal) · [Delete literal](delete.md#delete-literal) |
| Enumeration literal | Name | [Rename literal](rename.md#rename-literal) |
| Enumeration literal | Owner | [Move literal](move.md#move-literal) |

### Composite operations (28)

| Construct | Family | Operations |
|---|---|---|
| Class | Extract | [Extract superclass](extract.md#extract-superclass) · [Extract value class](extract.md#extract-value-class) |
| Class | Inline | [Inline linking class](inline.md#inline-linking-class) · [Remove intermediate class](inline.md#remove-intermediate-class) · [Inline superclass](inline.md#inline-superclass) · [Inline value class](inline.md#inline-value-class) |
| Class | Split | [Split class](split.md#split-class) |
| Class | Merge | [Merge classes](merge.md#merge-classes) |
| Class | Change representation | [Hierarchy to enumeration](representation.md#hierarchy-to-enumeration) · [Linking class to association class](representation.md#linking-class-to-association-class) |
| Attribute | Split | [Split attribute](split.md#split-attribute) |
| Attribute | Merge | [Merge attributes](merge.md#merge-attributes) |
| Attribute | Change representation | [Attribute to association](representation.md#attribute-to-association) |
| Binary association | Extract | [Extract linking class](extract.md#extract-linking-class) |
| Binary association | Split | [Split association](split.md#split-association) |
| Binary association | Merge | [Merge associations](merge.md#merge-associations) |
| Binary association | Change representation | [Association to association class](representation.md#association-to-association-class) · [Association to attribute](representation.md#association-to-attribute) |
| Binary association | Reverse | [Reverse navigation](reverse.md#reverse-navigation) · [Exchange participant roles](reverse.md#exchange-participant-roles) · [Reverse whole and part](reverse.md#reverse-whole-and-part) |
| Association class | Change representation | [Association class to association](representation.md#association-class-to-association) · [Association class to linking class](representation.md#association-class-to-linking-class) |
| Generalization | Extract | [Insert intermediate class](extract.md#insert-intermediate-class) |
| Generalization | Reverse | [Reverse generalization](reverse.md#reverse-generalization) |
| Enumeration | Split | [Split enumeration](split.md#split-enumeration) |
| Enumeration | Merge | [Merge enumerations](merge.md#merge-enumerations) |
| Enumeration | Change representation | [Enumeration to hierarchy](representation.md#enumeration-to-hierarchy) |

## Extended (20)

### Atomic operations (16)

| Construct | Property | Operations |
|---|---|---|
| Generalization set | Presence | [Add generalization set](add.md#add-generalization-set) · [Delete generalization set](delete.md#delete-generalization-set) |
| Generalization set | Name | [Add set name](add.md#add-set-name) · [Delete set name](delete.md#delete-set-name) · [Rename generalization set](rename.md#rename-generalization-set) |
| Generalization set | Membership | [Add generalization to set](add.md#add-generalization-to-set) · [Remove generalization from set](delete.md#remove-generalization-from-set) |
| Generalization set | Coverage | [Change set coverage](generalization.md#change-set-coverage) |
| Generalization set | Disjointness | [Change set disjointness](generalization.md#change-set-disjointness) |
| Invariant | Presence | [Add invariant](add.md#add-invariant) · [Delete invariant](delete.md#delete-invariant) |
| Invariant | Name | [Add invariant name](add.md#add-invariant-name) · [Delete invariant name](delete.md#delete-invariant-name) · [Rename invariant](rename.md#rename-invariant) |
| Invariant | Context | [Move invariant](move.md#move-invariant) |
| Invariant | Predicate | [Change invariant predicate](invariant.md#change-invariant-predicate) |

### Composite operations (4)

| Construct | Family | Operations |
|---|---|---|
| Association end | Change representation | [End bound to invariant](representation.md#end-bound-to-invariant) |
| Invariant | Split | [Split invariant](split.md#split-invariant) |
| Invariant | Merge | [Merge invariants](merge.md#merge-invariants) |
| Invariant | Change representation | [Invariant to end bound](representation.md#invariant-to-end-bound) |
