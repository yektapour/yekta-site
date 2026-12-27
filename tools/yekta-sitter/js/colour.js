// The colours a lamp makes. The same light model as the picture, worked out on paper for one clean form,
// so every family of the light can be named: highlight, light, halftone, terminator, core shadow and the rest.
import * as THREE from '../assets/vendor/three.module.min.js';
import { kelvin } from './render.js';

const V = THREE.Vector3, C = THREE.Color, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const NAMES = ['Highlight', 'Light', 'Halftone', 'Terminator', 'Core shadow', 'Reflected light', 'Contact shadow', 'Cast shadow'];

export const enc = x => x <= .0031308 ? x * 12.92 : 1.055 * x ** (1 / 2.4) - .055, dec = x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
export const hex = c => '#' + c.map(v => Math.round(clamp(v / 255) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
export const unhex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const value = c => { const y = .2126 * dec(c[0] / 255) + .7152 * dec(c[1] / 255) + .0722 * dec(c[2] / 255); return y > .008856 ? 116 * Math.cbrt(y) - 16 : y * 903.3; };
export function hsb([r, g, b]) { const M = Math.max(r, g, b), d = M - Math.min(r, g, b); let h = 0; if (d) h = 60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4); return [Math.round(h) % 360, M ? Math.round(d / M * 100) : 0, Math.round(M / 2.55)]; }
export const temper = ([r, g, b]) => { const t = (r - b) * .85 + (r - g) * .15; return t > 24 ? 'warm' : t < -6 ? 'cool' : 'neutral'; };

// the picture's own tone curve
export function develop(lin, look) {
  let c = lin.map(v => Math.max(0, v)); const y = .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  if (look.tintAmt > 0) { const t = new C(look.tint), ty = Math.max(.02, .2126 * t.r + .7152 * t.g + .0722 * t.b), k = look.tintAmt * (1 - clamp(y / .22) ** .8); c = c.map((v, i) => v + (y * Math.min(3, [t.r, t.g, t.b][i] / ty) - v) * k); }
  c = c.map(v => v * look.exposure); const s = .72, p = Math.max(...c); if (p > s) { const d = 1 - s, np = 1 - d * d / (p + d - s), g = 1 - 1 / (.15 * (p - np) + 1); c = c.map(v => { v *= np / p; return v + (np - v) * g; }); }
  let e = c.map(v => clamp((enc(clamp(v)) - .5) * look.contrast + .5)); const g = e[0] * .3 + e[1] * .59 + e[2] * .11; e = e.map(v => clamp(g + (v - g) * look.saturation)); return e.map(v => v * 255);
}

export class Paint {
  // L: the light state, m: { base: linear rgb, gloss, metal, depth }, cam: camera quaternion
  constructor(L, m, look, camQ) {
    this.look = look; this.m = m; this.lamps = [];
    for (const k of ['key', 'fill', 'rim']) { const l = L[k]; if (!l.on || l.power <= 0) continue; const a = l.az / 57.2958, e = l.el / 57.2958, c = l.tint ? new C(l.tint) : kelvin(l.kelvin); this.lamps.push({ k, d: new V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), c: [c.r, c.g, c.b].map(v => v * l.power) }); }
    const s = new C(L.sky), g = new C(L.ground); this.sky = [s.r, s.g, s.b].map(v => v * L.ambient); this.gr = [g.r, g.g, g.b].map(v => v * L.ambient);
    this.view = new V(0, 0, 1).applyQuaternion(camQ); this.right = new V(1, 0, 0).applyQuaternion(camQ); this.up = new V(0, 1, 0).applyQuaternion(camQ);
    const lum = l => l.c[0] * .2126 + l.c[1] * .7152 + l.c[2] * .0722; this.main = [...this.lamps].sort((a, b) => lum(b) - lum(a))[0];
    this.L = this.main ? this.main.d : new V(0, 1, 0); const r = clamp(.62 - m.gloss * .5, .1, 1); this.al = r * r; this.H = new V();
  }
  // n: surface direction, lit: how much of the main lamp arrives, ao: how open the place is
  shade(n, lit = 1, ao = 1) {
    const { m, al } = this, o = [0, 0, 0], F0 = m.base.map(v => .03 * m.spec * (1 - m.metal) + v * m.metal), alb = m.base.map(v => v * (1 - m.metal)), nv = Math.max(.05, n.dot(this.view)), cel = m.cel;
    for (const l of this.lamps) {
      const nl = n.dot(l.d), s = l === this.main ? lit : nl > 0 ? 1 : 0; if (!s) continue; const H = this.H.copy(l.d).add(this.view).normalize(), nh = Math.max(0, n.dot(H)), D = al * al / (3.1416 * (nh * nh * (al * al - 1) + 1) ** 2), g = cel > 1 ? 0 : D * .25 * clamp(nl * 4) * 3.1416;
      for (let i = 0; i < 3; i++) { const w = [.17, .095, .07][i] * (1 - m.metal) * m.depth * 1.35; let d = clamp((nl + w) / (1 + w)); if (cel > 1) d = Math.min(1, Math.floor(d * cel + .5) / cel); const x = (nl - .02) / .20; o[i] += s * l.c[i] * (alb[i] * (d + Math.exp(-x * x) * m.depth * [.12, .022, .012][i] * (nl > -.2 ? 1 : 0)) + F0[i] * g); }
    }
    const t = n.y * .5 + .5; for (let i = 0; i < 3; i++) { let a = this.gr[i] + (this.sky[i] - this.gr[i]) * t; if (m.metal) { const ry = 2 * nv * n.y - this.view.y, k = clamp((ry + .05) * 9); a += (this.gr[i] * .3 + (this.sky[i] * (ry > .3 && ry < .8 ? 3 : 1.6) - this.gr[i] * .3) * k - a) * m.metal; } o[i] += a * ao * (alb[i] + F0[i] * (m.metal ? 1.3 : .5)); } return develop(o, this.look);
  }
  families() {
    const { L, view } = this; let b = view.clone().addScaledVector(L, -view.dot(L)); if (b.lengthSq() < 1e-4) b = this.up.clone().addScaledVector(L, -this.up.dot(L)); b.normalize();
    const rim = this.lamps.find(l => l.k === 'rim' && l !== this.main); const on = c => L.clone().multiplyScalar(c).addScaledVector(b, Math.sqrt(1 - c * c)), H = L.clone().add(view).normalize(), under = L.clone().multiplyScalar(-.45).addScaledVector(b, .3).add(new V(0, -.8, 0)).normalize();
    const o = [this.shade(H), this.shade(L.clone().multiplyScalar(.82).addScaledVector(L.clone().cross(b), .572)), this.shade(on(.4)), this.shade(on(.06)), this.shade(on(-.3), 0, .62), this.shade(under, 0, .95), this.shade(on(-.5), 0, .22), this.shade(on(.75), 0, .6)].map((c, i) => ({ name: NAMES[i], c }));
    if (rim) { const e = rim.d.clone().addScaledVector(view, -rim.d.dot(view)); if (e.lengthSq() > 1e-4) o.push({ name: 'Rim light', c: this.shade(e.normalize().addScaledVector(view, .12).normalize(), e.dot(this.L) > 0 ? 1 : 0) }); }
    return o;
  }
  ramp(n = 13) { // straight across the form, from the lamp to the far side
    const a = this.right.clone().multiplyScalar(this.L.dot(this.right)).addScaledVector(this.up, this.L.dot(this.up)); a.lengthSq() < .003 ? a.copy(this.right).negate().add(this.up).normalize() : a.normalize();
    return Array.from({ length: n }, (_, i) => { const t = .97 - 1.94 * i / (n - 1), q = a.clone().multiplyScalar(t).addScaledVector(this.view, Math.sqrt(1 - t * t)); return this.shade(q, q.dot(this.L) > -.02 ? 1 : 0, .8); });
  }
  // the name of a place, from which way it faces and whether the lamp reaches it
  name(n, lit, shine) { const nl = n.dot(this.L); if (!this.main) return n.y > .3 ? 'Light' : n.y > -.3 ? 'Halftone' : 'Shadow'; if (lit && shine) return 'Highlight'; if (nl > .1) return lit ? nl > .52 ? 'Light' : nl > .22 ? 'Halftone' : 'Terminator' : 'Cast shadow'; if (nl > -.12) return 'Terminator'; return n.y < -.35 ? 'Reflected light' : 'Core shadow'; }
}

