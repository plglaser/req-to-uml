import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Loading } from "../../ui-shared/ui";
import { FamilySymbol } from "./FamilySymbol";
import {
  sentenceCase,
  url,
  useData,
  type Catalogue,
  type Cell,
  type Operation,
} from "./data";
import "./coverage.css";

type Inspection = {
  anchor: HTMLButtonElement;
  op?: Operation;
  row?: Cell;
  name?: string;
};
const categories = ["valid", "invalid"] as const;
const caseWidth = (name: string) => Math.max(150, name.length * 7 + 24);

function CoveragePopover({
  inspection,
  close,
}: {
  inspection: Inspection;
  close: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ left: 0, top: 0 });
  useLayoutEffect(() => {
    const card = ref.current!;
    const anchor = inspection.anchor.getBoundingClientRect();
    const height = card.getBoundingClientRect().height;
    setPosition({
      left: Math.max(
        12,
        Math.min(
          anchor.left + anchor.width / 2 - card.offsetWidth / 2,
          window.innerWidth - card.offsetWidth - 12,
        ),
      ),
      top: Math.max(
        12,
        anchor.bottom + height + 8 < window.innerHeight
          ? anchor.bottom + 8
          : anchor.top - height - 8,
      ),
    });
    card.focus({ preventScroll: true });
  }, [inspection]);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (
        !ref.current?.contains(event.target as Node) &&
        !inspection.anchor.contains(event.target as Node)
      )
        close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        inspection.anchor.focus();
      }
      if (event.key === "Tab" && ref.current) {
        const items = [
          ...ref.current.querySelectorAll<HTMLElement>("button, a"),
        ];
        if (
          event.shiftKey &&
          (document.activeElement === items[0] ||
            document.activeElement === ref.current)
        ) {
          event.preventDefault();
          items.at(-1)?.focus();
        } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
          event.preventDefault();
          items[0]?.focus();
        }
      }
    };
    const initialAnchor = inspection.anchor.getBoundingClientRect();
    const scroll = () => {
      const current = inspection.anchor.getBoundingClientRect();
      if (
        Math.abs(current.top - initialAnchor.top) > 1 ||
        Math.abs(current.left - initialAnchor.left) > 1
      )
        close();
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", scroll, true);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", scroll, true);
    };
  }, [inspection, close]);
  const { op, row, name } = inspection;
  return createPortal(
    <div
      ref={ref}
      id="coverage-inspection"
      className="coverage-popover"
      role="dialog"
      aria-labelledby="coverage-popover-title"
      tabIndex={-1}
      style={position}
    >
      <button
        className="coverage-popover-close"
        aria-label="Close explanation"
        onClick={() => {
          close();
          inspection.anchor.focus();
        }}
      >
        <X size={15} />
      </button>
      <h2 id="coverage-popover-title">
        {op ? sentenceCase(op.name) : "Reading the matrix"}
      </h2>
      {op && row ? (
        <>
          <p className="coverage-popover-context">{name}</p>
          <strong className={row.applicable ? "coverage-unrealized" : ""}>
            {row.applicable ? "Unrealized" : "Not applicable"}
          </strong>
          <p>{row.reason || "No reason recorded."}</p>
          <Link to={url("catalogue", { op: op.id })}>View operation →</Link>
        </>
      ) : (
        <>
          <p>
            Case counts show realized / applicable operations within the current
            filters. Overall counts deduplicate operations and semantic variants
            across cases.
          </p>
          <p>
            Valid and invalid describe the intended validity of model variants,
            rather than evaluation results.
          </p>
          <dl>
            <dt>Model ID</dt>
            <dd>A link to a concrete model variation.</dd>
            <dt>—</dt>
            <dd>No model recorded for this intended validity category.</dd>
            <dt>N/A</dt>
            <dd>Operation is not applicable to this case.</dd>
            <dt>Unrealized</dt>
            <dd>Applicable operation without a realized model.</dd>
          </dl>
          <p>Select N/A or Unrealized to read the recorded reason.</p>
        </>
      )}
    </div>,
    document.body,
  );
}

export function Coverage() {
  const { data, error } = useData<Catalogue>("operations");
  return data ? <CoverageWorkspace data={data} /> : <Loading error={error} />;
}

