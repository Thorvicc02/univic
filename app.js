"use strict";
/* Mis Cursos · Skalers media buying (PWA, JS vanilla). Los módulos y lecciones vienen de la malla original de la app; las lecciones se pueden agregar, renombrar y borrar desde la app. */
const APP_VERSION = "v3";
const KEY = "miu-primavera-2026"; // misma clave que la app anterior: el avance se conserva

const MODS = [
  { id: "MB100", name: "Start 2.0", criterio: "Business Manager configurado + oferta definida", color: "#1E5A8A", lessons: ["Día 1 (15:11)", "Día 2 (24:17)", "Día 3 (19:34)", "Día 4 (42:55)", "Día 5 (17:21)", "PDF: Diccionario del Media Buyer", "PDF: Lanza tu Primera Campaña Paso a Paso", "PDF: ¿Cuál es tu Oferta?", "PDF: Tus primeros 5 Scripts", "PDF: Shiny object Syndrome", "PDF: Test de los 100 dólares", "PDF: Caso Estudio"] },
  { id: "MB101", name: "Fundamentos y Ofertas", criterio: "Cuenta ClickBank o Skalers Network, pagos en dólares, oferta elegida + break-even", color: "#2A6F7A", lessons: ["Pro Mód 0 · Onboarding", "Pro Mód 1 · Fundamentos", "Pro Mód 2 · Ofertas & Audiencias", "Mastery · Onboarding", "Mastery Mód 1 · Introducción", "Mastery Mód 2 · Ofertas, Landers y Psicología"] },
  { id: "MB201", name: "Creativos y Landers", criterio: "1 lander + 3 anuncios con IA", color: "#3B5B8A", lessons: ["Pro Mód 3 · Creativos", "Mastery Mód 3 · Landers", "Mastery Mód 4 · Ads"] },
  { id: "MB301", name: "Meta Ads y Tracking", criterio: "Tracking funcionando + campaña armada sin publicar", color: "#3A4A7A", lessons: ["Pro Mód 4 · Meta Ads Mastery", "Mastery Mód 5 · Tracking (Redtrack)", "Mastery Mód 6 · Meta Ads Mastery"] },
  { id: "MB401", name: "Métricas, Optimización y Casos", criterio: "Campaña lanzada con tope acotado + informe de métricas", color: "#2E6B4A", lessons: ["Pro Mód 5 · Mide como experto", "Pro Mód 6 · Scaling", "Pro Mód 7 · Casos", "Mastery Mód 7 · Métricas", "Mastery Mód 8 · Optimización", "Mastery Mód 9 · Casos"] },
];
const WEEKS = { MB100: [1, 1], MB101: [2, 3], MB201: [4, 5], MB301: [6, 7], MB401: [8, 9] };
const ENTREGABLES = {
  MB100: [{ date: "2026-11-17", name: "Diccionario: 5 términos" }, { date: "2026-11-18", name: "Business Manager configurado" }, { date: "2026-11-20", name: "Oferta definida" }],
  MB101: [{ date: "2026-11-27", name: "Cuenta ClickBank / Skalers Network" }, { date: "2026-12-02", name: "Cuenta de pagos en dólares" }, { date: "2026-12-04", name: "Oferta elegida + break-even" }],
  MB201: [{ date: "2026-12-11", name: "Lander publicada" }, { date: "2026-12-16", name: "Primer anuncio con IA" }, { date: "2026-12-18", name: "3 anuncios con IA" }],
  MB301: [{ date: "2026-12-24", name: "Tracking funcionando" }, { date: "2026-12-30", name: "Estructura de campaña" }, { date: "2026-12-31", name: "Campaña armada sin publicar" }],
  MB401: [{ date: "2027-01-06", name: "Lanzamiento con tope acotado" }, { date: "2027-01-08", name: "Revisión de métricas" }, { date: "2027-01-15", name: "Informe de métricas" }],
};

const START = new Date(2026, 10, 16), END = new Date(2027, 0, 15);
const DAYN = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DAYL = ["D", "L", "M", "X", "J", "V", "S"];
const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const XP_LESSON = 10, XP_ENT = 20, XP_MOD = 50;
const TABS = [{ v: "hoy", l: "Hoy" }, { v: "mods", l: "Módulos" }, { v: "ajustes", l: "Ajustes" }];

const MAPS = [["done", "dts"], ["notes", "nts"], ["titles", "tts"], ["del", "dlts"], ["chk", "cts"], ["ok", "okts"]];
const DEF = { done: {}, dts: {}, notes: {}, nts: {}, titles: {}, tts: {}, del: {}, dlts: {}, extra: {}, chk: {}, cts: {}, ok: {}, okts: {}, goal: 1, sd: [1, 1, 1, 1, 1, 1, 1], cfgts: 0, att: {}, ev: {} };

function esc(v) { return String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function fdate(d) { return d.getDate() + " " + MES[d.getMonth()]; }
function fdateIso(s) { const p = s.split("-"); return parseInt(p[2], 10) + " " + MES[parseInt(p[1], 10) - 1]; }
function today0() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }

