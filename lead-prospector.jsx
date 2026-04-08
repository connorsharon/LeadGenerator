import { useState, useEffect, useRef } from "react";

// ── theme ────────────────────────────────────────────────────────────────────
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
  textarea: {
    width: "100%", background: `${COLORS.navyLight}88`, border: `1px solid ${COLORS.border}`,
    borderRadius: 8, padding: "10px 14px", color: COLORS.textPrimary,
    fontSize: 14, outline: "none", boxSizing: "border-box", resize: "vertical", minHeight: 60,
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 18 },
  btnPrimary: {
    background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentGold})`,
    color: "#fff", border: "none", borderRadius: 10, padding: "11px 26px",
    fontSize: 14, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8,
  },
  btnSecondary: {
    background: `${COLORS.navyLight}88`, color: COLORS.textSecondary,
    border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "11px 20px",
    fontSize: 13, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 7,
  },
  btnDanger: {
    background: `${COLORS.danger}18`, color: COLORS.danger,
    border: `1px solid ${COLORS.danger}55`, borderRadius: 10,
    padding: "11px 20px", fontSize: 13, fontWeight: 700,
    cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 7,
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
  statusDot: (color) => ({
    display: "inline-block", width: 8, height: 8, borderRadius: "50%",
    background: color, marginRight: 8, flexShrink: 0,
  }),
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

// ── business configuration ───────────────────────────────────────────────────
const CONFIG_KEY = "leadgen_config";

const DEFAULT_CONFIG = {
  businessName: "",
  businessDescription: "",
  products: "",
  targetCustomerTypes: "",
  targetJobTitles: "",
  projectTypes: "",
  industrySources: "",
  ollamaModel: "llama3.1:8b",
  ollamaUrl: "http://localhost:11434",
  searxngUrl: "http://localhost:8888",
};

function getConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch (_) {}
  return { ...DEFAULT_CONFIG };
}

function saveConfig(cfg) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
}

function isConfigured() {
  const c = getConfig();
  return c.businessName && c.businessDescription && c.products;
}

function parseList(str) {
  return (str || "").split("\n").map(s => s.trim()).filter(Boolean);
}

function productOpts(cfg) {
  const prods = parseList(cfg.products);
  if (prods.length === 0) return [{ value: "all", label: "All Products" }];
  const opts = prods.map((p, i) => ({ value: String(i), label: p.split(":")[0].trim() || p }));
  if (prods.length > 1) opts.unshift({ value: "all", label: "All Products" });
  return opts;
}

function productDesc(cfg, filter) {
  const prods = parseList(cfg.products);
  if (filter === "all" || prods.length === 0) return prods.join("; ") || cfg.businessDescription;
  const idx = parseInt(filter, 10);
  return prods[idx] || prods.join("; ");
}

function customerTypeOpts(cfg) {
  return parseList(cfg.targetCustomerTypes);
}

function projectTypeOpts(cfg) {
  const types = parseList(cfg.projectTypes);
  const opts = types.map(t => ({ value: t.toLowerCase().replace(/\s+/g, "_"), label: t }));
  opts.unshift({ value: "all", label: "All Project Types" });
  return opts;
}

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

// ── search + LLM pipeline ────────────────────────────────────────────────────
async function searchWeb(query, cfg, signal) {
  const res = await fetch(
    `${cfg.searxngUrl}/search?q=${encodeURIComponent(query)}&format=json&categories=general&language=en`,
    { signal }
  );
  if (!res.ok) throw new Error(`SearXNG error: ${res.status}`);
  const data = await res.json();
  return (data.results || []).slice(0, 10).map(r => ({
    title: r.title,
    snippet: r.content,
    url: r.url,
  }));
}

async function callLLM(system, user, searchContext, cfg, signal) {
  const contextBlock = searchContext?.length
    ? `\n\nWEB SEARCH RESULTS (use these as your primary data source):\n${searchContext.map((r, i) => `[${i + 1}] ${r.title}\n${r.snippet}\nURL: ${r.url}`).join("\n\n")}\n\n`
    : "";

  const res = await fetch(`${cfg.ollamaUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      model: cfg.ollamaModel,
      stream: false,
      messages: [
        { role: "system", content: system },
        { role: "user", content: contextBlock + user },
      ],
      options: { temperature: 0.3, num_predict: 4096 },
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.message?.content || "";
}

