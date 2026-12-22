"""Build the catalogue from scope, construct and property directories."""

import argparse
import os
import re
from collections import Counter
from pathlib import Path

import yaml
from diagram import diagrams
from examples import example_markdown, example_outputs
from inventory import render as inventory

BASE = Path(__file__).resolve().parents[1]
EFFECTS = {"preserving": "V", "violating": "I"}


class UniqueLoader(yaml.SafeLoader):
    def construct_mapping(self, node, deep=False):
        keys = [self.construct_object(key) for key, _ in node.value]
        if len(set(keys)) != len(keys):
            raise ValueError(f"Duplicate key near {node.start_mark}")
        return super().construct_mapping(node, deep)


def read(path):
    with path.open(encoding="utf-8") as file:
        return yaml.load(file, Loader=UniqueLoader)


def require_text(row, keys, path):
    for key in keys:
        if not isinstance(row.get(key), str) or not row[key].strip():
            raise ValueError(f"{path}: missing or empty {key}")


def validate(op, prefix, targets, seen, path):
    require_text(
        op, ("id", "family", "target", "name", "definition", "applies_when"), path
    )
    require_text(op, ("requirement", "before"), path)
    key = op["id"]
    if (
        op["family"] != prefix
        or not re.fullmatch(prefix + r"(-[A-Z]+)+", key)
        or key in seen
    ):
        raise ValueError(f"{path}: invalid or duplicate operation {key}")
    seen.add(key)
    if op["target"] not in targets or op.get("scope", "core") not in {
        "core",
        "extended",
    }:
        raise ValueError(f"{path}: unknown target or scope")
    if not isinstance(op.get("variants"), list) or not op["variants"]:
        raise ValueError(f"{path}: variants required")
    if op.get("format", "fragment") not in ("fragment", "plantuml"):
        raise ValueError(f"{path}: unknown example format")
    if op.get("scope", "core") == "core":
        if op["target"] in {"INV", "SET"}:
            raise ValueError(f"{path}: extended construct in core")
        # Explicit predicates and generalization sets use PlantUML notes.
        for row in (op, *op["variants"]):
            for field in ("before", "after"):
                if re.search(r"^\s*note\s+(?!:)", row.get(field) or "", re.MULTILINE):
                    raise ValueError(
                        f"{path}: core examples must omit constraint notes"
                    )
    present = set()
    for v in op["variants"]:
        require_text(v, ("id", "name", "effect", "after", "rationale"), path)
        for field in ("before", "requirement"):
            if field in v:
                require_text(v, (field,), path)
        if op.get("format") != "plantuml" and ("highlight" in v or "requirement" in v):
            raise ValueError(
                f"{path}: highlight and requirement overrides need PlantUML examples"
            )
        labels = v.get("highlight", [])
        if not isinstance(labels, list) or not all(
            isinstance(s, str) and s.strip() for s in labels
        ):
            raise ValueError(f"{path}: expected a list of highlight labels")
        code = EFFECTS.get(v["effect"])
        if (
            not code
            or not re.fullmatch(f"{key}-{code}[0-9]{{2,}}", v["id"])
            or v["id"] in seen
        ):
            raise ValueError(f"{path}: invalid or duplicate variant {v['id']}")
        seen.add(v["id"])
        present.add(v["effect"])
    missing = set(EFFECTS) - present
    if set(op.get("limitations", {})) != missing:
        raise ValueError(f"{path}: explain exactly the missing effects {missing}")
    require_text(op.get("limitations", {}), missing, path)


def index_properties(families, targets, properties):
    atomic = {
        op["id"]: op
        for f in families.values()
        if f["kind"] == "atomic"
        for op in f["operations"]
    }
    if set(properties) != set(targets):
        raise ValueError("Property matrix must cover each construct")
    for target, rows in properties.items():
        for row_index, (label, ids) in enumerate(rows.items()):
            if not label.strip() or not ids:
                raise ValueError(f"Empty property row for {target}")
            for order, key in enumerate(ids):
                op = atomic.pop(key, None)
                if not op or op["target"] != target:
                    raise ValueError(
                        f"Unknown, misplaced or repeated atomic operation {key}"
                    )
                op["property"] = label
                op["property_order"] = (row_index, order)
    if atomic:
        raise ValueError(
            f"Missing atomic operations in property matrix: {sorted(atomic)}"
        )


def slug(label):
    return label.lower().replace(" ", "-")


def operation_path(op, families, targets):
    family = families[op["family"]]
    group = slug(op["property"]) if family["kind"] == "atomic" else family["folder"]
    return Path(
        op.get("scope", "core"),
        family["kind"],
        slug(targets[op["target"]]),
        group,
        op["id"].lower() + ".yaml",
    )