function store() { try { return window.localStorage || null; } catch (e) { return null; } }
function load() {
  let p = {};
  try { const raw = store() && store().getItem(KEY); if (raw) p = JSON.parse(raw) || {}; } catch (e) { p = {}; }
  const o = Object.assign({}, DEF, p);
  Object.keys(DEF).forEach(k => { if (DEF[k] && typeof DEF[k] === "object" && !Array.isArray(DEF[k]) && (!o[k] || typeof o[k] !== "object" || Array.isArray(o[k]))) o[k] = {}; });
  if (!Array.isArray(o.sd) || o.sd.length !== 7) o.sd = DEF.sd.slice();
  o.goal = Math.min(10, Math.max(1, parseInt(o.goal, 10) || 1));
  return o;
}
let s = load();
let localRev = 0;
function writeLocal() { try { store().setItem(KEY, JSON.stringify(s)); } catch (e) {} }
function persist() { localRev++; writeLocal(); syncSchedule(); }
function touch(valMap, tsMap, key, val) { s[valMap][key] = val; s[tsMap][key] = Date.now(); }

/* ---------- Lecciones y progreso ---------- */
function modById(id) { return MODS.find(m => m.id === id); }
function lessonsOf(m) {
  const out = [];
  m.lessons.forEach((t, i) => { const id = m.id + ":" + i; if (!s.del[id]) out.push({ id, t: s.titles[id] || t, base: true }); });
  (s.extra[m.id] || []).forEach(e => { if (!s.del[e.id]) out.push({ id: e.id, t: s.titles[e.id] || e.t, base: false }); });
  return out;
}
function entsOf(m) { return (ENTREGABLES[m.id] || []).map((e, i) => ({ key: "ent:" + m.id + ":" + i, name: e.name, date: e.date })); }
function modStat(m) { const L = lessonsOf(m); const d = L.filter(l => s.done[l.id]).length; return { done: d, total: L.length, pct: L.length ? Math.round(100 * d / L.length) : 0 }; }
function totalStat() { let d = 0, t = 0; MODS.forEach(m => { const x = modStat(m); d += x.done; t += x.total; }); return { done: d, total: t, pct: t ? Math.round(100 * d / t) : 0 }; }
function xpTotal() {
  let xp = 0;
  MODS.forEach(m => { xp += modStat(m).done * XP_LESSON; entsOf(m).forEach(e => { if (s.chk[e.key]) xp += XP_ENT; }); if (s.ok[m.id]) xp += XP_MOD; });
  return xp;
}
function dayKeyTs(ts) { return iso(new Date(ts)); }
function doneByDay() {
  const c = {};
  MODS.forEach(m => lessonsOf(m).forEach(l => { if (s.done[l.id] && s.dts[l.id]) { const k = dayKeyTs(s.dts[l.id]); c[k] = (c[k] || 0) + 1; } }));
  return c;
}
function todayCount() { return doneByDay()[iso(today0())] || 0; }
function streak() {
  const c = doneByDay(); let n = 0; const t = today0();
  for (let i = 0; i < 800; i++) {
    const d = addDays(t, -i), k = iso(d), has = (c[k] || 0) > 0;
    if (has) n++;
    else if (!s.sd[d.getDay()]) continue;
    else if (i === 0) continue;
    else break;
  }
  return n;
}
function nextLesson() {
  for (const m of MODS) for (const l of lessonsOf(m)) if (!s.done[l.id]) return { m, l };
  return null;
}
function weekOf(d) { return Math.min(9, Math.max(1, Math.floor(Math.round((d.getTime() - START.getTime()) / 86400000) / 7) + 1)); }
function recModIdx(w) { return MODS.findIndex(m => WEEKS[m.id][0] <= w && w <= WEEKS[m.id][1]); }
function modDates(m) { const w = WEEKS[m.id]; const a = addDays(START, 7 * (w[0] - 1)); let b = addDays(START, 7 * w[1] - 1); if (b > END) b = END; return fdate(a) + " – " + fdate(b); }
function weeksLabel(m) { const w = WEEKS[m.id]; return w[0] === w[1] ? "Sem " + w[0] : "Sem " + w[0] + "–" + w[1]; }
function finishEstimate() {
  let rem = totalStat().total - totalStat().done;
  if (rem <= 0) return null;
  if (!s.sd.some(Boolean)) return "";
  let d = today0(); const t0 = iso(d); let tc = todayCount();
  for (let i = 0; i < 3000; i++) {
    if (s.sd[d.getDay()]) rem -= Math.max(0, s.goal - (iso(d) === t0 ? tc : 0));
    if (rem <= 0) break;
    d = addDays(d, 1);
  }
  return d.getDate() + " " + MES[d.getMonth()] + " " + d.getFullYear();
}

/* ---------- Estado de la interfaz ---------- */
let tab = "hoy";
let openMod = null;      // módulo expandido
let openLesson = null;   // lección con panel de notas abierto
let editing = null;      // lección cuyo nombre se edita
let toastT = null;
function toast(msg) { const el = document.getElementById("toast"); if (!el) return; el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 1800); }

/* ---------- Vistas ---------- */
function barHTML(pct, ok) { return `<div class="bar${ok ? " ok" : ""}"><i style="width:${pct}%"></i></div>`; }