async function searchAndAnalyze(searchQueries, system, user, cfg, onPhase, signal) {
  onPhase?.("web");
  const allResults = await Promise.all(
    searchQueries.map(q => searchWeb(q, cfg, signal).catch(() => []))
  );
  const combined = allResults.flat();
  const unique = [...new Map(combined.map(r => [r.url, r])).values()].slice(0, 15);
  onPhase?.("ai", unique.length);
  const text = await callLLM(system, user, unique, cfg, signal);
  onPhase?.("done");
  return text;
}

// ── prompt builders ──────────────────────────────────────────────────────────
function buildProspectPrompts(cfg, prodFilter, regionLabel) {
  const pDesc = productDesc(cfg, prodFilter);
  const types = parseList(cfg.targetCustomerTypes).join(", ") || "potential buyers";
  return {
    system: `You are a B2B sales intelligence analyst for ${cfg.businessName}, which ${cfg.businessDescription}. Find real, named US companies that are strong prospects. Use the provided web search results as your data source. Return ONLY a valid JSON array — no preamble, no markdown.`,
    user: `Identify 5-8 real US companies that are strong prospects to buy: ${pDesc}. Region: ${regionLabel}.
Target types: ${types}.
Return ONLY this JSON array:
[{"name":"","type":"","location":"City, ST","website":"","product_fit":"which products fit","why_fit":"1-2 sentence reason","revenue_est":"range or Unknown","notable_projects":"known projects or blank"}]`,
    queries: [
      `"${cfg.businessName}" ${pDesc.slice(0, 60)} buyers ${regionLabel}`,
      `${types.slice(0, 80)} companies ${regionLabel} 2025 2026`,
      `${pDesc.slice(0, 60)} suppliers contractors ${regionLabel}`,
    ],
  };
}

function buildContactPrompts(cfg, mode, company, ctType) {
  const titles = parseList(cfg.targetJobTitles).join(", ") || "VP Operations, Procurement Director, Project Manager";
  const products = parseList(cfg.products).map(p => p.split(":")[0].trim()).join(", ") || cfg.businessDescription;

  if (mode === "company" && company.trim()) {
    return {
      system: `You are a B2B sales intelligence analyst. Find real, publicly available contacts at companies who influence purchasing of ${products}. Return ONLY a valid JSON array — no preamble.`,
      user: `Search for 5-7 key decision-makers at "${company.trim()}" who purchase ${products}. Titles: ${titles}.
Return ONLY this JSON array:
[{"name":"","title":"","company":"${company.trim()}","email":"public email or not public","linkedin":"URL or not found","phone":"public phone or not public","why_relevant":""}]`,
      queries: [
        `"${company.trim()}" ${titles.split(",")[0]} contact`,
        `"${company.trim()}" procurement purchasing ${products.slice(0, 40)}`,
      ],
    };
  }
  return {
    system: `You are a B2B sales intelligence analyst. Find real, publicly available contacts at companies who influence purchasing of ${products}. Return ONLY a valid JSON array — no preamble.`,
    user: `Search for 5-7 real, named decision-makers at top US "${ctType}" companies who purchase ${products}. Titles: ${titles}.
Return ONLY this JSON array:
[{"name":"","title":"","company":"","email":"public email or not public","linkedin":"URL or not found","phone":"public phone or not public","why_relevant":""}]`,
    queries: [
      `"${ctType}" ${titles.split(",")[0]} contact`,
      `"${ctType}" companies purchasing ${products.slice(0, 40)} 2025`,
    ],
  };
}

