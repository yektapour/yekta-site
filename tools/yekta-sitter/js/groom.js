// Hair and beards groomed strand by strand by artists at Blender Studio (CC-BY), refitted to this figure.
// Roots ride on the live skin; strands keep their groomed shape, then answer to length, volume, wave and gravity.
import * as THREE from '../assets/vendor/three.module.min.js';
import { loadBin } from './body.js';

const BASE = new URL('../assets/data/', import.meta.url).href, Q = 1 / 50000, cache = new Map();
const lerp = (a, b, t) => a + (b - a) * t, sat = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { x = sat((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const hash = i => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };

export const groomReady = name => { const g = cache.get(name); return g && !g.then ? g : null; };
export function loadGroom(name) {
  if (cache.has(name)) return Promise.resolve(cache.get(name));
  const p = loadBin(`${BASE}groom-${name}.bin`).then(({ head, arr }) => { const g = { name, n: head.n, k: head.k, ...arr }; cache.set(name, g); return g; }, e => { cache.delete(name); throw e; });
  cache.set(name, p); return p;
}

// How densely each patch of skin is covered, so the scalp and the jaw darken exactly where hair grows.
export function cover(D, g, test) {
  const n = D.nf, w = new Float32Array(n), S = new Float32Array(n), c = new Uint8Array(n), q = D.a.quads, rv = D.a.rv, R = D.a.restMask;
  if (!D.headQuads) { const l = []; for (let i = 0; i < q.length; i += 4) if (R[rv[q[i]] * 3 + 1] > 17000) l.push(rv[q[i]], rv[q[i + 1]], rv[q[i + 2]], rv[q[i + 3]]); D.headQuads = l; }
  const l = D.headQuads, ar = new Float32Array(n);
  for (let i = 0; i < l.length; i += 4) { const a = l[i] * 3, b = l[i + 2] * 3, A = Math.hypot(R[a] - R[b], R[a + 1] - R[b + 1], R[a + 2] - R[b + 2]) / 30000; for (let j = 0; j < 4; j++) { c[l[i + j]]++; ar[l[i + j]] += A * A / 8; } }
  for (let i = 0; i < g.n; i++) if (!test || test(i)) for (let j = 0; j < 3; j++) w[g.v[i * 3 + j]] += g.w[i * 3 + j] / 255;
  const run = (X, t) => { for (; t--;) { S.fill(0); for (let i = 0; i < l.length; i += 4) { const m = (X[l[i]] + X[l[i + 1]] + X[l[i + 2]] + X[l[i + 3]]) / 4; for (let j = 0; j < 4; j++) S[l[i + j]] += m; } for (let v = 0; v < n; v++) if (c[v]) X[v] = S[v] / c[v]; } };
  run(w, 3); run(ar, 3); const d = []; for (let v = 0; v < n; v++) if (c[v] && ar[v] > 1e-9) { w[v] /= ar[v]; if (w[v] > 1) d.push(w[v]); } d.sort((a, b) => a - b); const m = d[d.length >> 1] || 1;
  for (let v = 0; v < n; v++) w[v] = c[v] ? ss(.12, .75, w[v] / m) : 0; run(w, 2); return w;
}

// Writes strands into `out` (xyz + occlusion). Each groomed strand may span several chained pieces of SEG segments.
export function grow(hair, g, st, M, out, SEG, max) {
  const f = hair.f, D = f.data, F = f.fine, R = D.a.restMask, O = hair.opt, m = M.elements, PTS = SEG + 1, pieces = Math.max(1, Math.round((g.k - 1) / SEG)), K = g.k;
  const X = (x, y, z, o, i) => { o[i] = m[0] * x + m[4] * y + m[8] * z; o[i + 1] = m[1] * x + m[5] * y + m[9] * z; o[i + 2] = m[2] * x + m[6] * y + m[10] * z; };
  // size of this head against the neutral one
  let a = 0, b = 0, cy = 0, ry = 0, n = 0; for (let i = 0; i < D.nf; i += 7) if (R[i * 3 + 1] > 19500) { cy += F[i * 3 + 1]; ry += R[i * 3 + 1] / 30000; n++; } cy /= n; ry /= n;
  for (let i = 0; i < D.nf; i += 7) if (R[i * 3 + 1] > 19500) { a += Math.hypot(F[i * 3], F[i * 3 + 1] - cy); b += Math.hypot(R[i * 3] / 30000, R[i * 3 + 1] / 30000 - ry); } const S = a / b;
  const c = hair.c, hc = [0, 0, 0]; X(...c, hc, 0); hc[0] += m[12]; hc[1] += m[13]; hc[2] += m[14];
  // part of the strand that hangs turns back towards true vertical when the head tilts
  const up = new THREE.Vector3(m[4], m[5], m[6]).normalize(), fix = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(0, 1, 0))).elements;
  const beard = st.face, L = beard ? 1 : O.length, vol = beard ? 1 : O.volume, grav = st.grav || 0, wave = (st.wave || 0) * O.wave * S, cap = st.trim ? st.trim * (beard ? 1 : L) : 0, cut = st.cut ? st.cut - (L - 1) * .12 : 0, hat = f.look.hat && !beard, brim = hat ? cy + (.792 - ry) * S - c[1] : 0;
  const col = st.fall ? hair.colliders() : [], P = g.p, seg = new Float32Array(K), p = [0, 0, 0], d = [0, 0, 0], e = [0, 0, 0], o = [0, 0, 0], buf = new Float32Array(K * 4); let N = 0;
  for (let i = 0; i < g.n && N + pieces <= max; i++) {
    if (st.keep && !st.keep(i, g)) continue;
    const s0 = i * K * 3; let x = 0, y = 0, z = 0; for (let j = 0; j < 3; j++) { const v = g.v[i * 3 + j] * 3, w = g.w[i * 3 + j] / 255; x += F[v] * w; y += F[v + 1] * w; z += F[v + 2] * w; }
    const r1 = hash(i), r2 = hash(i + .37), rx = P[s0] * Q, ryy = P[s0 + 1] * Q + .72, rz = P[s0 + 2] * Q; let len = 0, end = K - 1;
    for (let j = 1; j < K; j++) { const q = s0 + j * 3; seg[j] = Math.hypot(P[q] - P[q - 3], P[q + 1] - P[q - 2], P[q + 2] - P[q - 1]) * Q; len += seg[j]; }
    const cp = st.lip && g.g[i] > 1 ? st.lip : cap; let lim = 1; if (cp) lim = Math.min(1, cp * (.72 + .4 * r1) / len); if (!beard && L < 1) lim *= Math.max(.15, lerp(L, 1, ss(.03, .012, len)));
    if (cut) { let u = 0; const cy1 = cut + (r1 - .5) * .018 - (r2 > .9 ? .012 : 0); for (let j = 1; j < K; j++) { u += seg[j]; if (P[s0 + j * 3 + 1] * Q + .72 < cy1) { lim = Math.min(lim, u / len); break; } } }
    if (st.fall && len < .07 && r2 > .2) continue; // loose frizz at the parting
    if (!beard && !st.fall && r2 < .3 && len > .02) lim *= lerp(.35, 1, hash(i + .71)); // new growth
    const grown = !beard && L > 1 ? L - 1 : 0, ph = (Math.floor(rx / .016) * 1.7 + Math.floor(rz / .016) * 2.3 + Math.floor(ryy / .016) * 1.1), wa = wave * (.7 + .5 * hash(ph));
    // walk the strand, resampled so trimming never leaves idle points
    X(x, y, z, p, 0); p[0] += m[12]; p[1] += m[13]; p[2] += m[14]; let go = 0, under = 0, px = 0, py = 0, pz = 0;
    for (let j = 0; j < K; j++) {
      const t = j / (K - 1), u = t * lim * (K - 1), k0 = Math.min(K - 2, Math.floor(u)), fr = u - k0, q = s0 + k0 * 3; let ax = lerp(P[q], P[q + 3], fr) * Q - rx, ay = lerp(P[q + 1], P[q + 4], fr) * Q + .72 - ryy, az = lerp(P[q + 2], P[q + 5], fr) * Q - rz;
      if (j) {
        let dx = (ax - px) * S, dy = (ay - py) * S, dz = (az - pz) * S; const h0 = Math.hypot(dx, dy, dz) || 1e-7, k1 = 1 + grown * 1.8 * t; go += h0;
        X(dx * k1, dy * k1, dz * k1, d, 0); const h = h0 * k1;
        if (grav) { const w = grav * ss(.01, .12, go); e[0] = fix[0] * d[0] + fix[4] * d[1] + fix[8] * d[2]; e[1] = fix[1] * d[0] + fix[5] * d[1] + fix[9] * d[2]; e[2] = fix[2] * d[0] + fix[6] * d[1] + fix[10] * d[2]; for (let k = 0; k < 3; k++) d[k] = lerp(d[k], e[k], w); if (st.hang) { const hw = st.hang * ss(.13, .26, go); d[0] *= 1 - hw; d[2] *= 1 - hw; d[1] = lerp(d[1], -h, hw); } if (grown) d[1] -= h * grown * t; const l = h / (Math.hypot(d[0], d[1], d[2]) || 1); d[0] *= l; d[1] *= l; d[2] *= l; }
        if (st.lay) { // combed flat: lose the part that stands off the scalp, lean the way the comb went
          const wx = p[0] - hc[0], wy = p[1] - hc[1], wz = p[2] - hc[2], r = Math.hypot(wx, wy, wz) || 1, y0 = (m[4] * wx + m[5] * wy + m[6] * wz) / r, wl = st.lay * ss(.001, .014, go) * ss(.1, .55, y0); X(...st.sweep, o, 0);
          const dn = (d[0] * wx + d[1] * wy + d[2] * wz) / r, on = (o[0] * wx + o[1] * wy + o[2] * wz) / r, w0 = [wx, wy, wz], cl = h * wl * (.75 + .5 * hash(ph)); for (let k = 0; k < 3; k++) d[k] += -w0[k] / r * dn * wl * .85 + (o[k] - w0[k] / r * on) * cl; const l = h / (Math.hypot(d[0], d[1], d[2]) || 1); d[0] *= l; d[1] *= l; d[2] *= l; }
        p[0] += d[0]; p[1] += d[1]; p[2] += d[2];
        if (!beard) { // never inside the skull; volume lifts the outer layers away from it
          const wx = p[0] - hc[0], wy = p[1] - hc[1], wz = p[2] - hc[2], lx = m[0] * wx + m[1] * wy + m[2] * wz, ly = m[4] * wx + m[5] * wy + m[6] * wz, lz = m[8] * wx + m[9] * wy + m[10] * wz, r = Math.hypot(lx, ly, lz); let rr = r;
          if (r < .2 * S) { const R0 = hair.R(lx, ly, lz, r); if (ly > -.05 * S && r < R0 + .0006) rr = R0 + .0006 + r1 * .001; if (j === 1 || go < .05) rr += (vol - 1) * h * .55 * (r > R0 ? 1 : .4); if (hat) { under = ss(brim - .022, brim + .004, ly); rr = lerp(rr, Math.min(rr, R0 + .0025), under); } buf[j * 4 + 3] = r - R0; } else buf[j * 4 + 3] = .04;
          if (rr !== r) { const k = rr / r; X(lx * k, ly * k, lz * k, o, 0); p[0] = hc[0] + o[0]; p[1] = hc[1] + o[1]; p[2] = hc[2] + o[2]; }
          for (const q1 of col) { const x1 = p[0] - q1[0], y1 = p[1] - q1[1], z1 = p[2] - q1[2], tt = sat((x1 * q1[3] + y1 * q1[4] + z1 * q1[5]) / (q1[3] * q1[3] + q1[4] * q1[4] + q1[5] * q1[5])), ex = x1 - q1[3] * tt, ey = y1 - q1[4] * tt, ez = z1 - q1[5] * tt, dd = Math.hypot(ex, ey, ez) || 1e-6, R1 = q1[6] + r2 * .008; if (dd < R1) { const k = R1 / dd - 1; p[0] += ex * k; p[1] += ey * k; p[2] += ez * k; } }
        } else buf[j * 4 + 3] = .012 * t;
      } else buf[3] = 0;
      px = ax; py = ay; pz = az; const b0 = j * 4; buf[b0] = p[0]; buf[b0 + 1] = p[1]; buf[b0 + 2] = p[2];
      if (wa && j) { const th = go * 6.283 / .07 + hash(ph + 3) * 6.283, am = wa * ss(.03, .14, go) * (1 - under), C = Math.cos(th) * am, Z = Math.sin(th) * am; X(C, 0, Z, o, 0); buf[b0] += o[0]; buf[b0 + 1] += o[1]; buf[b0 + 2] += o[2]; }
    }
    if (!beard) for (let t1 = 0; t1 < 2; t1++) { let a0 = buf[0], a1 = buf[1], a2 = buf[2]; for (let j = 1; j < K - 1; j++) { const b0 = j * 4, x0 = buf[b0], y0 = buf[b0 + 1], z0 = buf[b0 + 2]; buf[b0] = x0 * .5 + (a0 + buf[b0 + 4]) * .25; buf[b0 + 1] = y0 * .5 + (a1 + buf[b0 + 5]) * .25; buf[b0 + 2] = z0 * .5 + (a2 + buf[b0 + 6]) * .25; a0 = x0; a1 = y0; a2 = z0; } }
    for (let c1 = 0; c1 < pieces; c1++, N++) for (let j = 0; j < PTS; j++) {
      const u = pieces > 1 ? c1 * SEG + j : j / SEG * (K - 1), k0 = Math.min(K - 2, Math.floor(u)), fr = u - k0, q = (N * PTS + j) * 4, b0 = k0 * 4, t = u / (K - 1);
      out[q] = lerp(buf[b0], buf[b0 + 4], fr); out[q + 1] = lerp(buf[b0 + 1], buf[b0 + 5], fr); out[q + 2] = lerp(buf[b0 + 2], buf[b0 + 6], fr);
      const dep = lerp(buf[b0 + 3], buf[b0 + 7], fr); out[q + 3] = st.flat || len * lim < .02 ? lerp(.72, 1, ss(0, .02, dep)) : lerp(.3, 1, ss(-.002, st.deep || .03, dep)) * lerp(.8, 1, r2);
    }
  }
  return { N, pieces, hc };
}