function viewHoy() {
  const nx = nextLesson(), ts = totalStat(), tc = todayCount(), goal = s.goal, pctG = Math.min(100, Math.round(100 * tc / goal));
  const w = weekOf(today0()), rec = recModIdx(w);
  let html = "";
  if (nx) {
    const idx = MODS.indexOf(nx.m), diff = rec - idx;
    const pace = diff > 0 ? `Vas ${diff} módulo${diff > 1 ? "s" : ""} detrás del calendario sugerido (semana ${w}: ${MODS[rec].id}). Sin drama: la meta diaria te pone al día.` : diff < 0 ? "Vas adelantado respecto al calendario sugerido. 💪" : `Vas al día con el calendario sugerido (semana ${w}).`;
    html += `<div class="card hoy pad"><div class="lbl">Hoy toca</div>
      <div class="t">${esc(nx.l.t)}</div>
      <div class="m">${esc(nx.m.id)} · ${esc(nx.m.name)}</div>
      <div class="row-btns"><button class="btn primary" data-act="done" data-id="${esc(nx.l.id)}">✓ Marcar como hecha</button><button class="btn" data-act="goto" data-id="${esc(nx.m.id)}" data-l="${esc(nx.l.id)}">Ver módulo y notas</button></div>
      <p class="small">${esc(pace)}</p></div>`;
  } else {
    html += `<div class="card hoy pad"><div class="lbl">Hoy toca</div><div class="t">🎉 Terminaste todas las lecciones</div><p class="small">Repasa tus notas o agrega nuevas lecciones en un módulo.</p></div>`;
  }
  const left = Math.max(0, goal - tc);
  html += `<div class="card pad goal"><div class="ring" style="--p:${pctG}"><b>${tc}/${goal}</b></div>
    <div><h3>Meta de hoy</h3><div class="small">${left ? "Te falta" + (left > 1 ? "n " + left + " lecciones" : " 1 lección") + " para cumplir la meta." : "¡Meta de hoy cumplida! 🔥"}</div>
    <div class="small faint">${DAYN[today0().getDay()]}${s.sd[today0().getDay()] ? "" : " · día de descanso"} · racha de ${streak()} día${streak() === 1 ? "" : "s"}</div></div></div>`;
  const est = finishEstimate();
  html += `<div class="card pad"><h3>Tu avance en Skalers</h3>${barHTML(ts.pct)}<p class="small"><b>${ts.done}</b> de <b>${ts.total}</b> lecciones (${ts.pct}%).${est === null ? "" : est === "" ? " Activa algún día de estudio en Ajustes para ver tu fecha estimada." : ` A ${s.goal} por día de estudio, terminas hacia el <b>${est}</b>.`}</p></div>`;
  const pend = []; MODS.forEach(m => entsOf(m).forEach(e => { if (!s.chk[e.key]) pend.push({ m, e }); }));
  if (pend.length) {
    html += `<div class="card"><div class="sub">Próximos entregables</div>` + pend.slice(0, 3).map(p => `<div class="lesson"><button class="ck" type="button" data-act="chk" data-k="${esc(p.e.key)}"><span class="box"></span><span class="tt">${esc(p.e.name)}<br><small class="faint">${p.m.id} · fecha sugerida ${fdateIso(p.e.date)}</small></span></button></div>`).join("") + `<div style="height:6px"></div></div>`;
  }
  return html;
}

function lessonHTML(l, m) {
  const on = !!s.done[l.id], open = openLesson === l.id, hasNote = !!(s.notes[l.id] || "").trim();
  let panel = "";
  if (open) {
    panel = `<div class="lesson-panel">
      <label class="small" for="note-${esc(l.id)}"><b>Notas de la lección</b></label>
      <textarea class="txt" id="note-${esc(l.id)}" data-act="note" data-id="${esc(l.id)}" placeholder="Ideas clave, pasos, dudas…">${esc(s.notes[l.id] || "")}</textarea>
      ${editing === l.id
        ? `<input class="txt" id="edit-title" style="margin-top:8px" value="${esc(l.t)}" aria-label="Nombre de la lección"><div class="row-btns"><button class="btn sm primary" data-act="title-save" data-id="${esc(l.id)}">Guardar nombre</button><button class="btn sm" data-act="title-cancel">Cancelar</button></div>`
        : `<div class="row-btns"><button class="btn sm" data-act="title-edit" data-id="${esc(l.id)}">✎ Editar nombre</button><button class="btn sm danger" data-act="lesson-del" data-id="${esc(l.id)}">Eliminar</button></div>`}
    </div>`;
  }
  return `<div class="lesson-wrap"><div class="lesson${on ? " done" : ""}">
    <button type="button" class="ck" data-act="done" data-id="${esc(l.id)}" aria-pressed="${on}"><span class="box${on ? " on" : ""}">${on ? "✓" : ""}</span><span class="tt">${esc(l.t)}</span></button>
    <button type="button" class="more" data-act="open-lesson" data-id="${esc(l.id)}" aria-label="Notas y opciones">${hasNote ? "📝" : "⋯"}</button></div>${panel}</div>`;
}

function modHTML(m) {
  const st = modStat(m), open = openMod === m.id, closed = !!s.ok[m.id];
  let body = "";
  if (open) {
    const ents = entsOf(m);
    body = `<div class="mod-body">
      <div style="padding:10px 14px"><div class="small" style="margin:0"><b>Para cerrar el módulo:</b> ${esc(m.criterio)}</div><div class="row-btns" style="margin-top:8px"><button type="button" class="status${closed ? " ok" : ""}" data-act="mod-ok" data-id="${m.id}">${closed ? "Módulo cerrado ✓" : "Marcar módulo como cerrado"}</button></div></div>
      <div class="sub">Lecciones</div>
      ${lessonsOf(m).map(l => lessonHTML(l, m)).join("") || '<div class="empty">Sin lecciones. Agrega la primera aquí abajo.</div>'}
      <div class="add"><input class="txt" id="new-${m.id}" placeholder="Nueva lección…" aria-label="Nombre de la nueva lección" maxlength="120"><button class="btn primary" data-act="lesson-add" data-id="${m.id}">Agregar</button></div>
      ${ents.length ? `<div class="sub" style="border-top:1px solid var(--line)">Entregables</div>` + ents.map(e => { const on = !!s.chk[e.key]; return `<div class="lesson"><button class="ck" type="button" data-act="chk" data-k="${esc(e.key)}"><span class="box${on ? " on" : ""}">${on ? "✓" : ""}</span><span class="tt">${esc(e.name)}<br><small class="faint">fecha sugerida ${fdateIso(e.date)}</small></span></button></div>`; }).join("") + `<div style="height:6px"></div>` : ""}
    </div>`;
  }
  return `<div class="card"><button type="button" class="mod-head" data-act="mod" data-id="${m.id}" aria-expanded="${open}">
    <span class="mod-cap" style="background:${m.color}"></span>
    <span class="grow"><div class="nm">${m.id} · ${esc(m.name)}${closed ? " ✓" : ""}</div><div class="mt">${weeksLabel(m)} (${modDates(m)}) · ${st.done}/${st.total} lecciones · ${st.pct}%</div>${barHTML(st.pct, st.pct === 100)}</span>
    <span class="chev">${open ? "▾" : "▸"}</span></button>${body}</div>`;
}

