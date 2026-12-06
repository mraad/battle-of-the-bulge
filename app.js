import { P, PLACE_NAMES, LABELS, COUNTRIES, MEUSE, PLAN_ARROWS, FRONT_PREFIX, FRONT_SUFFIX, FRONT_EAST, UNITS, PHASES, EVENTS, T_START, T_END } from "./data.js";
import { frontAt, unitsAt, trailAt, pocketsAt, forcesAt, phaseAt, phaseIndex, weatherAt, fade, fmtDate, shortDate, loc } from "./model.js";

const [Basemap, TileLayer, GraphicsLayer, Graphic, Circle, reactiveUtils] = await $arcgis.import([
  "@arcgis/core/Basemap.js", "@arcgis/core/layers/TileLayer.js", "@arcgis/core/layers/GraphicsLayer.js",
  "@arcgis/core/Graphic.js", "@arcgis/core/geometry/Circle.js", "@arcgis/core/core/reactiveUtils.js",
]);

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DAYS_PER_SEC = 0.3;
const SR = { wkid: 4326 };
const ll = (p) => [p[1], p[0]]; // [lat,lon] -> [x,y]
const name = (k) => PLACE_NAMES[k] ?? k;
const KIND = { attack: "Attack", defense: "Defence", atrocity: "War crime", air: "Air war", command: "Command", relief: "Relief", note: "Dispatch" };
const SIDE = { de: "German", us: "American", uk: "British" };

// ---------- Map ----------
const mapEl = $("map"), fx = $("fx");
// Vintage war-room look: shaded relief + faint grey imagery (shows the forests) + hillshade, all toned sepia.
const ESRI = "https://services.arcgisonline.com/arcgis/rest/services/";
const relief = new TileLayer({ url: ESRI + "World_Shaded_Relief/MapServer", effect: "sepia(80%) saturate(120%) contrast(110%)" });
const imagery = new TileLayer({ url: ESRI + "World_Imagery/MapServer", opacity: 0.32, blendMode: "multiply", effect: "grayscale(100%) sepia(60%) contrast(120%) brightness(115%)" });
const hillshade = new TileLayer({ url: ESRI + "Elevation/World_Hillshade/MapServer", blendMode: "multiply", opacity: 0.55 });
mapEl.basemap = new Basemap({ baseLayers: [relief, imagery, hillshade] });
mapEl.constraints = { snapToZoom: false, rotationEnabled: false, minZoom: 6, maxZoom: 13 };
await mapEl.viewOnReady();
const view = mapEl.view;
const padView = () => (view.padding = innerWidth > 900 ? { top: 70, right: 392, bottom: 0, left: 0 } : { top: 90, bottom: 0, left: 0, right: 0 });
padView(); addEventListener("resize", padView);
reactiveUtils.watch(() => view.zoom, (z) => fx.classList.toggle("far", z < 9.2), { initial: true });

const L = (title, extra = {}) => new GraphicsLayer({ title, ...extra });
const ghostLayer = L("Reference fronts"), frontLayer = L("German-held"), meuseLayer = L("Meuse"), planLayer = L("Plan"),
  trailLayer = L("Trails"), pocketLayer = L("Pockets"), labelLayer = L("Towns"), minorLayer = L("Villages", { minScale: 700000 });
mapEl.map.addMany([meuseLayer, ghostLayer, frontLayer, trailLayer, pocketLayer, planLayer, minorLayer, labelLayer]);

const text = (t, size, color = [30, 20, 10, 1], halo = [243, 233, 210, 0.9], weight = "bold", yoff = 0) =>
  ({ type: "text", text: t, color, haloColor: halo, haloSize: 1.5, yoffset: yoff, font: { family: "Noto Serif", size, weight } });
const pt = (p) => ({ type: "point", longitude: p[1], latitude: p[0] });