function buildProjectPrompts(cfg, regionLabel, typeLabel) {
  const sources = parseList(cfg.industrySources).join(", ") || "government procurement portals, bid databases, and industry news";
  const products = parseList(cfg.products).map(p => p.split(":")[0].trim()).join(", ") || cfg.businessDescription;

  return {
    system: `You are a market intelligence analyst. Search ${sources} for real current public or private projects needing ${products}. Return ONLY a valid JSON array — no preamble.`,
    user: `Find 5-8 real, current US projects in ${regionLabel} in "awarded" or "out for bid" status for ${typeLabel} work needing ${products}.

Key angle: if a general contractor won the bid, they may need to source ${products} from a supplier like ${cfg.businessName}.

Return ONLY this JSON array:
[{"project_name":"","owner":"","location":"City, ST","awarded_contractor":"GC or Out for Bid","contract_value":"$X million","status":"Awarded or Out for Bid","bid_date":"","product_need":"which products needed","why_relevant":"","strategy":"Bid as supplier directly OR Approach the winning GC","source":""}]`,
    queries: [
      `${typeLabel} project bid awarded ${regionLabel} 2025 2026`,
      `${products.slice(0, 50)} infrastructure project ${regionLabel}`,
      `public bid ${typeLabel} ${regionLabel} contract awarded`,
    ],
  };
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

function SearchProgress({ phase, sourceCount, elapsed }) {
  const msgs = {
    web: "Searching the web...",
    ai: `Found ${sourceCount || 0} web sources. Analyzing with AI...`,
    done: "Formatting results...",
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: COLORS.textSecondary }}>
      <Spinner />
      <span>{msgs[phase] || "Starting..."}</span>
      {elapsed > 0 && <span style={{ fontSize: 11, color: COLORS.textMuted }}>({elapsed}s)</span>}
    </div>
  );
}

