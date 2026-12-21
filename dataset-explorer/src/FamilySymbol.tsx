// Small class-diagram sketches. Blue marks the part affected by an edit.
const sketches = {
  REN: (
    <>
      <rect x="4" y="6" width="32" height="24" rx="2" />
      <path d="M4 20h32" />
      <text x="20" y="16">
        Aa
      </text>
    </>
  ),
  ADD: (
    <>
      <path d="M20 29H6q-2 0-2-2V8q0-2 2-2h24q2 0 2 2v8M4 14h28" />
      <path className="edit" d="M32 20v14m-7-7h14" />
    </>
  ),
  DEL: (
    <>
      <path d="M20 29H6q-2 0-2-2V8q0-2 2-2h24q2 0 2 2v8M4 14h28" />
      <path className="edit" d="M25 27h14" />
    </>
  ),
  MOV: (
    <>
      <rect x="1" y="4" width="16" height="15" rx="1.5" />
      <rect x="23" y="17" width="16" height="15" rx="1.5" />
      <path className="edit" d="M9 24v4h9m-3-3 3 3-3 3" />
    </>
  ),
  TYP: (
    <>
      <rect x="4" y="6" width="32" height="24" rx="2" />
      <path d="M4 14h32" />
      <text x="20" y="26">
        : T
      </text>
    </>
  ),
  MUL: (
    <>
      <path d="M1 22h38" />
      <rect x="1" y="16" width="8" height="12" rx="1" />
      <rect x="31" y="16" width="8" height="12" rx="1" />
      <text x="20" y="15">
        1..*
      </text>
    </>
  ),
  END: (
    <>
      <path d="M8 18 31 8" strokeDasharray="2 3" />
      <path className="edit" d="m8 18 23 10" />
      <rect x="1" y="13" width="9" height="10" rx="1" />
      <rect x="29" y="3" width="10" height="10" rx="1" />
      <rect className="edit" x="29" y="23" width="10" height="10" rx="1" />
    </>
  ),
  REL: (
    <>
      <path d="M8 18h24" />
      <rect x="1" y="11" width="9" height="14" rx="1" />
      <rect x="30" y="11" width="9" height="14" rx="1" />
      <path className="edit solid" d="m10 18 7-5 7 5-7 5z" />
    </>
  ),
  NAV: (
    <>
      <path d="M9 18h21" />
      <rect x="1" y="11" width="9" height="14" rx="1" />
      <rect x="30" y="11" width="9" height="14" rx="1" />
      <path className="edit" d="m23 13 7 5-7 5" />
    </>
  ),
  GEN: (
    <>
      <rect x="12" y="2" width="16" height="8" rx="1" />
      <path d="M20 17v4H8v5m12-5h12v5" />
      <path className="edit" d="m20 10 5 7H15z" />
      <rect x="1" y="26" width="14" height="8" rx="1" />
      <rect x="25" y="26" width="14" height="8" rx="1" />
    </>
  ),
  ABS: (
    <>
      <rect x="4" y="6" width="32" height="24" rx="2" />
      <path d="M4 21h32" />
      <text x="20" y="17" fontStyle="italic">
        A
      </text>
    </>
  ),
  CON: (
    <>
      <path d="M6 4h21l7 7v21H6zM27 4v7h7" />
      <text x="20" y="23">
        {'{ }'}
      </text>
    </>
  ),
  EXT: (
    <>
      <rect x="2" y="11" width="22" height="21" rx="1.5" />
      <path d="M2 19h22" />
      <path className="edit" d="M15 14 26 6m-5 0h5v5" />
      <rect className="edit" x="29" y="2" width="10" height="11" rx="1" />
    </>
  ),
  INL: (
    <>
      <rect x="2" y="11" width="22" height="21" rx="1.5" />
      <path d="M2 19h22" />
      <path className="edit" d="M26 6 15 14m0-5v5h5" />
      <rect className="edit" x="29" y="2" width="10" height="11" rx="1" />
    </>
  ),
  SPL: (
    <>
      <path d="M12 18h7V8h8m-8 10v10h8" />
      <rect x="1" y="11" width="12" height="14" rx="1" />
      <rect className="edit" x="27" y="2" width="12" height="12" rx="1" />
      <rect className="edit" x="27" y="22" width="12" height="12" rx="1" />
    </>
  ),
  MRG: (
    <>
      <path d="M27 18h-7V8h-7m7 10v10h-7" />
      <rect className="edit" x="27" y="11" width="12" height="14" rx="1" />
      <rect x="1" y="2" width="12" height="12" rx="1" />
      <rect x="1" y="22" width="12" height="12" rx="1" />
    </>
  ),
  REP: (
    <>
      <rect x="1" y="11" width="13" height="14" rx="1" />
      <path d="M1 16h13M17 18h6m-3-3 3 3-3 3" />
      <path className="edit" d="m32 10 7 8-7 8-7-8z" />
    </>
  ),
  REV: (
    <>
      <path d="M4 12h32m-6-6 6 6-6 6" />
      <path className="edit" d="M36 24H4m6-6-6 6 6 6" />
    </>
  ),
};

export function FamilySymbol({ id }: { id: string }) {
  return (
    <svg
      className="family-symbol"
      aria-hidden="true"
      viewBox="0 0 40 36"
      fill="white"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {sketches[id as keyof typeof sketches]}
    </svg>
  );
}
