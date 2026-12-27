// Bodies do not pass through themselves. Each bone carries a few spheres fitted to the flesh around it;
// a move that would push two parts into each other stops where they touch.
import * as THREE from '../assets/vendor/three.module.min.js';
const V = THREE.Vector3, _q = new THREE.Quaternion();
const COUNT = n => /^finger/.test(n) ? 1 : /^(root|spine)/.test(n) ? 5 : n === 'head' ? 6 : /^(upperleg|lowerleg)/.test(n) ? 3 : /^(upperarm|lowerarm|wrist|foot)/.test(n) ? 2 : /^neck02|^clavicle|^toe[13]/.test(n) ? 1 : 0;
export class Collider {
  constructor(fig) {
    const D = fig.data, F = fig.fine, own = D.bones.map(() => []); this.f = fig;
    for (let i = 0; i < D.nf; i += 2) { let b = 0, s = 0; for (let j = 0; j < 4; j++) { const w = D.a.skW[i * 4 + j]; s += w; if (w > D.a.skW[i * 4 + b]) b = j; } if (D.a.skW[i * 4 + b] < s * .5) continue; own[D.a.skI[i * 4 + b]].push(i); }
    // small face and chest bones count as the part they sit on
    const fold = (from, to) => D.bones.forEach((b, i) => { if (from.test(b.name) && b.name !== to) { own[D.index[to]].push(...own[i]); own[i] = []; } }); fold(/^(jaw|eye|special|oris|levator|orbicularis|risorius|temporalis|tongue)/, 'head'); fold(/^breast/, 'spine02'); fold(/^pelvis/, 'root'); fold(/^neck/, 'neck02');
    this.s = []; D.bones.forEach((b, j) => {
      const l = own[j], n = Math.min(COUNT(b.name), Math.floor(l.length / 10)); if (!n) return; const P = l.map(i => new V(F[i * 3], F[i * 3 + 1], F[i * 3 + 2]).sub(fig.heads[j])), C = [P[0]];
      while (C.length < n) { let q = P[0], bd = -1; for (const p of P) { const d = Math.min(...C.map(c => c.distanceToSquared(p))); if (d > bd) { bd = d; q = p; } } C.push(q); } let G; for (let t = 0; t < 7; t++) { G = C.map(() => []); for (const p of P) { let a = 0, bd = 9; C.forEach((c, i) => { const d = c.distanceToSquared(p); if (d < bd) { bd = d; a = i; } }); G[a].push(p); } G.forEach((g, i) => { if (g.length) { C[i] = g.reduce((s, p) => s.add(p), new V()).multiplyScalar(1 / g.length); } }); }
      const ax = fig.tails[j].clone().sub(fig.heads[j]), L = Math.max(1e-8, ax.lengthSq()), on = p => ax.clone().multiplyScalar(Math.min(1.1, Math.max(-.1, p.dot(ax) / L)));
      C.forEach((c, i) => { if (G[i].length < 5) return; const a = on(c), d = G[i].map(p => p.distanceTo(on(p))).sort((x, y) => x - y)[Math.floor(G[i].length / 2)], off = c.distanceTo(a), mid = off < d * .4; this.s.push({ j, b: b.name, p: mid ? a : a.clone().addScaledVector(c.clone().sub(a).normalize(), d * .42), r: d * (mid ? .9 : .56), w: new V() }); });
    });
    const limb = n => n.replace(/^(upperarm|lowerarm|wrist|finger\d|clavicle).*\.(.)$/, 'arm$2').replace(/^(upperleg|lowerleg|foot|toe\d).*\.(.)$/, 'leg$2').replace(/^(root|spine|neck|head).*/, 'trunk'), up = i => D.bones[i].parent, close = (a, b) => { for (let x = a, k = 0; x >= 0 && k < 4; x = up(x), k++) if (x === b) return true; for (let x = b, k = 0; x >= 0 && k < 4; x = up(x), k++) if (x === a) return true; return false; };
    this.pairs = []; for (let a = 0; a < this.s.length; a++) for (let b = a + 1; b < this.s.length; b++) { const A = this.s[a], B = this.s[b], la = limb(A.b), lb = limb(B.b); if (A.j === B.j || close(A.j, B.j) || la === lb && (la === 'trunk' || /^(wrist|finger)/.test(A.b) && /^(wrist|finger)/.test(B.b) || la[0] === 'l' && !(/^(upperleg)/.test(A.b) && /^(lowerleg02|foot)/.test(B.b)))) continue; if (/^(upperarm01|clavicle)/.test(A.b + B.b) && (la === 'trunk' || lb === 'trunk') || /^upperarm01|^clavicle/.test(B.b) && la === 'trunk' || /^upperleg01/.test(B.b) && la === 'trunk' || /^upperleg01/.test(A.b) && lb === 'trunk' || /^upperleg01/.test(A.b) && /^upperleg01/.test(B.b)) continue; this.pairs.push([A, B, 0]); }
  }
  // how deep the parts sit in each other, summed over every touching pair
  depth() { const f = this.f; for (const s of this.s) s.w.copy(s.p).applyMatrix4(f.bones[s.j].matrixWorld); let t = 0; for (const [a, b] of this.pairs) { const r = a.r + b.r, d2 = a.w.distanceToSquared(b.w); if (d2 < r * r) { const p = r - Math.sqrt(d2) - .006; if (p > 0) t += p; } } return t; }
}
export function mixPose(a, b, t) { const q = {}, I = [0, 0, 0, 1], A = new THREE.Quaternion(); for (const n of new Set([...Object.keys(a.q), ...Object.keys(b.q)])) { A.set(...(a.q[n] || I)).slerp(_q.set(...(b.q[n] || I)), t); q[n] = [A.x, A.y, A.z, A.w]; } return { q, p: a.p.map((v, i) => v + (b.p[i] - v) * t) }; }
