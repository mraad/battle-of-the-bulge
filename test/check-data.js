// Self-check for the story data and the time model. Run: node test/check-data.js
import assert from "node:assert/strict";
import { P, FRONTS, POCKETS, UNITS, EVENTS, PHASES, FORCES, T_START, T_END, FRONT_PREFIX, FRONT_SUFFIX, FRONT_EAST } from "../data.js";
import { frontAt, unitAt, loc, fmtDate, phaseAt, forcesAt } from "../model.js";

const inBox = ([la, lo]) => la > 49.4 && la < 51.4 && lo > 4.2 && lo < 7.0;
const sorted = (a) => a.every((x, i) => i === 0 || a[i - 1] <= x);

for (const [k, p] of Object.entries(P)) assert.ok(inBox(p), `place ${k} outside bbox`);
assert.ok(sorted(FRONTS.map((f) => f.t)), "front keyframes not time-sorted");
for (const f of FRONTS) {
  assert.ok(f.pts.length >= 3);
  f.pts.forEach((p) => assert.ok(inBox(p), `front t=${f.t} point ${p}`));
  const tagIdx = ["e", "v", "t", "b"].map((tg) => f.pts.findIndex((p) => p[2] === tg));
  assert.ok(tagIdx.every((i, k) => i > 0 && (k === 0 || i > tagIdx[k - 1])), `front t=${f.t} anchor tags missing or out of order`);
  assert.deepEqual(f.pts[0], [50.555, 6.24], `front t=${f.t} must start at the Monschau anchor`);
  assert.deepEqual(f.pts.at(-1), [49.72, 6.5], `front t=${f.t} must end at the Wasserbillig anchor`);
}
assert.ok(sorted(EVENTS.map((e) => e.t)), "events not time-sorted");
assert.ok(sorted(PHASES.map((p) => p.t)), "phases not time-sorted");
assert.ok(sorted(FORCES.map((p) => p.t)));
for (const e of EVENTS) assert.ok(loc(e.at), `event "${e.title}" has unknown place ${e.at}`);
for (const u of UNITS) {
  assert.ok(sorted(u.track.map((s) => s[0])), `unit ${u.id} track not sorted`);
  for (const s of u.track) assert.ok(loc(s[1]) && inBox(loc(s[1])), `unit ${u.id} bad place ${s[1]}`);
}
for (const p of POCKETS) assert.ok(p.t0 < p.t1, `pocket ${p.id}`);
assert.equal(new Set(UNITS.map((u) => u.id)).size, UNITS.length, "duplicate unit id");

// Geometry: the animated front must never cross itself, at keyframes or in between.
const cross = (a, b, c, d) => {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
};
const selfIntersects = (pts) => {
  for (let i = 0; i < pts.length - 1; i++)
    for (let j = i + 2; j < pts.length - 1; j++) if (cross(pts[i], pts[i + 1], pts[j], pts[j + 1])) return [i, j];
  return null;
};
const bad = [];
for (let t = T_START; t <= T_END; t += 0.05) { const hit = selfIntersects(frontAt(t)); if (hit) bad.push(`${t.toFixed(2)}@${hit}`); }
assert.equal(bad.length, 0, `front self-intersects at t = ${bad.slice(0, 10).join(", ")}`);

// Point in German-held polygon (ray casting on the closed ring).
const ring = (t) => [...FRONT_PREFIX, ...frontAt(t), ...FRONT_SUFFIX, [FRONT_SUFFIX.at(-1)[0], FRONT_EAST], [FRONT_PREFIX[0][0], FRONT_EAST]];
const german = (p, t) => {
  const r = ring(t); let inside = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [yi, xi] = r[i], [yj, xj] = r[j];
    if (yi > p[0] !== yj > p[0] && p[1] < ((xj - xi) * (p[0] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
// Bastogne: surrounded by German ground while besieged, Allied again after the relief corridor.
for (const t of [5, 6, 7, 8, 9, 10]) assert.ok(german([P.Bastogne[0] + 0.1, P.Bastogne[1]], t) && german([P.Bastogne[0] - 0.08, P.Bastogne[1]], t), `Bastogne not encircled at t=${t}`);
for (const t of [11, 18]) assert.ok(!german(P.Bastogne, t), `Bastogne should be in Allied hands at t=${t}`);
// Places that never fell
for (const k of ["Elsenborn", "Malmedy", "Marche", "Dinant", "Liege", "Echternach"]) for (let t = 0; t <= 43; t += 0.5) assert.ok(!german(P[k], t), `${k} shown German at t=${t}`);
// Places that fell, at the right time
assert.ok(!german(P.StVith, 4) && german(P.StVith, 7) && !german(P.StVith, 40), "St. Vith timeline");
assert.ok(german(P.Celles, 9) && !german(P.Celles, 20), "Celles timeline");
assert.ok(german(P.Houffalize, 10) && !german([50.12, 5.6], 31), "Houffalize timeline");

// German units should be on German ground, Allied units on Allied ground (sampled, small tolerance near the line).
let misplaced = [];
for (const u of UNITS) for (let t = u.track[0][0]; t <= u.track.at(-1)[0]; t += 0.5) {
  const p = unitAt(u, t); if (!p) continue;
  const g = german(p, t), want = u.side === "de";
  const pocketed = POCKETS.some((k) => k.side === u.side && t >= k.t0 && t <= k.t1 && Math.hypot(p[0] - k.at[0], (p[1] - k.at[1]) * 0.64) < k.km / 111 + 0.02);
  const nearLine = frontAt(t).some((q) => Math.hypot(p[0] - q[0], (p[1] - q[1]) * 0.64) < 0.035); // within ~4 km of the front
  if (g !== want && !pocketed && !nearLine && !["greif", "stosser"].includes(u.id)) misplaced.push(`${u.id}@${t}`);
}
const ratio = misplaced.length / UNITS.reduce((n, u) => n + (u.track.at(-1)[0] - u.track[0][0]) * 2, 0);
assert.ok(ratio < 0.06, `too many units on the wrong side (${(ratio * 100).toFixed(1)}%): ${misplaced.slice(0, 25).join(" ")}`);

// Time formatting is timezone-independent.
assert.equal(fmtDate(EVENTS.find((e) => e.title.includes("barrage")).t), "Sat 16 Dec 1944 · 05:30");
// Every event that states a clock time must show that time on the clock.
for (const e of EVENTS) {
  const m = e.title.match(/^(\d\d:\d\d)/) || e.text.match(/^(?:At )?(\d\d:\d\d)[ ,]/);
  if (m) assert.ok(fmtDate(e.t).endsWith(m[1]), `"${e.title}" says ${m[1]} but clock shows ${fmtDate(e.t)}`);
}
assert.equal(fmtDate(10.7, false), "Tue 26 Dec 1944");
assert.equal(fmtDate(16, false), "Mon 1 Jan 1945");
assert.equal(phaseAt(-1).title, PHASES[0].title);
assert.equal(phaseAt(43).title, PHASES.at(-1).title);
assert.equal(forcesAt(0).al, 228741);

console.log(`ok: ${Object.keys(P).length} places, ${FRONTS.length} fronts, ${UNITS.length} units, ${EVENTS.length} events; misplaced unit samples ${misplaced.length} (${(ratio * 100).toFixed(1)}%)`);
if (misplaced.length) console.log("  misplaced:", misplaced.join(" "));