// Towns & countries
for (const [layer, keys, size] of [[labelLayer, LABELS.major, 10], [minorLayer, LABELS.minor, 8.5]]) {
  for (const k of keys) {
    layer.add(new Graphic({ geometry: pt(P[k]), symbol: { type: "simple-marker", size: size === 10 ? 6 : 4, color: [40, 28, 16], outline: { color: [243, 233, 210], width: 1 } } }));
    layer.add(new Graphic({ geometry: pt(P[k]), symbol: text(name(k), size, undefined, undefined, size === 10 ? "bold" : "normal", 7) }));
  }
}
for (const c of COUNTRIES) labelLayer.add(new Graphic({ geometry: pt(c.at), symbol: text(c.name, 15, [60, 40, 20, 0.55], [243, 233, 210, 0.4]) }));

// The Meuse
const line = (pts, color, width, style = "solid", extra = {}) => new Graphic({ geometry: { type: "polyline", paths: [pts.map(ll)], spatialReference: SR }, symbol: { type: "simple-line", color, width, style, cap: "round", join: "round", ...extra } });
meuseLayer.addMany([line(MEUSE, [95, 182, 255, 0.35], 9), line(MEUSE, [40, 120, 210, 0.95], 2.5)]);
meuseLayer.add(new Graphic({ geometry: pt([50.4, 4.84]), symbol: { ...text("MEUSE", 11, [20, 80, 160, 1]), angle: -80 } }));

// Briefing arrows (the plan)
const planGraphics = PLAN_ARROWS.map((a) => line(a.path, [190, 30, 20, 0.85], 3.5, "short-dash", { marker: { style: "arrow", placement: "end", color: [190, 30, 20, 0.95] } }));
const planLabels = PLAN_ARROWS.map((a) => new Graphic({ geometry: pt(a.path[Math.floor(a.path.length / 2)]), symbol: text(a.label, 10, [150, 20, 10, 1]) }));
planLayer.addMany([...planGraphics, ...planLabels]);

// Reference fronts: the start line and the high-water mark
const startGhost = line(frontAt(-1), [243, 233, 210, 0.9], 2, "dash");
const hwmGhost = line(frontAt(8.95), [255, 110, 80, 0.9], 2, "dot");
ghostLayer.addMany([startGhost, hwmGhost]);

// German-held ground: one polygon, updated every frame
const ringFor = (front) => {
  const r = [...FRONT_PREFIX, ...front, ...FRONT_SUFFIX, [FRONT_SUFFIX.at(-1)[0], FRONT_EAST], [FRONT_PREFIX[0][0], FRONT_EAST]].map(ll);
  r.push(r[0]);
  let a = 0;
  for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1];
  return a > 0 ? r.reverse() : r; // exterior rings must be clockwise
};
const frontFill = new Graphic({ symbol: { type: "simple-fill", color: [200, 50, 35, 0.3], outline: { color: [0, 0, 0, 0], width: 0 } } });
const frontGlow = new Graphic({ symbol: { type: "simple-line", color: [255, 80, 50, 0.3], width: 9, join: "round" } });
const frontLine = new Graphic({ symbol: { type: "simple-line", color: [130, 20, 12, 1], width: 2.5, join: "round" } });
frontLayer.addMany([frontFill, frontGlow, frontLine]);

// Pockets
const pocketGraphics = new Map();
const pocketColor = (side, a) => (side === "us" ? [74, 143, 231, a] : [217, 72, 59, a]);

// Trails
const trailGraphics = new Map(UNITS.map((u) => {
  const g = new Graphic({ symbol: { type: "simple-line", width: u.side === "de" ? 2.2 : 2, style: u.side === "de" ? "short-dash" : "solid", color: u.side === "de" ? [160, 25, 15, 0.55] : u.side === "uk" ? [150, 110, 30, 0.6] : [30, 90, 190, 0.55] } });
  trailLayer.add(g);
  return [u.id, g];
}));