// where a ray from the eye meets the posed body, which way it faces there, and whether the main lamp sees it
export function probe(fig, ray, lamp) {
  const g = fig.body.geometry, P = g.attributes.position.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array, X = g.index.array, n = g.index.count, q = new Float32Array(P.length), M = fig.bones.map((b, i) => new THREE.Matrix4().multiplyMatrices(b.matrixWorld, fig.skeleton.boneInverses[i]).elements);
  for (let i = 0, o = 0; o < P.length; i += 4, o += 3) { const x = P[o], y = P[o + 1], z = P[o + 2]; for (let k = 0; k < 4; k++) { const w = W[i + k]; if (!w) continue; const m = M[I[i + k]]; q[o] += w * (m[0] * x + m[4] * y + m[8] * z + m[12]); q[o + 1] += w * (m[1] * x + m[5] * y + m[9] * z + m[13]); q[o + 2] += w * (m[2] * x + m[6] * y + m[10] * z + m[14]); } }
  const cast = (o, d, any) => { let best = 1e9, f = -1; for (let t = 0; t < n; t += 3) { const a = X[t] * 3, b = X[t + 1] * 3, c = X[t + 2] * 3, ax = q[a], ay = q[a + 1], az = q[a + 2], ux = q[b] - ax, uy = q[b + 1] - ay, uz = q[b + 2] - az, vx = q[c] - ax, vy = q[c + 1] - ay, vz = q[c + 2] - az, px = d.y * vz - d.z * vy, py = d.z * vx - d.x * vz, pz = d.x * vy - d.y * vx, det = ux * px + uy * py + uz * pz; if (Math.abs(det) < 1e-14) continue; const s = 1 / det, tx = o.x - ax, ty = o.y - ay, tz = o.z - az, u = (tx * px + ty * py + tz * pz) * s; if (u < 0 || u > 1) continue; const qx = ty * uz - tz * uy, qy = tz * ux - tx * uz, qz = tx * uy - ty * ux, w = (d.x * qx + d.y * qy + d.z * qz) * s; if (w < 0 || u + w > 1) continue; const h = (vx * qx + vy * qy + vz * qz) * s; if (h > 1e-4 && h < best) { best = h; f = t; if (any) return 1; } } return f < 0 ? null : { t: best, f }; };
  const h = cast(ray.origin, ray.direction); if (!h) return null; const v = i => new V(q[X[h.f + i] * 3], q[X[h.f + i] * 3 + 1], q[X[h.f + i] * 3 + 2]), a = v(0), N = v(1).sub(a).cross(v(2).sub(a)).normalize(); if (N.dot(ray.direction) > 0) N.negate();
  const p = ray.origin.clone().addScaledVector(ray.direction, h.t).addScaledVector(N, .006); return { n: N, p, lit: !lamp || !cast(p, lamp, true) };
}
