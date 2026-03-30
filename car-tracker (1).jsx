import { useState, useEffect } from "react";

// ─── TRANSLATIONS ──────────────────────────────────────────────────────────────
const LANGS = {
  fr: {
    appTitle: "Suivi Auto", appSubtitle: "Carnet de bord",
    navForm: "Entree", navDash: "Bilan", navHistory: "Historique", navExport: "Exporter",
    formTitle: "Nouvelle transaction",
    fDate: "Date", fTime: "Heure",
    fType: "Type", tRevenue: "Argent recu", tExpense: "Argent depense",
    fCategory: "Categorie",
    cTrip: "Course", cFuel: "Essence", cMaint: "Entretien",
    cInsur: "Assurance", cWash: "Lavage", cOther: "Autre",
    fPayment: "Paiement", pCash: "Especes", pInterac: "Interac",
    fAmount: "Montant (CAD $)", fAmountPH: "0.00",
    fNotes: "Notes", fNotesPH: "Details optionnels...",
    submit: "Enregistrer",
    savedToast: "Enregistre! Vous pouvez soumettre une nouvelle entree.",
    dashTitle: "Tableau de bord",
    dToday: "Aujourd'hui", dWeek: "Semaine", dMonth: "Mois", dYear: "Annee",
    dRevenue: "Recettes", dExpenses: "Depenses", dNet: "Solde net", dCount: "Entrees",
    dBreak: "Repartition", dCash: "Especes", dInterac: "Interac",
    hTitle: "Historique", hEmpty: "Aucune transaction. Commencez!",
    hDelete: "Suppr.", hIn: "RECU", hOut: "DEPENSE",
    fAll: "Tout", fToday: "Auj.", fWeek: "Semaine", fMonth: "Mois", fYear: "Annee",
    confirmDel: "Supprimer cette entree?", noData: "Aucune donnee pour cette periode.",
    switchLang: "Kinyarwanda",
    exportTitle: "Exporter",
    exportRange: "Periode",
    exportAll: "Tout", exportWeek: "Semaine", exportMonth: "Mois", exportYear: "Annee",
    exportNoData: "Aucune donnee a exporter.",
    copyCSV: "Copier CSV", copiedCSV: "Copie!",
    copyReport: "Copier Rapport", copiedReport: "Copie!",
    csvHint: "Collez dans Excel ou Google Sheets",
    reportHint: "Collez dans un email ou WhatsApp",
    weeklyBanner: "Rappel hebdomadaire: exportez vos donnees!",
    weeklyBtn: "Exporter",
    lastExport: "Dernier export",
    exportStats: "Apercu",
    clearTitle: "Effacer les donnees",
    clearBtn: "Effacer toutes les donnees",
    clearConfirm: "Etes-vous sur? Toutes les transactions seront supprimees definitivement.",
    clearDone: "Donnees effacees.",
    yearLabel: (y) => "Annee " + y,
  },
  rw: {
    appTitle: "Gukurikirana", appSubtitle: "Igikorwa cy'Imodoka",
    navForm: "Injiza", navDash: "Incamake", navHistory: "Urutonde", navExport: "Kohereza",
    formTitle: "Injiza Ikikorwa",
    fDate: "Itariki", fTime: "Igihe",
    fType: "Ubwoko", tRevenue: "Amafaranga Yinjiye", tExpense: "Amafaranga Asohoka",
    fCategory: "Icyiciro",
    cTrip: "Urugendo", cFuel: "Peteroli", cMaint: "Gusana Imodoka",
    cInsur: "Ubwishingizi", cWash: "Gukaraba", cOther: "Ibindi",
    fPayment: "Kwishyura", pCash: "Inkorora", pInterac: "Interac",
    fAmount: "Ingano (CAD $)", fAmountPH: "0.00",
    fNotes: "Ibisobanuro", fNotesPH: "Amakuru yongeyeho...",
    submit: "Bika",
    savedToast: "Byabitswe! Ushobora injiza ikindi gikorwa.",
    dashTitle: "Incamake",
    dToday: "Uyu Munsi", dWeek: "Icyumweru", dMonth: "Ukwezi", dYear: "Umwaka",
    dRevenue: "Yinjiye", dExpenses: "Yasohowe", dNet: "Isigaye", dCount: "Ibikorwa",
    dBreak: "Uburyo", dCash: "Inkorora", dInterac: "Interac",
    hTitle: "Urutonde", hEmpty: "Nta bikorwa. Tangira!",
    hDelete: "Siba", hIn: "YINJIYE", hOut: "YASOHOWE",
    fAll: "Byose", fToday: "Uyu Munsi", fWeek: "Icyumweru", fMonth: "Ukwezi", fYear: "Umwaka",
    confirmDel: "Siba iki gikorwa?", noData: "Nta makuru muri iki gihe.",
    switchLang: "Francais",
    exportTitle: "Kohereza Amakuru",
    exportRange: "Igihe",
    exportAll: "Byose", exportWeek: "Icyumweru", exportMonth: "Ukwezi", exportYear: "Umwaka",
    exportNoData: "Nta makuru muri iki gihe.",
    copyCSV: "Kopi CSV", copiedCSV: "Byakopiwe!",
    copyReport: "Kopi Raporo", copiedReport: "Byakopiwe!",
    csvHint: "Bitsinde muri Excel cyangwa Google Sheets",
    reportHint: "Bitsinde muri imeyili cyangwa WhatsApp",
    weeklyBanner: "Kwibutsa: kohereza amakuru yawe!",
    weeklyBtn: "Kohereza",
    lastExport: "Ibikwa rya nyuma",
    exportStats: "Incamake",
    clearTitle: "Siba Amakuru",
    clearBtn: "Siba amakuru yose",
    clearConfirm: "Urizera? Ibikorwa byose bizasibwa burundu.",
    clearDone: "Amakuru yasibwe.",
    yearLabel: (y) => "Umwaka " + y,
  },
};

