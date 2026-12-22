# How to define and assess a transformation

**An edit describes what changed. A verdict describes the resulting model under a stated interpretation of the requirements.** Keep both in the record, even when the expected and reviewed outcomes disagree.

## Four levels

| Level | Example | Where to record it |
|---|---|---|
| Family | Rename | [Taxonomy](taxonomy.yaml), key `REN` |
| Operation | Rename attribute | Stable ID `REN-ATTR`, target and edit |
| Semantic variant | Names the same property or names a different property | [Rename attribute](core/atomic/attribute/name/ren-attr.yaml), including the condition and reason |
| Application | [BA-M133](../model-variations/BankAccount/models/BA-M133.puml) renames `Account.balance` to `initialBalance` | [BankAccount manifest](../model-variations/BankAccount/manifest.json), requirement BA-R08 |

The opening balance alone cannot tell us the balance after a deposit. [BA-M103](../model-variations/BankAccount/models/BA-M103.puml) uses `accountBalance` for the same current value. Both apply `REN-ATTR`. The [study design](../docs/PROJECT_OVERVIEW.md) explains how reviewers assess the resulting models.

## Classifying the edit

1. **Identify the target by identity.** Record the owner and member, or the association and end. Endpoint classes alone cannot distinguish the two Teacher–School links in [School](../models/School/plantuml.txt#L40). Even a self-association has two ends.
2. **Choose the smallest matching definition.** One atomic edit changes a single conceptual property or creates or removes a unit. Consistent reference updates are mandatory bookkeeping. Record collateral losses from removing a class. If dependent edits involve independent design choices, record a composite with its steps.
3. **Choose a specific composite when available.** Extracting a value object is `EXT-VALUE`, a more specific pattern than splitting a class. A linking class has two ordinary associations. An association class is a single relationship with class features. Use `EXT-LINK` for the former and `REP-ASSOC-ACL` for the latter.
4. **Record secondary edits without counting them as extra applications.** A value extraction may add a class, move two fields and add a mandatory association. An inverse operation needs its own preconditions. Inlining shared objects can lose identity and sharing.
5. **Check the result.** Resolve references and name conflicts, keep lower bounds nonnegative and no greater than the upper bound, check hierarchy cycles and verify end and set consistency. Reject a malformed result as a construction failure. Successful rendering alone establishes no semantic verdict.

## Deciding requirements satisfaction

Freeze the scoped requirements, modeling policy, synonyms and baseline interpretations first. Changes to a baseline belong in a separate preparation record. Evaluate the parent as well as the child.

| Finding about the complete child | Decision | Evidence |
|---|---|---|
| Every in-scope obligation holds and there is no contradiction | Valid | Map each affected fact through the change and check the rest for side effects. |
| At least one in-scope obligation demonstrably fails | Invalid | Cite a requirement and exhibit a forbidden case allowed, an explicitly allowed case excluded, or missing information. |
| No demonstrated violation, but ambiguity prevents a complete decision | Undetermined | Record the missing assumption or competing interpretations. |

“Not reviewed” is a workflow state. A technically broken model is a separate construction outcome. A valid parent and valid child give a preserving application. A valid parent and invalid child give a violating application. Invalid to valid is a repair. Invalid to invalid retains invalidity and may change which obligations fail. An undetermined parent prevents a definite transition label.

Catalogue examples use clear requirements and a valid original. Give a valid and invalid result where possible. If one effect is inapplicable, explain why. Reserve undetermined verdicts for review of concrete models.

A borrower who may omit an email address still needs an email field if the system must support recording one. Deleting the field loses that capability. If the specification leaves email support to the designer, either model is valid.

### Rules for evidence

- Check inherited and indirect representations before claiming loss. Extra compatible elements are permitted unless the scoped policy or an obligation forbids them. Record the policy if relevance or minimality matters.
- Distinguish domain terms from administrative identifiers. A different name can violate a requirement if it changes the denoted fact under the agreed vocabulary. Surface dissimilarity is weak evidence. Redundant labels or conflicting clues can make the result undetermined.
- For structural alternatives, explain how to recover the required facts from instances of the new structure. Check both directions when allowed cases matter. Verify sharing, cardinalities, uniqueness, optional paths and object identity where relevant. Requirements preservation can hold without proving full model equivalence.
- Write down a plausible counterexample for each violating claim. Keep the intended label separate from independent review. Avoid forcing both directions when one cannot be defended.

### Checking a multiplicity change

Identify the counts the model **must support**, those it **must exclude** and any that the requirements explicitly leave **optional**. Check the original and modified ranges against the same obligations. When a requirement fixes the exact range and the bound alone enforces it, every genuine change to that bound violates the requirement. An ambiguous requirement calls for clarification.

The [multiplicity examples](generated/multiplicity.md) use two policies. Both forbid zero and counts above four. For a minimum change, support for one is optional and two through four are required. For a maximum change, support for four is optional and one through three are required. Each row applies to both email addresses per contact and participants per booking.

| Edit | Original | Preserving change | Violating change |
|---|---|---|---|
| Decrease minimum | `2..4` | `1..4` adds one | `0..4` admits zero |
| Increase minimum | `1..4` | `2..4` excludes only one | `3..4` also excludes two |
| Increase maximum | `1..3` | `1..4` adds four | `1..5` admits five |
| Decrease maximum | `1..4` | `1..3` excludes only four | `1..2` also excludes three |

## Worked checks on BankAccount

Assume a parent satisfying the [scoped BankAccount requirements](../model-variations/BankAccount/specification.md). These are proposed edits, independent of the current review status.

| Operation | Change | Evidence and provisional effect |
|---|---|---|
| REN-ATTR | `balance` → `accountBalance` | BA-R08 is preserved if this is the same current double balance and all references follow it. |
| REN-ATTR | `balance` → `initialBalance` | BA-R08 fails if two accounts can have the same opening amount but different current balances and the current value cannot be recovered. |
| MUL-END-HIGH-UP | Accounts per customer from `1..5` to `1..6` | BA-R04 fails because a customer can now own six accounts. |
| MUL-END-HIGH-DOWN | Accounts per customer from `1..5` to `1..4` | BA-R04 fails under the inclusive range interpretation. A customer with five accounts must remain representable. |
| EXT-LINK | Introduce one Ownership per account | BA-R04 and BA-R05 survive if each customer has one to five ownership objects and each object pairs one customer with one account, with exactly one such object per account. Contract the objects to recover ownership. |

The multiplicity edit illustrates why preconditions matter. Starting with an erroneous six-account limit and reducing it to five would instead be a repair, assuming every other requirement holds.