// ---------- Overlay (DOM: units, pings, aircraft) ----------
const R = 6378137, toScreen = (p) => {
  const x = (p[1] * Math.PI * R) / 180, y = R * Math.log(Math.tan(Math.PI / 4 + (p[0] * Math.PI) / 360));
  return view.toScreen({ type: "point", x, y, spatialReference: { wkid: 102100 } });
};
const FILL = { de: "#d9483b", us: "#4a8fe7", uk: "#c9a24a" };
function symbolSVG(u) {
  const inner = {
    inf: '<path d="M2 2L26 18M26 2L2 18" stroke="#111" stroke-width="1.6"/>',
    armor: '<ellipse cx="14" cy="10" rx="8.5" ry="4.5" fill="none" stroke="#111" stroke-width="1.8"/>',
    abn: '<path d="M2 2L26 18M26 2L2 18" stroke="#111" stroke-width="1.6"/><path d="M8 16q3-4 6 0q3-4 6 0" fill="none" stroke="#111" stroke-width="1.6"/>',
    special: '<path d="M14 3l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z" fill="#111"/>',
  }[u.type === "para" ? "abn" : u.type]; // German paratroops use the airborne symbol
  return `<svg width="28" height="20" viewBox="0 0 28 20"><rect x="1" y="1" width="26" height="18" fill="${FILL[u.side]}" stroke="#111" stroke-width="1.5"/>${inner}</svg>`;
}
const unitEls = new Map(UNITS.map((u) => {
  const el = document.createElement("div");
  el.className = `unit ${u.side}`;
  el.innerHTML = `${symbolSVG(u)}<span>${u.name}</span>`;
  el.title = `${u.name}: ${u.sub}`;
  el.addEventListener("click", () => showUnit(u));
  fx.appendChild(el);
  return [u.id, el];
}));
const pingEl = document.createElement("div");
pingEl.className = "ping"; fx.appendChild(pingEl);
const pocketTags = new Map();
const planes = Array.from({ length: 7 }, (_, i) => {
  const el = document.createElement("div"); el.className = "plane"; el.textContent = "✈"; fx.appendChild(el);
  return { el, a: [50.55 - i * 0.07, 5.2 + (i % 3) * 0.12], b: [49.9 + (i % 4) * 0.06, 6.3 - (i % 2) * 0.2], off: i / 7 };
});
const chutes = Array.from({ length: 8 }, (_, i) => {
  const el = document.createElement("div"); el.className = "chute"; el.textContent = "🪂"; el.style.animationDelay = `${(i * 0.33).toFixed(2)}s`; fx.appendChild(el);
  return { el, dx: Math.cos(i * 2.4) * 34, dy: Math.sin(i * 2.4) * 22 };
});

// ---------- State ----------
let t = T_START, playing = false, speed = 1, storyHold = false, selected = null;
const opt = { story: $("opt-story"), cam: $("opt-cam"), trails: $("opt-trails") };
if (params.get("story") === "0") opt.story.checked = false;

// ---------- Rendering ----------
let lastGeomT = null, lastPhase = -1, lastEvent, lastLogCount = -1;
function renderGeometry() {
  if (t === lastGeomT) return;
  lastGeomT = t;
  const front = frontAt(t);
  frontFill.geometry = { type: "polygon", rings: [ringFor(front)], spatialReference: SR };
  frontGlow.geometry = frontLine.geometry = { type: "polyline", paths: [front.map(ll)], spatialReference: SR };
  startGhost.visible = t > 0.4;
  hwmGhost.visible = t > 9.2;
  const pa = Math.max(0, Math.min(1, 1 - t / 0.6)); // plan arrows fade out as the battle starts
  planLayer.visible = pa > 0; planLayer.opacity = pa;

  const live = new Set();
  for (const p of pocketsAt(t)) {
    live.add(p.id);
    let g = pocketGraphics.get(p.id);
    if (!g) {
      g = new Graphic({ geometry: new Circle({ center: { type: "point", longitude: p.at[1], latitude: p.at[0] }, radius: p.km, radiusUnit: "kilometers", geodesic: true }) });
      pocketGraphics.set(p.id, g); pocketLayer.add(g);
    }
    g.visible = true;
    g.symbol = { type: "simple-fill", color: pocketColor(p.side, 0.32 * p.a), outline: { color: pocketColor(p.side, p.a), width: 2.5, style: "dash" } };
  }
  for (const [id, g] of pocketGraphics) if (!live.has(id)) g.visible = false;

  trailLayer.visible = opt.trails.checked;
  if (opt.trails.checked) for (const u of UNITS) {
    const tr = trailAt(u, t), g = trailGraphics.get(u.id);
    g.visible = !!tr;
    if (tr) g.geometry = { type: "polyline", paths: [tr.map(ll)], spatialReference: SR };
  }
}

