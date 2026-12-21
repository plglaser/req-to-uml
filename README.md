# Req to UML

We study whether scores for UML class diagrams distinguish valid modelling alternatives from requirements violations.

Start with the [research design and worked example](docs/experimental-design.md). If you are reviewing models, go directly to the [review instructions](model-review-ui/README.md) to avoid seeing the intended labels.

- [Transformation catalogue](operation-catalogue/README.md) and [model variants](model-variations/README.md)
- [Evaluator methods and implementation status](evaluator-catalogue/README.md)
- [Reproduce the pilot and analyse saved scores](experiments/pilot/README.md)

## Local applications

Use Node.js 22.12 or newer and run `npm ci` once at the repository root. Each application runs independently in its own terminal.

| Application | Command | Purpose |
|---|---|---|
| [Dataset Explorer](dataset-explorer/README.md) | `npm run explorer` | Browse the catalogue, models and coverage at [port 3210](http://127.0.0.1:3210/). |
| [Model Review](model-review-ui/README.md) | `npm run review` | Compare changes and save independent judgments at [port 3211](http://127.0.0.1:3211/). |