function CoverageWorkspace({ data }: { data: Catalogue }) {
  const [params, setParams] = useSearchParams();
  const [inspection, setInspection] = useState<Inspection | null>(null);
  const [hovered, setHovered] = useState<{ op: string; name: string } | null>(
    null,
  );
  const [focused, setFocused] = useState<{ op: string; name: string } | null>(
    null,
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const selected = data.operations[params.get("op") ?? ""];
  const family = params.get("family") ?? selected?.family ?? "";
  const scope = ["core", "extended"].includes(params.get("scope") ?? "")
    ? params.get("scope")!
    : "all";
  const search = params.get("q") ?? "";
  const gaps = params.get("gaps") === "1";
  const all = Object.values(data.operations);
  // Preserve the established coverage order, including any catalogue operations absent from case files.
  const orderedIds = [
    ...new Set([
      ...data.coverage.flatMap((c) => c.operations.map((r) => r.operation_id)),
      ...all.map((o) => o.id),
    ]),
  ];
  const cases = data.coverage.map((c) => ({
    ...c,
    byId: new Map(c.operations.map((r) => [r.operation_id, r])),
  }));
  const query = search.trim().toLowerCase();
  const rows = orderedIds
    .map((id) => data.operations[id])
    .filter(
      (o) =>
        o &&
        (scope === "all" || o.scope === scope) &&
        (!family || o.family === family) &&
        [
          o.id,
          o.name,
          data.families[o.family].name,
          data.targets[o.target],
          o.property,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query) &&
        (!gaps ||
          cases.some((c) => {
            const r = c.byId.get(o.id);
            return r?.applicable && !r.realized;
          })),
    );
  const ids = new Set(rows.map((o) => o.id));
  const realized = cases.flatMap((c) =>
    c.operations.filter((r) => ids.has(r.operation_id) && r.realized),
  );
  const covered = new Set(realized.map((r) => r.operation_id)).size;
  const variants = new Set(
    realized.flatMap((r) => r.applications.map((a) => a.variant_id)),
  ).size;
  const filtered = scope !== "all" || !!family || !!search || gaps;
  function update(changes: Record<string, string>, replace = false) {
    const next = new URLSearchParams(params);
    next.set("page", "coverage");
    // Deliberate filtering ends the selected-operation navigation context.
    next.delete("op");
    if (!next.has("family") && family) next.set("family", family);
    for (const [key, value] of Object.entries(changes))
      value ? next.set(key, value) : next.delete(key);
    setInspection(null);
    setParams(next, { replace, flushSync: true });
  }
  function reset() {
    setInspection(null);
    setParams({ page: "coverage" }, { flushSync: true });
  }
  // Catalogue deep links must expose the selected operation, including Extended entries.
  useEffect(() => {
    if (!selected) return;
    const next = new URLSearchParams(params);
    next.set("family", selected.family);
    if (scope !== "all" && scope !== selected.scope)
      next.set("scope", selected.scope);
    next.delete("q");
    next.delete("gaps");
    if (next.toString() !== params.toString())
      setParams(next, { replace: true });
  }, [selected, params, setParams, scope]);
  const rowKey = rows.map((o) => o.id).join(",");
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const row = [
      ...container.querySelectorAll<HTMLTableRowElement>("tr[data-operation]"),
    ].find((r) => r.dataset.operation === selected?.id);
    if (row) {
      container.scrollTop +=
        row.getBoundingClientRect().top -
        container.getBoundingClientRect().top -
        container.querySelector("thead")!.getBoundingClientRect().height -
        8;
    } else container.scrollTop = 0;
    setHovered(null);
    setFocused(null);
  }, [selected?.id, rowKey]);
  const groups: { family: string; operations: Operation[] }[] = [];
  for (const op of rows) {
    if (groups.at(-1)?.family !== op.family)
      groups.push({ family: op.family, operations: [] });
    groups.at(-1)!.operations.push(op);
  }
  const totalCaseWidth = cases.reduce((n, c) => n + caseWidth(c.case), 0);
  const active = hovered ?? focused;
  const open = (
    anchor: HTMLButtonElement,
    op?: Operation,
    row?: Cell,
    name?: string,
  ) =>
    setInspection(
      inspection?.anchor === anchor ? null : { anchor, op, row, name },
    );
  return (
    <div className="container-width coverage-workspace">
      <div className="coverage-intro">
        <h1>Coverage</h1>
        <div className="coverage-summary" aria-live="polite">
          <span>
            <strong>
              {covered} / {rows.length}
            </strong>{" "}
            operations covered
          </span>
          <span>
            <strong>
              {variants} / {rows.reduce((n, o) => n + o.variants.length, 0)}
            </strong>{" "}
            semantic variants covered
          </span>
          {filtered && <span className="coverage-subset">Filtered subset</span>}
        </div>
        <button
          className="coverage-reading"
          aria-expanded={!!inspection && !inspection.op}
          aria-controls="coverage-inspection"
          onClick={(e) => open(e.currentTarget)}
        >
          Reading the matrix
        </button>
      </div>
      <div className="coverage-toolbar" aria-label="Coverage filters">
        <div className="catalogue-switch" role="group" aria-label="Scope">
          {(["all", "core", "extended"] as const).map((s) => (
            <button
              key={s}
              aria-pressed={scope === s}
              onClick={() => update({ scope: s === "all" ? "" : s })}
            >
              {s === "all" ? "All" : s === "core" ? "Core" : "Extended"}{" "}
              <span>
                {s === "all"
                  ? all.length
                  : all.filter((o) => o.scope === s).length}
              </span>
            </button>
          ))}
        </div>
        <select
          aria-label="Family"
          value={family}
          onChange={(e) => update({ family: e.target.value })}
        >
          <option value="">All families</option>
          {Object.entries(data.families).map(([id, f]) => (
            <option key={id} value={id}>
              {sentenceCase(f.name)}
            </option>
          ))}
        </select>
        <label className="coverage-gaps">
          <input
            type="checkbox"
            checked={gaps}
            onChange={(e) => update({ gaps: e.target.checked ? "1" : "" })}
          />
          Show unrealized only
        </label>
        {filtered && (
          <button className="coverage-reset" onClick={reset}>
            Reset filters
          </button>
        )}
        <div className="search coverage-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search operations"
            placeholder="Search operations…"
            value={search}
            onChange={(e) => update({ q: e.target.value }, true)}
          />
          {search && (
            <button
              aria-label="Clear search"
              onClick={() => update({ q: "" }, true)}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <div
        className="coverage-scroll"
        ref={scrollRef}
        role="region"
        aria-label="Coverage matrix"
        tabIndex={0}
      >
        <table
          className="coverage-table"
          style={{
            minWidth: 250 + totalCaseWidth,
          }}
        >
          <caption className="sr-only">
            Operation coverage by benchmark case and intended validity. Case
            counts are realized / applicable operations. Select a status for its
            recorded reason.
          </caption>
          <colgroup>
            <col style={{ width: 250 }} />
          </colgroup>
          {cases.map((c) => (
            <colgroup key={c.case}>
              <col
                style={{
                  width: `calc(${(100 * caseWidth(c.case)) / totalCaseWidth / 2}% - ${(250 * caseWidth(c.case)) / totalCaseWidth / 2}px)`,
                }}
              />
              <col
                style={{
                  width: `calc(${(100 * caseWidth(c.case)) / totalCaseWidth / 2}% - ${(250 * caseWidth(c.case)) / totalCaseWidth / 2}px)`,
                }}
              />
            </colgroup>
          ))}
          <thead>
            <tr>
              <th
                rowSpan={2}
                scope="col"
                className="coverage-operation-heading"
              >
                Operation<span>Realized / applicable</span>
              </th>
              {cases.map((c, i) => {
                const subset = c.operations.filter((r) =>
                  ids.has(r.operation_id),
                );
                return (
                  <th
                    key={c.case}
                    id={`coverage-case-${i}`}
                    colSpan={2}
                    scope="colgroup"
                    className={`coverage-case-heading ${active?.name === c.case ? "is-case-active" : ""}`}
                  >
                    <strong>{c.case}</strong>
                    <span>
                      {subset.filter((r) => r.realized).length} /{" "}
                      {subset.filter((r) => r.applicable).length}
                    </span>
                  </th>
                );
              })}
            </tr>
            <tr>
              {cases.flatMap((c, i) =>
                categories.map((label) => (
                  <th
                    key={c.case + label}
                    scope="col"
                    id={`coverage-${i}-${label}`}
                    className={`${label} ${label === "valid" ? "case-start" : ""} ${active?.name === c.case ? "is-case-active" : ""}`}
                  >
                    {label === "valid" ? "Valid" : "Invalid"}
                  </th>
                )),
              )}
            </tr>
          </thead>
          {!rows.length && (
            <tbody>
              {!rows.length && (
                <tr>
                  <td colSpan={1 + cases.length * 2} className="coverage-empty">
                    <strong>No matching operations</strong>
                    <p>Try a different scope, family or search term.</p>
                    <button onClick={reset}>Reset filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          )}
          {groups.map((group) => (
            <tbody key={group.family}>
              {group.operations.map((o, index) => (
                <Fragment key={o.id}>
                  {!family && index === 0 && (
                    <tr className="coverage-family">
                      <th colSpan={1 + cases.length * 2} scope="rowgroup">
                        <div>
                          <FamilySymbol id={o.family} />
                          <strong>
                            {sentenceCase(data.families[o.family].name)}
                          </strong>
                          <span>
                            {rows.filter((r) => r.family === o.family).length}{" "}
                            {rows.filter((r) => r.family === o.family)
                              .length === 1
                              ? "operation"
                              : "operations"}
                          </span>
                        </div>
                      </th>
                    </tr>
                  )}
                  <tr
                    data-operation={o.id}
                    className={`${selected?.id === o.id ? "is-selected" : ""} ${active?.op === o.id ? "is-row-active" : ""}`}
                  >
                    <th scope="row" id={`coverage-op-${o.id}`}>
                      <Link to={url("catalogue", { op: o.id })}>
                        {sentenceCase(o.name)}
                      </Link>
                      <code>{o.id}</code>
                    </th>
                    {cases.map((c, i) => {
                      const row = c.byId.get(o.id);
                      const interaction = {
                        onMouseEnter: () =>
                          setHovered({ op: o.id, name: c.case }),
                        onMouseLeave: () => setHovered(null),
                        onFocus: () => setFocused({ op: o.id, name: c.case }),
                        onBlur: (e: React.FocusEvent<HTMLTableCellElement>) => {
                          if (!e.currentTarget.contains(e.relatedTarget))
                            setFocused(null);
                        },
                      };
                      const cellClass = `${active?.name === c.case ? "is-column-active" : ""} ${active?.name === c.case && active?.op === o.id ? "is-cell-active" : ""}`;
                      if (!row?.realized)
                        return (
                          <td
                            key={c.case}
                            colSpan={2}
                            headers={`coverage-op-${o.id} coverage-case-${i}`}
                            className={`case-start ${cellClass}`}
                            {...interaction}
                          >
                            {row ? (
                              <button
                                className={`coverage-status ${row.applicable ? "coverage-unrealized" : "coverage-na"}`}
                                aria-label={`${c.case}, ${sentenceCase(o.name)}: ${row.applicable ? "Unrealized" : "Not applicable"}. Show reason`}
                                aria-expanded={inspection?.row === row}
                                aria-controls="coverage-inspection"
                                onClick={(e) =>
                                  open(e.currentTarget, o, row, c.case)
                                }
                              >
                                {row.applicable ? "Unrealized" : "N/A"}
                              </button>
                            ) : (
                              <span
                                className="coverage-missing"
                                title="No coverage entry recorded"
                              >
                                No record
                              </span>
                            )}
                          </td>
                        );
                      return categories.map((label) => {
                        const applications = row.applications.filter(
                          (a) => a.intended_label === label,
                        );
                        return (
                          <td
                            key={c.case + label}
                            headers={`coverage-op-${o.id} coverage-case-${i} coverage-${i}-${label}`}
                            className={`${label === "valid" ? "case-start" : ""} ${cellClass}`}
                            {...interaction}
                          >
                            <div className="coverage-models">
                              {applications.length ? (
                                applications.map((a) => (
                                  <Link
                                    key={`${a.model_id}-${a.variant_id}`}
                                    to={url("models", {
                                      case: c.case,
                                      id: a.model_id,
                                    })}
                                    aria-label={`${c.case} ${a.display_id}, ${sentenceCase(o.name)}, ${a.variant_id}, intended ${label}`}
                                    title={`${c.case} ${a.display_id}\n${a.variant_id}\nIntended ${label}`}
                                  >
                                    <code>{a.display_id}</code>
                                  </Link>
                                ))
                              ) : (
                                <span
                                  className="coverage-missing"
                                  tabIndex={0}
                                  aria-label={`No intended ${label} model recorded.`}
                                  title={`No intended ${label} model recorded.`}
                                >
                                  —
                                </span>
                              )}
                            </div>
                          </td>
                        );
                      });
                    })}
                  </tr>
                </Fragment>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      {inspection && (
        <CoveragePopover
          inspection={inspection}
          close={() => setInspection(null)}
        />
      )}
    </div>
  );
}