function viewMods() { return MODS.map(modHTML).join("") + `<p class="legacy">La versión anterior (Mi U / UniVic, con horario y notas) está guardada en <a href="legacy-univic/">legacy-univic/</a>.</p>`; }

function viewAjustes() {
  return `<div class="card pad"><h3>Meta diaria</h3>
    <p class="small">Cuántas lecciones de Skalers quieres hacer en cada día de estudio. En diciembre: 1 por día libre.</p>
    <div class="stepper"><button class="btn" data-act="goal" data-d="-1" aria-label="Menos">−</button><b id="goal-v">${s.goal}</b><button class="btn" data-act="goal" data-d="1" aria-label="Más">+</button><span class="small">lección${s.goal === 1 ? "" : "es"} por día</span></div></div>
  <div class="card pad"><h3>Días de estudio</h3>
    <p class="small">Marca los días en que estudias Skalers (por ejemplo tus días libres). Los días sin marcar no cortan la racha.</p>
    <div class="days">${DAYL.map((l, i) => `<button type="button" class="${s.sd[i] ? "on" : ""}" data-act="sd" data-i="${i}" aria-pressed="${!!s.sd[i]}" aria-label="${DAYN[i]}">${l}</button>`).join("")}</div></div>
  ${viewSync()}
  <div class="card pad"><h3>Puntos (XP)</h3><p class="small">+${XP_LESSON} por lección, +${XP_ENT} por entregable, +${XP_MOD} por módulo cerrado. Cada 100 XP subes de nivel.</p></div>`;
}

function renderHeader() {
  const xp = xpTotal();
  document.getElementById("hdr-xp").textContent = "⚡ " + xp;
  document.getElementById("hdr-streak").textContent = "🔥 " + streak();
  document.getElementById("hdr-lvl").textContent = "Nv " + (Math.floor(xp / 100) + 1);
  document.getElementById("hdr-ver").textContent = APP_VERSION;
}
function renderTabs() {
  document.getElementById("tabs").innerHTML = TABS.map(t => `<button type="button" role="tab" data-act="tab" data-v="${t.v}" aria-selected="${tab === t.v}">${t.l}</button>`).join("");
}
function render() {
  const keep = {};
  ["sync-email", "sync-link", "edit-title"].forEach(i => { const el = document.getElementById(i); if (el && el.value) keep[i] = el.value; });
  document.querySelectorAll('input[id^="new-"]').forEach(el => { if (el.value) keep[el.id] = el.value; });
  renderHeader(); renderTabs();
  document.getElementById("panel").innerHTML = tab === "hoy" ? viewHoy() : tab === "mods" ? viewMods() : viewAjustes();
  Object.keys(keep).forEach(i => { const el = document.getElementById(i); if (el && !el.value) el.value = keep[i]; });
}

