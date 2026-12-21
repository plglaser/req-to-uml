"""Count explicit notation in the repository's PlantUML files, without inferring validity."""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DECL = re.compile(r"(abstract +)?(class|enum) +(\w+)(?: +<<enum>>)?\s*(\{\}?)?")
EDGE = re.compile(
    r'(\w+)\s*(?:"([^"]+)"\s*)?([<|>*o-]*-[<|>*o-]*)\s*'
    r'(?:"([^"]+)"\s*)?(\w+)(?:\s*:\s*(.+))?'
)
PAIR = r"\(\s*\w+\s*,\s*\w+\s*\)"
ATTACH = re.compile(rf"(?:{PAIR}\s*\.{{1,2}}\s*(\w+)|(\w+)\s*\.{{1,2}}\s*{PAIR})")
BOUND = re.compile(r"\*|\d+(?:\.\.(?:\d+|\*))?")
GROUPS = {
    "Declarations": [
        "Classes",
        "Abstract",
        "Attributes",
        "Untyped",
        "Enums",
        "Literals",
        "Methods",
    ],
    "Relationships": [
        "Binary",
        "Labelled",
        "Reflexive",
        "Parallel pairs",
        "Shared",
        "Composite",
        "Arrowed",
        "Bounds",
        "Inheritance",
        "Assoc. classes",
    ],
    "Additional notation": [
        "Set markers",
        "XOR notes",
        "N-ary diamonds",
        "Diamond legs",
        "Frozen",
        "Constants",
        "Arrays",
        "Ellipses",
        "Odd bounds",
    ],
}


def inspect(path):
    counts, examples, pairs = Counter(), {}, Counter()
    lines = path.read_text(encoding="utf-8").splitlines()
    notes = {s.split()[-1] for s in lines if s.strip().startswith("note ")}
    diamonds = {s.split()[-1] for s in lines if s.strip().startswith("<> ")}
    owner = None

    def hit(key):
        counts[key] += 1
        examples.setdefault(key, number)

    for number, line in enumerate(lines, 1):
        s = line.strip()
        if not s or s in ("@startuml", "@enduml"):
            continue
        if owner:
            if s == "}":
                owner = None
            elif owner == "enum":
                hit("Ellipses" if s == "..." else "Literals")
            elif re.fullmatch(r"(?:\w+ +)?\w+\([^()]*\)(?:\s*:\s*\w+)?", s):
                hit("Methods")
            elif re.fullmatch(r"\{static\} const \w+ \w+ = \d+", s):
                hit("Constants")
            elif re.fullmatch(r"(?:\w+(?:\[\])? +\w+|\w+\s*:\s*\w+|\w+)(?: \{frozen\})?", s):
                hit("Attributes")
                if "[]" in s:
                    hit("Arrays")
                if "{frozen}" in s:
                    hit("Frozen")
                if re.fullmatch(r"\w+", s):
                    hit("Untyped")
            else:
                raise ValueError(f"{path}:{number} unknown member {s!r}")
        elif m := DECL.fullmatch(s):
            hit("Classes" if m[2] == "class" else "Enums")
            if m[1]:
                hit("Abstract")
            if m[4] == "{":
                owner = m[2]
        elif s.startswith("<> "):
            hit("N-ary diamonds")
        elif re.fullmatch(r'note "\{XOR\}" as \w+', s):
            hit("XOR notes")
        elif m := ATTACH.fullmatch(s):
            if (m[1] or m[2]) not in notes:
                hit("Assoc. classes")
        elif m := EDGE.fullmatch(s):
            left, a, arrow, b, right, label = m.groups()
            if "|" in arrow:
                hit("Inheritance")
                if label and label.startswith("{"):
                    hit("Set markers")
                continue
            if left in diamonds or right in diamonds:
                hit("Diamond legs")
                continue
            hit("Binary")
            pair = tuple(sorted((left, right)))
            pairs[pair] += 1
            if pairs[pair] == 2:
                hit("Parallel pairs")
            if left == right:
                hit("Reflexive")
            if label:
                hit("Labelled")
            if "*" in arrow:
                hit("Composite")
            if "o" in arrow:
                hit("Shared")
            if ">" in arrow or "<" in arrow:
                hit("Arrowed")
            for end in (a, b):
                if end:
                    hit("Bounds" if BOUND.fullmatch(end) else "Odd bounds")
        else:
            raise ValueError(f"{path}:{number} unknown notation {s!r}")
    if owner:
        raise ValueError(f"{path} has an unfinished declaration")
    return counts, examples


def render():
    cases = {p.parent.name: inspect(p) for p in sorted((ROOT / "models").glob("*/plantuml.txt"))}
    if not cases or set(cases) != {
        p.parent.name for p in (ROOT / "models").glob("*/description.md")
    }:
        raise ValueError("Check the pairing of source diagrams and descriptions")
    out = [
        "# Source diagram inventory",
        "",
        f"Generated from {len(cases)} original `models/*/plantuml.txt` files. "
        "Counts describe notation. See [counting rules and exceptions](../scope.md#counting-rules).",
        "",
        "| Construct | Occurrences | Cases | First example |",
        "|---|---:|---:|---|",
    ]
    for columns in GROUPS.values():
        for key in columns:
            found = [(name, loc[key]) for name, (_, loc) in cases.items() if key in loc]
            link = "—"
            if found:
                name, line = found[0]
                link = f"[{name} L{line}](../../models/{name}/plantuml.txt#L{line})"
            total = sum(c[key] for c, _ in cases.values())
            out.append(f"| {key} | {total} | {len(found)} | {link} |")
    for title, columns in GROUPS.items():
        out += [
            "",
            f"## {title}",
            "",
            "| Case | " + " | ".join(columns) + " |",
            "|---|" + "---:|" * len(columns),
        ]
        for name, (counts, _) in cases.items():
            cells = " | ".join(str(counts[k]) if counts[k] else "0" for k in columns)
            out.append(f"| [{name}](../../models/{name}/plantuml.txt) | {cells} |")
    return "\n".join(out) + "\n"
