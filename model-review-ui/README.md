# Model Review

Use Node.js 22.12 or newer. From the repository root run `npm ci` once, then `npm run review`. Open [Model Review](http://127.0.0.1:3211/). For development, run `npm run dev -w model-review-ui` on port 5174. Use one review server per results directory. The [Dataset Explorer](../dataset-explorer/README.md) can run separately.

## Review a case

1. Agree on unique, stable reviewer IDs such as R01 and R02. Enter your own ID and choose a case. IDs are case-sensitive. Reopen with the same ID to resume a draft.
2. Check the baseline against the complete specification and all requirements. Record one verdict for the baseline.
3. Compare each candidate with the baseline. Inspect the highlighted diagrams and source diff. The suggested requirements come from the manifest and may be incomplete. Expand **Other requirements** to flag additional effects. If no requirements are linked, check the change against the specification and give an explicit verdict.
4. Choose **Valid** if the model satisfies the specification, **Invalid** if it violates a requirement, or **Unsure** if the evidence is inconclusive. Use notes to explain ambiguous cases or violations. Drafts autosave. Cmd/Ctrl+S saves immediately. **Submit & lock** makes the verdict final and advances to the next candidate.

The queue uses a reviewer-specific ordering after the baseline and hides the intended verdict, construction rationale, operation and model IDs. Reviewers see the baseline and suggested requirements. Describe this as focused review with intended labels withheld. Unlisted requirements receive no automatic assessment. Keep the explorer and raw files closed during independent review.

## Collect results

Each ID has a single JSON file across all cases in `.data/reviews/` at the repository root. The filename is the SHA-256 hash of the trimmed ID. Each file contains the ID, model IDs, decisions, notes, suggested and additional requirement IDs, revisions and material hashes. **Unsure** is stored as `undetermined`. These files are private and ignored by Git.

- On one computer, open separate tabs with different IDs. Each reviewer writes independently. Concurrent edits to the same draft use revision checks.
- On separate computers, run the app locally in each checkout of the same dataset. Copy each finished JSON file into the analysis checkout's `.data/reviews/`. Keep one file per ID. Resolve duplicate IDs before copying and avoid overwriting earlier files. There is no network synchronization or authentication. Anyone with the same ID on the same server can resume that file.
- The [pilot analysis](../experiments/pilot/README.md#optional-reviewed-mode) reads the directory in reviewed mode. It ignores drafts and outdated submissions. The configured minimum is one. Set `minimum_reviews` to 2 when two independent judgments are required. A disagreement remains unresolved.
- Back up results before changing the dataset. A changed baseline, candidate, specification, requirement inventory or suggested set makes affected records read-only. Use a fresh directory for a new study round. Override `REVIEWS_DIR` with an absolute path and update the analysis plan accordingly.

The old `model-review-ui/reviews.json` stays untouched. Its requirement-level drafts are separate from this protocol. For historical analyses, the analysis plan can still point to the legacy combined file.

Run `npm test` from the repository root for both apps. The review tests use temporary directories.