// ─── STYLES ────────────────────────────────────────────────────────────────────
const css = [
  "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');",
  "* { box-sizing: border-box; margin: 0; padding: 0; }",
  "body { background: #0e1f14; }",
  "::-webkit-scrollbar { width: 4px; }",
  "::-webkit-scrollbar-thumb { background: #2a5a38; border-radius: 4px; }",
  "input, select, textarea { background: #162c1e; border: 1.5px solid #254835; color: #ede8d8; border-radius: 10px; padding: 11px 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; width: 100%; outline: none; transition: border-color 0.2s; }",
  "input:focus, select:focus, textarea:focus { border-color: #d4a017; }",
  "input::placeholder, textarea::placeholder { color: #4a6a55; }",
  "select option { background: #162c1e; }",
  "label { font-size: 11px; font-weight: 600; letter-spacing: 0.09em; text-transform: uppercase; color: #7aaa8a; display: block; margin-bottom: 7px; }",
  ".xbtn { cursor: pointer; border: none; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-weight: 600; transition: all 0.15s; }",
  ".xbtn:active { transform: scale(0.97); }",
  ".xcard { background: #142518; border: 1px solid #1e3a28; border-radius: 14px; padding: 18px; }",
  ".xtog { display: flex; background: #0a160d; border-radius: 9px; padding: 3px; gap: 2px; }",
  ".xtog-btn { flex: 1; padding: 8px 4px; border: none; border-radius: 7px; font-family: 'DM Sans', sans-serif; font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.18s; background: transparent; color: #4a6a55; }",
  ".xtog-btn.on { background: #1a4028; color: #d4a017; }",
  ".xpill { display: inline-block; padding: 3px 9px; border-radius: 20px; font-size: 10px; font-weight: 700; letter-spacing: 0.06em; }",
  ".pin { background: #0f2e1a; color: #4caf7a; }",
  ".pout { background: #2e0f0f; color: #e07070; }",
  ".pcash { background: #2a1e04; color: #d4a017; }",
  ".pint { background: #051828; color: #50a8e0; }",
  ".xchoice { flex: 1; border: 2px solid #254835; border-radius: 11px; padding: 11px 8px; text-align: center; cursor: pointer; transition: all 0.18s; font-weight: 600; font-size: 13px; color: #7aaa8a; }",
  ".xchoice:hover { border-color: #3a7a50; }",
  ".rev-on { border-color: #4caf7a; background: #0e2818; color: #4cef8a; }",
  ".exp-on { border-color: #e07070; background: #2a0e0e; color: #ef7070; }",
  ".cash-on { border-color: #d4a017; background: #251a04; color: #d4a017; }",
  ".int-on { border-color: #50a8e0; background: #04182a; color: #50a8e0; }",
  ".xtxrow { border-bottom: 1px solid #182e20; padding: 12px 0; display: flex; align-items: flex-start; gap: 10px; }",
  ".xtxrow:last-child { border-bottom: none; }",
  "@keyframes xup { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }",
  ".xanim { animation: xup 0.28s ease forwards; }",
  ".banner { background: linear-gradient(135deg, #2a1e04, #1a1404); border: 1px solid #d4a017; border-radius: 12px; padding: 14px 16px; margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }",
  ".copy-box { background: #0a160d; border: 1px solid #254835; border-radius: 10px; padding: 12px; font-family: monospace; font-size: 11px; color: #7aaa8a; white-space: pre; overflow-x: auto; max-height: 160px; overflow-y: auto; line-height: 1.6; }",
  "@keyframes toastin { from { opacity: 0; transform: translate(-50%, 16px); } to { opacity: 1; transform: translate(-50%, 0); } }",
  ".toast { position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%); background: #1a4028; border: 1.5px solid #4caf7a; border-radius: 14px; padding: 14px 22px; z-index: 999; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 32px rgba(0,0,0,0.6); animation: toastin 0.25s ease forwards; max-width: 92vw; }",
].join(" ");