function renderOverlay(now) {
  if (!view.ready) return;
  const vis = new Map(unitsAt(t).map((x) => [x.u.id, x]));
  for (const u of UNITS) {
    const el = unitEls.get(u.id), x = vis.get(u.id);
    if (!x) { el.style.display = "none"; continue; }
    const s = toScreen(x.pos);
    el.style.display = "";
    el.style.left = `${s.x}px`; el.style.top = `${s.y}px`; el.style.opacity = x.a;
    el.classList.toggle("sel", selected === u.id);
  }
  // pocket name tags
  const live = new Set();
  for (const p of pocketsAt(t)) {
    live.add(p.id);
    let el = pocketTags.get(p.id);
    if (!el) { el = document.createElement("div"); el.className = "pocket-label"; el.textContent = p.name; fx.appendChild(el); pocketTags.set(p.id, el); }
    const s = toScreen([p.at[0] - p.km / 111 - 0.012, p.at[1]]);
    Object.assign(el.style, { display: "", left: `${s.x}px`, top: `${s.y}px`, opacity: p.a });
  }
  for (const [id, el] of pocketTags) if (!live.has(id)) el.style.display = "none";
  // ping on the latest event
  const e = currentEvent();
  if (e && t - e.t < 1.2) {
    const s = toScreen(loc(e.at));
    pingEl.className = `ping ${e.kind}`;
    Object.assign(pingEl.style, { display: "", left: `${s.x}px`, top: `${s.y}px` });
  } else pingEl.style.display = "none";
  // air power after the weather clears
  const air = !reduced ? fade(t, 7.25, 12, 0.3) : 0;
  for (const p of planes) {
    if (!air) { p.el.style.display = "none"; continue; }
    const f = ((now / 9000) + p.off) % 1;
    const s = toScreen([p.a[0] + (p.b[0] - p.a[0]) * f, p.a[1] + (p.b[1] - p.a[1]) * f]);
    const ang = Math.atan2(p.b[0] - p.a[0], p.b[1] - p.a[1]);
    Object.assign(p.el.style, { display: "", left: `${s.x}px`, top: `${s.y}px`, opacity: air, transform: `translate(-50%,-50%) rotate(${-ang}rad)` });
  }
  const drop = !reduced ? fade(t, 7.35, 11.2, 0.3) : 0;
  const b = toScreen(P.Bastogne);
  for (const c of chutes) {
    if (!drop) { c.el.style.display = "none"; continue; }
    Object.assign(c.el.style, { display: "", left: `${b.x + c.dx}px`, top: `${b.y + c.dy - 20}px` });
  }
}

function currentEvent() {
  let e = null;
  for (const x of EVENTS) if (x.t <= t + 1e-9) e = x;
  return e && t - e.t < 1.6 ? e : null;
}

