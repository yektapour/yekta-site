// Cloth that knows the pose. Bones only bend a garment; real fabric keeps its length, so it buckles where a
// joint closes and pulls tight where one opens. Each garment is refined, posed, then relaxed with edge,
// bend and gravity constraints around the body until the folds settle.
import * as THREE from '../assets/vendor/three.module.min.js';

// slack: extra fabric. out / slide: how far it may leave the body (m). bend: stiffness. hang: gravity.
const FABRIC = {
  tee: { slack: .012, out: .030, slide: .030, bend: .10, hang: 1 }, trousers: { slack: .010, out: .030, slide: .035, bend: .09, hang: .9 },
  sweater: { slack: .016, out: .030, slide: .035, bend: .24, hang: 1 }, suit: { slack: .006, out: .026, slide: .028, bend: .34, hang: .7 },
  blouse: { slack: .018, out: .036, slide: .035, bend: .06, hang: 1 }, dress: { slack: .014, out: .050, slide: .050, bend: .06, hang: 1.3 },
  kimono: { slack: .010, out: .060, slide: .060, bend: .22, hang: 1.3 }, jeans: { slack: .008, out: .022, slide: .026, bend: .20, hang: .6 },
  work: { slack: .012, out: .028, slide: .030, bend: .30, hang: .8 }, sport: { slack: .002, out: .010, slide: .014, bend: .12, hang: .4 }
};
const BELT = .12; // height of the sash on the neutral figure
export const isCloth = n => !!FABRIC[n];
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;