/* ---------- Acciones ---------- */
function toggleDone(id) {
  const on = !s.done[id];
  touch("done", "dts", id, on);
  persist(); render();
  if (on) { const tc = todayCount(); toast("+" + XP_LESSON + " XP" + (tc >= s.goal && tc - 1 < s.goal ? " · ¡meta de hoy cumplida! 🔥" : "")); }
}
function addLesson(modId) {
  const el = document.getElementById("new-" + modId); const t = el ? el.value.trim() : "";
  if (!t) { toast("Escribe el nombre de la lección"); return; }
  const id = modId + ":u" + Date.now().toString(36);
  (s.extra[modId] = s.extra[modId] || []).push({ id, t });
  s.extra[modId].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  persist(); if (el) el.value = ""; render(); toast("Lección agregada");
}
function lessonTitleOf(id) { for (const m of MODS) for (const l of lessonsOf(m)) if (l.id === id) return l.t; return ""; }
document.addEventListener("click", ev => {
  const t = ev.target.closest("[data-act]"); if (!t) return;
  const a = t.getAttribute("data-act"), id = t.getAttribute("data-id");
  if (a.startsWith("sync-")) { syncAction(a); return; }
  if (a === "tab") { tab = t.getAttribute("data-v"); render(); window.scrollTo(0, 0); }
  else if (a === "done") toggleDone(id);
  else if (a === "goto") { tab = "mods"; openMod = id; openLesson = t.getAttribute("data-l"); editing = null; render(); const el = document.querySelector(".lesson-panel"); if (el) el.scrollIntoView({ block: "center" }); }
  else if (a === "mod") { openMod = openMod === id ? null : id; openLesson = null; editing = null; render(); }
  else if (a === "open-lesson") { openLesson = openLesson === id ? null : id; editing = null; render(); }
  else if (a === "mod-ok") { touch("ok", "okts", id, !s.ok[id]); persist(); render(); if (s.ok[id]) toast("+" + XP_MOD + " XP · módulo cerrado 🎉"); }
  else if (a === "chk") { const k = t.getAttribute("data-k"); touch("chk", "cts", k, !s.chk[k]); persist(); render(); if (s.chk[k]) toast("+" + XP_ENT + " XP"); }
  else if (a === "lesson-add") addLesson(id);
  else if (a === "lesson-del") { if (confirm("¿Eliminar la lección “" + lessonTitleOf(id) + "”?")) { touch("del", "dlts", id, true); openLesson = null; persist(); render(); } }
  else if (a === "title-edit") { editing = id; render(); const el = document.getElementById("edit-title"); if (el) el.focus(); }
  else if (a === "title-cancel") { editing = null; render(); }
  else if (a === "title-save") { const el = document.getElementById("edit-title"); const v = el ? el.value.trim() : ""; if (!v) { toast("El nombre no puede quedar vacío"); return; } touch("titles", "tts", id, v); editing = null; persist(); render(); }
  else if (a === "goal") { s.goal = Math.min(10, Math.max(1, s.goal + parseInt(t.getAttribute("data-d"), 10))); s.cfgts = Date.now(); persist(); render(); }
  else if (a === "sd") { const i = parseInt(t.getAttribute("data-i"), 10); s.sd = s.sd.slice(); s.sd[i] = s.sd[i] ? 0 : 1; s.cfgts = Date.now(); persist(); render(); }
});
document.addEventListener("input", ev => {
  const t = ev.target;
  if (t && t.getAttribute && t.getAttribute("data-act") === "note") { touch("notes", "nts", t.getAttribute("data-id"), t.value); persist(); }
});
document.addEventListener("keydown", ev => {
  if (ev.key !== "Enter" || !ev.target || !ev.target.id) return;
  if (ev.target.id.startsWith("new-")) { ev.preventDefault(); addLesson(ev.target.id.slice(4)); }
  else if (ev.target.id === "edit-title" && editing) { ev.preventDefault(); const b = document.querySelector('[data-act="title-save"]'); if (b) b.click(); }
});

/* ================= Sincronización (Supabase) =================
   Opcional y offline-first: sin sesión la app guarda todo en este equipo.
   Con sesión se mezcla con la copia de la nube (tabla progress_cursos, una fila por usuario, protegida con RLS).
   Solo se usa la clave publicable. Mismo inicio de sesión que Inglés de Trabajo (pegar el link del correo). */
const SB_URL = "https://sbroligmyqnbybyqnlki.supabase.co";
const SB_KEY = "sb_publishable_CguYiztpPOgXJY56s0Qkyw_9-sHHiza";
const TABLE = "progress_cursos";
const SKEY = KEY + ":sb", UKEY = KEY + ":uid";
let sess = null;
try { const raw = store() && store().getItem(SKEY); sess = raw ? JSON.parse(raw) : null; if (!sess || !sess.refresh_token || !sess.uid) sess = null; } catch (e) { sess = null; }
const sync = { state: sess ? "idle" : "off", msg: "", busy: false, again: false, step: "email", email: "", last: 0, started: 0, dirty: false, timer: null };
function writeSess() { try { if (sess) store().setItem(SKEY, JSON.stringify(sess)); else store().removeItem(SKEY); } catch (e) {} }

const SYNC_FIELDS = ["done", "dts", "notes", "nts", "titles", "tts", "del", "dlts", "chk", "cts", "ok", "okts", "extra", "goal", "sd", "cfgts"];
function syncable(o) { const r = {}; SYNC_FIELDS.forEach(k => { if (o[k] !== undefined) r[k] = o[k]; }); return r; }
function stable(v) {
  if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
  if (v && typeof v === "object") return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
  return JSON.stringify(v === undefined ? null : v);
}
function mergePair(lv, lt, rv, rt) {
  lv = lv || {}; lt = lt || {}; rv = rv || {}; rt = rt || {};
  const v = {}, t = {};
  new Set(Object.keys(lv).concat(Object.keys(rv))).forEach(k => {
    const a = lv[k], b = rv[k], ta = lt[k] || 0, tb = rt[k] || 0;
    if (a === undefined) { v[k] = b; t[k] = tb; }
    else if (b === undefined) { v[k] = a; t[k] = ta; }
    else if (ta !== tb) { v[k] = ta > tb ? a : b; t[k] = Math.max(ta, tb); }
    else { v[k] = (typeof a === "boolean" && typeof b === "boolean") ? (a || b) : (stable(a) >= stable(b) ? a : b); t[k] = ta; }
  });
  Object.keys(t).forEach(k => { if (!t[k]) delete t[k]; });
  return [v, t];
}
/* Conmutativa e idempotente: nunca se pierde progreso de ningún lado. */
function mergeProgress(l, r) {
  if (!r || typeof r !== "object") return syncable(l);
  const out = {};
  MAPS.forEach(p => { const m = mergePair(l[p[0]], l[p[1]], r[p[0]], r[p[1]]); out[p[0]] = m[0]; out[p[1]] = m[1]; });
  out.extra = {};
  const mods = new Set(Object.keys(l.extra || {}).concat(Object.keys(r.extra || {})));
  mods.forEach(k => {
    const seen = {}; (l.extra && l.extra[k] || []).concat(r.extra && r.extra[k] || []).forEach(e => { if (e && e.id && !seen[e.id]) seen[e.id] = { id: e.id, t: String(e.t || "") }; });
    out.extra[k] = Object.keys(seen).sort().map(i => seen[i]);
  });
  const useR = (r.cfgts || 0) > (l.cfgts || 0) || ((r.cfgts || 0) === (l.cfgts || 0) && stable([r.goal, r.sd]) > stable([l.goal, l.sd]));
  const src = useR ? r : l;
  if (src.goal !== undefined) out.goal = src.goal;
  if (src.sd !== undefined) out.sd = src.sd;
  out.cfgts = Math.max(l.cfgts || 0, r.cfgts || 0);
  return out;
}
function sanitizeRemote(d) {
  if (!d || typeof d !== "object") return null;
  const o = Object.assign({}, d);
  MAPS.forEach(p => p.forEach(k => { if (!o[k] || typeof o[k] !== "object" || Array.isArray(o[k])) o[k] = {}; }));
  if (!o.extra || typeof o.extra !== "object" || Array.isArray(o.extra)) o.extra = {};
  if (!(Number.isInteger(o.goal) && o.goal >= 1 && o.goal <= 10)) delete o.goal;
  if (!Array.isArray(o.sd) || o.sd.length !== 7) delete o.sd;
  return o;
}