// ─── HELPERS ───────────────────────────────────────────────────────────────────
const todayStr = () => new Date().toISOString().slice(0, 10);
const nowTimeStr = () => new Date().toTimeString().slice(0, 5);
const currentYear = () => new Date().getFullYear();

const isSameDay = (d1, d2) => d1.slice(0, 10) === d2.slice(0, 10);
const isSameWeek = (dateStr) => {
  const d = new Date(dateStr);
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay());
  start.setHours(0, 0, 0, 0);
  return d >= start;
};
const isSameMonth = (dateStr) => {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
};
const isSameYear = (dateStr) => new Date(dateStr).getFullYear() === currentYear();

const filterByPeriod = (entries, period) => {
  const t = todayStr();
  if (period === "today") return entries.filter((e) => isSameDay(e.date, t));
  if (period === "week")  return entries.filter((e) => isSameWeek(e.date));
  if (period === "month") return entries.filter((e) => isSameMonth(e.date));
  if (period === "year")  return entries.filter((e) => isSameYear(e.date));
  return entries;
};

const calcStats = (entries) => {
  const revenue  = entries.filter((e) => e.txType === "revenue").reduce((s, e) => s + parseFloat(e.amount || 0), 0);
  const expenses = entries.filter((e) => e.txType === "expense").reduce((s, e) => s + parseFloat(e.amount || 0), 0);
  const cash     = entries.reduce((s, e) => e.payment === "cash"    ? s + parseFloat(e.amount || 0) : s, 0);
  const interac  = entries.reduce((s, e) => e.payment === "interac" ? s + parseFloat(e.amount || 0) : s, 0);
  return { revenue, expenses, net: revenue - expenses, count: entries.length, cash, interac };
};

const fmt = (n) => "$" + Math.abs(n).toFixed(2);
const blankForm = () => ({ date: todayStr(), time: nowTimeStr(), txType: "revenue", category: "trip", payment: "cash", amount: "", notes: "" });
const isWeeklyReminderDue = (d) => !d || (new Date() - new Date(d)) / 86400000 >= 7;