function normals(P, tri, N) {
  N.fill(0);
  for (let i = 0; i < tri.length; i += 3) {
    const a = tri[i] * 3, b = tri[i + 1] * 3, c = tri[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; N[a] += x; N[a + 1] += y; N[a + 2] += z; N[b] += x; N[b + 1] += y; N[b + 2] += z; N[c] += x; N[c + 1] += y; N[c + 2] += z;
  }
  for (let i = 0; i < N.length; i += 3) { const l = 1 / (Math.hypot(N[i], N[i + 1], N[i + 2]) || 1); N[i] *= l; N[i + 1] *= l; N[i + 2] *= l; }
}
// one split of every triangle into four. Returns the new list and the two parents of each added vertex
function split(tri, n) {
  const m = new Map(), out = new Uint32Array(tri.length * 4), par = []; const mid = (a, b) => { const k = a < b ? a * 1048576 + b : b * 1048576 + a; let v = m.get(k); if (v === undefined) { v = n + par.length / 2; m.set(k, v); par.push(a, b); } return v; };
  for (let i = 0, o = 0; i < tri.length; i += 3, o += 12) { const a = tri[i], b = tri[i + 1], c = tri[i + 2], x = mid(a, b), y = mid(b, c), z = mid(c, a); out.set([a, x, z, x, b, y, z, y, c, x, y, z], o); }
  return { tri: out, par: Uint32Array.from(par), n: n + par.length / 2 };
}

export class Cloth {
  constructor(part, max = 32000) {
    this.p = part; this.f = FABRIC[part.name]; const g = part.mesh.geometry, A = part.arr, rv = A.rv, idx = A.idx;
    let tri = Uint32Array.from(idx, i => rv[i]), n = part.nc, R = { tri: Uint32Array.from(idx), n: rv.length }, uv = Array.from(A.uv), map = Array.from(rv);
    this.steps = [];
    while (n * 4 < max && this.steps.length < 2) { // refine the welded surface and its uv layout side by side
      const s = split(tri, n), r = split(R.tri, R.n), key = new Map(); for (let i = 0; i < s.par.length; i += 2) key.set(s.par[i] * 1048576 + s.par[i + 1], s.n - s.par.length / 2 + i / 2);
      for (let i = 0; i < r.par.length; i += 2) { const a = r.par[i], b = r.par[i + 1]; uv.push((uv[a * 2] + uv[b * 2]) / 2, (uv[a * 2 + 1] + uv[b * 2 + 1]) / 2); const u = map[a], v = map[b]; map.push(key.get(u * 1048576 + v) ?? key.get(v * 1048576 + u)); }
      this.steps.push({ par: s.par, from: n, tri }); tri = s.tri; n = s.n; R = r;
    }
    this.tri = tri; this.n = n; this.map = Uint32Array.from(map); const nr = R.n;
    // bone weights: parents average
    const w0 = g.attributes.skinWeight.array, i0 = g.attributes.skinIndex.array, bones = new Array(n); for (let i = 0; i < rv.length; i++) if (!bones[rv[i]]) { const l = []; for (let k = 0; k < 4; k++) if (w0[i * 4 + k] > 0) l.push([i0[i * 4 + k], w0[i * 4 + k]]); bones[rv[i]] = l; }
    for (let i = 0; i < part.nc; i++) bones[i] ||= [[0, 1]];
    for (const s of this.steps) for (let i = 0; i < s.par.length; i += 2) { const m = new Map(); for (const v of [s.par[i], s.par[i + 1]]) for (const [b, w] of bones[v]) m.set(b, (m.get(b) || 0) + w / 2); const t = [...m].sort((a, b) => b[1] - a[1]).slice(0, 4), q = t.reduce((a, b) => a + b[1], 0); bones[s.from + i / 2] = t.map(([b, w]) => [b, w / q]); }
    this.si = new Uint16Array(n * 4); this.sw = new Float32Array(n * 4); bones.forEach((l, i) => l.forEach(([b, w], k) => { this.si[i * 4 + k] = b; this.sw[i * 4 + k] = w; }));
    const G = new THREE.BufferGeometry(), si = new Uint16Array(nr * 4), sw = new Float32Array(nr * 4); for (let i = 0; i < nr; i++) for (let k = 0; k < 4; k++) { si[i * 4 + k] = this.si[map[i] * 4 + k]; sw[i * 4 + k] = this.sw[map[i] * 4 + k]; }
    G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nr * 3), 3)); G.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nr * 3), 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    G.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); G.setIndex(new THREE.BufferAttribute(R.tri, 1)); part.mesh.geometry = G; g.dispose();
    // edges, and the pairs of corners that face each other over an edge, for every level: big folds settle first, small ones ride on them
    const lists = [...this.steps.map(k => [k.tri, k.from]), [tri, n]].slice(this.steps.length ? 1 : 0); this.lv = lists.map(([tri, n]) => {
      const E = new Map(); for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; k++) { const a = tri[i + k], b = tri[i + (k + 1) % 3], c = tri[i + (k + 2) % 3], q = a < b ? a * 1048576 + b : b * 1048576 + a, e = E.get(q); e ? e.push(c) : E.set(q, [a, b, c]); }
      const e = [], b = []; for (const l of E.values()) { e.push(l[0], l[1]); if (l.length === 4) b.push(l[2], l[3]); } return { n, tri, e: Uint32Array.from(e), b: Uint32Array.from(b), eL: new Float32Array(e.length / 2), bL: new Float32Array(b.length / 2) }; });
    Object.assign(this, { e: this.lv.at(-1).e });
    for (const k of ['rest', 'rn', 'x', 'v', 'g', 'gn', 'd', 't']) this[k] = new Float32Array(n * 3); this.gap = new Float32Array(n); this.cnt = new Uint8Array(n); for (const v of this.e) this.cnt[v]++;
    this.M = new Float32Array(n * 9); this.fresh = false;
  }
  // the garment as cut: refined and rounded from the fitted low mesh
  fit(T, N) {
    const { rest: P, rn } = this; P.set(T); let nn = N;
    this.steps.forEach((s, k) => { if (k) { nn = new Float32Array(s.from * 3); normals(P, s.tri, nn); }
      for (let i = 0; i < s.par.length; i += 2) { const a = s.par[i] * 3, b = s.par[i + 1] * 3, o = (s.from + i / 2) * 3; let x = (P[a] + P[b]) / 2, y = (P[a + 1] + P[b + 1]) / 2, z = (P[a + 2] + P[b + 2]) / 2, dx = 0, dy = 0, dz = 0;
        const L = Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]); if (nn[a] * nn[b] + nn[a + 1] * nn[b + 1] + nn[a + 2] * nn[b + 2] > .2) for (const q of [a, b]) { const h = clamp((x - P[q]) * nn[q] + (y - P[q + 1]) * nn[q + 1] + (z - P[q + 2]) * nn[q + 2], -L * .2, L * .2); dx -= h * nn[q] * .3; dy -= h * nn[q + 1] * .3; dz -= h * nn[q + 2] * .3; }
        P[o] = x + dx; P[o + 1] = y + dy; P[o + 2] = z + dz; } });
    normals(P, this.tri, rn); const len = (l, out, s) => { for (let i = 0; i < l.length; i += 2) { const a = l[i] * 3, b = l[i + 1] * 3; out[i / 2] = Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]) * s; } };
    for (const l of this.lv) { len(l.e, l.eL, 1); len(l.b, l.bL, 1); } this.layers(); this.show(P, rn); this.fresh = true; this.key = '';
  }
  // how far each point sits off the skin, and which points lie under another layer of the same garment
  layers() {
    const A = this.p.arr, n = this.n, P = this.rest, N = this.rn, gap = this.gap, sc = this.p.sc || [1, 1, 1]; for (let i = 0; i < this.p.nc; i++) gap[i] = Math.max(0, A.o[i * 3] * sc[0] * N[i * 3] + A.o[i * 3 + 1] * sc[1] * N[i * 3 + 1] + A.o[i * 3 + 2] * sc[2] * N[i * 3 + 2]);
    for (const s of this.steps) for (let i = 0; i < s.par.length; i += 2) gap[s.from + i / 2] = (gap[s.par[i]] + gap[s.par[i + 1]]) / 2;
    if (!this.comp) { const p = Int32Array.from({ length: n }, (_, i) => i), r = x => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; }; for (let i = 0; i < this.e.length; i += 2) p[r(this.e[i])] = r(this.e[i + 1]); this.comp = p.map((_, i) => r(i)); const c = new Map(); this.comp.forEach(k => c.set(k, (c.get(k) || 0) + 1)); this.size = c; }
    const big = Math.max(...this.size.values()), C = .014, grid = new Map(), key = (x, y, z) => (x + 512) * 1048576 + (y + 512) * 1024 + z + 512, cell = i => [Math.floor(P[i * 3] / C), Math.floor(P[i * 3 + 1] / C), Math.floor(P[i * 3 + 2] / C)];
    this.led = []; if (this.size.size < 2 ) return; for (let i = 0; i < n; i++) { const k = key(...cell(i)); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
    for (let i = 0; i < n; i++) { const small = this.size.get(this.comp[i]) < big * .08, o = i * 3, [cx, cy, cz] = cell(i); let best = -1, bd = small ? .03 ** 2 : C * C;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const j of grid.get(key(cx + a, cy + b, cz + c)) || []) { if (small ? this.comp[j] === this.comp[i] || this.size.get(this.comp[j]) < big * .08 : i === j) continue; const x = P[j * 3] - P[o], y = P[j * 3 + 1] - P[o + 1], z = P[j * 3 + 2] - P[o + 2], d = x * x + y * y + z * z; if (d > bd) continue; if (!small) { const h = x * N[o] + y * N[o + 1] + z * N[o + 2]; if (h < .0016 || h * h < d * .55) continue; } bd = d; best = j; }
      if (best >= 0) this.led.push(i, best); }
    // an outer layer that itself leads must not follow
    const fol = new Set(this.led.filter((_, i) => !(i & 1))); const L = []; for (let i = 0; i < this.led.length; i += 2) if (!fol.has(this.led[i + 1])) L.push(this.led[i], this.led[i + 1]); this.led = Uint32Array.from(L);
    if (L.length && !this.nb) { const s = Array.from({ length: n }, () => []); for (let i = 0; i < this.e.length; i += 2) { s[this.e[i]].push(this.e[i + 1]); s[this.e[i + 1]].push(this.e[i]); } this.nb = s; }
    const F = new Set(L.filter((_, i) => !(i & 1))); for (let k = 0; k < 2 && this.nb; k++) for (const v of [...F]) for (const q of this.nb[v]) F.add(q); this.ease = [...F]; // knots, buttons and hidden layers move as one with what carries them
  }
  // relax the posed garment. amt 0..1.5 scales the fabric's looseness
  *settle(fig, amt = 1, floor = 0, cover = 9, over = -9) {
    if (!this.fresh) return false; const B = fig.bones, inv = fig.skeleton.boneInverses, m4 = new THREE.Matrix4(); fig.group.updateMatrixWorld(true); const gi = new THREE.Matrix4().copy(fig.group.matrixWorld).invert();
    const mats = B.map((b, i) => new THREE.Matrix4().multiplyMatrices(m4.multiplyMatrices(gi, b.matrixWorld), inv[i]).elements), key = amt + '|' + cover + '|' + over + mats.map(m => { let s = ''; for (const k of [0, 5, 6, 8, 12, 13, 14]) s += Math.round(m[k] * 2e4) + ','; return s; }).join(''); if (key === this.key) return false;
    const { n, si, sw, rest: P, rn, x, v, g, gn, M, e, gap, f, d, t, cnt } = this; if (amt <= 0) { this.show(P, rn); this.key = key; return true; }
    for (let i = 0; i < n; i++) { const o = i * 3, q = i * 9; for (let k = 0; k < 9; k++) M[q + k] = 0; let tx = 0, ty = 0, tz = 0; for (let k = 0; k < 4; k++) { const w = sw[i * 4 + k]; if (!w) continue; const m = mats[si[i * 4 + k]]; M[q] += m[0] * w; M[q + 1] += m[1] * w; M[q + 2] += m[2] * w; M[q + 3] += m[4] * w; M[q + 4] += m[5] * w; M[q + 5] += m[6] * w; M[q + 6] += m[8] * w; M[q + 7] += m[9] * w; M[q + 8] += m[10] * w; tx += m[12] * w; ty += m[13] * w; tz += m[14] * w; }
      const X = P[o], Y = P[o + 1], Z = P[o + 2]; g[o] = M[q] * X + M[q + 3] * Y + M[q + 6] * Z + tx; g[o + 1] = M[q + 1] * X + M[q + 4] * Y + M[q + 7] * Z + ty; g[o + 2] = M[q + 2] * X + M[q + 5] * Y + M[q + 8] * Z + tz; }
    normals(g, this.tri, gn);
    // where fabric starts to buckle is uneven, like a hand-cut garment
    const slack = 1 + f.slack * amt, out = f.out * Math.min(1.3, amt), slide = f.slide * Math.min(1.3, amt), under = i => P[i * 3 + 1] > cover, kb = f.bend; d.fill(0); v.fill(0);
    const wrap = this.p.name === 'kimono', S = fig.stature / 1.62, hold = this.hold ||= new Float32Array(n); for (let i = 0; i < n; i++) { const h = clamp((P[i * 3 + 1] / S - .46) / .08, 0, 1) * clamp((.19 - Math.abs(P[i * 3]) / S) / .05, 0, 1); const v = wrap && P[i * 3 + 2] > 0 ? clamp((.13 - Math.abs(P[i * 3]) / S) / .05, 0, 1) * clamp((P[i * 3 + 1] / S - .12) / .06, 0, 1) : 0; const w = wrap ? Math.exp(-(((P[i * 3 + 1] / S - BELT) / .034) ** 2)) : 0; hold[i] = 1 - Math.max(.85 * h, .85 * v, .97 * w); } // a neckline is cut to stay put
    for (const [li, L] of this.lv.entries()) {
      const { n: m, e, b, eL, bL } = L, last = li === this.lv.length - 1, IT = this.lv.length > 1 ? (last ? 26 : 90) : 80, gy = -.00022 * f.hang * amt, a0 = (li ? .0006 : .0022) * amt, fr = li ? 95 : 34;
      if (li) { const s = this.steps[this.steps.length - 1]; for (let i = 0; i < s.par.length; i += 2) for (let j = 0; j < 3; j++) d[(s.from + i / 2) * 3 + j] = (d[s.par[i] * 3 + j] + d[s.par[i + 1] * 3 + j]) / 2; }
      for (let i = 0; i < m; i++) { const o = i * 3, X = P[o] * fr, Y = P[o + 1] * fr * .75, Z = P[o + 2] * fr, w = Math.sin(X + 1.7 * Math.sin(Y * 1.3 + 2)) * Math.cos(Y + 1.3 * Math.sin(Z)) + .6 * Math.sin(Z * 1.7 + Y * 2.1 + X * .6), a = under(i) ? 0 : a0 * w * hold[i]; for (let j = 0; j < 3; j++) { x[o + j] = g[o + j] + d[o + j] + gn[o + j] * a; v[o + j] = 0; } }
      for (let it = 0; it < IT; it++) {
        if (it % (last ? 2 : 6) === 0) yield; const cool = it < IT * .7 ? 1 : 1 - (it / IT - .7) / .3 * .8;
        for (let i = 0, o = 0; i < m; i++, o += 3) { t[o] = x[o]; t[o + 1] = x[o + 1]; t[o + 2] = x[o + 2]; x[o] += v[o] * .88; x[o + 1] += v[o + 1] * .88 + gy * cool; x[o + 2] += v[o + 2] * .88; }
        for (let i = 0, k = 0; i < e.length; i += 2, k++) { const p = e[i] * 3, q = e[i + 1] * 3, dx = x[q] - x[p], dy = x[q + 1] - x[p + 1], dz = x[q + 2] - x[p + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-7, s = .5 * (l - eL[k] * slack) / l; x[p] += dx * s; x[p + 1] += dy * s; x[p + 2] += dz * s; x[q] -= dx * s; x[q + 1] -= dy * s; x[q + 2] -= dz * s; }
        for (let i = 0, k = 0; i < b.length; i += 2, k++) { const p = b[i] * 3, q = b[i + 1] * 3, dx = x[q] - x[p], dy = x[q + 1] - x[p + 1], dz = x[q + 2] - x[p + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-7, r = l - bL[k] * slack; if (r > 0) continue; const s = .5 * kb * r / l; x[p] += dx * s; x[p + 1] += dy * s; x[p + 2] += dz * s; x[q] -= dx * s; x[q + 1] -= dy * s; x[q + 2] -= dz * s; }
        for (let i = 0, o = 0; i < m; i++, o += 3) { // stay outside the body, and within reach of it
          const dx = x[o] - g[o], dy = x[o + 1] - g[o + 1], dz = x[o + 2] - g[o + 2], h = dx * gn[o] + dy * gn[o + 1] + dz * gn[o + 2], tx = dx - h * gn[o], ty = dy - h * gn[o + 1], tz = dz - h * gn[o + 2];
          const tl = Math.sqrt(tx * tx + ty * ty + tz * tz), sl = slide * hold[i], ts = tl > sl ? sl / tl : 1, lo = P[o + 1] < over ? .0035 : -Math.max(0, gap[i] - .004) * .9 * hold[i] - .001 * hold[i], hh = clamp(h * .997, lo, under(i) ? .0005 : out * hold[i]); x[o] = g[o] + gn[o] * hh + tx * ts; x[o + 1] = g[o + 1] + gn[o + 1] * hh + ty * ts; x[o + 2] = g[o + 2] + gn[o + 2] * hh + tz * ts; if (x[o + 1] < floor) x[o + 1] = Math.min(floor, g[o + 1] + .06);
          v[o] = x[o] - t[o]; v[o + 1] = x[o + 1] - t[o + 1]; v[o + 2] = x[o + 2] - t[o + 2]; }
      }
      for (let i = 0; i < m * 3; i++) d[i] = x[i] - g[i];
    }
    for (let i = 0; i < this.led.length; i += 2) { const a = this.led[i] * 3, c = this.led[i + 1] * 3; d[a] = d[c]; d[a + 1] = d[c + 1]; d[a + 2] = d[c + 2]; }
    for (let k = 0; k < 12 && this.led.length; k++) for (const i of this.ease) { const l = this.nb[i], o = i * 3; for (let j = 0; j < 3; j++) { let a = 0; for (const q of l) a += d[q * 3 + j]; d[o + j] += (a / l.length - d[o + j]) * .6; } }
    { t.fill(0); for (let i = 0; i < e.length; i += 2) { const p = e[i] * 3, q = e[i + 1] * 3; for (let j = 0; j < 3; j++) { t[p + j] += d[q + j]; t[q + j] += d[p + j]; } } for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) d[i * 3 + j] += (t[i * 3 + j] / (cnt[i] || 1) - d[i * 3 + j]) * .4; }
    for (let i = 0; i < n * 3; i++) x[i] = g[i] + d[i]; normals(x, this.tri, t);
    // back through the bones, so the renderer, shadows and dragging keep working as before
    const bp = this.bp ||= new Float32Array(n * 3), bn = this.bn ||= new Float32Array(n * 3);
    for (let i = 0, o = 0, q = 0; i < n; i++, o += 3, q += 9) {
      const a = M[q], b0 = M[q + 3], c = M[q + 6], d0 = M[q + 1], e0 = M[q + 4], f0 = M[q + 7], g0 = M[q + 2], h = M[q + 5], k = M[q + 8], A = e0 * k - f0 * h, Bq = f0 * g0 - d0 * k, Cq = d0 * h - e0 * g0, det = a * A + b0 * Bq + c * Cq;
      if (Math.abs(det) < .05) { for (let j = 0; j < 3; j++) { bp[o + j] = P[o + j]; bn[o + j] = rn[o + j]; } continue; } const D = 1 / det, i1 = (c * h - b0 * k) * D, i2 = (b0 * f0 - c * e0) * D, i4 = (a * k - c * g0) * D, i5 = (c * d0 - a * f0) * D, i7 = (b0 * g0 - a * h) * D, i8 = (a * e0 - b0 * d0) * D, i0 = A * D, i3 = Bq * D, i6 = Cq * D;
      const mv = (X, Y, Z, out, add) => { out[o] = i0 * X + i1 * Y + i2 * Z + add * P[o]; out[o + 1] = i3 * X + i4 * Y + i5 * Z + add * P[o + 1]; out[o + 2] = i6 * X + i7 * Y + i8 * Z + add * P[o + 2]; }; mv(d[o], d[o + 1], d[o + 2], bp, 1); mv(t[o], t[o + 1], t[o + 2], bn, 0);
    }
    this.show(bp, bn); this.key = key; return true;
  }
  show(P, N) { const a = this.p.mesh.geometry.attributes, p = a.position.array, q = a.normal.array, m = this.map; for (let i = 0; i < m.length; i++) { const o = i * 3, v = m[i] * 3; p[o] = P[v]; p[o + 1] = P[v + 1]; p[o + 2] = P[v + 2]; q[o] = N[v]; q[o + 1] = N[v + 1]; q[o + 2] = N[v + 2]; } a.position.needsUpdate = a.normal.needsUpdate = true; }
}
