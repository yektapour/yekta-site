// What a human joint can do. Every joint is read as the movements an anatomist would name, in degrees,
// and kept inside the range a real body reaches: knees and elbows are hinges, hips and shoulders are balls
// whose reach depends on where the limb already is, wrists do not twist (the forearm does), ankles stop.
// "every" is a healthy adult, "dancer" a trained, very flexible one. The right side is solved as a mirrored left.
import * as THREE from '../assets/vendor/three.module.min.js';
const V = THREE.Vector3, Q = THREE.Quaternion, D = 180 / Math.PI, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const X = new V(1, 0, 0), Y = new V(0, 1, 0), Z = new V(0, 0, 1);
const mix = (t, ...p) => { if (t <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (t <= p[i][0]) { const a = p[i - 1], b = p[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return p.at(-1)[1]; };
const mirror = q => new Q(q.x, -q.y, -q.z, q.w);
const turn = (axis, deg) => new Q().setFromAxisAngle(axis, deg / D);
const swingOf = (x, ex, z, ez) => { const r = ex.clone().multiplyScalar(x / D).addScaledVector(ez, z / D), a = r.length(); return a < 1e-9 ? new Q() : new Q().setFromAxisAngle(r.multiplyScalar(1 / a), a); };
// q = swing * twist, twist being the turn about axis a
function split(q, a) {
  if (q.w < 0) q = new Q(-q.x, -q.y, -q.z, -q.w); const d = a.x * q.x + a.y * q.y + a.z * q.z, t = new Q(a.x * d, a.y * d, a.z * d, q.w); if (t.lengthSq() < 1e-10) t.identity(); else t.normalize();
  const s = q.clone().multiply(t.clone().invert()); if (s.w < 0) s.set(-s.x, -s.y, -s.z, -s.w); const n = Math.hypot(s.x, s.y, s.z), g = n < 1e-9 ? 2 : 2 * Math.atan2(n, s.w) / n;
  let tw = 2 * Math.atan2(t.x * a.x + t.y * a.y + t.z * a.z, t.w) * D; tw = ((tw + 540) % 360) - 180; return { v: new V(s.x * g * D, s.y * g * D, s.z * g * D), tw };
}
// [low, high] for a healthy adult, then for a dancer
const R = {
  waist: { every: [[-20, 48], [-22, 22], [-24, 24]], dancer: [[-62, 65], [-35, 35], [-44, 44]] },
  chest: { every: [[-20, 32], [-34, 34], [-20, 20]], dancer: [[-50, 45], [-45, 45], [-36, 36]] },
  neck: { every: [[-32, 34], [-38, 38], [-24, 24]], dancer: [[-45, 42], [-45, 45], [-30, 30]] },
  head: { every: [[-30, 24], [-46, 46], [-18, 18]], dancer: [[-40, 32], [-52, 52], [-24, 24]] },
  clavicle: { every: [[-8, 38], [-6, 6], [-18, 26]], dancer: [[-12, 45], [-10, 10], [-25, 32]] },
  hand: { every: [[-68, 76], [-4, 4], [-34, 20]], dancer: [[-85, 88], [-8, 8], [-42, 28]] },
  foot: { every: [[-50, 24], [-16, 30], [-16, 16]], dancer: [[-78, 36], [-22, 38], [-26, 26]] },
  toes: { every: [[-32, 62], [0, 0], [0, 0]], dancer: [[-45, 82], [0, 0], [0, 0]] },
  elbow: { every: [[0, 146], [-4, 162], [-3, 3]], dancer: [[-6, 152], [-10, 172], [-4, 4]] },
  knee: { every: [[0, 148], [-8, 8], [-2, 2]], dancer: [[-5, 160], [-12, 12], [-3, 3]] }
};
// the names the panel uses for each movement
const DIALS = { waist: ['Bend', 'Turn', 'Lean'], chest: ['Bend', 'Turn', 'Lean'], neck: ['Bend', 'Turn', 'Lean'], head: ['Nod', 'Turn', 'Tilt'], hand: ['Bend', null, 'Side to side'], foot: ['Point and flex', 'Roll', 'Turn'], toes: ['Curl and lift', null, null], elbow: ['Bend', 'Turn palm', null], knee: ['Bend', 'Turn', null], arm: ['Raise', 'Turn', 'Swing across'], thigh: ['Forward and back', 'Turn', 'Out and in'] };
export const kind = j => j.replace(/[LR]$/, '');
export const isRight = j => /^(clavicle|arm|elbow|hand|thigh|knee|foot|toes)R$/.test(j);

export class Limits {
  constructor(rig) {
    const P = n => rig.rest(n + '.L'), d = (a, b) => P(b).sub(P(a)).normalize(), ua = d('upperarm01', 'lowerarm01'), fa = d('lowerarm01', 'wrist'), th = d('upperleg01', 'lowerleg01'), sh = d('lowerleg01', 'foot'), { k, d: hd, n } = rig.handAxes('L');
    const hinge = (a1, a2, h) => { h.addScaledVector(a2, -h.dot(a2)).normalize(); return { ey: a2, ex: h, ez: h.clone().cross(a2).normalize(), e0: a1.angleTo(a2) * D, a1 }; };
    const el = hinge(ua, fa, ua.clone().cross(fa)), kn = hinge(th, sh, X.clone()); kn.e0 = Math.atan2(X.dot(th.clone().cross(sh)), th.dot(sh)) * D;
    // how far the palm is already turned over in the model's own pose
    const f = el.ex.clone().cross(fa), pn = n.clone().addScaledVector(fa, -n.dot(fa)).normalize(), p = Math.atan2(f.clone().cross(pn).dot(fa), f.dot(pn)) * D; el.p0 = Math.abs(p); el.ps = Math.sign(p) || 1;
    const cone = (ex, ey, ez) => { const o = e => e.clone().addScaledVector(ey, -e.dot(ey)).normalize(); return { ex: o(ex), ey, ez: o(ez) }; }, sp = cone(X, Y, Z), fw = d('foot', 'toe2-1'); fw.y = 0; fw.normalize(); const hx = hd.clone().cross(n).normalize();
    this.f = { waist: sp, chest: sp, neck: sp, head: sp, clavicle: cone(Z, d('clavicle', 'upperarm01'), Y.clone().negate()), hand: cone(hx, hd, hd.clone().cross(k.clone().negate()).normalize()), foot: cone(X.clone().negate(), fw.clone().negate(), Y), toes: cone(X.clone().negate(), Z, Y), elbow: el, knee: kn };
    this.ua = ua; this.th = th;
  }
  // degrees: [main bend, turn about its own length, sideways]
  read(j, q, clav) {
    const k = kind(j); if (isRight(j)) { q = mirror(q); clav = clav && mirror(clav); }
    if (k === 'arm' || k === 'thigh') { const a = k === 'arm' ? this.ua : this.th, T = k === 'arm' && clav ? clav.clone().multiply(q) : q, d = a.clone().applyQuaternion(T), tw = -split(T, a).tw; return k === 'arm' ? [Math.acos(clamp(-d.y, -1, 1)) * D, tw, Math.atan2(d.z, d.x) * D] : [Math.atan2(d.z, -d.y) * D, tw, Math.asin(clamp(d.x, -1, 1)) * D]; }
    const f = this.f[k], { v, tw } = split(q, f.ey); return [v.dot(f.ex) + (f.e0 || 0), f.ps ? f.p0 + f.ps * tw : tw, v.dot(f.ez)];
  }
  build(j, c, clav) {
    const k = kind(j), r = isRight(j); let q; if (r) clav = clav && mirror(clav);
    if (k === 'arm' || k === 'thigh') { const a = k === 'arm' ? this.ua : this.th, A = c[0] / D, B = c[2] / D, d = k === 'arm' ? new V(Math.sin(A) * Math.cos(B), -Math.cos(A), Math.sin(A) * Math.sin(B)) : new V(Math.sin(B), -Math.cos(B) * Math.cos(A), Math.cos(B) * Math.sin(A)); q = new Q().setFromUnitVectors(a, d.normalize()).multiply(turn(a, -c[1])); if (k === 'arm' && clav) q.premultiply(clav.clone().invert()); }
    else { const f = this.f[k]; q = swingOf(c[0] - (f.e0 || 0), f.ex, c[2], f.ez).multiply(turn(f.ey, f.ps ? (c[1] - f.p0) * f.ps : c[1])); }
    return r ? mirror(q) : q;
  }
  // how far each movement may go from here: [[low, high] bend, turn, side]
  range(k, c, flex) {
    const w = flex === 'dancer';
    if (k === 'thigh') { const up = clamp(c[0] / 90, 0, 1); return w ? [[-95, 155], [-60, 90], [-42, 92]] : [[-22, 122], [-40, 48 + 10 * up], [-26 - 12 * up, 46 + 18 * up]]; }
    if (k === 'arm') { const y = -Math.cos(c[0] / D), b = Math.cos(c[2] / D), behind = Math.sin(c[2] / D) < 0; return [[0, 180], w ? [-115, mix(y, [-1, 95], [0, 120], [1, 145])] : [behind && y < 0 ? -98 : mix(y, [-1, -85], [0, -78], [1, -50]), mix(y, [-1, 70], [0, 98], [1, 125])], [-180, 180]]; }
    return R[k][w ? 'dancer' : 'every'];
  }
  // where the upper arm may point: never through the back, only so far across the chest
  aimArm(d, w, s) {
    for (let i = 0; i < 8; i++) {
      const back = -Math.sin(mix(d.y, [-.5, w ? 78 : 56], [0, w ? 52 : 34], [1, w ? 38 : 16]) / D) - (s?.[0] || 0), inn = -Math.sin((d.z < 0 ? (w ? 38 : 24) : mix(d.y, [-1, w ? 45 : 34], [0, w ? 60 : 46], [1, w ? 45 : 24])) / D) - (s?.[1] || 0), lowZ = d.z < back, lowX = d.x < inn; if (!lowZ && !lowX) break;
      if (lowZ) { const h = Math.hypot(d.x, d.y) || 1, k = Math.sqrt(Math.max(0, 1 - back * back)) / h; d.set(d.x * k, d.y * k, back); }
      if (d.x < inn) { const h = Math.hypot(d.y, d.z) || 1, k = Math.sqrt(Math.max(0, 1 - inn * inn)) / h; d.set(inn, d.y * k, d.z * k); if (d.z < back) d.set(inn, (d.y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, 1 - inn * inn - back * back)), back); }
    }
    return d;
  }
  // slack: a pose that already sits past the range may stay, but never goes further
  slack(j, q, flex, clav) {
    const k = kind(j); if (!R[k] && k !== 'arm' && k !== 'thigh') return null; const c = this.read(j, q, clav), r = this.range(k, c, flex), o = c.map((x, i) => [Math.max(0, r[i][0] - x), Math.max(0, x - r[i][1])]);
    if (k === 'arm') { const A = c[0] / D, B = c[2] / D, d = new V(Math.sin(A) * Math.cos(B), -Math.cos(A), Math.sin(A) * Math.sin(B)), e = this.aimArm(d.clone(), flex === 'dancer'); o.dir = [Math.max(0, e.z - d.z), Math.max(0, e.x - d.x)]; } else o.k = this.oval(k, c, r); return o;
  }
  oval(k, c, r) { return /^(waist|chest|neck|head|hand|foot|clavicle)$/.test(k) ? Math.hypot(...[0, 2].map(i => c[i] / (c[i] < 0 ? -r[i][0] : r[i][1]))) : 0; }
  clampC(j, c, flex, s) {
    const k = kind(j); c = [...c]; if (k === 'arm') { const A = c[0] / D, B = c[2] / D, d = this.aimArm(new V(Math.sin(A) * Math.cos(B), -Math.cos(A), Math.sin(A) * Math.sin(B)), flex === 'dancer', s?.dir); c[0] = Math.acos(clamp(-d.y, -1, 1)) * D; if (Math.hypot(d.x, d.z) > 1e-4) c[2] = Math.atan2(d.z, d.x) * D; }
    const r = this.range(k, c, flex), n = this.oval(k, c, r), m = Math.max(1, s?.k || 0); if (n > m) { c[0] *= m / n; c[2] *= m / n; }
    return c.map((x, i) => clamp(x, r[i][0] - (s?.[i]?.[0] || 0), r[i][1] + (s?.[i]?.[1] || 0)));
  }
  clamp(j, q, flex, s, clav) { const k = kind(j); if (k === 'pelvis') return q; const c = this.read(j, q, clav), e = this.clampC(j, c, flex, s); return e.some((x, i) => Math.abs(x - c[i]) > .01) ? this.build(j, e, clav) : q; }
  // A forearm or shin that points off its hinge: the upper bone turns to bring the hinge under it, as it does in life.
  align(j2, q1, q2) {
    const f = this.f[kind(j2)], r = isRight(j2); if (r) { q1 = mirror(q1); q2 = mirror(q2); } const a = f.a1, w = f.ey.clone().applyQuaternion(q2), n = a.clone().cross(w), sn = n.length(), h = f.ex.clone().addScaledVector(a, -f.ex.dot(a)).normalize(), t = clamp((Math.asin(clamp(sn, 0, 1)) * D - 6) / 14, 0, 1);
    if (a.dot(w) < -.2 || t > 0) { n.normalize(); let g = Math.atan2(h.clone().cross(n).dot(a), h.dot(n)); const T = turn(a, g * D * (a.dot(w) < 0 ? 1 : t * t * (3 - 2 * t))); q1 = q1.clone().multiply(T); q2 = T.invert().multiply(q2); }
    return r ? [mirror(q1), mirror(q2)] : [q1, q2];
  }
  dials(j) { return DIALS[kind(j)]; }
}

// ---- fingers ----
// Measured from the model's own softly curled hand: knuckles bend about 90 and lift 25 past flat,
// the middle joint only straightens, the last joint follows it at two thirds.
const SPREAD = [0, 20, 8, 13, 25];
export function fingerBend(i, H) { // degrees for finger 2..5
  const c = clamp(H.c[i - 1], -.2, 1), k = clamp((c < 0 ? c * 230 : c * 80) + (H.m?.[i - 1] || 0), -46, 82), m = SPREAD[i - 1];
  return { b: [k, c < 0 ? c * 60 : c * 100, c < 0 ? c * 30 : c * 66], s: clamp((i - 3) * H.s * 11 + (H.a?.[i - 1] || 0), -m, m) * (1 - clamp(k / 82, 0, 1)) };
}
export const thumbBend = H => { const c = clamp(H.c[0], -.2, 1); return { b: [Math.max(-4, c * 18), clamp(c * 46 + (H.m?.[0] || 0), -5, 55), clamp(c * 66, -14, 75)], t: clamp(H.t, -.5, 1.2) * 34, s: clamp(H.a?.[0] || 0, -12, 26) }; };
