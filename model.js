// Pure time/geometry model (no browser APIs) so it can be tested in Node.
import { P, FRONTS, UNITS, FORCES, WEATHER, PHASES, POCKETS } from "./data.js";

const N = 400; // samples per front line
export const loc = (p) => (typeof p === "string" ? P[p] : p);
const lerp = (a, b, f) => a + (b - a) * f;
const ease = (f) => f * f * (3 - 2 * f);

const K = Math.cos((50.2 * Math.PI) / 180); // lon scale at this latitude
const seglen = (a, b) => Math.hypot(a[0] - b[0], (a[1] - b[1]) * K);
const length = (pts) => pts.slice(1).reduce((s, p, i) => s + seglen(pts[i], p), 0);

// Resample a polyline to n points evenly spaced by length.
function resample(pts, n) {
  const d = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + seglen(pts[i], pts[i - 1]));
  const L = d[d.length - 1], out = [];
  for (let j = 0, i = 1; j < n; j++) {
    const s = (L * j) / (n - 1);
    while (i < pts.length - 1 && d[i] < s) i++;
    const f = (s - d[i - 1]) / (d[i] - d[i - 1] || 1);
    out.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]);
  }
  return out;
}

// Moving-average smoothing, endpoints fixed.
function smooth(pts, r = 3, passes = 1) {
  for (let k = 0; k < passes; k++) {
    pts = pts.map((p, i) => {
      if (i === 0 || i === pts.length - 1) return p;
      const w = Math.min(r, i, pts.length - 1 - i);
      let a = 0, b = 0;
      for (let j = i - w; j <= i + w; j++) { a += pts[j][0]; b += pts[j][1]; }
      return [a / (2 * w + 1), b / (2 * w + 1)];
    });
  }
  return pts;
}

// Each keyframe is split at shared anchor tags (Elsenborn shoulder, St. Vith/Salm, tip, Bastogne)
// so that the same feature morphs into the same feature instead of sliding along the line.
const TAGS = ["e", "v", "t", "b"];
function sections(pts) {
  const idx = [0, ...TAGS.map((tg) => pts.findIndex((p) => p[2] === tg)), pts.length - 1];
  return idx.slice(1).map((j, k) => pts.slice(idx[k], j + 1).map((p) => [p[0], p[1]]));
}
const SECT = FRONTS.map((f) => sections(f.pts));
const avg = SECT[0].map((_, k) => SECT.reduce((s, secs) => s + length(secs[k]), 0) / SECT.length);
const total = avg.reduce((a, b) => a + b, 0);
const COUNTS = avg.map((l) => Math.max(10, Math.round((N * l) / total)));
const FRAMES = SECT.map((secs) => smooth(secs.flatMap((sec, k) => resample(sec, COUNTS[k]).slice(k ? 1 : 0))));

function bracket(list, t) {
  let i = 0;
  while (i < list.length - 2 && list[i + 1].t <= t) i++;
  return i;
}

export function frontAt(t) {
  if (t <= FRONTS[0].t) return FRAMES[0];
  if (t >= FRONTS[FRONTS.length - 1].t) return FRAMES[FRAMES.length - 1];
  const i = bracket(FRONTS, t);
  const f = ease((t - FRONTS[i].t) / (FRONTS[i + 1].t - FRONTS[i].t));
  return FRAMES[i].map((p, j) => [lerp(p[0], FRAMES[i + 1][j][0], f), lerp(p[1], FRAMES[i + 1][j][1], f)]);
}

// Unit position, or null when not on the map.
export function unitAt(u, t) {
  const tr = u.track;
  if (t < tr[0][0] || t > tr[tr.length - 1][0]) return null;
  let i = 0;
  while (i < tr.length - 2 && tr[i + 1][0] <= t) i++;
  const [a, b] = [loc(tr[i][1]), loc(tr[i + 1][1])];
  const f = (t - tr[i][0]) / (tr[i + 1][0] - tr[i][0] || 1);
  return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)];
}

// Recent movement only (last `days`), so trails read as motion arrows, not spaghetti.
export function trailAt(u, t, days = 2.5) {
  const pos = unitAt(u, t), from = unitAt(u, Math.max(t - days, u.track[0][0]));
  if (!pos) return null;
  return [from, ...u.track.filter((s) => s[0] > t - days && s[0] <= t).map((s) => loc(s[1])), pos];
}

// 0..1 visibility with a short fade at both ends.
export function fade(t, t0, t1, w = 0.35) {
  if (t < t0 || t > t1) return 0;
  return Math.min(1, (t - t0) / w, (t1 - t) / w);
}

export function forcesAt(t) {
  const c = Math.max(FORCES[0].t, Math.min(t, FORCES[FORCES.length - 1].t));
  const i = bracket(FORCES, c), a = FORCES[i], b = FORCES[i + 1];
  const f = (c - a.t) / (b.t - a.t);
  return Object.fromEntries(["al", "alT", "de", "deT"].map((k) => [k, Math.round(lerp(a[k], b[k], f))]));
}

export const phaseAt = (t) => [...PHASES].reverse().find((p) => t >= p.t) ?? PHASES[0];
export const phaseIndex = (t) => PHASES.indexOf(phaseAt(t));
export const weatherAt = (t) => [...WEATHER].reverse().find((w) => t >= w.t) ?? WEATHER[0];
export const pocketsAt = (t) => POCKETS.map((p) => ({ ...p, a: fade(t, p.t0, p.t1) })).filter((p) => p.a > 0);
export const unitsAt = (t) => UNITS.map((u) => ({ u, pos: unitAt(u, t), a: fade(t, u.track[0][0], u.track[u.track.length - 1][0], 0.3) })).filter((x) => x.pos);

const BASE = Date.UTC(1944, 11, 16);
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Format by hand in UTC so every viewer sees the same 1944 date.
export function fmtDate(t, withTime = true) {
  const d = new Date(BASE + Math.round(t * 1440) * 60000); // round to the minute
  const s = `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MO[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return withTime ? `${s} · ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : s;
}
export const shortDate = (t) => { const d = new Date(BASE + Math.round(t * 1440) * 60000); return `${d.getUTCDate()} ${MO[d.getUTCMonth()]}`; };
