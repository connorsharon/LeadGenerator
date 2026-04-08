import { useState } from "react";

const COLORS = {
  navy: "#0a1628", navyMid: "#0f2040", navyLight: "#1a3060",
  accent: "#f97316", accentGold: "#e8a020",
  textPrimary: "#e8eef8", textSecondary: "#8faad0", textMuted: "#4a6a9a",
  border: "#1e3a5f", cardBg: "#0d1f3c",
  success: "#22c55e", danger: "#ef4444",
};

const S = {
  root: {
    minHeight: "100vh",
    background: `linear-gradient(160deg, ${COLORS.navy} 0%, ${COLORS.navyMid} 60%, #0c1e38 100%)`,
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    color: COLORS.textPrimary,
  },
  gridBg: {
    position: "fixed", inset: 0,
    backgroundImage: `linear-gradient(${COLORS.border}22 1px, transparent 1px), linear-gradient(90deg, ${COLORS.border}22 1px, transparent 1px)`,
    backgroundSize: "40px 40px", pointerEvents: "none", zIndex: 0,
  },
  wrap: { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" },
  header: {
    padding: "28px 0 20px", borderBottom: `1px solid ${COLORS.border}`,
    marginBottom: 28, display: "flex", alignItems: "center",
    justifyContent: "space-between", flexWrap: "wrap", gap: 12,
  },
  logoRow: { display: "flex", alignItems: "center", gap: 12 },
  logoIcon: {
    width: 38, height: 38,
    background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentGold})`,
    borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, fontWeight: 900, color: "#fff",
  },
  badge: {
    background: `${COLORS.accent}22`, border: `1px solid ${COLORS.accent}55`,
    color: COLORS.accent, borderRadius: 100, padding: "3px 11px",
    fontSize: 11, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
  },
  tabs: {
    display: "flex", gap: 3, background: `${COLORS.cardBg}cc`,
    border: `1px solid ${COLORS.border}`, borderRadius: 12,
    padding: 4, marginBottom: 28, overflowX: "auto",
  },
  tab: (a) => ({
    flex: "1 1 auto", padding: "10px 20px", borderRadius: 8, border: "none",
    background: a ? `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentGold})` : "transparent",
    color: a ? "#fff" : COLORS.textSecondary,
    fontWeight: a ? 700 : 500, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap",
  }),
  card: {
    background: `${COLORS.cardBg}ee`, border: `1px solid ${COLORS.border}`,
    borderRadius: 16, padding: 22, marginBottom: 18,
  },
  label: {
    display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "1px",
    textTransform: "uppercase", color: COLORS.textSecondary, marginBottom: 7,
  },
  select: {
    width: "100%", background: `${COLORS.navyLight}88`, border: `1px solid ${COLORS.border}`,
    borderRadius: 8, padding: "10px 14px", color: COLORS.textPrimary, fontSize: 14,
    cursor: "pointer", outline: "none", appearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%238faad0'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 36,
  },
  input: {
    width: "100%", background: `${COLORS.navyLight}88`, border: `1px solid ${COLORS.border}`,
    borderRadius: 8, padding: "10px 14px", color: COLORS.textPrimary,
    fontSize: 14, outline: "none", boxSizing: "border-box",
  },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 18 },
  btnPrimary: {
    background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentGold})`,
    color: "#fff", border: "none", borderRadius: 10, padding: "11px 26px",
    fontSize: 14, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8,
  },
  btnCSV: {
    background: `${COLORS.success}18`, color: COLORS.success,
    border: `1px solid ${COLORS.success}55`, borderRadius: 10,
    padding: "11px 20px", fontSize: 13, fontWeight: 700,
    cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 7,
  },
  resultCard: (accent) => ({
    background: `${COLORS.navyMid}cc`, borderRadius: 12, padding: 18, marginBottom: 10,
    border: `1px solid ${COLORS.border}`, borderLeftWidth: 3, borderLeftColor: accent || COLORS.border,
  }),
  tag: (c) => ({
    display: "inline-block",
    background: c ? `${c}22` : "#1a3060", border: `1px solid ${c ? c + "55" : COLORS.border}`,
    color: c || COLORS.textSecondary, borderRadius: 100,
    padding: "2px 9px", fontSize: 11, fontWeight: 600, marginRight: 5, marginBottom: 3,
  }),
  divider: { height: 1, background: COLORS.border, margin: "10px 0" },
  row: { display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 6, fontSize: 13 },
  rowLabel: { color: COLORS.textMuted, fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.5px", minWidth: 82, paddingTop: 1 },
  rowVal: { color: COLORS.textSecondary, flex: 1, lineHeight: 1.5 },
  empty: { textAlign: "center", padding: "50px 20px", color: COLORS.textMuted },
  errorBox: {
    background: `${COLORS.danger}11`, border: `1px solid ${COLORS.danger}44`,
    borderRadius: 12, padding: 16, marginBottom: 16, color: COLORS.danger, fontSize: 13,
  },
  hint: { fontSize: 12, color: COLORS.textMuted, marginBottom: 16, lineHeight: 1.6 },
  countBadge: {
    background: `${COLORS.accent}22`, border: `1px solid ${COLORS.accent}44`,
    color: COLORS.accent, borderRadius: 100, padding: "2px 10px", fontSize: 12, fontWeight: 700,
  },
};

