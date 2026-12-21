"""Lay out the tree once for editable Draw.io pages and standalone SVGs."""

from xml.etree import ElementTree as ET

INK = "#162F46"
MUTED = "#50677E"
LINE = "#A5B6C7"
PAPER = "#FAFBFD"
WIDTH = 1320
STEP = 51
GAP = 22
LEFT, MIDDLE, RIGHT = 46, 360, 770
FAMILY_W, OP_W, LEAF_W = 248, 342, 504
EFFECTS = {
    "preserving": ("Valid", "#08634E", "#E0F5ED", "#459D85"),
    "violating": ("Invalid", "#A63824", "#FDECE6", "#D47D67"),
}


def xml(element):
    ET.indent(element)
    return ET.tostring(element, encoding="unicode") + "\n"


class Page:
    def __init__(self, doc, name, key, height):
        page = ET.SubElement(doc, "diagram", name=name, id=key)
        model = ET.SubElement(
            page,
            "mxGraphModel",
            grid="0",
            page="1",
            background=PAPER,
            pageWidth=str(WIDTH),
            pageHeight=str(height),
        )
        self.root = ET.SubElement(model, "root")
        ET.SubElement(self.root, "mxCell", id="0")
        ET.SubElement(self.root, "mxCell", id="1", parent="0")
        self.svg = ET.Element(
            "svg",
            xmlns="http://www.w3.org/2000/svg",
            width=str(WIDTH),
            height=str(height),
            viewBox=f"0 0 {WIDTH} {height}",
            attrib={"font-family": "Helvetica, Arial, sans-serif"},
        )
        ET.SubElement(self.svg, "title").text = (
            name + " - UML operations and their intended variants"
        )
        ET.SubElement(self.svg, "rect", width="100%", height="100%", fill=PAPER)
        self.edges = ET.SubElement(self.svg, "g", fill="none", attrib={"stroke-width": "2"})
        self.positions = {}

    def vertex(self, key, parent, x, y, w, h, style, value=""):
        cell = ET.SubElement(
            self.root,
            "mxCell",
            id=key,
            parent=parent,
            vertex="1",
            value=value,
            style=style + "html=0;",
        )
        ET.SubElement(
            cell,
            "mxGeometry",
            x=str(x),
            y=str(y),
            width=str(w),
            height=str(h),
            attrib={"as": "geometry"},
        )

    def node(self, key, x, cy, w, h, fill, stroke="none", tip=None):
        self.positions[key] = (x, cy, w, h)
        self.vertex(
            key,
            "1",
            x,
            cy - h // 2,
            w,
            h,
            f"rounded=1;absoluteArcSize=1;arcSize=20;fillColor={fill};strokeColor={stroke};strokeWidth=1.5;",
        )
        g = ET.SubElement(self.svg, "g", id=key)
        if tip:
            ET.SubElement(g, "title").text = tip
        ET.SubElement(
            g,
            "rect",
            x=str(x),
            y=str(cy - h // 2),
            width=str(w),
            height=str(h),
            rx="10",
            fill=fill,
            stroke=stroke,
            attrib={"stroke-width": "1.5"},
        )

    def label(self, key, x, cy, w, value, size, color, bold=False, parent="1"):
        h = size + 10
        style = (
            "text;strokeColor=none;fillColor=none;align=left;verticalAlign=middle;"
            "spacing=0;whiteSpace=nowrap;fontFamily=Helvetica;connectable=0;"
            f"fontSize={size};fontColor={color};fontStyle={int(bold)};"
        )
        self.vertex(key, parent, x, cy - h / 2, w, h, style, value)
        if parent != "1":
            px, py, _, ph = self.positions[parent]
            x += px
            cy += py - ph // 2
        ET.SubElement(
            self.svg,
            "text",
            x=str(x),
            y=str(cy + size * 0.34),
            fill=color,
            attrib={
                "font-weight": "700" if bold else "400",
                "font-size": str(size),
                "pointer-events": "none",
            },
        ).text = value

    def link(self, source, target, stroke=LINE):
        x, y, w, _ = self.positions[source]
        ex, ey, _, _ = self.positions[target]
        from_root = source == "catalogue"
        if not from_root:
            x += w
        mid = 19 if from_root else (x + ex) // 2
        # A shared trunk connects siblings without overlapping their labels.
        path = f"M{x} {y} H{mid} V{ey} H{ex}"
        ET.SubElement(
            self.edges, "path", d=path, stroke=stroke, attrib={"stroke-linejoin": "round"}
        )
        style = (
            "edgeStyle=none;endArrow=none;rounded=0;strokeWidth=2;"
            f"strokeColor={stroke};exitX={0 if from_root else 1};exitY=0.5;entryX=0;entryY=0.5;"
        )
        e = ET.SubElement(
            self.root,
            "mxCell",
            id="to-" + target,
            edge="1",
            parent="1",
            source=source,
            target=target,
            style=style,
        )
        g = ET.SubElement(e, "mxGeometry", relative="1", attrib={"as": "geometry"})
        pts = ET.SubElement(g, "Array", attrib={"as": "points"})
        for yy in (y, ey):
            ET.SubElement(pts, "mxPoint", x=str(mid), y=str(yy))


def layout(families):
    y = 166
    branches = []
    for key, f in families.items():
        rows = []
        for op in f["operations"]:
            leaves = [(v, y + i * STEP) for i, v in enumerate(op["variants"])]
            center = (y + leaves[-1][1]) // 2
            rows.append((op, center, leaves))
            y = leaves[-1][1] + STEP + GAP
        branches.append((key, f, (rows[0][1] + rows[-1][1]) // 2, rows))
        y += 46
    return branches, y - 36


def tree(doc, families, slug, title):
    branches, height = layout(families)
    page = Page(doc, title, slug, height)
    n_ops = sum(len(rows) for _, _, _, rows in branches)
    n_variants = sum(len(leaves) for _, _, _, rows in branches for _, _, leaves in rows)
    summary = f"{n_ops} operations    /    {n_variants} variants"
    if slug == "taxonomy":
        page.node("catalogue", LEFT, 44, 520, 60, INK)
        page.label("title", 18, 30, 490, title, 28, "#FFFFFF", True, "catalogue")
        summary = f"{len(families)} families    /    " + summary
    else:
        page.label("title", LEFT, 44, 740, title, 31, INK, True)
    page.label("summary", RIGHT, 44, LEAF_W, summary, 17, MUTED)
    for i, (x, name) in enumerate(
        [(LEFT, "Family"), (MIDDLE, "Operation"), (RIGHT, "Intended variant")]
    ):
        page.label(f"heading-{i}", x, 103, 320, name, 14, MUTED, True)
    for key, f, cy, rows in branches:
        color = INK if f["kind"] == "atomic" else "#453D77"
        page.node(key, LEFT, cy, FAMILY_W, 86, color)
        if slug == "taxonomy":
            page.link("catalogue", key)
        page.label(
            key + "-code",
            18,
            25,
            210,
            key + "    /    " + f["kind"],
            13,
            "#C5DAF3",
            True,
            key,
        )
        page.label(key + "-name", 18, 55, 218, f["name"], 18, "#FFFFFF", True, key)
        for op, oy, leaves in rows:
            oid = op["id"]
            page.node(oid, MIDDLE, oy, OP_W, 72, "#FFFFFF", "#B8CADA", op["definition"])
            page.link(key, oid)
            code = oid + (" (extended)" if op.get("scope") == "extended" else "")
            page.label(oid + "-code", 16, 21, 315, code, 13, MUTED, True, oid)
            page.label(oid + "-name", 16, 48, 315, op["name"], 17, INK, True, oid)
            for v, vy in leaves:
                vid = v["id"]
                effect, fg, bg, line = EFFECTS[v["effect"]]
                tip = vid + "   /   " + v.get("requirement", op["requirement"]) + "  "
                if op.get("format") != "plantuml":
                    tip += v.get("before", op["before"]) + " → " + v["after"] + "  "
                page.node(
                    vid,
                    RIGHT,
                    vy,
                    LEAF_W,
                    42,
                    bg,
                    tip=tip + v["rationale"],
                )
                page.link(oid, vid, line)
                page.label(vid + "-effect", 15, 21, 65, effect, 15, fg, True, vid)
                page.label(vid + "-name", 90, 21, 406, v["name"], 16, INK, False, vid)
    return xml(page.svg)


def diagrams(families):
    doc = ET.Element("mxfile", host="app.diagrams.net")
    outputs = {
        "diagrams/taxonomy.svg": tree(doc, families, "taxonomy", "UML model transformations")
    }
    for k, f in families.items():
        folder = f["folder"]
        outputs[f"diagrams/{folder}.svg"] = tree(doc, {k: f}, folder, f["name"])
    outputs["diagrams/taxonomy.drawio"] = xml(doc)
    return outputs
