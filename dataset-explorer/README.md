# Dataset Explorer

Use Node.js 22.12 or newer. From the repository root, run `npm ci` once and `npm run explorer`. Open [Dataset Explorer](http://127.0.0.1:3210/). For development, run `npm run dev -w dataset-explorer` on port 5173.

- **Catalogue** opens in **By family** with **Core** selected. Choose **By construct** to find atomic operations by property and composite operations by primary construct and family. **Extended** shows the 20 operations involving generalization sets or explicit predicates. Search within the selected scope by name, ID, family, construct or property. Switching views on a detail page keeps the operation open. Read the requirement and original model before comparing the [examples](../operation-catalogue/README.md#plantuml-examples). When the starting points differ, each variant shows its own. Blue labels and connectors highlight changes. Select a diagram to open it in a new tab, or use **PlantUML source** to switch all the diagrams to code. Model links open baseline comparisons.
- **Models** compares any two models in a case. Drag either diagram to pan both. Highlights use PlantUML source lines and can miss edits without an SVG element. Changes shows the full line diff.
- **Coverage** groups models by intended validity and explains unrealized and inapplicable operations.
- **Evaluation** is reserved for future work.

The read-only server loads the catalogue, manifests, requirements, specifications, PlantUML sources and SVGs directly from the repository. Reload after regenerating the dataset. Construction labels describe the intended outcome. This app has no reviewer data or submission endpoints.

Use [Model Review](../model-review-ui/README.md) for independent assessment. Keep the explorer closed during review to avoid seeing construction evidence.