def load(base=BASE):
    data = read(base / "taxonomy.yaml")
    families, targets = data["families"], data["targets"]
    folders, seen = {}, set()
    for key, f in families.items():
        folder = f["folder"]
        if folder in folders or f["kind"] not in ("atomic", "composite"):
            raise ValueError(f"Invalid family {key}")
        folders[folder] = key
        f["operations"] = []
    if (base / "operations").exists():
        raise ValueError("Operation definitions belong under core/ or extended/")
    for scope in ("core", "extended"):
        for path in sorted((base / scope).rglob("*.yaml")):
            op = read(path)
            prefix = op.get("family")
            if prefix not in families:
                raise ValueError(f"Unknown family at {path}")
            validate(op, prefix, targets, seen, path)
            op["source"] = path.relative_to(base).as_posix()
            families[prefix]["operations"].append(op)
    for key, f in families.items():
        if not f["operations"]:
            raise ValueError(f"Empty family {key}")
        f["operations"].sort(
            key=lambda op: (
                op.get("scope") == "extended",
                list(targets).index(op["target"]),
                op["id"],
            )
        )
    index_properties(families, targets, data["properties"])
    for family in families.values():
        for op in family["operations"]:
            expected = operation_path(op, families, targets).as_posix()
            if op["source"] != expected:
                raise ValueError(f"Misplaced {op['id']}: expected {expected}")
    return families, targets


def counts(ops):
    return Counter(v["effect"] for o in ops for v in o["variants"])


def constructs(families, targets):
    out = [
        "# Operations by construct",
        "",
        "[By family](coverage.md) · [Scope](../scope.md)",
        "",
    ]
    for scope in ("core", "extended"):
        groups = {
            kind: [
                o
                for f in families.values()
                if f["kind"] == kind
                for o in f["operations"]
                if o.get("scope", "core") == scope
            ]
            for kind in ("atomic", "composite")
        }
        out += [f"## {scope.title()} ({sum(map(len, groups.values()))})", ""]
        for kind, ops in groups.items():
            column = "Property" if kind == "atomic" else "Family"
            out += [
                f"### {kind.title()} operations ({len(ops)})",
                "",
                f"| Construct | {column} | Operations |",
                "|---|---|---|",
            ]
            for target, name in targets.items():
                entries = [o for o in ops if o["target"] == target]
                rows = {}
                for op in sorted(entries, key=lambda o: o.get("property_order", ())):
                    family = families[op["family"]]
                    label = op.get("property", family["name"])
                    rows.setdefault(label, []).append(
                        f"[{op['name']}](../{Path(op['source']).with_suffix('.md').as_posix()})"
                    )
                for label, links in rows.items():
                    out.append(f"| {name} | {label} | {' · '.join(links)} |")
            out.append("")
    return "\n".join(out)


def coverage(families, targets):
    ops = [o for f in families.values() for o in f["operations"]]
    totals = counts(ops)
    out = [
        "# Operation coverage",
        "",
        "[By construct and property](constructs.md) · [By family](#operation-coverage)",
        "",
        (
            f"{len(families)} families, {len(ops)} operations, {totals['preserving']} preserving and {totals['violating']} violating patterns. "
            "These are intended effects under stated assumptions. [Review guidance](../methodology.md) / [Scope](../scope.md) / [Complete tree](../diagrams/taxonomy.svg)"
        ),
        "",
        "Select a family for examples and reasons, or a tree to see its branches. A missing effect has an explanation in the operation file.",
        "",
        "| Family | Tree | Operations | Preserving | Violating |",
        "|---|---|---:|---:|---:|",
    ]
    for prefix, f in families.items():
        folder = f["folder"]
        c = counts(f["operations"])
        out.append(
            f"| [{f['name']}]({folder}.md) | [{prefix}](../diagrams/{folder}.svg) | {len(f['operations'])} | {c['preserving']} | {c['violating']} |"
        )
    out += [
        "",
        "The matrices count operations by primary target. A dash means there is no separate definition at that intersection. Select a count for the corresponding family.",
        "",
    ]
    for kind in ("atomic", "composite"):
        group = {k: f for k, f in families.items() if f["kind"] == kind}
        out += [
            f"## {kind.title()} operations ({sum(len(f['operations']) for f in group.values())})",
            "",
            "| Target | " + " | ".join(group) + " | Total |",
            "|---|" + "---:|" * (len(group) + 1),
        ]
        for t, label in targets.items():
            cells, total = [], 0
            for f in group.values():
                n = sum(op["target"] == t for op in f["operations"])
                total += n
                cells.append(f"[{n}]({f['folder']}.md)" if n else "—")
            out.append(f"| {label} | " + " | ".join(cells) + f" | **{total}** |")
        out.append("")
    return "\n".join(out)


def family_page(f, targets):
    folder = f["folder"]
    out = [
        f"# {f['name']}",
        "",
        f"[All families](coverage.md) / [Tree](../diagrams/{folder}.svg)",
        "",
        "Each original satisfies its stated requirement. Extended operations use generalization sets or explicit predicates.",
        "",
        f"![{f['name']} operations and variants](../diagrams/{folder}.svg)",
        "",
    ]
    for op in f["operations"]:
        out += operation_markdown(op, f, targets)
    return "\n".join(out)