const buildCSV = (entries, catLabel) => {
  const rows = [["Date", "Heure", "Type", "Categorie", "Paiement", "Montant CAD"]];
  entries.forEach((e) => rows.push([
    e.date, e.time,
    e.txType === "revenue" ? "Entree" : "Sortie",
    catLabel(e.category), e.payment,
    parseFloat(e.amount).toFixed(2),
  ]));
  return rows.map((r) => r.join(",")).join("\n");
};

const buildReport = (entries, stats, periodLabel, catLabel) => {
  const sep = "=".repeat(34);
  const lines = [
    sep,
    "SUIVI AUTO  |  " + periodLabel + "  |  " + todayStr(),
    sep,
    "Recettes   : " + fmt(stats.revenue),
    "Depenses   : " + fmt(stats.expenses),
    "Solde net  : " + (stats.net < 0 ? "-" : "+") + fmt(stats.net),
    "Nb entrees : " + stats.count,
    sep,
    "TRANSACTIONS",
    sep,
  ];
  entries.forEach((e) => {
    const sign = e.txType === "revenue" ? "+" : "-";
    lines.push(
      sign + fmt(e.amount).padEnd(10) +
      e.date + "  " +
      e.payment.padEnd(8) +
      catLabel(e.category) +
      (e.notes ? "  (" + e.notes + ")" : "")
    );
  });
  lines.push(sep);
  return lines.join("\n");
};

const copyText = async (text, onSuccess) => {
  try {
    await navigator.clipboard.writeText(text);
    onSuccess();
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    Object.assign(ta.style, { position: "fixed", opacity: "0", top: "0", left: "0" });
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    onSuccess();
  }
};