const REGION_OPTS = [
  { value: "nationwide", label: "Nationwide" },
  { value: "southeast",  label: "Southeast (FL, GA, AL, SC, NC, TN)" },
  { value: "midwest",    label: "Midwest (IL, IN, OH, MI, WI, MN, MO)" },
  { value: "south",      label: "South (TX, LA, OK, AR, MS)" },
  { value: "northeast",  label: "Northeast (NY, PA, NJ, MD, MA, CT)" },
  { value: "west",       label: "West (CA, WA, OR, CO, AZ, NV)" },
  { value: "mountain",   label: "Mountain/Plains (WY, MT, ID, KS, NE, ND, SD)" },
];

// ── helpers ───────────────────────────────────────────────────────────────────
function toCSV(rows) {
  if (!rows?.length) return "";
  const esc = (v) => {
    const s = v == null ? "" : String(v).replace(/\n/g, " ");
    return s.includes(",") || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const keys = Object.keys(rows[0]);
  return [keys.map(esc).join(","), ...rows.map(r => keys.map(k => esc(r[k])).join(","))].join("\n");
}

function dlCSV(rows, name) {
  const blob = new Blob([toCSV(rows)], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}

function parseJSON(text) {
  try {
    const clean = text.replace(/```json|```/g, "").trim();
    const s = clean.indexOf("["), e = clean.lastIndexOf("]");
    if (s !== -1 && e !== -1) return JSON.parse(clean.slice(s, e + 1));
  } catch (_) {}
  return [];
}

async function callClaude(system, user) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages: [{ role: "user", content: user }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "API error");
  return data.content?.filter(b => b.type === "text").map(b => b.text).join("\n") || "";
}

// ── shared UI ─────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
      style={{ animation: "spin 1s linear infinite", flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

function CSVBtn({ rows, filename }) {
  if (!rows?.length) return null;
  return (
    <button style={S.btnCSV} onClick={() => dlCSV(rows, filename)}>
      ⬇ Export CSV ({rows.length} rows)
    </button>
  );
}

function EmptyState({ icon, title, sub }) {
  return (
    <div style={S.empty}>
      <div style={{ fontSize: 42, marginBottom: 12, opacity: 0.4 }}>{icon}</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13 }}>{sub}</div>
    </div>
  );
}

function ResultHeader({ title, count }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
      <span style={{ fontWeight: 700, fontSize: 15 }}>{title}</span>
      <span style={S.countBadge}>{count} found</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB 1 — Customer Prospects
// ═══════════════════════════════════════════════════════════════════════════════
const PRODUCT_OPTS = [
  { value: "both",   label: "Both (Pipe + Tri-Loc)" },
  { value: "pipe",   label: "Spiralweld Pipe Only" },
  { value: "triloc", label: "Tri-Loc Only" },
];

function CustomerTab() {
  const [product, setProduct] = useState("both");
  const [region, setRegion]   = useState("nationwide");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError]     = useState(null);

  const pDesc = (p) => p === "pipe"
    ? "large-diameter spiralweld steel pipe (24–127 inch, casings, caissons, pilings, bridge falsework, water handling, tunneling)"
    : p === "triloc"
    ? "Tri-Loc weldless interlock casing pipe (24–120 inch, auger boring, pipe jacking, microtunneling, pipe ramming)"
    : "large-diameter spiralweld steel pipe AND Tri-Loc weldless interlock casing pipe";

  async function search() {
    setLoading(true); setResults(null); setError(null);
    const rLabel = REGION_OPTS.find(r => r.value === region)?.label || region;
    try {
      const text = await callClaude(
        `You are a B2B sales intelligence analyst for Trinity Products, a US steel pipe manufacturer. Find real, named US companies that are strong prospects. Search the web. Return ONLY a valid JSON array — no preamble, no markdown.`,
        `Search the web and identify 5–8 real US companies that are strong prospects to buy ${pDesc(product)}. Region: ${rLabel}.

Target types: heavy civil contractors, bridge/highway contractors, foundation drillers, marine contractors, auger boring / microtunneling / HDD firms, municipal water authorities, state DOTs.

Return ONLY this JSON array:
[{"name":"","type":"","location":"City, ST","website":"","product_fit":"Pipe and/or Tri-Loc","why_fit":"1-2 sentence reason","revenue_est":"range or Unknown","notable_projects":"known projects or blank"}]`
      );
      setResults(parseJSON(text));
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>🔍 Search Parameters</div>
        <div style={S.grid2}>
          <div>
            <label style={S.label}>Product Focus</label>
            <select style={S.select} value={product} onChange={e => setProduct(e.target.value)}>
              {PRODUCT_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Target Region</label>
            <select style={S.select} value={region} onChange={e => setRegion(e.target.value)}>
              {REGION_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
        <p style={S.hint}>Single search · 5–8 quality prospects · CSV export included. Runs in ~30 seconds.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <button style={S.btnPrimary} onClick={search} disabled={loading}>
            {loading ? <><Spinner /> Searching…</> : "⚡ Find Prospects"}
          </button>
          <CSVBtn rows={results} filename="trinity_prospects.csv" />
        </div>
      </div>

      {error && <div style={S.errorBox}>⚠ {error}</div>}

      {results?.length > 0 && (
        <>
          <ResultHeader title="Customer Prospects" count={results.length} />
          {results.map((r, i) => (
            <div key={i} style={S.resultCard(COLORS.accent)}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary }}>📍 {r.location}</div>
                </div>
                <span style={S.tag(COLORS.accent)}>{r.product_fit}</span>
              </div>
              <div style={S.divider} />
              <div style={S.row}><span style={S.rowLabel}>Type</span><span style={S.rowVal}>{r.type}</span></div>
              <div style={S.row}><span style={S.rowLabel}>Why Fit</span><span style={S.rowVal}>{r.why_fit}</span></div>
              {r.notable_projects && <div style={S.row}><span style={S.rowLabel}>Projects</span><span style={S.rowVal}>{r.notable_projects}</span></div>}
              {r.revenue_est && r.revenue_est !== "Unknown" && <div style={S.row}><span style={S.rowLabel}>Revenue</span><span style={S.rowVal}>{r.revenue_est}</span></div>}
              {r.website && (
                <a href={`https://${r.website}`} target="_blank" rel="noreferrer"
                  style={{ color: COLORS.accent, fontSize: 12, textDecoration: "none", marginTop: 6, display: "inline-block" }}>
                  🔗 {r.website}
                </a>
              )}
            </div>
          ))}
        </>
      )}

      {!loading && !results && !error && (
        <EmptyState icon="🏗️" title="Ready to prospect" sub="Select parameters and click Find Prospects" />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB 2 — Key Contacts
// ═══════════════════════════════════════════════════════════════════════════════
const CONTRACTOR_TYPES = [
  "Heavy Civil / Infrastructure Contractor",
  "Auger Boring / HDD Contractor",
  "Microtunneling / Pipe Jacking Contractor",
  "Marine / Waterfront Contractor",
  "Foundation / Drilled Shaft Contractor",
  "State DOT / Transportation Agency",
  "Underground Utility Contractor",
];

function ContactsTab() {
  const [mode, setMode]       = useState("company");
  const [company, setCompany] = useState("");
  const [ctType, setCtType]   = useState(CONTRACTOR_TYPES[0]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError]     = useState(null);

  async function search() {
    setLoading(true); setResults(null); setError(null);
    const user = mode === "company" && company.trim()
      ? `Search the web for 5–7 key decision-makers at "${company.trim()}" who purchase large-diameter steel pipe or underground boring casing materials. Titles: VP Operations, COO, Procurement Director, Chief Estimator, Project Manager (civil/underground), Materials Manager.
Return ONLY this JSON array:
[{"name":"","title":"","company":"${company.trim()}","email":"public email or not public","linkedin":"URL or not found","phone":"public phone or not public","why_relevant":""}]`
      : `Search the web for 5–7 real, named decision-makers at top US "${ctType}" companies who purchase large-diameter steel pipe or underground casing pipe. Titles: VP Operations, Chief Estimator, Procurement Director, Senior Project Manager.
Return ONLY this JSON array:
[{"name":"","title":"","company":"","email":"public email or not public","linkedin":"URL or not found","phone":"public phone or not public","why_relevant":""}]`;

    try {
      const text = await callClaude(
        `You are a B2B sales intelligence analyst. Find real, publicly available contacts at construction companies who influence steel pipe purchasing. Return ONLY a valid JSON array — no preamble.`,
        user
      );
      setResults(parseJSON(text));
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>👤 Contact Search</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          {[["company", "By Company Name"], ["type", "By Contractor Type"]].map(([v, l]) => (
            <button key={v} onClick={() => setMode(v)} style={{
              padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
              border: `1px solid ${mode === v ? COLORS.accent : COLORS.border}`,
              background: mode === v ? `${COLORS.accent}22` : "transparent",
              color: mode === v ? COLORS.accent : COLORS.textSecondary,
            }}>{l}</button>
          ))}
        </div>

        {mode === "company" ? (
          <div style={{ marginBottom: 16 }}>
            <label style={S.label}>Company Name</label>
            <input style={S.input} placeholder="e.g. Kiewit, Walsh Construction, Dan's Excavating…"
              value={company} onChange={e => setCompany(e.target.value)}
              onKeyDown={e => e.key === "Enter" && search()} />
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <label style={S.label}>Contractor Type</label>
            <select style={S.select} value={ctType} onChange={e => setCtType(e.target.value)}>
              {CONTRACTOR_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        )}

        <p style={S.hint}>Returns 5–7 publicly available contacts. Email/phone only shown when found in public sources.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <button style={S.btnPrimary} onClick={search} disabled={loading}>
            {loading ? <><Spinner /> Searching…</> : "🔎 Find Contacts"}
          </button>
          <CSVBtn rows={results} filename="trinity_contacts.csv" />
        </div>
      </div>

      {error && <div style={S.errorBox}>⚠ {error}</div>}

      {results?.length > 0 && (
        <>
          <ResultHeader title="Key Decision-Makers" count={results.length} />
          {results.map((c, i) => (
            <div key={i} style={{ ...S.card, marginBottom: 10, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.accent, fontWeight: 600, marginBottom: 2 }}>{c.title}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{c.company}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
                  {c.email && c.email !== "not public" && (
                    <a href={`mailto:${c.email}`} style={{ color: COLORS.accent, fontSize: 12, textDecoration: "none" }}>✉ {c.email}</a>
                  )}
                  {c.linkedin && c.linkedin !== "not found" && (
                    <a href={c.linkedin} target="_blank" rel="noreferrer" style={{ color: "#60a5fa", fontSize: 12, textDecoration: "none" }}>in LinkedIn</a>
                  )}
                  {c.phone && c.phone !== "not public" && (
                    <span style={{ fontSize: 12, color: COLORS.textSecondary }}>📞 {c.phone}</span>
                  )}
                </div>
              </div>
              {c.why_relevant && (
                <>
                  <div style={S.divider} />
                  <div style={{ fontSize: 12, color: COLORS.textMuted, fontStyle: "italic" }}>💡 {c.why_relevant}</div>
                </>
              )}
            </div>
          ))}
        </>
      )}

      {!loading && !results && !error && (
        <EmptyState icon="👤" title="Find decision-makers" sub="Search by specific company or browse by contractor type" />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB 3 — Public Projects
// ═══════════════════════════════════════════════════════════════════════════════
const PROJ_TYPES = [
  { value: "all",        label: "All Project Types" },
  { value: "bridge",     label: "Bridge & Highway" },
  { value: "water",      label: "Water & Sewer" },
  { value: "boring",     label: "Boring & Tunneling / HDD" },
  { value: "marine",     label: "Marine & Port" },
  { value: "foundation", label: "Deep Foundation & Caissons" },
];

function ProjectsTab() {
  const [region, setRegion]   = useState("nationwide");
  const [projType, setProjType] = useState("all");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError]     = useState(null);

  const statusColor = (s = "") => {
    if (s.toLowerCase().includes("award")) return COLORS.success;
    if (s.toLowerCase().includes("bid"))   return COLORS.accentGold;
    return "#60a5fa";
  };

  async function search() {
    setLoading(true); setResults(null); setError(null);
    const rLabel = REGION_OPTS.find(r => r.value === region)?.label || region;
    const tLabel = PROJ_TYPES.find(t => t.value === projType)?.label || projType;
    try {
      const text = await callClaude(
        `You are a construction market intelligence analyst. Search SAM.gov, state DOT portals, DemandStar, and news for real current (2024–2026) public infrastructure projects needing large-diameter steel pipe or underground boring casing. Return ONLY a valid JSON array — no preamble.`,
        `Find 5–8 real, current US public infrastructure projects in ${rLabel} in "awarded" or "out for bid" status for ${tLabel} work needing spiralweld pipe (casings, pilings, falsework) or Tri-Loc casing pipe (auger boring, microtunneling).

Key angle: if a GC like Kiewit, Walsh, Ames, Manhattan Construction, Granite, Lane, McCarthy, Skanska won the bid, they don't manufacture pipe — they need to source it from Trinity Products.

Return ONLY this JSON array:
[{"project_name":"","owner":"","location":"City, ST","awarded_contractor":"GC or Out for Bid","contract_value":"$X million","status":"Awarded or Out for Bid","bid_date":"","pipe_need":"Pipe / Tri-Loc / Both","why_relevant":"","strategy":"Bid as supplier directly OR Approach the winning GC","source":""}]`
      );
      setResults(parseJSON(text));
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>📋 Public Project Intelligence</div>
        <p style={{ ...S.hint, marginBottom: 16 }}>
          Finds projects at bid or award stage. Highlights when a GC won but needs to source pipe — Trinity's opening.
        </p>
        <div style={S.grid2}>
          <div>
            <label style={S.label}>Region</label>
            <select style={S.select} value={region} onChange={e => setRegion(e.target.value)}>
              {REGION_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Project Type</label>
            <select style={S.select} value={projType} onChange={e => setProjType(e.target.value)}>
              {PROJ_TYPES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <button style={S.btnPrimary} onClick={search} disabled={loading}>
            {loading ? <><Spinner /> Searching…</> : "🔍 Search Projects"}
          </button>
          <CSVBtn rows={results} filename="trinity_projects.csv" />
        </div>
      </div>

      {error && <div style={S.errorBox}>⚠ {error}</div>}

      {results?.length > 0 && (
        <>
          <ResultHeader title="Project Opportunities" count={results.length} />
          {results.map((p, i) => (
            <div key={i} style={S.resultCard(statusColor(p.status))}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{p.project_name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary }}>
                    📍 {p.location}
                    {p.contract_value && <span style={{ color: COLORS.accentGold, fontWeight: 700 }}> · {p.contract_value}</span>}
                  </div>
                </div>
                <div>
                  <span style={S.tag(statusColor(p.status))}>{p.status}</span>
                  {p.pipe_need && <span style={S.tag(COLORS.accent)}>{p.pipe_need}</span>}
                </div>
              </div>
              <div style={S.divider} />
              <div style={S.row}><span style={S.rowLabel}>Owner</span><span style={S.rowVal}>{p.owner}</span></div>
              {p.awarded_contractor && <div style={S.row}><span style={S.rowLabel}>GC / Awardee</span><span style={{ ...S.rowVal, fontWeight: 600, color: COLORS.textPrimary }}>{p.awarded_contractor}</span></div>}
              {p.bid_date && <div style={S.row}><span style={S.rowLabel}>Date</span><span style={S.rowVal}>{p.bid_date}</span></div>}
              {p.why_relevant && <div style={S.row}><span style={S.rowLabel}>Fit</span><span style={S.rowVal}>{p.why_relevant}</span></div>}
              {p.strategy && (
                <div style={{ marginTop: 10, padding: "8px 12px", background: `${COLORS.accent}15`, borderRadius: 8, borderLeft: `2px solid ${COLORS.accent}` }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.accent, textTransform: "uppercase", letterSpacing: "0.5px" }}>Strategy: </span>
                  <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{p.strategy}</span>
                </div>
              )}
              {p.source && <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 8 }}>📌 {p.source}</div>}
            </div>
          ))}
        </>
      )}

      {!loading && !results && !error && (
        <EmptyState icon="📋" title="Project intelligence ready" sub="Find projects where Trinity can bid or supply the winning GC" />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
const TABS = [
  { id: "customers", label: "🏗️ Customer Prospects" },
  { id: "contacts",  label: "👤 Key Contacts" },
  { id: "projects",  label: "📋 Public Projects" },
];

export default function App() {
  const [tab, setTab] = useState("customers");
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }
        option { background: #0f2040; color: #e8eef8; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0a1628; }
        ::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 3px; }
        button:disabled { opacity: 0.55; cursor: not-allowed; }
        a:hover { opacity: 0.8; }
      `}</style>
      <div style={S.root}>
        <div style={S.gridBg} />
        <div style={S.wrap}>
          <header style={S.header}>
            <div style={S.logoRow}>
              <div style={S.logoIcon}>T</div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>Trinity Products</div>
                <div style={{ fontSize: 12, color: COLORS.textSecondary, letterSpacing: "0.5px", textTransform: "uppercase" }}>AI Sales Prospector</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
              <span style={S.badge}>Live Web Search</span>
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>Spiralweld Pipe · Tri-Loc Casing</span>
            </div>
          </header>

          <div style={S.tabs}>
            {TABS.map(t => (
              <button key={t.id} style={S.tab(tab === t.id)} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </div>

          {tab === "customers" && <CustomerTab />}
          {tab === "contacts"  && <ContactsTab />}
          {tab === "projects"  && <ProjectsTab />}
        </div>
      </div>
    </>
  );
}
