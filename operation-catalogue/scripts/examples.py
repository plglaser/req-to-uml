"""Render small catalogue examples locally and check committed previews without Java."""

import hashlib
import json
import subprocess
import tempfile
from pathlib import Path
from xml.etree import ElementTree as ET

STYLE = """hide circle
hide empty members
skinparam shadowing false
skinparam classBackgroundColor #F5F8FA
skinparam classBorderColor #455B70
skinparam classFontColor #203244
skinparam classFontStyle bold
skinparam classAttributeFontSize 14
skinparam arrowColor #455B70
skinparam noteBackgroundColor #FFF6D8
skinparam noteBorderColor #AD8737
skinparam nodesep 86
skinparam ranksep 38"""
SVG = "http://www.w3.org/2000/svg"


def sources(families):
    for family in families.values():
        for op in family["operations"]:
            if op.get("format") != "plantuml":
                continue
            yield op["id"] + "-before", op["before"], []
            for v in op["variants"]:
                if "before" in v:
                    yield v["id"] + "-before", v["before"], []
                yield v["id"] + "-after", v["after"], v.get("highlight", [])


def preview(path, highlight):
    root = ET.parse(path).getroot()
    if root.tag != f"{{{SVG}}}svg" or root.get("data-diagram-type") != "CLASS":
        raise ValueError(f"{path.name}: expected a PlantUML class diagram")
    remaining = set(highlight)
    for label in root.iter(f"{{{SVG}}}text"):
        if label.text in highlight:
            label.set("fill", "#006B99")
            label.set("font-weight", "700")
            remaining.discard(label.text)
    # A connector can change direction or kind without gaining a text label.
    entities = {
        g.get("id"): g.get("data-qualified-name")
        for g in root.findall(".//{*}g[@class='entity']")
    }
    for group in root.findall(".//{*}g[@class='link']"):
        # Multiplicities can sit directly over a diagonal connector.
        for label in group.findall("{*}text"):
            label.set("paint-order", "stroke")
            label.set("stroke", "#FFFFFF")
            label.set("stroke-width", "3")
        left = entities.get(group.get("data-entity-1"))
        right = entities.get(group.get("data-entity-2"))
        selector = f"link({left},{right})"
        if selector not in highlight:
            continue
        remaining.discard(selector)
        for part in group:
            if part.tag in (f"{{{SVG}}}path", f"{{{SVG}}}polygon"):
                style = dict(
                    item.split(":", 1)
                    for item in part.get("style", "").split(";")
                    if item
                )
                style.update({"stroke": "#006B99", "stroke-width": "2"})
                part.set("style", "".join(f"{k}:{v};" for k, v in style.items()))
                if part.get("fill") not in (None, "none", "#FFF", "#FFFFFF"):
                    part.set("fill", "#006B99")
    if remaining:
        raise ValueError(f"{path.name}: missing highlighted labels {remaining}")
    ET.register_namespace("", SVG)
    return ET.tostring(root, encoding="unicode") + "\n"


def example_outputs(families, base, jar):
    outputs, checksums = {}, {}
    examples = {
        key: (f"@startuml\n{STYLE}\n{body}\n@enduml\n", highlight)
        for key, body, highlight in sources(families)
    }
    if jar and examples:
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            for key, (source, _) in examples.items():
                (folder / f"{key}.puml").write_text(source, encoding="utf-8")
            subprocess.run(
                [
                    "java",
                    "-Djava.awt.headless=true",
                    "-DPLANTUML_SECURITY_PROFILE=SECURE",
                    "-jar",
                    str(jar.resolve()),
                    "-tsvg",
                    "-nometadata",
                    "-failfast2",
                    *map(str, sorted(folder.glob("*.puml"))),
                ],
                check=True,
            )
            for key, (_, highlight) in examples.items():
                outputs[f"generated/examples/{key}.svg"] = preview(
                    folder / f"{key}.svg", highlight
                )

    # Without a jar, verify that both the inputs and the SVG still match the last render.
    for key, (source, highlight) in examples.items():
        name = f"generated/examples/{key}.svg"
        if jar:
            svg = outputs[name].encode()
        elif (base / name).is_file():
            svg = (base / name).read_bytes()
        else:
            raise SystemExit(f"Missing {name}. Rebuild with --plantuml PATH_TO_JAR.")
        checksums[key] = hashlib.sha256(
            source.encode() + json.dumps(highlight).encode() + svg
        ).hexdigest()
    outputs["generated/examples/checksums.json"] = (
        json.dumps(checksums, indent=2) + "\n"
    )
    return outputs


def example_markdown(op, directory="examples"):
    separate = any("before" in v for v in op["variants"])
    requirements = any("requirement" in v for v in op["variants"])
    out = []
    if not separate:
        out += [
            "**Original model**",
            "",
            f"![Original model]({directory}/{op['id']}-before.svg)",
            "",
        ]
    for v in op["variants"]:
        effect = "Valid" if v["effect"] == "preserving" else "Invalid"
        out += [f"### {effect} — {v['name']} (`{v['id']}`)", ""]
        if requirements:
            out += ["**Requirement** " + v.get("requirement", op["requirement"]), ""]
        after = f"![Modified model]({directory}/{v['id']}-after.svg)"
        if separate:
            before = v["id"] if "before" in v else op["id"]
            out += [
                "| Original | Modified |",
                "|---|---|",
                f"| ![Original model]({directory}/{before}-before.svg) | {after} |",
            ]
        else:
            out.append(after)
        out += ["", v["rationale"], ""]
    return out
