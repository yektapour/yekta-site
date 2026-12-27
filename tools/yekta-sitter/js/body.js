// Parametric human: morphing cage -> Catmull-Clark surface -> skinned mesh.
// Everything is linear in the cage, so any slider rebuilds the full figure in a few milliseconds.
import * as THREE from '../assets/vendor/three.module.min.js';
import { Cloth, isCloth } from './cloth.js';
import { skinMaterial, eyeMaterial, clothMaterial, cardMaterial, teethMaterial } from './materials.js';

const TYPES = { int8: Int8Array, uint8: Uint8Array, int16: Int16Array, uint16: Uint16Array, uint32: Uint32Array, float32: Float32Array };

export const traffic = { n: 0 }; // files on their way; the renderer yields to them on slow machines
export async function loadBin(url, onProgress) { traffic.n++; try { return await readBin(url, onProgress); } finally { traffic.n--; } }
async function readBin(url, onProgress) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  let blob; if (!onProgress) blob = await res.blob(); else { const chunks = []; let got = 0; const reader = res.body.getReader();
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; onProgress?.(got); }
  blob = new Blob(chunks); }
  const sig = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
  if (sig[0] === 0x1f && sig[1] === 0x8b) blob = await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
  const buf = await blob.arrayBuffer();
  const hl = new DataView(buf).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
  const o = 4 + hl, arr = {};
  for (const k in head.arrays) { const [off, n, t] = head.arrays[k]; arr[k] = new TYPES[t](buf, o + off, n); }
  return { head, arr };
}

const texLoader = new THREE.TextureLoader();
const texCache = new Map();
export function tex(url, srgb = true) {
  if (!texCache.has(url)) texCache.set(url, texLoader.loadAsync(url).then(t => {
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }));
  return texCache.get(url);
}