function renderPanel() {
  $("date").textContent = t < 0 ? "Autumn 1944 · the plan" : fmtDate(t);
  $("day").textContent = t < 0 ? "Before the battle" : `Day ${Math.floor(t) + 1} of the battle`;
  const w = weatherAt(t);
  $("weather").innerHTML = `<b>${w.icon}</b>${w.text}`;
  const pi = phaseIndex(t), ph = phaseAt(t);
  if (pi !== lastPhase) {
    lastPhase = pi;
    $("phase-n").textContent = pi === 0 ? "Briefing" : `Chapter ${pi} of ${PHASES.length - 1}`;
    $("phase-title").textContent = ph.title;
    $("phase-text").textContent = ph.text;
    document.querySelectorAll(".chap").forEach((c, i) => c.classList.toggle("on", i === pi));
    if (opt.cam.checked) flyPhase(ph);
  }
  const e = currentEvent();
  if (e !== lastEvent) {
    lastEvent = e;
    $("event").hidden = !e;
    if (e) {
      $("event").className = `card event ${e.kind}`;
      $("event-kind").textContent = KIND[e.kind];
      $("event-date").textContent = e.t < 0 ? "Plan" : fmtDate(e.t, false);
      $("event-title").textContent = e.title;
      $("event-text").textContent = e.text;
    }
  }
  const nPast = EVENTS.filter((x) => x.t <= t + 1e-9).length;
  if (nPast !== lastLogCount) { lastLogCount = nPast; renderLog(); }
  $("btn-continue").hidden = !storyHold;
  const f = forcesAt(t), on = t >= 0;
  const bar = (id, v, max) => { const el = $(id); el.style.width = on ? `${(100 * v) / max}%` : "2px"; el.textContent = on ? v.toLocaleString("en-US") : ""; };
  bar("b-al", f.al, 720000); bar("b-de", f.de, 720000); bar("b-alT", f.alT, 2500); bar("b-deT", f.deT, 2500);
  // timeline
  const pct = (100 * (t - T_START)) / (T_END - T_START);
  $("head").style.left = `${pct}%`; $("progress").style.width = `${pct}%`;
  $("timeline").setAttribute("aria-valuenow", t.toFixed(2));
  $("timeline").setAttribute("aria-valuetext", t < 0 ? "Before the battle" : fmtDate(t));
  $("btn-play").textContent = playing ? "❚❚" : "▶";
  $("btn-play").setAttribute("aria-label", playing ? "Pause" : "Play");
}

function renderLog() {
  const past = EVENTS.filter((e) => e.t <= t + 1e-9).slice(-7).reverse();
  $("log").innerHTML = "";
  for (const e of past) {
    const li = document.createElement("li");
    li.innerHTML = `<b>${e.t < 0 ? "Plan" : shortDate(e.t)}</b>`;
    li.append(e.title);
    li.addEventListener("click", () => jumpTo(e));
    $("log").appendChild(li);
  }
}

function showUnit(u) {
  selected = u.id;
  $("unitcard").hidden = false;
  $("unit-side").textContent = `${SIDE[u.side]} · ${u.sub}`;
  $("unit-name").textContent = u.name;
  $("unit-desc").textContent = u.desc;
}
$("unit-close").onclick = () => { $("unitcard").hidden = true; selected = null; };

// ---------- Camera ----------
let camTimer = 0, firstFly = true;
function flyPhase(ph) {
  clearTimeout(camTimer);
  const animate = !reduced && !firstFly; // jump straight there on page load
  firstFly = false;
  camTimer = setTimeout(() => {
    view.goTo({ center: [ph.cam[0], ph.cam[1]], zoom: ph.cam[2] }, { animate, duration: 2600, easing: "in-out-cubic" }).catch(() => {});
  }, animate ? 120 : 0);
}
function flyTo(p, zoom = 11) {
  clearTimeout(camTimer);
  view.goTo({ center: ll(p), zoom }, { animate: !reduced, duration: 1600, easing: "in-out-cubic" }).catch(() => {});
}

// ---------- Playback ----------
function setT(v) { if (!Number.isFinite(v)) v = T_START; t = Math.max(T_START, Math.min(T_END, v)); renderGeometry(); renderPanel(); }
function play() { if (t >= T_END) setT(T_START); storyHold = false; playing = true; renderPanel(); }
function pause() { playing = false; renderPanel(); }
const toggle = () => (playing ? pause() : play());
function jumpTo(e) { storyHold = false; pause(); setT(e.t); if (e.t >= 0) flyTo(loc(e.at), 10.6); }
function step(dir) {
  const list = EVENTS.filter((e) => (dir > 0 ? e.t > t + 1e-6 : e.t < t - 1e-6));
  const e = dir > 0 ? list[0] : list.at(-1);
  if (e) jumpTo(e);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (playing) {
    const nt = Math.min(T_END, t + dt * DAYS_PER_SEC * speed);
    const hold = opt.story.checked && EVENTS.find((e) => e.key && e.t > t && e.t <= nt);
    if (hold) { setT(hold.t); playing = false; storyHold = true; renderPanel(); }
    else { setT(nt); if (t >= T_END) pause(); }
  }
  renderOverlay(now);
  requestAnimationFrame(frame);
}

