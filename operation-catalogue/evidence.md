# Evidence for the taxonomy

The [scope checklist](scope.md#property-checklist) defines what can change. The [inventory](generated/inventory.md) identifies source examples. This crosswalk records how published operators influenced the choices. A mapping denotes a related edit. It does not import the source's expected verdict.

## Published operators

[Granda et al., *Mutation Operators for UML Class Diagrams*](<../papers/Mutation Operators for UML Class Diagrams.pdf>), Appendix A, Table 4. The rows below account for the 50 operator codes, including exclusions.

| Source codes | Disposition in this catalogue |
|---|---|
| UCO1–2, UAS1/3, UGE1–2, UCL1–4, UAT1–2 | ADD-INV, ADD-ASSOC, ADD-GEN, ADD-CLS, ADD-ACL and ADD-ATTR. Redundancy and relevance depend on the requirements. |
| UAS2/4, WAT1–2 | Defer dedicated derived-feature edits. |
| UOP1–2, UPA1–2, WOP1–3, WPA, MOP, MPA | Exclude methods and parameters. |
| WCO1–2, WCO4–9 | Group static predicate changes under CON-EDIT. An ill-typed predicate fails construction. |
| WCO3 | Calls to operations fall outside this scope. |
| WAS1–3 | Check participant semantics for REV-ROLES, use REL-KIND for aggregation and MUL for end bounds. Reordering drawn ends can be a no-op. |
| WGE | GEN-PARENT, GEN-CHILD or REV-GEN according to changed references. |
| WCL1, WAT4 | Exclude visibility. |
| WCL2–3 | REP-LINK-ACL and REP-ACL-LINK when the class encodes a link. Other conversions require a separate mapping. |
| WCL4, WAT3 | ABS-ABSTRACT and TYP-ATTR. |
| MCO, MAS, MGE, MCL, MAT | DEL-INV for static invariants, DEL-ASSOC, DEL-GEN, DEL-CLS or DEL-ACL, and DEL-ATTR. |

[Delcourt et al., *Breaking Models to Test the Judge*](<../papers/Breaking Models to Test the Judge.pdf>), Table 1. M1–M3 map to class, attribute and relationship deletion. M4 adds an association. For M5, inspect whether the roles, navigability or actual participant assignments change. M6, M8 and M10 add classes. M7, M9 and M11 add attributes. Their differences concern where the added concept comes from. Record that rationale separately. A compatible extension can satisfy the scoped requirements.

[Altoyan and Batory, *On Proving the Correctness of Refactoring Class Diagrams of MDE Metamodels*](<../papers/Proving Correctness of Refactorings.pdf>), figures 2–3 and 17–18. Moving a field down can lose values on instances outside the destination subtype. Check the population and instance mapping for MOV-ATTR, EXT-SUPER and INL-SUPER. For EXT-VALUE and INL-VALUE establish whether the extracted identity, sharing and optionality matter. These are review obligations, without a claim of formal proof.