export const DEFAULT_SHAPE = {
  gender: 0, age: 0.05, muscle: 0.44, weight: 0.44, height: 0.5, proportion: 0.7, african: 0.33, asian: 0.33, caucasian: 0.34, d: {}
};
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export class BodyData {
  static async load(base, onProgress) {
    const b = new BodyData(); b.base = base;
    const { head, arr } = await loadBin(base + 'data/body.bin', onProgress);
    Object.assign(b, head); b.a = arr;
    b.index = Object.fromEntries(head.bones.map((x, i) => [x.name, i]));
    // quads -> triangles, with per-face plane id kept
    const q = arr.quads, nq = q.length / 4, idx = new Uint32Array(nq * 6);
    for (let i = 0; i < nq; i++) { const o = i * 4, p = i * 6; idx[p] = q[o]; idx[p + 1] = q[o + 1]; idx[p + 2] = q[o + 2]; idx[p + 3] = q[o]; idx[p + 4] = q[o + 2]; idx[p + 5] = q[o + 3]; }
    b.tri = idx; b.nq = nq;
    // decode static render attributes
    const nr = b.nr, rv = arr.rv;
    b.uv = new Float32Array(nr * 2); for (let i = 0; i < nr * 2; i++) b.uv[i] = arr.ruv[i] / 65535;
    b.rest = new Float32Array(nr * 3); b.skI = new Uint16Array(nr * 4); b.skW = new Float32Array(nr * 4);
    for (let i = 0; i < nr; i++) {
      const v = rv[i]; let s = 0;
      for (let k = 0; k < 3; k++) b.rest[i * 3 + k] = arr.restMask[v * 3 + k] / 30000;
      for (let k = 0; k < 4; k++) { b.skI[i * 4 + k] = arr.skI[v * 4 + k]; s += arr.skW[v * 4 + k]; }
      for (let k = 0; k < 4; k++) b.skW[i * 4 + k] = arr.skW[v * 4 + k] / s;
    }
    return b;
  }
  neckline() { // signed distance to the neckline, relaxed over the mesh so the edge runs clean across uneven faces
    const n = this.nf, R = this.a.restMask, q = this.a.quads, rv = this.a.rv, w = new Float32Array(n), S = new Float32Array(n), c = new Uint8Array(n), l = [];
    for (let i = 0; i < n; i++) w[i] = clamp(wearDistance(R[i * 3] / 30000, R[i * 3 + 1] / 30000, R[i * 3 + 2] / 30000, true), -.05, .05);
    for (let i = 0; i < q.length; i += 4) { const f = [0, 1, 2, 3].map(j => rv[q[i + j]]), y = R[f[0] * 3 + 1] / 30000, x = Math.abs(R[f[0] * 3]) / 30000; if (y > .40 && y < .68 && x < .17) { l.push(...f); f.forEach(v => c[v]++); } }
    const u = [...new Set(l)].filter(v => c[v] >= 4);
    for (let t = 0; t < 45; t++) { S.fill(0); for (let i = 0; i < l.length; i += 4) { const m = (w[l[i]] + w[l[i + 1]] + w[l[i + 2]] + w[l[i + 3]]) / 4; for (let j = 0; j < 4; j++) S[l[i + j]] += m; } for (const v of u) w[v] = S[v] / c[v]; }
    this.neckW = w; const out = new Float32Array(this.nr); for (let i = 0; i < this.nr; i++) out[i] = w[rv[i]]; return out;
  }
  add(out, key, w) {
    const t = this.targets[key]; if (!t || Math.abs(w) < 1e-4) return;
    const d = this.a['t:' + key], ix = this.a['i:' + key], s = t.s * w;
    if (ix) { const n = ix.length; for (let i = 0; i < n; i++) { const o = ix[i] * 3; out[o] += d[i] * s; out[o + 1] += d[n + i] * s; out[o + 2] += d[2 * n + i] * s; } }
    else { const n = this.nv; for (let i = 0, o = 0; i < n; i++, o += 3) { out[o] += d[i] * s; out[o + 1] += d[n + i] * s; out[o + 2] += d[2 * n + i] * s; } }
  }
  cage(shape) {
    const out = new Float32Array(this.nv * 3), b = this.a.base;
    for (let i = 0; i < out.length; i++) out[i] = b[i] / 32000;
    const g = clamp(shape.gender), a = clamp(shape.age), tri = x => x < .5 ? { min: 1 - 2 * x, average: 2 * x, max: 0 } : { min: 0, average: 2 - 2 * x, max: 2 * x - 1 };
    const M = tri(clamp(shape.muscle)), W = tri(clamp(shape.weight)), G = { female: 1 - g, male: g }, A = { young: 1 - a, old: a };
    const rs = (shape.african + shape.asian + shape.caucasian) || 1, R = { african: shape.african / rs, asian: shape.asian / rs, caucasian: shape.caucasian / rs };
    for (const gg in G) {
      for (const aa in A) {
        for (const m in M) for (const w in W) this.add(out, `u/${gg}/${aa}/${m}/${w}`, G[gg] * A[aa] * M[m] * W[w]);
        for (const r in R) this.add(out, `r/${r}/${gg}/${aa}`, R[r] * G[gg] * A[aa]);
      }
      const h = (shape.height - .5) * 2, p = (shape.proportion - .5) * 2;
      this.add(out, `h/${gg}/${h < 0 ? 'min' : 'max'}`, G[gg] * Math.abs(h));
      this.add(out, `p/${gg}/${p < 0 ? 'uncommon' : 'ideal'}`, G[gg] * Math.abs(p));
    }
    for (const k in shape.d) { const v = shape.d[k]; this.add(out, `d/${k}/${v < 0 ? '-' : '+'}`, Math.abs(v)); }
    this.add(out, 's/scan', shape.scan ?? .75); if (shape.v) shape.v.forEach((w, i) => this.add(out, 's/v' + i, w));
    return out;
  }
  subdivide(cage, out) {
    const { subN, subI, subW } = this.a; let p = 0;
    for (let i = 0; i < this.nf; i++) {
      let x = 0, y = 0, z = 0;
      for (let e = p + subN[i]; p < e; p++) { const o = subI[p] * 3, w = subW[p]; x += cage[o] * w; y += cage[o + 1] * w; z += cage[o + 2] * w; }
      out[i * 3] = x / 65535; out[i * 3 + 1] = y / 65535; out[i * 3 + 2] = z / 65535;
    }
  }
  normals(pos, out) {
    const { quads, rv } = this.a; out.fill(0);
    for (let i = 0; i < quads.length; i += 4) {
      const a = rv[quads[i]] * 3, b = rv[quads[i + 1]] * 3, c = rv[quads[i + 2]] * 3, d = rv[quads[i + 3]] * 3;
      const ux = pos[c] - pos[a], uy = pos[c + 1] - pos[a + 1], uz = pos[c + 2] - pos[a + 2], vx = pos[d] - pos[b], vy = pos[d + 1] - pos[b + 1], vz = pos[d + 2] - pos[b + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      out[a] += x; out[a + 1] += y; out[a + 2] += z; out[b] += x; out[b + 1] += y; out[b + 2] += z; out[c] += x; out[c + 1] += y; out[c + 2] += z; out[d] += x; out[d + 1] += y; out[d + 2] += z;
    }
    for (let i = 0; i < out.length; i += 3) { const l = 1 / (Math.hypot(out[i], out[i + 1], out[i + 2]) || 1); out[i] *= l; out[i + 1] *= l; out[i + 2] *= l; }
  }
}

// Fitted studio wear, described on the neutral figure so its edges stay crisp on every body.
// Returns a signed distance: > 0 inside the garment.
export function wearDistance(x, y, z, top) {
  const ax = Math.abs(x);
  const legs = Math.min(y - (-.175 - .06 * ax), .098 - y); // shorts
  let d = ax < .26 ? legs : -1;
  if (top) {
    const f = clamp((z + .07) / .10), neck = Math.hypot(ax / .098, Math.min(y - .575, 0) / lerp(.07, .13, f)) - 1; // scooped neckline
    const arm = Math.hypot((ax - .232) / .085, (y - .465) / .125) - 1;                                 // armhole
    const t = Math.min(y - .238, .62 - y, neck * .08, arm * .08, .2 - ax);
    d = Math.max(d, t);
  }
  return d;
}

export class Figure {
  constructor(data) {
    this.data = data; this.group = new THREE.Group(); this.group.name = 'figure';
    this.shape = structuredClone(DEFAULT_SHAPE); this.face = {}; this.gaze = { x: 0, y: 0 };
    this.look = { skin: 'auto', tone: 0.5, definition: .4, eye: '#5b4230', pupil: .38, brow: 1, outfit: 'studio', shoes: '', hat: '', cloth: '#6b6660', bare: false };
    this.parts = {}; this.partData = {};
    const d = data;
    this.fine = new Float32Array(d.nf * 3); this.fineN = new Float32Array(d.nf * 3);
    // skeleton: rest axes are world aligned, so every rotation reads in plain anatomical directions
    this.bones = d.bones.map(b => { const o = new THREE.Bone(); o.name = b.name; return o; });
    d.bones.forEach((b, i) => { if (b.parent >= 0) this.bones[b.parent].add(this.bones[i]); });
    this.root = this.bones[d.index.root]; this.group.add(this.root);
    this.bone = Object.fromEntries(d.bones.map((b, i) => [b.name, this.bones[i]]));
    this.heads = d.bones.map(() => new THREE.Vector3()); this.tails = d.bones.map(() => new THREE.Vector3());
    this.skeleton = new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4()));
    // body surface
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(d.nr * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(d.nr * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(d.uv, 2));
    g.setAttribute('aRest', new THREE.BufferAttribute(d.rest, 3)); g.setAttribute('aHair', new THREE.BufferAttribute(new Float32Array(d.nr * 2), 2)); g.setAttribute('aTint', new THREE.BufferAttribute(new Float32Array(d.nr * 3).fill(1), 3)); g.setAttribute('aNeck', new THREE.BufferAttribute(d.neckline(), 1));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(d.skI, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(d.skW, 4));
    g.setIndex(new THREE.BufferAttribute(d.tri, 1));
    this.mat = { skin: skinMaterial() };
    this.body = this.skinned(g, this.mat.skin); this.body.name = 'body';
    // eyes
    const eg = new THREE.SphereGeometry(1, 48, 32); eg.rotateX(Math.PI / 2);
    this.mat.eye = eyeMaterial();
    this.eyes = ['L', 'R'].map(s => { const m = new THREE.Mesh(eg, this.mat.eye); m.castShadow = false; m.receiveShadow = true; m.name = 'eye' + s; this.bone['eye.' + s].add(m); return m; });
  }
  skinned(g, m) {
    const s = new THREE.SkinnedMesh(g, m); s.bind(this.skeleton, new THREE.Matrix4()); s.frustumCulled = false; s.castShadow = s.receiveShadow = true; this.group.add(s); return s;
  }
  async init() {
    const need = ['teeth', 'tongue', 'lashes', 'brow' + this.look.brow];
    await Promise.all([...need.map(n => this.loadPart(n)), this.applyLook(true)]);
    this.updateShape();
  }
  // ---- garments, lashes, teeth: every asset vertex rides on three cage vertices ----
  async loadPart(name) {
    if (this.parts[name]) return this.parts[name];
    const { head, arr } = await loadBin(this.data.base + `data/${name}.bin`);
    if (this.parts[name]) return this.parts[name];
    const [map, normal] = await Promise.all([head.tex.map ? tex(this.data.base + `tex/${name}-map.webp`) : null, head.tex.normal ? tex(this.data.base + `tex/${name}-normal.webp`, false) : null]);
    const n = arr.rv.length, g = new THREE.BufferGeometry(), nc = arr.tri.length / 3;
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), D = this.data, headB = D.index.head;
    const rigid = /teeth|tongue|lashes|brow|fedora/.test(name);
    for (let i = 0; i < n; i++) {
      const v = arr.rv[i];
      if (rigid) { si[i * 4] = headB; sw[i * 4] = 1; continue; }
      const m = new Map();
      for (let k = 0; k < 3; k++) { const c = arr.tri[v * 3 + k], w = Math.max(0, arr.w[v * 3 + k]); for (let j = 0; j < 4; j++) { const b = D.a.cgI[c * 4 + j]; m.set(b, (m.get(b) || 0) + w * D.a.cgW[c * 4 + j]); } }
      const top = [...m].sort((a, b) => b[1] - a[1]).slice(0, 4), s = top.reduce((a, b) => a + b[1], 0) || 1;
      top.forEach(([b, w], j) => { si[i * 4 + j] = b; sw[i * 4 + j] = w / s; });
    }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(arr.uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    g.setIndex(new THREE.BufferAttribute(arr.idx, 1));
    const kind = /lashes|brow/.test(name) ? 'card' : /teeth|tongue/.test(name) ? 'mouth' : 'cloth';
    const mat = kind === 'card' ? cardMaterial(map, name) : kind === 'mouth' ? teethMaterial(map, name) : clothMaterial(map, normal); if (mat.polygonOffset && !/trousers|shoes|sneakers/.test(name)) mat.polygonOffsetUnits = -900;
    const mesh = this.skinned(g, mat); mesh.name = name; mesh.userData.kind = kind; if (kind !== 'cloth') mesh.castShadow = false; if (kind === 'mouth') mesh.receiveShadow = false;
    const p = { name, mesh, arr, scale: head.scale, kind, nc, tmp: new Float32Array(nc * 3), nrm: new Float32Array(nc * 3) };
    // vertices that share a position but not a uv still need a shared normal
    if (isCloth(name)) p.cloth = new Cloth(p, this.fine2 || 32000);
    this.parts[name] = p; if (this.cageE) this.fitPart(p); return p;
  }
  fitPart(p) {
    const C = p.kind === 'cloth' ? this.cageS : this.cageE, { tri, w, o, rv, idx } = p.arr, T = p.tmp, N = p.nrm; N.fill(0);
    const sc = p.scale.map((s, k) => s ? Math.abs(this.cageS[s[0] * 3 + k] - this.cageS[s[1] * 3 + k]) / s[2] : 1);
    for (let i = 0; i < p.nc; i++) for (let k = 0; k < 3; k++) {
      let v = o[i * 3 + k] * sc[k]; for (let j = 0; j < 3; j++) v += C[tri[i * 3 + j] * 3 + k] * w[i * 3 + j]; T[i * 3 + k] = v;
    }
    if (p.name === 'teeth') for (let i = 0; i < p.nc; i++) { T[i * 3 + 2] -= .0020; }
    if (p.name === 'teeth') { // the upper row hangs a little below the lifted lip, as it does in a real smile
      if (!p.upper) { const z = new Float32Array(this.data.nv * 3); this.data.add(z, 'f/jawOpen', 1); p.upper = Uint8Array.from({ length: p.nc }, (_, i) => { let d = 0; for (let j = 0; j < 3; j++) d += z[tri[i * 3 + j] * 3 + 1] * w[i * 3 + j]; return d > -.004 ? 1 : 0; }); }
      const e = this.face, up = clamp(Math.max(((e.mouthSmileLeft || 0) + (e.mouthSmileRight || 0)) / 2, (e.jawOpen || 0) * 1.2)) * .0026; for (let i = 0; i < p.nc; i++) if (p.upper[i]) T[i * 3 + 1] -= up; }
    if (p.kind === 'mouth') { let z = -9; for (let i = 0; i < p.nc; i++) z = Math.max(z, T[i * 3 + 2]); if (p.name === 'teeth') this.toothZ = z; p.mesh.material.userData.u.uFront.value = p.name === 'teeth' ? z : Math.max(z, this.toothZ || z); if (p.name === 'teeth') { let a = -9, b = 9; for (let i = 0; i < p.nc; i++) if (T[i * 3 + 2] > z - .012) { if (p.upper[i]) a = Math.max(a, T[i * 3 + 1]); else b = Math.min(b, T[i * 3 + 1]); } p.mesh.material.userData.u.uGum.value.set(a, b); } }
    if (p.name === 'tongue') { const o = Math.min(1, this.face.jawOpen || 0) * (1 - (this.face.tongueOut || 0)); for (let i = 0; i < p.nc; i++) { T[i * 3 + 1] -= .011 * o; T[i * 3 + 2] -= .004 * o; } }
    for (let i = 0; i < idx.length; i += 3) {
      const a = rv[idx[i]] * 3, b = rv[idx[i + 1]] * 3, c = rv[idx[i + 2]] * 3;
      const ux = T[b] - T[a], uy = T[b + 1] - T[a + 1], uz = T[b + 2] - T[a + 2], vx = T[c] - T[a], vy = T[c + 1] - T[a + 1], vz = T[c + 2] - T[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      for (const q of [a, b, c]) { N[q] += x; N[q + 1] += y; N[q + 2] += z; }
    }
    if (p.cloth) { for (let i = 0; i < N.length; i += 3) { const l = 1 / (Math.hypot(N[i], N[i + 1], N[i + 2]) || 1); N[i] *= l; N[i + 1] *= l; N[i + 2] *= l; } p.sc = sc; p.cloth.fit(T, N); return; }
    const P = p.mesh.geometry.attributes.position, Q = p.mesh.geometry.attributes.normal;
    for (let i = 0; i < rv.length; i++) { const v = rv[i] * 3, l = 1 / (Math.hypot(N[v], N[v + 1], N[v + 2]) || 1); P.array[i * 3] = T[v]; P.array[i * 3 + 1] = T[v + 1]; P.array[i * 3 + 2] = T[v + 2]; Q.array[i * 3] = N[v] * l; Q.array[i * 3 + 1] = N[v + 1] * l; Q.array[i * 3 + 2] = N[v + 2] * l; }
    P.needsUpdate = Q.needsUpdate = true;
  }
  // let every garment on show settle into the current pose. drapeAll finishes at once, drapeSoon spreads the work over a few frames
  *drapeJob() {
    let done = false; const top = ['tee', 'sweater'].map(k => this.parts[k]).find(p => p?.mesh.visible), leg = this.parts.trousers, y = -this.group.position.y + .003, edge = (p, s) => { let m = 9; const r = p.cloth.rest; for (let i = 1; i < r.length; i += 3) m = Math.min(m, r[i] * s); return m * s; };
    const two = top?.cloth && leg?.mesh.visible; for (const k in this.parts) { const p = this.parts[k]; if (p.cloth && p.mesh.visible) done = (yield* p.cloth.settle(this, this.look.folds ?? 1, y, two && p === leg ? edge(top, 1) - .01 : 9, two && p === top ? edge(leg, -1) + .01 : -9)) || done; } return done;
  }
  drapeAll() { this.job2 = null; const g = this.drapeJob(); let r; do r = g.next(); while (!r.done); return r.value; }
  drapeSoon(then) {
    const g = this.job2 = this.drapeJob(), run = () => { if (this.job2 !== g) return; const t = performance.now(); let r; do r = g.next(); while (!r.done && performance.now() - t < 9); if (!r.done) return requestAnimationFrame(run); this.job2 = null; if (r.value) then?.(); }; run();
  }
  // ---- rebuild ----
  updateShape() {
    const D = this.data; this.cageS = D.cage(this.shape);
    // rest joints from the morphed cage
    const mean = (l, v) => { v.set(0, 0, 0); for (const i of l) v.add(_v.set(this.cageS[i * 3], this.cageS[i * 3 + 1], this.cageS[i * 3 + 2])); return v.divideScalar(l.length); };
    D.bones.forEach((b, i) => { mean(b.head, this.heads[i]); mean(b.tail, this.tails[i]); });
    D.bones.forEach((b, i) => {
      const h = this.heads[i], base = b.parent >= 0 ? h.clone().sub(this.heads[b.parent]) : h.clone();
      this.bones[i].userData.rest = base; if (b.name !== 'root') this.bones[i].position.copy(base);
      this.skeleton.boneInverses[i].makeTranslation(-h.x, -h.y, -h.z);
    });
    if (!this.rootSet) { this.root.position.copy(this.root.userData.rest); this.rootSet = true; }
    let lo = 1e9, hi = -1e9; for (let i = 0; i < D.nb; i++) { const y = this.cageS[i * 3 + 1]; if (y < lo) lo = y; if (y > hi) hi = y; }
    this.floorY = lo; this.stature = hi - lo;
    this.eyes.forEach((m, i) => {
      const l = D.eye[i ? 'r' : 'l'], c = mean(l, new THREE.Vector3()); let r = 0; for (const v of l) r = Math.max(r, _v.set(this.cageS[v * 3], this.cageS[v * 3 + 1], this.cageS[v * 3 + 2]).distanceTo(c));
      m.position.copy(c).sub(this.heads[D.index[i ? 'eye.R' : 'eye.L']]); m.scale.setScalar(r * .985); this.eyeR = r;
    });
    this.updateFace(true); this.onShape?.();
  }
  flesh(u) { // what the units leave out, measured on video: a smile widens the mouth and lifts the cheek, and skin folds
    const D = this.data, E = this.cageE, g = k => clamp(u[k] || 0); D.fl ||= (() => {
      const mk = (c, s) => [1, -1].map(sd => { const l = []; for (let i = 0; i < D.nv; i++) { const x = D.a.base[i * 3] / 32000 * sd - c[0], y = D.a.base[i * 3 + 1] / 32000 - c[1], z = D.a.base[i * 3 + 2] / 32000 - c[2], q = Math.exp(-(x * x + y * y + z * z * .5) / (2 * s * s)); if (q > .03) l.push(i * 3, q); } return l; });
      return { corner: mk([.026, .672, .122], .0125), cheek: mk([.045, .708, .10], .014), up: mk([.010, .681, .138], .011), brow: mk([.015, .757, .122], .0075), tail: mk([.047, .765, .10], .010), fold: [[.0165, .703, .118], [.0235, .692, .115], [.030, .680, .111], [.0345, .668, .106]].map(c => mk(c, .0048)) }; })();
    const push = (l, sd, a, d) => { if (a > .01) for (let i = 0; i < l.length; i += 2) { const o = l[i], q = l[i + 1] * a; E[o] += d[0] * sd * q; E[o + 1] += d[1] * q; E[o + 2] += d[2] * q; } };
    ['Left', 'Right'].forEach((n, i) => { const sd = i ? -1 : 1, s = g('mouthSmile' + n);
      push(D.fl.corner[i], sd, s, [.0010, .0024, -.0012]); push(D.fl.cheek[i], sd, s, [.0004, .0012, .0012]); const cr = Math.max(s, g('noseSneer' + n) * .8, g('mouthUpperUp' + n) * .5); for (const l of D.fl.fold) push(l[i], sd, cr, [0, 0, -.0011]);
      const calm = (1 - g('browDown' + n)) * clamp(this.shape.gender * 1.4 - .1); push(D.fl.brow[i], sd, calm, [0, -.0008, .0008]); push(D.fl.tail[i], sd, calm, [0, -.0045, 0]); });
    const av = k => (g(k + 'Left') + g(k + 'Right')) / 2, old = clamp((this.shape.age - .35) / .6), smile = av('mouthSmile'), up = Math.max(g('browInnerUp') * .75, av('browOuterUp'));
    this.mat.skin.userData.u.uFold.value.set(clamp(up * 1.05 + old * .5, 0, 1.2), clamp(av('browDown') * 1.05 + old * .3, 0, 1.2), clamp(Math.max(av('eyeSquint'), smile * .8, av('cheekSquint') * .8) * .9 + old * .55, 0, 1.2), clamp(Math.max(smile, av('noseSneer') * .9, av('mouthUpperUp') * .7, av('mouthStretch') * .6) + old * .6, 0, 1.3));
  }
  units() { // expression units plus the lid follow-through of the gaze
    const u = { ...this.face }, { x, y } = this.gaze, add = (k, v) => { u[k] = clamp((u[k] || 0) + v); };
    if (y > 0) { add('eyeLookUpLeft', y); add('eyeLookUpRight', y); } else { add('eyeLookDownLeft', -y); add('eyeLookDownRight', -y); }
    if (x > 0) { add('eyeLookOutLeft', x); add('eyeLookInRight', x); } else { add('eyeLookInLeft', -x); add('eyeLookOutRight', -x); }
    if (this.skew) for (const k in u) { const s = /Left$/.test(k) ? 1 : /Right$/.test(k) ? -1 : 0; if (s && !/^eyeLook/.test(k)) u[k] = clamp(u[k] * (1 + s * this.skew)); } // one side of the face leads
    return u;
  }
  updateFace(all) {
    const D = this.data; this.cageE = this.cageS.slice(); const u = this.units();
    // a relaxed brow and softly closed lips, so the resting face reads as calm
    const calm = 1 - Math.min(1, (u.browDownLeft || 0) + (u.browDownRight || 0)); if (calm) { D.add(this.cageE, 'f/browInnerUp', .22 * calm); D.add(this.cageE, 'f/browOuterUpLeft', .1 * calm); D.add(this.cageE, 'f/browOuterUpRight', .1 * calm); }
    if (!(u.jawOpen > .05)) { const s = .20 * (1 - Math.min(1, (u.mouthFrownLeft || 0) + (u.mouthFrownRight || 0))); D.add(this.cageE, 'f/mouthSmileLeft', s); D.add(this.cageE, 'f/mouthSmileRight', s); }
    if (!((u.eyeWideLeft || 0) + (u.eyeWideRight || 0) > .1)) for (const k of ['eyeBlinkLeft', 'eyeBlinkRight']) if (!((u[k] || 0) > .15)) D.add(this.cageE, 'f/' + k, .11); // lids at rest touch the iris
    const g = k => u[k] || 0, open = g('jawOpen') * 6 + (g('mouthUpperUpLeft') + g('mouthUpperUpRight') + g('mouthLowerDownLeft') + g('mouthLowerDownRight')) * 2 + (g('mouthSmileLeft') + g('mouthSmileRight') + g('mouthStretchLeft') + g('mouthStretchRight') + g('mouthFunnel')) * .8, op = Math.min(1, Math.max(0, open - .25) * 1.6);
    for (const k in this.parts) { const q = this.parts[k].mesh.material.userData.u; if (q?.uOpen) q.uOpen.value = op; } // closed lips show no teeth
    for (const k in u) if (u[k]) D.add(this.cageE, 'f/' + k, u[k]);
    this.flesh(u); D.subdivide(this.cageE, this.fine); this.surface();
    for (const k in this.parts) { const p = this.parts[k]; if (p.mesh.visible && (all || p.kind !== 'cloth')) this.fitPart(p); }
    const ex = this.gaze.x * .55, ey = -this.gaze.y * .42;
    this.bone['eye.L'].rotation.set(ey, ex, 0); this.bone['eye.R'].rotation.set(ey, ex, 0);
  }
  surface() {
    const D = this.data, F = this.fine, N = this.fineN, rv = D.a.rv, P = this.body.geometry.attributes.position, Q = this.body.geometry.attributes.normal;
    const studio = this.look.outfit === 'studio', top = this.hasTop();
    D.normals(F, N);
    if (studio) {
      if (!D.wear) D.wear = {};
      const key = top ? 1 : 0;
      if (!D.wear[key]) { const w = D.wear[key] = new Float32Array(D.nf), R = D.a.restMask; for (let i = 0; i < D.nf; i++) { const x = R[i * 3] / 30000, y = R[i * 3 + 1] / 30000; w[i] = clamp((top && y > .42 && Math.abs(x) < .15 ? D.neckW[i] : wearDistance(x, y, R[i * 3 + 2] / 30000, top)) / .016); } }
      const w = D.wear[key];
      if (top) this.drape(F, w); this.smooth(F, w, top); D.normals(F, N);
      for (let i = 0; i < D.nf; i++) if (w[i]) { const o = i * 3, k = w[i] * .0024; F[o] += N[o] * k; F[o + 1] += N[o + 1] * k; F[o + 2] += N[o + 2] * k; }
      D.normals(F, N);
    }
    const p = P.array, q = Q.array;
    for (let i = 0; i < D.nr; i++) { const v = rv[i] * 3, o = i * 3; p[o] = F[v]; p[o + 1] = F[v + 1]; p[o + 2] = F[v + 2]; q[o] = N[v]; q[o + 1] = N[v + 1]; q[o + 2] = N[v + 2]; }
    P.needsUpdate = Q.needsUpdate = true; this.planesDirty = true;
  }
  drape(F, w) { // the chest reads as one rounded volume under cloth: a cap fitted through its base ring
    const D = this.data, R = D.a.restMask, N = this.fineN, r = .078 * this.stature / 1.62;
    D.chest ||= [1, -1].map(s => { const l = []; for (let i = 0; i < D.nf; i++) { const x = R[i * 3] / 30000 * s, y = R[i * 3 + 1] / 30000; if (x > .0 && x < .20 && y > .24 && y < .54 && R[i * 3 + 2] / 30000 > .02) l.push(i); } return l; });
    for (const [k, l] of D.chest.entries()) {
      let a = -1, az = -9; for (const i of l) if (F[i * 3 + 2] > az && Math.abs(F[i * 3]) > .03) { az = F[i * 3 + 2]; a = i; } if (a < 0) continue;
      const A = [F[a * 3], F[a * 3 + 1], az]; let n = [0, 0, 0]; const near = []; for (const i of l) { const o = i * 3, d = Math.hypot(F[o] - A[0], F[o + 1] - A[1], F[o + 2] - A[2]); if (d < r * 1.5) { near.push(i); if (d < r) for (let j = 0; j < 3; j++) n[j] += N[o + j]; } } const m = Math.hypot(...n) || 1; n = n.map(v => v / m);
      const pr = i => { const o = i * 3, v = [F[o] - A[0], F[o + 1] - A[1], F[o + 2] - A[2]], h = v[0] * n[0] + v[1] * n[1] + v[2] * n[2]; return [h, Math.sqrt(Math.max(0, v[0] ** 2 + v[1] ** 2 + v[2] ** 2 - h * h))]; };
      let s = 0, c = 0; for (const i of near) { const [h, t] = pr(i); if (t > r * .85 && t < r * 1.1) { s += h; c++; } } const p = -s / (c || 1) * .84, top = p / .84 - p; if (!c || p < .006) continue; const Rs = (r * r + p * p) / (2 * p);
      for (const i of near) { const [h, t] = pr(i); if (t > r) continue; const q = t / r, want = -top - Rs + Math.sqrt(Math.max(0, Rs * Rs - t * t)), e = (1 - q * q) ** .75 * w[i], dh = (want - h) * Math.min(1, e * 1.25), o = i * 3; F[o] += n[0] * dh; F[o + 1] += n[1] * dh; F[o + 2] += n[2] * dh; }
      // the centre of the cap is redrawn as a plain paraboloid through the ring around it, so no small relief is left under the cloth
      const up = Math.abs(n[1]) < .9 ? [0, 1, 0] : [1, 0, 0], ax = [up[1] * n[2] - up[2] * n[1], up[2] * n[0] - up[0] * n[2], up[0] * n[1] - up[1] * n[0]], al = Math.hypot(...ax), e1 = ax.map(v => v / al), e2 = [n[1] * e1[2] - n[2] * e1[1], n[2] * e1[0] - n[0] * e1[2], n[0] * e1[1] - n[1] * e1[0]];
      const loc = i => { const o = i * 3, v = [F[o] - A[0], F[o + 1] - A[1], F[o + 2] - A[2]], d = q => v[0] * q[0] + v[1] * q[1] + v[2] * q[2]; return [d(e1) / r, d(e2) / r, d(n)]; }, M = Array.from({ length: 4 }, () => new Float64Array(5));
      for (const i of near) { const [x, y, h] = loc(i), t = Math.hypot(x, y); if (t < .58 || t > .9 || h < -r) continue; const b = [1, x, y, x * x + y * y]; for (let a1 = 0; a1 < 4; a1++) { for (let b1 = 0; b1 < 4; b1++) M[a1][b1] += b[a1] * b[b1]; M[a1][4] += b[a1] * h; } }
      let good = true; for (let a1 = 0; a1 < 4; a1++) { const d = M[a1][a1]; if (Math.abs(d) < 1e-9) { good = false; break; } for (let b1 = a1; b1 < 5; b1++) M[a1][b1] /= d; for (let c1 = 0; c1 < 4; c1++) if (c1 !== a1) { const g = M[c1][a1]; for (let b1 = a1; b1 < 5; b1++) M[c1][b1] -= g * M[a1][b1]; } } if (!good) continue;
      for (const i of near) { const [x, y, h] = loc(i), t = Math.hypot(x, y); if (t > .75 || h < -r) continue; let k = clamp((.75 - t) / .25); k = k * k * (3 - 2 * k) * w[i]; const dh = (M[0][4] + M[1][4] * x + M[2][4] * y + M[3][4] * t * t - h) * k, o = i * 3; for (let j = 0; j < 3; j++) F[o + j] += n[j] * dh; }
    }
  }
  smooth(F, w, top) { // fabric spans small surface detail instead of following it
    const D = this.data, q = D.a.quads, rv = D.a.rv, R = D.a.restMask;
    D.span ||= [[.29, .52, .17, .04, 16], [-.10, .06, .075, .0, 70]].map(([y0, y1, x1, z0, it]) => { const l = []; for (let i = 0; i < q.length; i += 4) { const a = rv[q[i]] * 3, y = R[a + 1] / 30000; if (R[a + 2] / 30000 > z0 && y > y0 && y < y1 && Math.abs(R[a]) / 30000 < x1) l.push(a / 3, rv[q[i + 1]], rv[q[i + 2]], rv[q[i + 3]]); } return { l, it, u: [...new Set(l)] }; });
    const S = this._s ||= new Float32Array(D.nf * 3), n = this._n ||= new Uint8Array(D.nf);
    for (const [k, { l, it, u }] of D.span.entries()) {
      if (!k && !top) continue;
      n.fill(0); for (const v of l) n[v]++;
      for (let t = 0; t < it; t++) {
        for (const v of u) S[v * 3] = S[v * 3 + 1] = S[v * 3 + 2] = 0;
        for (let i = 0; i < l.length; i += 4) { let x = 0, y = 0, z = 0; for (let j = 0; j < 4; j++) { const o = l[i + j] * 3; x += F[o]; y += F[o + 1]; z += F[o + 2]; } for (let j = 0; j < 4; j++) { const o = l[i + j] * 3; S[o] += x / 4; S[o + 1] += y / 4; S[o + 2] += z / 4; } }
        for (const v of u) if (n[v] >= 3 && w[v] > .9) { const o = v * 3; for (let j = 0; j < 3; j++) F[o + j] += (S[o + j] / n[v] - F[o + j]) * .6; }
      }
    }
  }
  hasTop() { return this.shape.gender < .6 || !this.look.bare; }
  static OUTFITS = { studio: [], tee: ['tee', 'trousers'], sweater: ['sweater', 'trousers'], suit: ['suit'], blouse: ['blouse'], dress: ['dress'], kimono: ['kimono'], jeans: ['jeans'], work: ['work'], sport: ['sport'] };
  skinName() {
    if (this.look.skin !== 'auto') return this.look.skin;
    const s = this.shape, m = s.gender > .5, r = Math.max(s.african, s.asian, s.caucasian);
    if (s.age > .6) return m ? 'm-old' : 'f-old';
    if (s.african === r && s.african > .45) return m ? 'm-dark' : 'f-dark';
    if (s.asian === r && s.asian > .45) return m ? 'm-asian' : 'f-asian';
    return m ? 'm-fair' : 'f-light';
  }
  async applyLook(first) {
    const L = this.look, job = this.job = {}, base = this.data.base;
    const want = [...(Figure.OUTFITS[L.outfit] || []), L.shoes, L.hat, 'teeth', 'tongue', 'lashes', 'brow' + L.brow].filter(Boolean);
    const [map, nrm, spec] = await Promise.all([tex(base + `tex/skin-${this.skinName()}.webp`), tex(base + 'tex/skin-normal.webp', false), tex(base + 'tex/skin-spec.webp', false), ...want.map(n => this.loadPart(n))]);
    if (this.job !== job) return;
    const m = this.mat.skin; m.map = map; m.normalMap = nrm; m.userData.u.uRG.value = this.blendSeams(map); m.userData.u.uDef.value = L.definition; m.userData.u.uSpecMap.value = spec;
    m.userData.u.uTone.value = L.tone; m.userData.u.uWear.value = L.outfit === 'studio' ? (this.hasTop() ? 2 : 1) : 0; m.userData.u.uCloth.value.set(L.cloth); m.needsUpdate = !!first;
    this.mat.eye.userData.u.uIris.value.set(L.eye); this.mat.eye.userData.u.uPupil.value = L.pupil;
    const hide = new Set();
    for (const k in this.parts) { const p = this.parts[k]; const was = p.mesh.visible; p.mesh.visible = want.includes(k); if (p.mesh.visible) { if (this.cageE) this.fitPart(p); const R = this.data.a.restMask, open = k === 'kimono'; p.arr.del_.forEach(v => { if (k === 'dress' && R[v * 3 + 1] > 6600 && (Math.abs(R[v * 3]) > 2700 || R[v * 3 + 1] > 11400)) return; if (open && R[v * 3 + 1] > 6000 && (R[v * 3 + 1] > 15300 || Math.abs(R[v * 3]) < 1300)) return; hide.add(v); }); if (p.kind === 'cloth') p.mesh.material.userData.u.uTint.value.set(L.cloth), p.mesh.material.userData.u.uTintAmt.value = L.tint ? 1 : 0; } }
    this.hideBody(hide, want); if (this.cageE) { this.surface(); this.drapeAll(); } this.onLook?.();
  }
  // The skin paintings change colour where two pieces of the texture meet. Measure the step along every seam
  // and spread the correction into the skin around it, so neck, wrists and ankles read as one surface.
  blendSeams(map) {
    const D = this.data, at = this.body.geometry.attributes.aTint; let t = map.userData.seams;
    if (!t) {
      const q = D.a.quads, rv = D.a.rv, R = D.a.restMask, uv = D.uv, n = D.nr, W = 1024, c = document.createElement('canvas'); c.width = c.height = W; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(map.image, 0, 0, W, W); const px = x.getImageData(0, 0, W, W).data;
      const L = new Float32Array(n * 3), k = new Uint8Array(n); for (let i = 0; i < q.length; i += 4) { let u = 0, w = 0; for (let j = 0; j < 4; j++) { u += uv[q[i + j] * 2] / 4; w += uv[q[i + j] * 2 + 1] / 4; } const o = (Math.min(W - 1, Math.round((map.flipY ? 1 - w : w) * W)) * W + Math.min(W - 1, Math.round(u * W))) * 4; for (let j = 0; j < 4; j++) { const r = q[i + j]; k[r]++; for (let a = 0; a < 3; a++) L[r * 3 + a] += Math.log(Math.max(px[o + a], 6) / 255) * 2.2; } }
      for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) L[i * 3 + a] /= k[i] || 1;
      const by = new Map(), cnt = new Uint8Array(D.nf); for (let i = 0; i < n; i++) cnt[rv[i]]++; for (let i = 0; i < n; i++) if (cnt[rv[i]] > 1) (by.get(rv[i]) || by.set(rv[i], []).get(rv[i])).push(i);
      const X = new Float32Array(n * 3), S = new Float32Array(n * 3), pin = new Uint8Array(n); for (const l of by.values()) { const m = [0, 0, 0]; for (const i of l) for (let a = 0; a < 3; a++) m[a] += L[i * 3 + a] / l.length; if (l.some(i => Math.abs(m[1] - L[i * 3 + 1]) > .6)) continue; for (const i of l) { pin[i] = 1; for (let a = 0; a < 3; a++) X[i * 3 + a] = m[a] - L[i * 3 + a]; } }
      const pass = all => { S.fill(0); for (let i = 0; i < q.length; i += 4) for (let a = 0; a < 3; a++) { const m = (X[q[i] * 3 + a] + X[q[i + 1] * 3 + a] + X[q[i + 2] * 3 + a] + X[q[i + 3] * 3 + a]) / 4; for (let j = 0; j < 4; j++) S[q[i + j] * 3 + a] += m; } for (let i = 0; i < n; i++) if (k[i] && (all || !pin[i])) for (let a = 0; a < 3; a++) X[i * 3 + a] = S[i * 3 + a] / k[i] * .985; };
      for (let i = 0; i < 90; i++) pass(false);
      let lo = 1e9, r = 0, g = 0; for (let i = 0; i < D.nf; i++) lo = Math.min(lo, R[i * 3 + 1]); for (let i = 0; i < n; i++) { const y = (R[rv[i] * 3 + 1] - lo) / 30000; if (y > .15 && y < .3) { r += Math.exp(L[i * 3]); g += Math.exp(L[i * 3 + 1]); } }
      t = map.userData.seams = { a: X.map(v => Math.exp(v)), rg: r / (g || 1) * 1.06 };
    }
    at.array.set(t.a); at.needsUpdate = true; return t.rg;
  }
  hideBody(set, want) { // remove skin that sits under clothing so it can never poke through
    const D = this.data, q = D.a.quads, rv = D.a.rv, out = [], cover = new Set(want);
    const R = D.a.restMask, torso = cover.has('tee') || cover.has('sweater'), legs = cover.has('trousers'), long = cover.has('sweater'); let cuff = .235; if (long) { cuff = 0; const t = this.parts.sweater.arr.tri; for (let i = 0; i < t.length; i++) cuff = Math.max(cuff, Math.abs(R[t[i] * 3]) / 30000); cuff -= .022; }
    // fine vertices 0..nb-1 are the cage vertices, and the first corner of every fine quad is one of them
    for (let i = 0; i < q.length; i += 4) {
      const v = rv[q[i]]; let h = set.has(v);
      if (!h && (torso || legs)) {
        let ok = true; for (let k = 0; k < 4 && ok; k++) { const w = rv[q[i + k]] * 3, x = Math.abs(R[w] / 30000), y = R[w + 1] / 30000; const a = legs && y < .1 && y > -.74 && x < .3, b = torso && y >= .05 && y < .5 && x < cuff; ok = a || b; } h = ok;
      }
      if (!h) out.push(q[i], q[i + 1], q[i + 2], q[i], q[i + 2], q[i + 3]);
    }
    this.body.geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(out), 1)); this.planesDirty = true;
  }
  dispose() { this.group.removeFromParent(); this.group.traverse(o => { o.geometry?.dispose?.(); }); }
}
const _v = new THREE.Vector3();