// ---------- Timeline UI ----------
const pctOf = (v) => (100 * (v - T_START)) / (T_END - T_START);
PHASES.forEach((ph, i) => {
  const end = PHASES[i + 1]?.t ?? T_END, el = document.createElement("div");
  el.className = "chap"; el.textContent = ph.title;
  el.style.left = `${pctOf(ph.t)}%`; el.style.width = `${pctOf(end) - pctOf(ph.t)}%`;
  $("chapters").appendChild(el);
});
for (let d = 0; d <= 43; d++) {
  const el = document.createElement("div"), major = d % 7 === 0 || d === 0;
  el.className = `tick${major ? " major" : ""}`; el.style.left = `${pctOf(d)}%`;
  if (d % 2 === 0 || major) el.textContent = shortDate(d);
  $("ticks").appendChild(el);
}
for (const e of EVENTS) {
  const el = document.createElement("button");
  el.type = "button"; el.className = `mk ${e.kind}${e.key ? " key" : ""}`; el.style.left = `${pctOf(e.t)}%`;
  el.title = `${e.t < 0 ? "Plan" : shortDate(e.t)}: ${e.title}`; el.setAttribute("aria-label", el.title);
  el.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  el.addEventListener("click", () => jumpTo(e));
  $("marks").appendChild(el);
}
const tl = $("timeline");
const scrub = (ev) => { const r = tl.getBoundingClientRect(); setT(T_START + ((ev.clientX - r.left) / r.width) * (T_END - T_START)); };
tl.addEventListener("pointerdown", (ev) => { storyHold = false; pause(); tl.setPointerCapture(ev.pointerId); scrub(ev); });
tl.addEventListener("pointermove", (ev) => { if (tl.hasPointerCapture(ev.pointerId)) scrub(ev); });

// ---------- Controls ----------
$("btn-play").onclick = toggle;
$("btn-continue").onclick = play;
$("btn-prev").onclick = () => step(-1);
$("btn-next").onclick = () => step(1);
$("speed").onchange = (e) => (speed = +e.target.value);
opt.trails.onchange = () => { lastGeomT = null; renderGeometry(); };
opt.cam.onchange = () => { if (opt.cam.checked) flyPhase(phaseAt(t)); };
document.addEventListener("keydown", (e) => {
  if (!$("intro").hidden || !$("sources").hidden) { if (e.key === "Escape") { $("sources").hidden = true; } return; }
  if (e.target.closest("button, a, input, select, summary")) return; // focused controls keep Space/Enter
  if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); toggle(); }
  else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
});
$("btn-sources").onclick = () => { pause(); $("sources").hidden = false; $("src-close").focus(); };
$("src-close").onclick = () => ($("sources").hidden = true);
$("sources").addEventListener("click", (e) => { if (e.target.id === "sources") $("sources").hidden = true; });
$("btn-start").onclick = () => { $("intro").hidden = true; setT(T_START); play(); };
$("btn-skip").onclick = () => { $("intro").hidden = true; setT(0.2); play(); };

// Pause auto-camera fights: if the user drags the map, stop following until re-enabled.
reactiveUtils.watch(() => view.interacting, (v) => { if (v && opt.cam.checked) { opt.cam.checked = false; clearTimeout(camTimer); } });

// Deep link: ?t=8.6&story=0&intro=0
if (params.has("t")) { $("intro").hidden = true; setT(+params.get("t")); }
else if (params.get("intro") === "0") $("intro").hidden = true;
else setT(T_START);
if (params.get("play") === "1") play();
requestAnimationFrame(frame);