def operation_markdown(op, f, targets, level=2, source=None, examples="examples"):
    source = source or "../" + op["source"]
    out = []
    out += [
        f"{'#' * level} {op['name']}",
        "",
        f"[`{op['id']}`]({source}) ({targets[op['target']]}, {op.get('property', f['name'])}, {f['kind']}, {op.get('scope', 'core')})",
        "",
        op["definition"],
        "",
    ]
    if not any("requirement" in v for v in op["variants"]):
        out += ["**Requirement** " + op["requirement"], ""]
    out += ["**Applicability** " + op["applies_when"], ""]
    if op.get("format") == "plantuml":
        out += example_markdown(op, examples)
    else:
        out += [
            "| Outcome | Variant | Original | Modified | Reason |",
            "|---|---|---|---|---|",
        ]
        for v in op["variants"]:
            cells = [
                "Valid" if v["effect"] == "preserving" else "Invalid",
                f"{v['name']} (`{v['id']}`)",
                v.get("before", op["before"]),
                v["after"],
                v["rationale"],
            ]
            out.append("| " + " | ".join(s.replace("|", r"\|") for s in cells) + " |")
        out.append("")
    for effect, reason in op.get("limitations", {}).items():
        out += [
            f"**{'Valid' if effect == 'preserving' else 'Invalid'} — N/A.** {reason}",
            "",
        ]
    return out


def relative_link(destination, directory):
    return Path(os.path.relpath(destination, directory)).as_posix()


def hierarchy(families, targets):
    outputs, directories = {}, {}
    ops = [op for f in families.values() for op in f["operations"]]
    for scope in ("core", "extended"):
        directories[Path(scope)] = scope.title()
        for kind in ("atomic", "composite"):
            for target, label in targets.items():
                members = [
                    op
                    for op in ops
                    if op.get("scope", "core") == scope
                    and families[op["family"]]["kind"] == kind
                    and op["target"] == target
                ]
                for op in sorted(members, key=lambda o: o.get("property_order", ())):
                    path = Path(op["source"])
                    group = op.get("property", families[op["family"]]["name"])
                    directories[path.parents[2]] = kind.title() + " operations"
                    directories[path.parents[1]] = label
                    directories[path.parent] = group
                    out = operation_markdown(
                        op,
                        families[op["family"]],
                        targets,
                        level=1,
                        source=path.name,
                        examples=relative_link(Path("generated/examples"), path.parent),
                    )
                    # Each operation page sits beside its source definition.
                    out[0:0] = [
                        "["
                        + group
                        + "](README.md) · [Catalogue]("
                        + relative_link(Path("README.md"), path.parent)
                        + ")",
                        "",
                    ]
                    outputs[path.with_suffix(".md").as_posix()] = "\n".join(out)
    for directory, title in directories.items():
        parent = directory.parent / "README.md"
        out = [f"# {title}", "", f"[Up]({relative_link(parent, directory)})", ""]
        children = [
            (p, name) for p, name in directories.items() if p.parent == directory
        ]
        if children:
            out += ["| Section | Operations |", "|---|---:|"]
            for child, name in children:
                n = sum(child in Path(op["source"]).parents for op in ops)
                out.append(f"| [{name}]({child.name}/README.md) | {n} |")
        else:
            out += ["| Operation | ID |", "|---|---|"]
            members = [op for op in ops if Path(op["source"]).parent == directory]
            for op in sorted(members, key=lambda o: o.get("property_order", ())):
                page = Path(op["source"]).with_suffix(".md").name
                out.append(f"| [{op['name']}]({page}) | `{op['id']}` |")
        outputs[(directory / "README.md").as_posix()] = "\n".join(out) + "\n"
    return outputs


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check",
        action="store_true",
        help="Compare generated documentation and diagrams without writing",
    )
    parser.add_argument(
        "--diagrams",
        action="store_true",
        help="Also replace editable Draw.io and SVG files",
    )
    parser.add_argument(
        "--plantuml", type=Path, help="Render example SVGs with this PlantUML jar"
    )
    args = parser.parse_args()
    families, targets = load()
    outputs = {
        "generated/inventory.md": inventory(),
        "generated/coverage.md": coverage(families, targets),
        "generated/constructs.md": constructs(families, targets),
    }
    outputs.update(hierarchy(families, targets))
    for f in families.values():
        outputs[f"generated/{f['folder']}.md"] = family_page(f, targets)
    if args.check or args.diagrams:
        outputs.update(diagrams(families))
    if args.check or args.plantuml:
        outputs.update(example_outputs(families, BASE, args.plantuml))
    stale = []
    for name, content in outputs.items():
        path = BASE / name
        if args.check:
            if not path.exists() or path.read_bytes() != content.encode("utf-8"):
                stale.append(name)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content, encoding="utf-8")
    if stale:
        hint = (
            " with --plantuml PATH_TO_JAR"
            if any("/examples/" in s for s in stale)
            else ""
        )
        raise SystemExit("Regenerate " + ", ".join(stale) + hint)
    print(f"Checked {len(families)} families and {len(outputs)} outputs.")


if __name__ == "__main__":
    main()