async function sbFetch(path, opts, token) {
  const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 15000);
  try {
    const h = Object.assign({ apikey: SB_KEY, Authorization: "Bearer " + (token || SB_KEY) }, (opts && opts.headers) || {});
    if (opts && opts.body && !h["Content-Type"]) h["Content-Type"] = "application/json";
    const res = await fetch(SB_URL + path, Object.assign({}, opts, { headers: h, signal: ctl.signal, cache: "no-store" }));
    let body = null; const txt = await res.text(); try { body = txt ? JSON.parse(txt) : null; } catch (e) { body = txt; }
    if (!res.ok) { const err = new Error((body && (body.msg || body.message || body.error_description)) || ("HTTP " + res.status)); err.status = res.status; err.code = body && (body.error_code || body.code); throw err; }
    return body;
  } finally { clearTimeout(to); }
}
const isNet = e => !e || e.status === undefined;
function setSession(b) {
  const u = b.user || {};
  sess = { access_token: b.access_token, refresh_token: b.refresh_token, expires_at: b.expires_at || (Math.floor(Date.now() / 1000) + (b.expires_in || 3600)), uid: u.id || (sess && sess.uid), email: u.email || (sess && sess.email) || "" };
  writeSess();
}
async function ensureToken(force) {
  if (!sess) throw Object.assign(new Error("sin sesión"), { status: 401 });
  if (!force && sess.expires_at - 60 > Date.now() / 1000) return sess.access_token;
  try {
    const b = await sbFetch("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: sess.refresh_token }) });
    setSession(b); return sess.access_token;
  } catch (e) {
    if (!isNet(e) && (e.status === 400 || e.status === 401 || e.status === 403)) dropSession("Tu sesión venció. Entra de nuevo con tu correo.");
    throw e;
  }
}
function dropSession(msg) { sess = null; writeSess(); sync.state = "off"; sync.step = "email"; sync.msg = msg || ""; }
function setStatus(state, msg) {
  sync.state = state; sync.msg = msg || "";
  const el = document.getElementById("sync-status"); if (el) el.textContent = syncStatusText();
}
function syncStatusText() {
  if (!sess) return sync.msg || "";
  switch (sync.state) {
    case "syncing": case "idle": return "Sincronizando…";
    case "ok": return "Sincronizado ✓" + (sync.last ? " · " + new Date(sync.last).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" }) : "");
    case "offline": return "Sin conexión: tu progreso está guardado aquí y se sube después.";
    case "error": return "No se pudo sincronizar" + (sync.msg ? ": " + sync.msg : "") + ". Reintenta más tarde.";
    default: return sync.msg;
  }
}
async function syncNow() {
  if (!sess) return;
  if (sync.busy) { sync.again = true; return; }
  sync.busy = true; sync.started = Date.now(); sync.dirty = false; clearTimeout(sync.timer); setStatus("syncing");
  const path = "/rest/v1/" + TABLE;
  try {
    let done = false, changed = false, forced = false;
    for (let i = 0; i < 5 && !done; i++) {
      let tok = await ensureToken();
      const snap = localRev;
      let rows;
      try { rows = await sbFetch(path + "?select=data,rev&user_id=eq." + encodeURIComponent(sess.uid), { method: "GET" }, tok); }
      catch (e) { if (e.status === 401 && !forced) { forced = true; await ensureToken(true); continue; } throw e; }
      const row = rows && rows[0] || null;
      const remote = row ? sanitizeRemote(row.data) : null;
      if (localRev !== snap) continue;
      const merged = mergeProgress(syncable(s), remote);
      if (stable(merged) !== stable(syncable(s))) { s = Object.assign({}, s, merged); localRev++; writeLocal(); changed = true; }
      if (row && remote && stable(merged) === stable(syncable(remote))) { done = true; break; }
      tok = await ensureToken();
      if (row) {
        const up = await sbFetch(path + "?user_id=eq." + encodeURIComponent(sess.uid) + "&rev=eq." + row.rev, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify({ data: merged }) }, tok);
        if (up && up.length) done = true;
      } else {
        try { await sbFetch(path, { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ user_id: sess.uid, data: merged }) }, tok); done = true; }
        catch (e) { if (e.status !== 409) throw e; }
      }
    }
    try { store().setItem(UKEY, sess.uid); } catch (e) {}
    sync.last = Date.now();
    setStatus(done ? "ok" : "error", done ? "" : "conflicto, reintenta");
    if (changed) render();
  } catch (e) {
    if (!sess) render();
    else setStatus(isNet(e) ? "offline" : "error", isNet(e) ? "" : e.message);
  } finally {
    sync.busy = false;
    if (sync.again && sess) { sync.again = false; setTimeout(syncNow, 300); }
  }
}
function syncSchedule() { if (!sess) return; clearTimeout(sync.timer); sync.dirty = true; sync.timer = setTimeout(syncNow, 2500); }
function syncOnReturn() { if (!sess || sync.busy || Date.now() - sync.started < 4000) return; syncNow(); }
async function syncSendCode() {
  const em = String((document.getElementById("sync-email") || {}).value || sync.email).trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { sync.msg = "Escribe un correo válido."; setStatus("off", sync.msg); return; }
  sync.email = em; setStatus("sending", "Enviando correo…");
  try {
    await sbFetch("/auth/v1/otp", { method: "POST", body: JSON.stringify({ email: em, create_user: true }) });
    sync.step = "link"; sync.msg = "";
  } catch (e) {
    sync.msg = isNet(e) ? "Sin conexión. Conéctate a internet e intenta de nuevo."
      : e.status === 429 ? "Pediste varios correos seguidos. Espera un minuto e intenta de nuevo (el límite es de unos pocos correos por hora)."
      : "No se pudo enviar el correo (" + e.message + ").";
    sync.state = "off";
  }
  render();
}
function parseLoginInput(raw) {
  const t = String(raw || "").trim().replace(/&amp;/g, "&");
  if (!t) return { error: "empty" };
  const digits = t.replace(/\s+/g, "");
  if (/^\d{6,10}$/.test(digits)) return { kind: "otp", token: digits };
  const m = t.match(/https?:\/\/[^\s<>"')]+/i);
  if (!m) return { error: "nolink" };
  let u; try { u = new URL(m[0]); } catch (e) { return { error: "nolink" }; }
  const q = u.searchParams, hp = new URLSearchParams((u.hash || "").replace(/^#/, ""));
  if (hp.get("access_token") && hp.get("refresh_token")) return { kind: "session", params: hp };
  const tok = q.get("token_hash") || q.get("token") || "";
  const type = (q.get("type") || "").toLowerCase();
  if (!tok) return { error: "notoken" };
  if (/^\d{6,10}$/.test(tok)) return { kind: "otp", token: tok };
  if (/^pkce_/.test(tok)) return { error: "pkce" };
  return { kind: "hash", token_hash: tok, type };
}
function verifyTypes(type) {
  return type === "signup" ? ["signup", "email"] : type === "recovery" ? ["recovery"] : type === "invite" ? ["invite"]
    : type === "email" ? ["email"] : type === "magiclink" ? ["magiclink", "email"] : ["magiclink", "email", "signup"];
}
async function verifyTokenHash(token_hash, type) {
  let last;
  for (const ty of verifyTypes(type)) {
    try { return await sbFetch("/auth/v1/verify", { method: "POST", body: JSON.stringify({ type: ty, token_hash }) }); }
    catch (e) { last = e; if (isNet(e) || ![400, 401, 403, 404, 422].includes(e.status)) throw e; }
  }
  throw last;
}
function loginErrText(e) {
  if (isNet(e)) return "Sin conexión. Intenta de nuevo.";
  if (e.status === 429) return "Demasiados intentos. Espera un minuto e intenta de nuevo.";
  if (e.status >= 500) return "El servidor de sincronización tuvo un problema. Intenta de nuevo en un rato.";
  return "El link o el código venció o ya se usó. Pide otro correo y pégalo aquí sin abrirlo antes.";
}
async function syncVerify() {
  const p = parseLoginInput((document.getElementById("sync-link") || {}).value || "");
  if (p.error) {
    sync.msg = p.error === "empty" ? "Pega el link del correo (o el código de 6 números)."
      : p.error === "pkce" ? "Ese link es de otro tipo de inicio de sesión. Pide un correo nuevo desde aquí y pega su link."
      : "No encontré un link ni un código. Copia el link completo del correo.";
    setStatus("link", sync.msg); return;
  }
  setStatus("verifying", "Conectando…");
  try {
    if (p.kind === "otp") await startSession(await sbFetch("/auth/v1/verify", { method: "POST", body: JSON.stringify({ type: "email", email: sync.email, token: p.token }) }));
    else if (p.kind === "session") await sessionFromParams(p.params);
    else await startSession(await verifyTokenHash(p.token_hash, p.type));
  } catch (e) { sync.msg = loginErrText(e); sync.state = "off"; render(); }
}
async function syncPaste() {
  try { const t = await navigator.clipboard.readText(); const el = document.getElementById("sync-link"); if (el && t) el.value = t; }
  catch (e) { setStatus("link", "Mantén presionado el campo y elige Pegar."); }
}
async function startSession(b) {
  const prev = store() && store().getItem(UKEY);
  setSession(b);
  if (prev && prev !== sess.uid) {   // otra cuenta usó este equipo: se guarda su copia aparte y no se mezcla
    try { store().setItem(KEY + ":backup-" + prev, JSON.stringify(s)); } catch (e) {}
    s = Object.assign({}, DEF, { done: {}, dts: {}, notes: {}, nts: {}, titles: {}, tts: {}, del: {}, dlts: {}, extra: {}, chk: {}, cts: {}, ok: {}, okts: {}, att: {}, ev: {} }); localRev++; writeLocal();
  }
  sync.step = "email"; sync.msg = ""; sync.state = "idle";
  render();
  await syncNow();
}
async function syncSignOut() {
  const tok = sess && sess.access_token;
  try { if (tok) await sbFetch("/auth/v1/logout?scope=local", { method: "POST" }, tok); } catch (e) {}
  dropSession("Sesión cerrada. Tu progreso sigue guardado en este equipo.");
  render();
}
async function sessionFromParams(p) {
  const at = p.get("access_token"), rt = p.get("refresh_token");
  const u = await sbFetch("/auth/v1/user", { method: "GET" }, at);
  await startSession({ access_token: at, refresh_token: rt, expires_at: Number(p.get("expires_at")) || 0, expires_in: Number(p.get("expires_in")) || 3600, user: u });
}
async function urlLogin() {
  const hp = new URLSearchParams((location.hash || "").replace(/^#/, "")), q = new URLSearchParams(location.search);
  const tokenHash = q.get("token_hash"), hasSess = hp.get("access_token") && hp.get("refresh_token");
  const err = hp.get("error_description") || q.get("error_description") || hp.get("error") || q.get("error");
  const code = q.get("code");
  if (!hasSess && !tokenHash && !err && !code) return;
  const th = tokenHash, ty = (q.get("type") || "").toLowerCase();
  ["token_hash", "type", "code", "error", "error_code", "error_description"].forEach(k => q.delete(k));
  try { history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q.toString() : "")); } catch (e) {}
  if (sess) return;
  try {
    if (hasSess) await sessionFromParams(hp);
    else if (th) await startSession(await verifyTokenHash(th, ty));
    else if (err) { sync.msg = "El link venció o ya se usó. Pide otro correo y pega su link en la app."; sync.step = "email"; tab = "ajustes"; render(); }
    else if (code) { sync.msg = "Ese link no se puede completar aquí. Pide otro correo y pega su link en la app."; sync.step = "email"; tab = "ajustes"; render(); }
  } catch (e) { sync.msg = loginErrText(e); sync.state = "off"; tab = "ajustes"; render(); }
}
function syncAction(a) {
  if (a === "sync-send") syncSendCode();
  else if (a === "sync-verify") syncVerify();
  else if (a === "sync-paste") syncPaste();
  else if (a === "sync-back") { sync.step = "email"; sync.msg = ""; render(); }
  else if (a === "sync-now") syncNow();
  else if (a === "sync-out") { if (confirm("¿Cerrar sesión? Tu progreso se queda guardado en este equipo.")) syncSignOut(); }
}
function viewSync() {
  if (sess) {
    return `<section class="card pad" id="sync-card"><h3>Sincronización</h3>
    <p class="small" id="sync-status" role="status">${esc(syncStatusText())}</p>
    <p class="small">Cuenta: <b>${esc(sess.email || "")}</b>. Tu avance aparece solo en tus otros equipos donde entres con este correo.</p>
    <div class="row-btns"><button class="btn" data-act="sync-now">🔄 Sincronizar ahora</button><button class="btn danger" data-act="sync-out">Cerrar sesión</button></div></section>`;
  }
  const msg = `<p class="small" id="sync-status" role="status">${esc(sync.msg)}</p>`;
  if (sync.step === "link") {
    return `<section class="card pad" id="sync-card"><h3>Sincronización</h3>
    <p class="small"><b>Te llegó un correo con un link.</b> Mantén presionado el link, cópialo y pégalo aquí. No lo abras antes: el link se usa una sola vez. (Si el correo trae un código de 6 números, escríbelo aquí.)</p>
    <p class="small">Enviado a <b>${esc(sync.email)}</b>. Si no lo ves, revisa el spam.</p>
    <input class="txt" id="sync-link" type="text" inputmode="url" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Pega aquí el link del correo" aria-label="Link o código del correo">
    ${msg}
    <div class="row-btns"><button class="btn primary" data-act="sync-verify">Conectar</button><button class="btn" data-act="sync-paste">📋 Pegar</button><button class="btn" data-act="sync-back">Cambiar correo</button></div></section>`;
  }
  return `<section class="card pad" id="sync-card"><h3>Sincronización</h3>
    <p class="small">Entra con tu correo (el mismo de Inglés de Trabajo) para ver el mismo progreso en tu iPhone, iPad y Mac. Sin entrar, la app funciona igual y guarda todo en este equipo.</p>
    <input class="txt" id="sync-email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="tu@correo.com" aria-label="Correo" value="${esc(sync.email)}">
    ${msg}
    <div class="row-btns"><button class="btn primary" data-act="sync-send">Enviarme el correo</button></div></section>`;
}

/* ---------- Arranque ---------- */
render();
urlLogin().then(() => { syncOnReturn(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) { syncOnReturn(); if (navigator.serviceWorker) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); } });
window.addEventListener("focus", syncOnReturn);
window.addEventListener("online", syncOnReturn);
window.addEventListener("pagehide", () => { if (sess && sync.dirty && !sync.busy) syncNow(); });

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  if (navigator.serviceWorker.controller) {
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (reloading) return; reloading = true; location.reload(); });
  }
  const bootSW = () => navigator.serviceWorker.register("./sw.js?v=" + APP_VERSION, { updateViaCache: "none" }).then(reg => { try { reg.update(); } catch (e) {} }).catch(() => {});
  if (document.readyState === "complete") bootSW(); else window.addEventListener("load", bootSW);
}
