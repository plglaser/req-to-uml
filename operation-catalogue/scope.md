# Scope and completeness

Version 0.2 covers **static conceptual class diagrams**. A transformation edits a diagram. A UML operation declared on a class, such as `toKill()`, is a different concept. The unit of coverage is an edit to one of the properties below, or a named combination useful for comparing representations.

The initial vocabulary comes from the [UML 2.5.1 specification](https://www.omg.org/spec/UML/2.5.1/), especially clauses 7–11, the [source inventory](generated/inventory.md) and the [literature crosswalk](evidence.md). This is a project-specific selection. The inventory counts PlantUML notation, and the catalogue can express changes that require richer notation.

## Core and extended scope

The [construct matrix](generated/constructs.md) lists 72 core operations and 20 extended operations. Core examples use structural properties such as multiplicity, abstractness and inheritance. Extended operations cover generalization sets, explicit predicates and conversions between bounds and predicates. The inventory records set markers in four diagrams and XOR notes in two. No original diagram declares a named OCL invariant.

A core operation can also be used in a richer model. Its core examples must stand on structural information alone. For instance, an account can reference its owner directly when the number of accounts per owner is unrestricted. A separate predicate enforcing a five-account limit would put that example outside the core.

For each construct we enumerate editable properties. Presence admits addition and deletion. Required names admit renaming. Optional names also admit addition and deletion. Other edits follow the allowed property values. We check that every atomic operation occurs in exactly one property row. Composite operations are selected patterns with a primary target.

## Property checklist

Read each row as a boundary on what can vary. The [coverage matrix](generated/coverage.md) links to the operation IDs. A property change requires distinct before and after values. Adding an element supplies its required properties in the same step.

| Target | Properties admitted in this version | Families and decisions |
|---|---|---|
| Class | Presence, domain name, abstractness | ADD, DEL, REN, ABS. A class has a name in this profile. |
| Attribute | Presence, name, owning class or association class, type, lower and upper bounds | ADD, DEL, REN, MOV, TYP, MUL. A primitive, enumeration or referenced classifier can be a type. |
| Binary association | Presence and optional association name | ADD, DEL, REN. Creating a binary association establishes two ends. Clearing its name leaves both ends intact. |
| Association end | Optional role name, participant type, lower and upper bounds, aggregation kind, navigability | ADD and DEL for the role name, REN, END, MUL, REL, NAV. Both ends are addressable, including on self-associations. |
| Association class | Presence and name plus the properties of its attributes and ends | ADD, DEL, REN. Use attribute and end edits for those parts. REP changes how the link is represented. |
| Generalization | Presence, general classifier, specific classifier | ADD, DEL, GEN. A reversal changes both references. |
| Generalization set (extended) | Presence, optional name, membership, covering, disjointness | ADD, DEL, REN, GEN. Membership changes retain the underlying edges. |
| Enumeration | Presence and type name | ADD, DEL, REN. Replacing an attribute's enum type is TYP-ATTR. |
| Enumeration literal | Presence, name and owning enumeration | ADD, DEL, REN, MOV. Reordering the display has no meaning here. |
| Invariant (extended) | Presence, optional identifier, context and predicate | ADD, DEL, REN, MOV, CON. Covers explicit domain rules such as XOR, subset or uniqueness when admitted by the case. |

UML allows a property to be both an attribute and an association end ([§9.5](https://www.omg.org/spec/UML/2.5.1/PDF#page=153)). Use the end operation when the property participates as a member end. Record a second rendering of the same fact as dependent notation, avoiding a second independent mutation. If two declarations may denote different facts, document the interpretation first.

### Where a matrix cell has no operation

- **Inapplicable** — generalization edges have no editable domain name in this profile. An end cannot be removed independently while keeping a binary association.
- **Covered elsewhere** — changing an end's type is `END-RETARGET`. Adding an inheritance edge is `ADD-GEN`. Moving a field up or down a hierarchy is `MOV-ATTR` with the source and destination recorded. Swapping the order of two drawn boxes has no domain effect.
- **Parameter choices** — every legal number and type substitution is a parameter. Multiplicity direction is separated because tightening and relaxing have different witnesses. An invariant edit can strengthen, weaken, preserve or otherwise change the predicate. Classify that effect with evidence.
- **Deferred** — the list below identifies omissions. Composite transformations are representative patterns. Arbitrary sequences of atomic edits are unbounded.

## Deferred and excluded constructs

| Construct | Decision and reason |
|---|---|
| N-ary associations | Defer. [Cruise](../models/Cruise/plantuml.txt#L51) uses a diamond with three legs. A bound on one participant depends on the combination of the others. |
| Methods, parameters, visibility, static members, changeability and defaults | Exclude from the static domain profile. Preserve existing notation. For example, [GameArea](../models/GameArea/description.md) includes behavior as well as structural obligations. A scoped verdict cannot claim full coverage of that description. |
| Ordering, uniqueness flags, qualifiers, derived properties, subsetting and redefinition metadata | Defer dedicated edits until representation and interpretation rules exist. Preserve existing restrictions during transformations. A separately stated uniqueness invariant can be edited as an invariant. |
| Interfaces, packages, templates, profiles, custom data-type declarations, dependencies and other UML diagram types | Outside this version. Primitive types are referenced by attributes. |
| Executable OCL syntax, behavioral preconditions and postconditions | Treat a static predicate as one unit. No syntax-level operator catalogue or automatic proof is implied. |
| Formatting, direction of label reading, aliases, layout and broken syntax | Exclude from semantic operations. A separate notation change can be recorded when preparing a baseline. |

## Counting rules

The [inventory](generated/inventory.md) scans only the original `models/*/plantuml.txt` files. It counts declarations, members and connectors, with no attempt to infer omitted facts. Counts overlap.

- **Declarations.** Abstract classes are included in classes. An explicit association-class declaration also counts as a class. A dotted attachment counts separately, even when its class is implicit, as for [ResearchGroupMember](../models/ProjectManagement/plantuml.txt#L20). Attributes include two untyped fields, frozen fields and one array. Constants and method signatures are separate. Literal counts omit ellipses, so the domains in HelpingHands and TeamSportsScoutingSystem may be open.
- **Connectors.** Binary counts include reflexive links, aggregation and composition. Parallel pairs count each unordered classifier pair with two or more links once per case. Association-class attachments, inheritance, note connectors and diamond legs are separate. A note attached to two links counts once. Set markers count annotations on inheritance edges, without inferring which other edges belong to the set.
- **Names.** A colon label counts once per binary connector. A label such as `finalBoss` may convey a role informally. The text alone does not establish a separately named UML end. [TileOGame](../models/TileOGame/plantuml.txt) even uses `connections/tiles`. Keep that ambiguity visible. The role example specifies its own baseline end.
- **Bounds and arrows.** Count each explicit end token matching an integer, `*` or an integer range with a finite or unlimited maximum. [HomeForTheElderly](../models/HomeForTheElderly/plantuml.txt#L53) contains `0..1*`, flagged separately. Missing tokens remain unspecified in the inventory. Arrowed counts refer to the connector, excluding triangles and label suffixes such as `leads >`. A missing arrow does not determine navigability here.
- **Limits.** The scanner recognizes this corpus's line syntax. It stops on unrecognized top-level lines and class members. It does not resolve references, validate UML or interpret the 45 descriptions as formal specifications.