function useSearchTimer(loading) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null);
  useEffect(() => {
    if (loading) {
      setElapsed(0);
      intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [loading]);
  return elapsed;
}

function CSVBtn({ rows, filename }) {
  if (!rows?.length) return null;
  return (
    <button style={S.btnCSV} onClick={() => dlCSV(rows, filename)}>
      Export CSV ({rows.length} rows)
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
// TAB — Setup
// ═══════════════════════════════════════════════════════════════════════════════
function SetupTab({ onSave }) {
  const [cfg, setCfg] = useState(getConfig);
  const [ollamaStatus, setOllamaStatus] = useState(null);
  const [searxngStatus, setSearxngStatus] = useState(null);
  const [models, setModels] = useState([]);

  const set = (key) => (e) => setCfg(prev => ({ ...prev, [key]: e.target.value }));

  async function testConnections() {
    setOllamaStatus("testing"); setSearxngStatus("testing");
    try {
      const res = await fetch(`${cfg.ollamaUrl}/api/tags`);
      const data = await res.json();
      const m = (data.models || []).map(m => m.name);
      setModels(m);
      setOllamaStatus(m.length > 0 ? "ok" : "no-models");
    } catch { setOllamaStatus("error"); }
    try {
      const res = await fetch(`${cfg.searxngUrl}/search?q=test&format=json`);
      if (res.ok) setSearxngStatus("ok"); else setSearxngStatus("error");
    } catch { setSearxngStatus("error"); }
  }

  function handleSave() {
    saveConfig(cfg);
    onSave?.();
  }

  const statusIcon = (s) => {
    if (s === "testing") return <Spinner />;
    if (s === "ok") return <span style={{ color: COLORS.success }}>Connected</span>;
    if (s === "no-models") return <span style={{ color: COLORS.accentGold }}>Connected (no models pulled)</span>;
    if (s === "error") return <span style={{ color: COLORS.danger }}>Failed to connect</span>;
    return <span style={{ color: COLORS.textMuted }}>Not tested</span>;
  };

  const Field = ({ label, field, placeholder, multi }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={S.label}>{label}</label>
      {multi ? (
        <textarea style={S.textarea} rows={3} value={cfg[field]} onChange={set(field)} placeholder={placeholder} />
      ) : (
        <input style={S.input} value={cfg[field]} onChange={set(field)} placeholder={placeholder} />
      )}
    </div>
  );

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Business Profile</div>
        <p style={S.hint}>Configure your business details. The AI will use this to find relevant leads.</p>

        <Field label="Business Name" field="businessName" placeholder="e.g. Trinity Products" />
        <Field label="Business Description" field="businessDescription" placeholder="e.g. US steel pipe manufacturer specializing in large-diameter spiralweld pipe and Tri-Loc casing" multi />
        <Field label="Products / Services (one per line)" field="products" placeholder={"e.g.\nSpiralweld Pipe: large-diameter steel pipe (24-127 inch) for casings, pilings, bridge falsework\nTri-Loc Casing: weldless interlock casing pipe (24-120 inch) for auger boring, microtunneling"} multi />
        <Field label="Target Customer Types (one per line)" field="targetCustomerTypes" placeholder={"e.g.\nHeavy Civil / Infrastructure Contractor\nAuger Boring / HDD Contractor\nMarine / Waterfront Contractor\nState DOT / Transportation Agency"} multi />
        <Field label="Target Job Titles (one per line)" field="targetJobTitles" placeholder={"e.g.\nVP Operations\nProcurement Director\nChief Estimator\nSenior Project Manager"} multi />
        <Field label="Project Types to Search (one per line)" field="projectTypes" placeholder={"e.g.\nBridge & Highway\nWater & Sewer\nBoring & Tunneling / HDD\nMarine & Port"} multi />
        <Field label="Industry Sources (one per line)" field="industrySources" placeholder={"e.g.\nSAM.gov\nState DOT portals\nDemandStar\nIndustry news"} multi />
      </div>

      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Infrastructure</div>
        <p style={S.hint}>Configure your local Ollama and SearXNG instances.</p>

        <div style={S.grid2}>
          <Field label="Ollama URL" field="ollamaUrl" placeholder="http://localhost:11434" />
          <div style={{ marginBottom: 14 }}>
            <label style={S.label}>Ollama Model</label>
            {models.length > 0 ? (
              <select style={S.select} value={cfg.ollamaModel} onChange={set("ollamaModel")}>
                {models.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            ) : (
              <input style={S.input} value={cfg.ollamaModel} onChange={set("ollamaModel")} placeholder="llama3.1:8b" />
            )}
          </div>
        </div>
        <Field label="SearXNG URL" field="searxngUrl" placeholder="http://localhost:8888" />

        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 8, marginBottom: 8 }}>
          <button style={S.btnSecondary} onClick={testConnections}>Test Connections</button>
          <div style={{ fontSize: 12 }}>
            <div>Ollama: {statusIcon(ollamaStatus)}</div>
            <div>SearXNG: {statusIcon(searxngStatus)}</div>
          </div>
        </div>

        {ollamaStatus === "no-models" && (
          <div style={{ ...S.hint, color: COLORS.accentGold }}>
            Run <code style={{ background: COLORS.navyLight, padding: "2px 6px", borderRadius: 4 }}>ollama pull llama3.1:8b</code> in your terminal to download a model.
          </div>
        )}
        {searxngStatus === "error" && (
          <div style={{ ...S.hint, color: COLORS.danger }}>
            Make sure SearXNG is running. Quick start:<br />
            <code style={{ background: COLORS.navyLight, padding: "2px 6px", borderRadius: 4, fontSize: 11 }}>
              docker run -d --name searxng -p 8888:8080 searxng/searxng
            </code><br />
            Then edit <code>searxng/settings.yml</code>: add <code>formats: [html, json]</code> under <code>search:</code> and set CORS headers. Restart with <code>docker restart searxng</code>.
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button style={S.btnPrimary} onClick={handleSave}
          disabled={!cfg.businessName || !cfg.businessDescription || !cfg.products}>
          Save Configuration
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB 1 — Customer Prospects
// ═══════════════════════════════════════════════════════════════════════════════
function CustomerTab() {
  const cfg = getConfig();
  const pOpts = productOpts(cfg);
  const [product, setProduct] = useState(pOpts[0]?.value || "all");
  const [region, setRegion]   = useState("nationwide");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem("leadgen_prospects")); } catch { return null; }
  });
  const [error, setError]     = useState(null);
  const [phase, setPhase]     = useState(null);
  const [srcCount, setSrcCount] = useState(0);
  const elapsed = useSearchTimer(loading);
  const abortRef = useRef(null);

  async function search() {
    setLoading(true); setResults(null); setError(null); setPhase("web");
    abortRef.current = new AbortController();
    const rLabel = REGION_OPTS.find(r => r.value === region)?.label || region;
    try {
      const { system, user, queries } = buildProspectPrompts(cfg, product, rLabel);
      const text = await searchAndAnalyze(queries, system, user, cfg, (p, c) => {
        setPhase(p); if (c) setSrcCount(c);
      }, abortRef.current.signal);
      const parsed = parseJSON(text);
      setResults(parsed);
      localStorage.setItem("leadgen_prospects", JSON.stringify(parsed));
    } catch (e) { if (e.name !== "AbortError") setError(e.message); }
    finally { setLoading(false); setPhase(null); }
  }

  function abort() { abortRef.current?.abort(); setLoading(false); }

  const csvName = `${cfg.businessName || "leads"}_prospects.csv`.replace(/\s+/g, "_");

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Search Parameters</div>
        <div style={S.grid2}>
          <div>
            <label style={S.label}>Product Focus</label>
            <select style={S.select} value={product} onChange={e => setProduct(e.target.value)}>
              {pOpts.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div>
            <label style={S.label}>Target Region</label>
            <select style={S.select} value={region} onChange={e => setRegion(e.target.value)}>
              {REGION_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
        <p style={S.hint}>Searches the web and analyzes results with local AI. Typically takes 1-3 minutes.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          {!loading ? (
            <button style={S.btnPrimary} onClick={search}>Find Prospects</button>
          ) : (
            <button style={S.btnDanger} onClick={abort}>Cancel</button>
          )}
          {loading && <SearchProgress phase={phase} sourceCount={srcCount} elapsed={elapsed} />}
          <CSVBtn rows={results} filename={csvName} />
        </div>
      </div>

      {error && <div style={S.errorBox}>{error}</div>}

      {results?.length > 0 && (
        <>
          <ResultHeader title="Customer Prospects" count={results.length} />
          {results.map((r, i) => (
            <div key={i} style={S.resultCard(COLORS.accent)}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{r.location}</div>
                </div>
                <span style={S.tag(COLORS.accent)}>{r.product_fit}</span>
              </div>
              <div style={S.divider} />
              <div style={S.row}><span style={S.rowLabel}>Type</span><span style={S.rowVal}>{r.type}</span></div>
              <div style={S.row}><span style={S.rowLabel}>Why Fit</span><span style={S.rowVal}>{r.why_fit}</span></div>
              {r.notable_projects && <div style={S.row}><span style={S.rowLabel}>Projects</span><span style={S.rowVal}>{r.notable_projects}</span></div>}
              {r.revenue_est && r.revenue_est !== "Unknown" && <div style={S.row}><span style={S.rowLabel}>Revenue</span><span style={S.rowVal}>{r.revenue_est}</span></div>}
              {r.website && (
                <a href={r.website.startsWith("http") ? r.website : `https://${r.website}`} target="_blank" rel="noreferrer"
                  style={{ color: COLORS.accent, fontSize: 12, textDecoration: "none", marginTop: 6, display: "inline-block" }}>
                  {r.website}
                </a>
              )}
            </div>
          ))}
        </>
      )}

      {!loading && !results && !error && (
        <EmptyState icon="" title="Ready to prospect" sub="Select parameters and click Find Prospects" />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB 2 — Key Contacts
// ═══════════════════════════════════════════════════════════════════════════════
function ContactsTab() {
  const cfg = getConfig();
  const ctTypes = customerTypeOpts(cfg);
  const [mode, setMode]       = useState("company");
  const [company, setCompany] = useState("");
  const [ctType, setCtType]   = useState(ctTypes[0] || "");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(() => {
    try { return JSON.parse(localStorage.getItem("leadgen_contacts")); } catch { return null; }
  });
  const [error, setError]     = useState(null);
  const [phase, setPhase]     = useState(null);
  const [srcCount, setSrcCount] = useState(0);
  const elapsed = useSearchTimer(loading);
  const abortRef = useRef(null);

  async function search() {
    setLoading(true); setResults(null); setError(null); setPhase("web");
    abortRef.current = new AbortController();
    try {
      const { system, user, queries } = buildContactPrompts(cfg, mode, company, ctType);
      const text = await searchAndAnalyze(queries, system, user, cfg, (p, c) => {
        setPhase(p); if (c) setSrcCount(c);
      }, abortRef.current.signal);
      const parsed = parseJSON(text);
      setResults(parsed);
      localStorage.setItem("leadgen_contacts", JSON.stringify(parsed));
    } catch (e) { if (e.name !== "AbortError") setError(e.message); }
    finally { setLoading(false); setPhase(null); }
  }

  function abort() { abortRef.current?.abort(); setLoading(false); }

  const csvName = `${cfg.businessName || "leads"}_contacts.csv`.replace(/\s+/g, "_");

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Contact Search</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          {[["company", "By Company Name"], ["type", "By Customer Type"]].map(([v, l]) => (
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
            <input style={S.input} placeholder="e.g. Kiewit, Walsh Construction..."
              value={company} onChange={e => setCompany(e.target.value)}
              onKeyDown={e => e.key === "Enter" && search()} />
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <label style={S.label}>Customer Type</label>
            <select style={S.select} value={ctType} onChange={e => setCtType(e.target.value)}>
              {ctTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        )}

        <p style={S.hint}>Returns 5-7 publicly available contacts. Email/phone only shown when found in public sources.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          {!loading ? (
            <button style={S.btnPrimary} onClick={search}>Find Contacts</button>
          ) : (
            <button style={S.btnDanger} onClick={abort}>Cancel</button>
          )}
          {loading && <SearchProgress phase={phase} sourceCount={srcCount} elapsed={elapsed} />}
          <CSVBtn rows={results} filename={csvName} />
        </div>
      </div>

      {error && <div style={S.errorBox}>{error}</div>}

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
                    <a href={`mailto:${c.email}`} style={{ color: COLORS.accent, fontSize: 12, textDecoration: "none" }}>{c.email}</a>
                  )}
                  {c.linkedin && c.linkedin !== "not found" && (
                    <a href={c.linkedin} target="_blank" rel="noreferrer" style={{ color: "#60a5fa", fontSize: 12, textDecoration: "none" }}>LinkedIn</a>
                  )}
                  {c.phone && c.phone !== "not public" && (
                    <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{c.phone}</span>
                  )}
                </div>
              </div>
              {c.why_relevant && (
                <>
                  <div style={S.divider} />
                  <div style={{ fontSize: 12, color: COLORS.textMuted, fontStyle: "italic" }}>{c.why_relevant}</div>
                </>
              )}
            </div>
          ))}
        </>
      )}

      {!loading && !results && !error && (
        <EmptyState icon="" title="Find decision-makers" sub="Search by specific company or browse by customer type" />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB 3 — Public Projects
// ═══════════════════════════════════════════════════════════════════════════════
function ProjectsTab() {
  const cfg = getConfig();
  const pTypes = projectTypeOpts(cfg);
  const [region, setRegion]     = useState("nationwide");
  const [projType, setProjType] = useState("all");
  const [loading, setLoading]   = useState(false);
  const [results, setResults]   = useState(() => {
    try { return JSON.parse(localStorage.getItem("leadgen_projects")); } catch { return null; }
  });
  const [error, setError]       = useState(null);
  const [phase, setPhase]       = useState(null);
  const [srcCount, setSrcCount] = useState(0);
  const elapsed = useSearchTimer(loading);
  const abortRef = useRef(null);

  const statusColor = (s = "") => {
    if (s.toLowerCase().includes("award")) return COLORS.success;
    if (s.toLowerCase().includes("bid"))   return COLORS.accentGold;
    return "#60a5fa";
  };

  async function search() {
    setLoading(true); setResults(null); setError(null); setPhase("web");
    abortRef.current = new AbortController();
    const rLabel = REGION_OPTS.find(r => r.value === region)?.label || region;
    const tLabel = pTypes.find(t => t.value === projType)?.label || projType;
    try {
      const { system, user, queries } = buildProjectPrompts(cfg, rLabel, tLabel);
      const text = await searchAndAnalyze(queries, system, user, cfg, (p, c) => {
        setPhase(p); if (c) setSrcCount(c);
      }, abortRef.current.signal);
      const parsed = parseJSON(text);
      setResults(parsed);
      localStorage.setItem("leadgen_projects", JSON.stringify(parsed));
    } catch (e) { if (e.name !== "AbortError") setError(e.message); }
    finally { setLoading(false); setPhase(null); }
  }

  function abort() { abortRef.current?.abort(); setLoading(false); }

  const csvName = `${cfg.businessName || "leads"}_projects.csv`.replace(/\s+/g, "_");

  return (
    <div>
      <div style={S.card}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Public Project Intelligence</div>
        <p style={{ ...S.hint, marginBottom: 16 }}>
          Finds projects at bid or award stage. Highlights when a GC won but needs to source materials — your opening.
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
              {pTypes.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          {!loading ? (
            <button style={S.btnPrimary} onClick={search}>Search Projects</button>
          ) : (
            <button style={S.btnDanger} onClick={abort}>Cancel</button>
          )}
          {loading && <SearchProgress phase={phase} sourceCount={srcCount} elapsed={elapsed} />}
          <CSVBtn rows={results} filename={csvName} />
        </div>
      </div>

      {error && <div style={S.errorBox}>{error}</div>}

      {results?.length > 0 && (
        <>
          <ResultHeader title="Project Opportunities" count={results.length} />
          {results.map((p, i) => (
            <div key={i} style={S.resultCard(statusColor(p.status))}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{p.project_name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textSecondary }}>
                    {p.location}
                    {p.contract_value && <span style={{ color: COLORS.accentGold, fontWeight: 700 }}> {p.contract_value}</span>}
                  </div>
                </div>
                <div>
                  <span style={S.tag(statusColor(p.status))}>{p.status}</span>
                  {p.product_need && <span style={S.tag(COLORS.accent)}>{p.product_need}</span>}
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
              {p.source && <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 8 }}>{p.source}</div>}
            </div>
          ))}
        </>
      )}

      {!loading && !results && !error && (
        <EmptyState icon="" title="Project intelligence ready" sub={`Find projects where ${cfg.businessName || "your business"} can bid or supply the winning GC`} />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
const TABS = [
  { id: "customers", label: "Customer Prospects" },
  { id: "contacts",  label: "Key Contacts" },
  { id: "projects",  label: "Public Projects" },
  { id: "setup",     label: "Setup" },
];

export default function App() {
  const [configured, setConfigured] = useState(isConfigured);
  const [tab, setTab] = useState(configured ? "customers" : "setup");
  const cfg = getConfig();

  function handleSetupSave() {
    setConfigured(isConfigured());
    setTab("customers");
  }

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
              <div style={S.logoIcon}>{(cfg.businessName || "L")[0].toUpperCase()}</div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>{cfg.businessName || "Lead Prospector"}</div>
                <div style={{ fontSize: 12, color: COLORS.textSecondary, letterSpacing: "0.5px", textTransform: "uppercase" }}>AI Sales Prospector</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
              <span style={S.badge}>Ollama + SearXNG</span>
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>
                {parseList(cfg.products).map(p => p.split(":")[0].trim()).join(" · ") || "Configure in Setup"}
              </span>
            </div>
          </header>

          <div style={S.tabs}>
            {TABS.map(t => (
              <button key={t.id} style={S.tab(tab === t.id)} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </div>

          {!configured && tab !== "setup" && (
            <div style={{ ...S.card, textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Welcome to Lead Prospector</div>
              <p style={{ color: COLORS.textSecondary, marginBottom: 16 }}>Configure your business profile to get started.</p>
              <button style={S.btnPrimary} onClick={() => setTab("setup")}>Go to Setup</button>
            </div>
          )}

          {tab === "customers" && configured && <CustomerTab />}
          {tab === "contacts"  && configured && <ContactsTab />}
          {tab === "projects"  && configured && <ProjectsTab />}
          {tab === "setup" && <SetupTab onSave={handleSetupSave} />}
        </div>
      </div>
    </>
  );
}