// ─── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang]               = useState("fr");
  const [tab, setTab]                 = useState("form");
  const [entries, setEntries]         = useState([]);
  const [saved, setSaved]             = useState(false);
  const [histFilter, setHistFilter]   = useState("all");
  const [dashPeriod, setDashPeriod]   = useState("today");
  const [loading, setLoading]         = useState(true);
  const [form, setForm]               = useState(blankForm());
  const [exportRange, setExportRange] = useState("week");
  const [copiedCSV, setCopiedCSV]     = useState(false);
  const [copiedRep, setCopiedRep]     = useState(false);
  const [lastExport, setLastExport]   = useState(null);
  const [showBanner, setShowBanner]   = useState(false);
  const t = LANGS[lang];

  useEffect(() => {
    (async () => {
      try {
        const r1 = await window.storage.get("carshare_v2");
        if (r1) setEntries(JSON.parse(r1.value));
        const r3 = await window.storage.get("carshare_lastexport");
        if (r3) { setLastExport(r3.value); setShowBanner(isWeeklyReminderDue(r3.value)); }
        else { setShowBanner(true); }
      } catch (_) {}
      setLoading(false);
    })();
  }, []);

  const persist = async (updated) => {
    setEntries(updated);
    try { await window.storage.set("carshare_v2", JSON.stringify(updated)); } catch (_) {}
  };

  const markExported = async () => {
    const now = todayStr();
    setLastExport(now);
    setShowBanner(false);
    try { await window.storage.set("carshare_lastexport", now); } catch (_) {}
  };

  const handleSubmit = async () => {
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) return;
    await persist([{ ...form, id: Date.now() }, ...entries]);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    setForm(blankForm());
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t.confirmDel)) return;
    await persist(entries.filter((e) => e.id !== id));
  };

  const handleClearAll = async () => {
    if (!window.confirm(t.clearConfirm)) return;
    await persist([]);
    try { await window.storage.set("carshare_lastexport", ""); } catch (_) {}
    setLastExport(null);
    setShowBanner(true);
    alert(t.clearDone);
  };

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const pick = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const catLabel = (c) => {
    const map = { trip: t.cTrip, fuel: t.cFuel, maintenance: t.cMaint, insurance: t.cInsur, wash: t.cWash, other: t.cOther };
    return map[c] || c;
  };

  const exportEntries = filterByPeriod(entries, exportRange);
  const exportStats   = calcStats(exportEntries);
  const periodLabel   = exportRange === "week" ? t.exportWeek : exportRange === "month" ? t.exportMonth : exportRange === "year" ? t.exportYear + " " + currentYear() : t.exportAll;

  const dashEntries = filterByPeriod(entries, dashPeriod);
  const stats       = calcStats(dashEntries);
  const histEntries = filterByPeriod(entries, histFilter);

  const serif = { fontFamily: "'Playfair Display', serif" };
  const sans  = { fontFamily: "'DM Sans', sans-serif" };

  return (
    <div style={{ ...sans, minHeight: "100vh", background: "#0e1f14", color: "#ede8d8" }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* TOAST */}
      {saved && (
        <div className="toast">
          <span style={{ fontSize: 20 }}>✅</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#4cef8a" }}>{t.savedToast}</span>
        </div>
      )}

      {/* HEADER */}
      <div style={{ background: "linear-gradient(180deg,#091410,#0e1f14)", padding: "18px 16px 0", position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid #182e20" }}>
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <div>
              <div style={{ ...serif, fontSize: 22, fontWeight: 700, color: "#d4a017" }}>{t.appTitle}</div>
              <div style={{ fontSize: 10, color: "#4a6a55", marginTop: 2, letterSpacing: "0.09em", textTransform: "uppercase" }}>{t.appSubtitle}</div>
            </div>
            <button className="xbtn" onClick={() => setLang(lang === "fr" ? "rw" : "fr")}
              style={{ background: "#162c1e", color: "#d4a017", padding: "7px 13px", fontSize: 12, border: "1.5px solid #254835" }}>
              {t.switchLang}
            </button>
          </div>
          <div style={{ display: "flex", marginTop: 14 }}>
            {[["form", t.navForm], ["dash", t.navDash], ["history", t.navHistory], ["export", t.navExport]].map(([k, l]) => (
              <button key={k} className="xbtn" onClick={() => setTab(k)}
                style={{ flex: 1, padding: "11px 2px", background: "transparent", borderRadius: 0, fontSize: 11, fontWeight: 600, color: tab === k ? "#d4a017" : "#4a6a55", borderBottom: tab === k ? "2px solid #d4a017" : "2px solid transparent" }}>
                {k === "export" && showBanner ? "! " + l : l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "22px 16px 100px" }}>
        {loading ? (
          <div style={{ textAlign: "center", color: "#4a6a55", padding: 60 }}>...</div>

        ) : tab === "form" ? (
          /* ── FORM ──────────────────────────────────────────── */
          <div className="xanim">
            {showBanner && (
              <div className="banner">
                <span style={{ fontSize: 12, color: "#d4a017", fontWeight: 500 }}>{t.weeklyBanner}</span>
                <button className="xbtn" onClick={() => setTab("export")}
                  style={{ background: "#d4a017", color: "#0a160d", padding: "7px 12px", fontSize: 11, whiteSpace: "nowrap", flexShrink: 0 }}>
                  {t.weeklyBtn}
                </button>
              </div>
            )}

            <div style={{ ...serif, fontSize: 17, color: "#c8b870", marginBottom: 20 }}>{t.formTitle}</div>

            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <div style={{ flex: 1 }}><label>{t.fDate}</label><input type="date" value={form.date} onChange={setField("date")} /></div>
              <div style={{ flex: 1 }}><label>{t.fTime}</label><input type="time" value={form.time} onChange={setField("time")} /></div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>{t.fType}</label>
              <div style={{ display: "flex", gap: 10 }}>
                <div className={"xchoice" + (form.txType === "revenue" ? " rev-on" : "")} onClick={() => pick("txType", "revenue")}>+ {t.tRevenue}</div>
                <div className={"xchoice" + (form.txType === "expense" ? " exp-on" : "")} onClick={() => pick("txType", "expense")}>- {t.tExpense}</div>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>{t.fPayment}</label>
              <div style={{ display: "flex", gap: 10 }}>
                <div className={"xchoice" + (form.payment === "cash" ? " cash-on" : "")} onClick={() => pick("payment", "cash")}>💵 {t.pCash}</div>
                <div className={"xchoice" + (form.payment === "interac" ? " int-on" : "")} onClick={() => pick("payment", "interac")}>💳 {t.pInterac}</div>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>{t.fAmount}</label>
              <input type="number" min="0" step="0.01" placeholder={t.fAmountPH} value={form.amount} onChange={setField("amount")} style={{ fontSize: 24, fontWeight: 700 }} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label>{t.fCategory}</label>
              <select value={form.category} onChange={setField("category")}>
                <option value="trip">{t.cTrip}</option>
                <option value="fuel">{t.cFuel}</option>
                <option value="maintenance">{t.cMaint}</option>
                <option value="insurance">{t.cInsur}</option>
                <option value="wash">{t.cWash}</option>
                <option value="other">{t.cOther}</option>
              </select>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label>{t.fNotes}</label>
              <textarea rows={2} placeholder={t.fNotesPH} value={form.notes} onChange={setField("notes")} style={{ resize: "none" }} />
            </div>

            <button className="xbtn" onClick={handleSubmit} disabled={saved}
              style={{ width: "100%", padding: 16, fontSize: 15, letterSpacing: "0.05em", background: saved ? "#1a4028" : "linear-gradient(135deg,#d4a017,#b8840e)", color: saved ? "#4cef8a" : "#0a160d", opacity: saved ? 0.75 : 1, cursor: saved ? "not-allowed" : "pointer" }}>
              {saved ? "✓ " + t.savedToast.split("!")[0] + "!" : t.submit}
            </button>
          </div>

        ) : tab === "dash" ? (
          /* ── DASHBOARD ─────────────────────────────────────── */
          <div className="xanim">
            <div style={{ ...serif, fontSize: 17, color: "#c8b870", marginBottom: 16 }}>{t.dashTitle}</div>
            <div className="xtog" style={{ marginBottom: 20 }}>
              {[["today", t.dToday], ["week", t.dWeek], ["month", t.dMonth], ["year", t.dYear]].map(([k, l]) => (
                <button key={k} className={"xtog-btn" + (dashPeriod === k ? " on" : "")} onClick={() => setDashPeriod(k)}>{l}</button>
              ))}
            </div>

            {dashEntries.length === 0 ? (
              <div style={{ textAlign: "center", color: "#4a6a55", padding: "40px 0" }}>{t.noData}</div>
            ) : (
              <div>
                {/* Net hero card */}
                <div style={{ background: stats.net >= 0 ? "linear-gradient(135deg,#152e1e,#0e201a)" : "linear-gradient(135deg,#2e1212,#180e0e)", border: "1px solid " + (stats.net >= 0 ? "#2a5a38" : "#5a2a2a"), borderRadius: 16, padding: "24px 20px", marginBottom: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: stats.net >= 0 ? "#4caf7a" : "#e07070", marginBottom: 8 }}>{t.dNet}</div>
                  <div style={{ ...serif, fontSize: 44, fontWeight: 700, color: stats.net >= 0 ? "#5cef8a" : "#ef6060", lineHeight: 1 }}>
                    {stats.net < 0 ? "-" : ""}{fmt(stats.net)}
                  </div>
                  <div style={{ fontSize: 11, color: "#4a6a55", marginTop: 8 }}>{stats.count} {t.dCount}</div>
                </div>

                {/* Revenue / Expenses */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                  <div style={{ background: "#0e2818", border: "1px solid #1a4a2a", borderRadius: 12, padding: "16px 14px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4cef8a", marginBottom: 6 }}>{t.dRevenue}</div>
                    <div style={{ ...serif, fontSize: 26, color: "#4cef8a" }}>{fmt(stats.revenue)}</div>
                  </div>
                  <div style={{ background: "#2a0e0e", border: "1px solid #4a1a1a", borderRadius: 12, padding: "16px 14px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#ef7070", marginBottom: 6 }}>{t.dExpenses}</div>
                    <div style={{ ...serif, fontSize: 26, color: "#ef7070" }}>{fmt(stats.expenses)}</div>
                  </div>
                </div>

                {/* Payment breakdown */}
                <div className="xcard">
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.09em", color: "#7aaa8a", marginBottom: 14 }}>{t.dBreak}</div>
                  {[["cash", t.dCash, stats.cash, "#d4a017"], ["interac", t.dInterac, stats.interac, "#50a8e0"]].map(([k, label, val, col]) => {
                    const total = stats.cash + stats.interac;
                    const pct = total > 0 ? Math.round((val / total) * 100) : 0;
                    return (
                      <div key={k} style={{ marginBottom: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: col }}>{label}</span>
                          <span style={{ fontSize: 13, color: "#ede8d8" }}>{fmt(val)} <span style={{ color: "#4a6a55", fontSize: 11 }}>({pct}%)</span></span>
                        </div>
                        <div style={{ height: 7, background: "#0a160d", borderRadius: 4 }}>
                          <div style={{ height: "100%", width: pct + "%", background: col, borderRadius: 4, transition: "width 0.5s ease" }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

        ) : tab === "history" ? (
          /* ── HISTORY ───────────────────────────────────────── */
          <div className="xanim">
            <div style={{ ...serif, fontSize: 17, color: "#c8b870", marginBottom: 16 }}>{t.hTitle}</div>
            <div className="xtog" style={{ marginBottom: 18 }}>
              {[["all", t.fAll], ["today", t.fToday], ["week", t.fWeek], ["month", t.fMonth], ["year", t.fYear]].map(([k, l]) => (
                <button key={k} className={"xtog-btn" + (histFilter === k ? " on" : "")} onClick={() => setHistFilter(k)}>{l}</button>
              ))}
            </div>

            {histEntries.length === 0 ? (
              <div style={{ textAlign: "center", color: "#4a6a55", padding: "40px 0" }}>
                {entries.length === 0 ? t.hEmpty : t.noData}
              </div>
            ) : (
              <div className="xcard" style={{ padding: "4px 14px" }}>
                {histEntries.map((e) => (
                  <div key={e.id} className="xtxrow">
                    <div style={{ paddingTop: 3 }}>
                      <span className={"xpill " + (e.txType === "revenue" ? "pin" : "pout")}>
                        {e.txType === "revenue" ? t.hIn : t.hOut}
                      </span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontWeight: 700, fontSize: 16, color: e.txType === "revenue" ? "#5cef8a" : "#ef7070" }}>
                          {e.txType === "expense" ? "- " : ""}{fmt(e.amount)}
                        </span>
                        <span className={"xpill " + (e.payment === "cash" ? "pcash" : "pint")}>
                          {e.payment === "cash" ? t.pCash : t.pInterac}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: "#7aaa8a", marginTop: 3 }}>
                        {catLabel(e.category)}{e.notes ? " — " + e.notes : ""}
                      </div>
                      <div style={{ fontSize: 11, color: "#4a6a55", marginTop: 2 }}>{e.date} {e.time}</div>
                    </div>
                    <button className="xbtn" onClick={() => handleDelete(e.id)}
                      style={{ background: "transparent", color: "#5a3a3a", fontSize: 11, padding: "4px 6px", flexShrink: 0 }}>
                      {t.hDelete}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        ) : (
          /* ── EXPORT ────────────────────────────────────────── */
          <div className="xanim">
            <div style={{ ...serif, fontSize: 17, color: "#c8b870", marginBottom: 20 }}>{t.exportTitle}</div>

            {/* Period picker */}
            <div style={{ marginBottom: 18 }}>
              <label>{t.exportRange}</label>
              <div className="xtog">
                {[["week", t.exportWeek], ["month", t.exportMonth], ["year", t.exportYear], ["all", t.exportAll]].map(([k, l]) => (
                  <button key={k} className={"xtog-btn" + (exportRange === k ? " on" : "")} onClick={() => setExportRange(k)}>{l}</button>
                ))}
              </div>
            </div>

            {/* Stats preview */}
            {exportEntries.length > 0 && (
              <div className="xcard" style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7aaa8a", marginBottom: 12 }}>{t.exportStats} — {periodLabel}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, textAlign: "center" }}>
                  {[[t.dRevenue, fmt(exportStats.revenue), "#4cef8a"], [t.dExpenses, fmt(exportStats.expenses), "#ef7070"], [t.dNet, (exportStats.net < 0 ? "-" : "+") + fmt(exportStats.net), exportStats.net >= 0 ? "#4cef8a" : "#ef7070"]].map(([label, val, col]) => (
                    <div key={label}>
                      <div style={{ fontSize: 9, textTransform: "uppercase", color: "#7aaa8a", marginBottom: 4 }}>{label}</div>
                      <div style={{ ...serif, fontSize: 18, color: col }}>{val}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: "#4a6a55", textAlign: "center", marginTop: 10 }}>{exportEntries.length} {t.dCount}</div>
              </div>
            )}

            {exportEntries.length === 0 ? (
              <div style={{ textAlign: "center", color: "#4a6a55", padding: "24px 0" }}>{t.exportNoData}</div>
            ) : (
              <div>
                {/* CSV */}
                <div className="xcard" style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#ede8d8" }}>CSV</div>
                      <div style={{ fontSize: 11, color: "#4a6a55", marginTop: 2 }}>{t.csvHint}</div>
                    </div>
                    <button className="xbtn" onClick={() => copyText(buildCSV(exportEntries, catLabel), () => { setCopiedCSV(true); markExported(); setTimeout(() => setCopiedCSV(false), 2500); })}
                      style={{ background: copiedCSV ? "#1a4028" : "linear-gradient(135deg,#1a4028,#142018)", color: "#4cef8a", padding: "9px 14px", fontSize: 12, border: "1px solid #2a6038", flexShrink: 0 }}>
                      {copiedCSV ? t.copiedCSV : t.copyCSV}
                    </button>
                  </div>
                  <div className="copy-box">{buildCSV(exportEntries, catLabel)}</div>
                </div>

                {/* Report */}
                <div className="xcard" style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#ede8d8" }}>Rapport</div>
                      <div style={{ fontSize: 11, color: "#4a6a55", marginTop: 2 }}>{t.reportHint}</div>
                    </div>
                    <button className="xbtn" onClick={() => copyText(buildReport(exportEntries, exportStats, periodLabel, catLabel), () => { setCopiedRep(true); markExported(); setTimeout(() => setCopiedRep(false), 2500); })}
                      style={{ background: copiedRep ? "#1a4028" : "linear-gradient(135deg,#d4a017,#b8840e)", color: copiedRep ? "#4cef8a" : "#0a160d", padding: "9px 14px", fontSize: 12, flexShrink: 0 }}>
                      {copiedRep ? t.copiedReport : t.copyReport}
                    </button>
                  </div>
                  <div className="copy-box">{buildReport(exportEntries, exportStats, periodLabel, catLabel)}</div>
                </div>
              </div>
            )}

            {lastExport && (
              <div style={{ fontSize: 11, color: "#4a6a55", textAlign: "center", marginBottom: 20 }}>
                {t.lastExport}: {lastExport}
              </div>
            )}

            {/* Danger zone */}
            <div style={{ borderTop: "1px solid #1e2e22", paddingTop: 20 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.09em", color: "#5a3a3a", marginBottom: 10 }}>{t.clearTitle}</div>
              <button className="xbtn" onClick={handleClearAll}
                style={{ width: "100%", padding: 13, fontSize: 13, background: "transparent", color: "#a05050", border: "1.5px solid #5a2a2a", letterSpacing: "0.03em" }}>
                {t.clearBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
