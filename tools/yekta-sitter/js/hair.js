// Strand hair. Every strand is grown in posed world space against the real head and shoulders,
// so long hair falls with gravity when the head tilts instead of moving like a helmet.
import * as THREE from '../assets/vendor/three.module.min.js';
import { shared, BAND } from './materials.js';
import { grow, loadGroom, groomReady, cover } from './groom.js';

const SEG = 20, PTS = SEG + 1, TW = 2100; // texture width is a multiple of PTS
const HC = [0, .76, .02];                 // head centre on the neutral figure
const TAB = [[0, 17], [30, 16], [45, 11], [56, 1], [64, -13], [73, -25], [84, -22], [92, -6], [118, -9], [140, -36], [180, -50]];
const deg = 180 / Math.PI, lerp = (a, b, t) => a + (b - a) * t, sat = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { x = sat((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export function hairline(x, y, z) {
  const l = Math.hypot(x - HC[0], y - HC[1], z - HC[2]) || 1, az = Math.atan2(Math.abs(x), z - HC[2]) * deg, el = Math.asin((y - HC[1]) / l) * deg;
  let i = 0; while (i < TAB.length - 2 && az > TAB[i + 1][0]) i++;
  return el - lerp(TAB[i][1], TAB[i + 1][1], (az - TAB[i][0]) / (TAB[i + 1][0] - TAB[i][0]));
}

// top/side/back: length in metres. vol: layered thickness. grav: how fast strands give in to gravity.
export const HAIR_STYLES = {
  bald: { label: 'Bald' },
  buzz: { label: 'Buzz', groom: 'fade', trim: .0060, flat: 1, w: .62 },
  crop: { label: 'Crop', groom: 'fade', trim: .040, deep: .016, w: .8, lay: .8, sweep: [.35, -.1, .75] },
  fade: { label: 'Fade', groom: 'fade', deep: .022, w: .8, lay: .55, sweep: [.7, .1, -.2] },
  curlcrop: { label: 'Short curls', groom: 'curly', trim: .062, deep: .03, w: 1 },
  curly: { label: 'Curls', groom: 'curly', grav: .35, deep: .05, w: 1 },
  bob: { label: 'Bob', groom: 'long', cut: .655, grav: .75, hang: .4, fall: 1, deep: .03, w: 1 },
  long: { label: 'Long', groom: 'long', grav: .9, hang: .86, fall: 1, deep: .03, w: 1 },
  waves: { label: 'Waves', groom: 'long', wave: .011, grav: .85, hang: .75, fall: 1, deep: .035, w: 1 },
  braids: { label: 'Braids', groom: 'braids', grav: .85, hang: .6, fall: 1, deep: .03, w: 1 },
  pony: { label: 'Ponytail', top: .42, side: .40, back: .38, lift: .08, comb: 1.4, vol: .006, grav: .3, field: 'gather', tie: [0, .52, -.86], clump: .3, mess: .04 },
  bun: { label: 'Bun', top: .16, side: .16, back: .15, lift: .08, comb: 1.4, vol: .007, grav: .2, field: 'gather', tie: [0, .12, -1], knot: .042, clump: .3, mess: .05 }
};
// groomed beard strands: 0 beard, 1 loose beard, 2 moustache, 3 loose moustache
const rx = (i, g) => Math.abs(g.p[i * g.k * 3]) / 50000, ryb = (i, g) => g.p[i * g.k * 3 + 1] / 50000 + .72, tidy = (i, g) => (g.g[i] === 0 || g.g[i] === 2) && ryb(i, g) > .612;
export const BEARDS = {
  none: { label: 'None' }, stubble: { label: 'Stubble', face: 1, trim: .0017, flat: 1, w: .55, keep: tidy, tint: .5 }, short: { label: 'Short', face: 1, trim: .0105, lip: .008, deep: .008, w: .95, keep: tidy, tint: .8 },
  full: { label: 'Full', face: 1, lip: .015, keep: (i, g) => ryb(i, g) > .606, deep: .011, w: 1, tint: .85 }, goatee: { label: 'Goatee', face: 1, trim: .018, deep: .009, w: 1, tint: .7, keep: (i, g) => tidy(i, g) && rx(i, g) < .033 - .004 * hashS(i) },
  moustache: { label: 'Moustache', face: 1, trim: .016, deep: .008, w: 1, tint: .6, keep: (i, g) => g.g[i] > 1 }
};
const hashS = i => { const s = Math.sin(i * 7.77) * 9999; return s - Math.floor(s); };

const VERT_PARS = `
  attribute vec2 aS; uniform sampler2D uPts; uniform mat4 uFollow; uniform float uWidth, uPx, uKids, uSpread, uPieces, uFeather, uRoot, uTaper; uniform vec3 uCenter;
  varying vec3 vT, vHN; varying float vJ, vAO, vRnd, vCov;
  vec4 pt(int j) { int i = (gl_InstanceID / int(uKids)) * ${PTS} + j; return texelFetch(uPts, ivec2(i % ${TW}, i / ${TW}), 0); }`;
const VERT_POS = `
  int j = int(aS.x); vec4 p0 = pt(j), pa = pt(max(j - 1, 0)), pb = pt(min(j + 1, ${SEG}));
  vec3 wT = normalize(mat3(uFollow) * (pb.xyz - pa.xyz) + 1e-7), wP = (uFollow * vec4(p0.xyz, 1.)).xyz;
  int kid = gl_InstanceID % int(uKids), row = gl_InstanceID / int(uKids), part = row % int(uPieces); float id = float((row / int(uPieces)) * int(uKids) + kid);
  vJ = (float(part) + aS.x / ${SEG}.) / uPieces; vAO = p0.w; vRnd = fract(sin(id * 12.9898) * 43758.5453);
  if (kid > 0) { // every computed strand carries a few neighbours, fanned out over the scalp
    vec3 r3 = fract(sin(id * vec3(12.13, 78.23, 37.71)) * vec3(43758.5, 22578.1, 19642.3)) * 2. - 1.; vec3 up = normalize(wP - uCenter); r3 -= up * dot(up, r3) * (1. - smoothstep(0., .3, vJ) * .6);
    wP += r3 * uSpread * mix(1., .75, smoothstep(.1, .8, vJ)) - wT * uSpread * uFeather * vRnd * vJ * vJ; vAO *= .86 + .14 * abs(r3.x); }
  vec3 vT0 = normalize(mat3(viewMatrix) * wT), vp = (viewMatrix * vec4(wP, 1.)).xyz;
  bool persp = projectionMatrix[3][3] == 0.; vec3 sd = normalize(cross(vT0, persp ? normalize(-vp) : vec3(0., 0., 1.)));
  float wd = uWidth * mix(1., .15, smoothstep(.4, 1., vJ)) * mix(uRoot, 1., smoothstep(0., uTaper, vJ)) * (.7 + .6 * vRnd); vCov = clamp(wd / max(uPx * (persp ? -vp.z : 1.) * .5, 1e-7), .12, 1.); wd = max(wd, uPx * (persp ? -vp.z : 1.) * .5);
  vec3 vPos = vp + sd * aS.y * wd; vT = vT0; vHN = normalize(mat3(viewMatrix) * normalize(wP - uCenter));`;

export class Strands {
  constructor(max) {
    this.max = max; const h = Math.ceil(max * PTS / TW); this.data = new Float32Array(TW * h * 4);
    this.tex = new THREE.DataTexture(this.data, TW, h, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true;
    const g = new THREE.InstancedBufferGeometry(), s = [], ix = [];
    for (let j = 0; j <= SEG; j++) { s.push(j, -1, j, 1); if (j < SEG) { const o = j * 2; ix.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); } }
    g.setAttribute('aS', new THREE.Float32BufferAttribute(s, 2)); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(s.length / 2 * 3), 3)); g.setIndex(ix); g.instanceCount = 0;
    this.u = { uPts: { value: this.tex }, uFollow: { value: new THREE.Matrix4() }, uWidth: { value: .00022 }, uKids: { value: 1 }, uPieces: { value: 1 }, uSpread: { value: .0024 }, uFeather: { value: 4 }, uSeed: { value: 0 }, uRoot: { value: .4 }, uTaper: { value: .1 }, uPx: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uHairA: { value: new THREE.Color('#2a1c14') }, uHairB: { value: new THREE.Color('#4a3020') }, uGray: { value: 0 }, uShine: { value: 1 } };
    const m = new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, roughness: .5 }); m.userData.u = this.u; m.customProgramCacheKey = () => 'strand';
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.u, shared);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS)
        .replace('#include <beginnormal_vertex>', VERT_POS + '\n vec3 objectNormal = vec3(0., 0., 1.);').replace('#include <begin_vertex>', 'vec3 transformed = wP;')
        .replace('#include <project_vertex>', 'vec4 mvPosition = vec4(vPos, 1.); gl_Position = projectionMatrix * mvPosition;')
        .replace('#include <defaultnormal_vertex>', 'vec3 transformedNormal = vHN;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
          varying vec3 vT, vHN; varying float vJ, vAO, vRnd, vCov; uniform float uSeed; uniform vec3 uHairA, uHairB, uClayColor; uniform float uGray, uShine, uClay; ${BAND}`)
        .replace('#include <map_fragment>', `
          if (uSeed > 0. && fract(sin(dot(gl_FragCoord.xy + uSeed * 7.31, vec2(12.9898, 78.233)) + vRnd * 6.28) * 43758.5453) > vCov) discard; // hair thinner than a pixel covers only part of it
          diffuseColor.rgb = mix(uHairA, uHairB, smoothstep(.1, 1., vJ) * .7 + vRnd * .3) * (.75 + .5 * vRnd);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.46, .435, .40), step(1. - uGray, fract(vRnd * 7.13)));
          if (uClay > .5) diffuseColor.rgb = uClayColor * .82; else diffuseColor.rgb *= mix(min(diffuseColor.rgb * 1.6, vec3(1.)), vec3(1.), .35 + .65 * vAO) * vec3(1.20, .93, .84); diffuseColor.rgb = max(diffuseColor.rgb, vec3(.020, .0155, .0135)) * vAO; // light that wanders between strands comes out warmer`)
        .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vHN); vec3 nonPerturbedNormal = normal;')
        .replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
          void RE_Direct_Hair(const in IncidentLight dl, const in vec3 gp, const in vec3 N, const in vec3 V, const in vec3 cc, const in PhysicalMaterial material, inout ReflectedLight r) {
            vec3 T = normalize(vT), L = dl.direction; float tl = dot(T, L), tv = dot(T, V), st = sqrt(max(0., 1. - tl * tl));
            float wrap = band(clamp(dot(N, L) * .6 + .4, 0., 1.)); if (uCel > 1.5) st = wrap;
            r.directDiffuse += dl.color * material.diffuseColor * RECIPROCAL_PI * mix(st, wrap, .72) * mix(.62, .82, vJ);
            vec3 H = normalize(L + V); float sh = (vRnd - .5) * .22;
            float a1 = dot(normalize(T + N * (.12 + sh)), H), a2 = dot(normalize(T - N * (.12 - sh)), H);
            float s1 = pow(sqrt(max(0., 1. - a1 * a1)), 140.), s2 = pow(sqrt(max(0., 1. - a2 * a2)), 34.); float k = wrap * vAO * uShine * (1. - uClay * .85 + uClay * uMetal * 3.) * (uCel > 1.5 ? .25 : 1.);
            r.directSpecular += dl.color * k * (s1 * .03 + s2 * .15 * sqrt(material.diffuseColor));
            r.directSpecular += dl.color * material.diffuseColor * pow(max(dot(-L, V), 0.), 7.) * st * .7 * (1. - uClay);
          }
          #undef RE_Direct
          #define RE_Direct RE_Direct_Hair`)
        .replace('#include <lights_fragment_maps>', '');
    };
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.name = 'strands';
    const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); dm.customProgramCacheKey = () => 'strandD';
    dm.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.u); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <begin_vertex>', VERT_POS + '\n vec3 transformed = wP;')
        .replace('#include <project_vertex>', 'vec4 mvPosition = vec4(vPos, 1.); gl_Position = projectionMatrix * mvPosition;');
    };
    this.mesh.customDepthMaterial = dm;
    this.mesh.userData.nm = new THREE.ShaderMaterial({ uniforms: this.u, side: THREE.DoubleSide, vertexShader: VERT_PARS + '\nvoid main() {' + VERT_POS + '\n gl_Position = projectionMatrix * vec4(vPos, 1.); }', fragmentShader: 'varying vec3 vHN; void main() { gl_FragColor = vec4(normalize(vHN) * .5 + .5, 1.); }' });
  }
  commit(n) { this.mesh.geometry.instanceCount = n * this.u.uKids.value; this.tex.needsUpdate = true; this.mesh.visible = n > 0; }
  dispose() { this.tex.dispose(); this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.mesh.removeFromParent(); }
}

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export class Hair {
  constructor(fig, count = 26000, kids = 3) {
    this.f = fig; this.count = count; this.share = Math.min(1, count / 20000); this.ready = Promise.resolve(); this.opt = { style: 'long', length: 1, volume: 1, wave: 1, part: 0, color: '#2e1d14', tip: '#5a3a26', gray: 0, beard: 'none' };
    this.s = new Strands(Math.ceil(count * 1.5)); this.b = new Strands(17000); this.s.u.uKids.value = this.b.u.uKids.value = kids; this.b.u.uSpread.value = .0017;
    this.group = new THREE.Group(); this.group.add(this.s.mesh, this.b.mesh); this.inv = new THREE.Matrix4();
  }
  headMatrix(out) { const f = this.f, i = f.data.index.head; f.group.updateMatrixWorld(true); return out.multiplyMatrices(f.bones[i].matrixWorld, f.skeleton.boneInverses[i]); }
  // spherical height field of the skull, rebuilt whenever the shape changes
  field() {
    const f = this.f, D = f.data, R = D.a.restMask, F = f.fine, W = 72, H = 36, g = new Float32Array(W * H), sI = D.a.skI, sW = D.a.skW, hb = D.index.head;
    let cx = 0, cy = 0, cz = 0, n = 0; const near = [];
    for (let i = 0; i < D.nf; i++) if (sI[i * 4] === hb && sW[i * 4] > 200) { const x = R[i * 3] / 30000, y = R[i * 3 + 1] / 30000, z = R[i * 3 + 2] / 30000; if (y > .70 && Math.abs(x) < .086) { near.push(i); if (y > .75 && y < .77) { cx += F[i * 3]; cy += F[i * 3 + 1]; cz += F[i * 3 + 2]; n++; } } }
    this.c = [0, cy / n, cz / n - .012];
    for (const i of near) {
      const x = F[i * 3], y = F[i * 3 + 1] - this.c[1], z = F[i * 3 + 2] - this.c[2], r = Math.hypot(x, y, z), u = Math.floor((Math.atan2(x, z) / Math.PI * .5 + .5) * W) % W, v = Math.min(H - 1, Math.floor((Math.asin(y / r) / Math.PI + .5) * H));
      if (Math.abs(x) > .0 && r > g[v * W + u]) g[v * W + u] = r;
    }
    for (let it = 0; it < 24; it++) for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) if (!g[v * W + u]) { let s = 0, k = 0; for (const [a, b] of [[1, 0], [W - 1, 0], [0, 1], [0, -1]]) { const q = v + b; if (q < 0 || q >= H) continue; const t = g[q * W + (u + a) % W]; if (t) { s += t; k++; } } if (k) g[v * W + u] = s / k; }
    const o = g.slice(); for (let v = 1; v < H - 1; v++) for (let u = 0; u < W; u++) o[v * W + u] = (g[v * W + u] * 2 + g[v * W + (u + 1) % W] + g[v * W + (u + W - 1) % W] + g[(v + 1) * W + u] + g[(v - 1) * W + u]) / 6;
    for (let v = H >> 1; v < H; v++) { const w = o.slice(v * W, v * W + W); for (let u = 0; u < W; u++) o[v * W + u] = Math.min(w[u], (w[(u + 2) % W] + w[(u + W - 2) % W]) / 2 + .0008); }
    for (const v of [H - 3, H - 2, H - 1]) { let a = 0; for (let u = 0; u < W; u++) a += Math.min(o[v * W + u], o[(H - 4) * W + u] * 1.03); a /= W; for (let u = 0; u < W; u++) o[v * W + u] = lerp(o[v * W + u], a, [.5, .85, 1][v - H + 3]); }
    this.hf = o; this.scale = o[Math.floor(H * .75) * W + (W >> 1)] / .1;
    this.R = (x, y, z, r) => { const a = (Math.atan2(x, z) / Math.PI * .5 + .5) * W - .5, b = Math.min(H - 1.001, Math.max(0, (Math.asin(Math.max(-1, Math.min(1, y / r))) / Math.PI + .5) * H - .5)); let u = Math.floor(a); const v = Math.floor(b), fu = a - u, fv = b - v; u = (u + W) % W; const u1 = (u + 1) % W; return (o[v * W + u] * (1 - fu) + o[v * W + u1] * fu) * (1 - fv) + (o[(v + 1) * W + u] * (1 - fu) + o[(v + 1) * W + u1] * fu) * fv; };
  }
  roots(mask, n, rand, fine) { // area weighted samples on the live surface
    const D = this.f.data, q = D.a.quads, rv = D.a.rv, R = D.a.restMask, list = [], cum = []; let A = 0; const N = this.f.fineN, F = fine;
    for (let i = 0; i < q.length; i += 4) {
      const a = rv[q[i]] * 3, y = R[a + 1] / 30000; if (y < .6) continue; const c = rv[q[i + 2]] * 3;
      const w = mask((R[a] + R[c]) / 60000, (R[a + 1] + R[c + 1]) / 60000, (R[a + 2] + R[c + 2]) / 60000); if (w <= 0) continue;
      const b = rv[q[i + 1]] * 3, d = rv[q[i + 3]] * 3, ux = F[c] - F[a], uy = F[c + 1] - F[a + 1], uz = F[c + 2] - F[a + 2], vx = F[d] - F[b], vy = F[d + 1] - F[b + 1], vz = F[d + 2] - F[b + 2];
      A += w * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx); list.push(a, b, c, d); cum.push(A);
    }
    const out = new Float32Array(n * 6), rs = out.rest = new Float32Array(n * 3); if (!A) return out;
    for (let i = 0; i < n; i++) {
      const t = (i + rand()) / n * A; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = lo + hi >> 1; if (cum[m] < t) lo = m + 1; else hi = m; }
      const u = rand(), v = rand(), w = [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v];
      for (let k = 0; k < 3; k++) { let p = 0, m = 0, e = 0; for (let j = 0; j < 4; j++) { const o = list[lo * 4 + j] + k; p += F[o] * w[j]; m += N[o] * w[j]; e += R[o] * w[j]; } rs[i * 3 + k] = e / 30000; out[i * 6 + k] = p; out[i * 6 + 3 + k] = m; }
    }
    return out;
  }
  colliders() { // neck, shoulders, chest and arms as capsules in world space
    const f = this.f, P = n => f.bone[n].getWorldPosition(new THREE.Vector3()), k = f.stature / 1.62, c = [], g = f.shape.gender, wt = 1 + (f.shape.weight - .5) * .5;
    const add = (a, b, r, sh = 0) => c.push([a.x, a.y, a.z, b.x - a.x, b.y - a.y, b.z - a.z, r * k, sh]);
    const mid = (a, b, t) => a.clone().lerp(b, t), n1 = P('neck01'), hd = P('head'); add(n1, hd, lerp(.052, .06, g));
    for (const s of ['L', 'R']) { const cl = P('clavicle.' + s), sh = P('upperarm01.' + s), el = P('lowerarm01.' + s); add(mid(cl, n1, .3), sh, .06 * wt, 1); add(sh, el, .052 * wt, 1); }
    const c1 = P('spine01'), c2 = P('spine03'), s1 = P('upperarm01.L'), s2 = P('upperarm01.R'), x = s1.clone().sub(s2).multiplyScalar(.2);
    add(c1.clone().add(x), c2.clone().add(x), .105 * wt); add(c1.clone().sub(x), c2.clone().sub(x), .105 * wt); add(c2, P('spine05'), .125 * wt);
    return c;
  }
  build() {
    const f = this.f, O = this.opt, st = HAIR_STYLES[O.style] || HAIR_STYLES.long; if (!f.cageE) return;
    const M = this.headMatrix(new THREE.Matrix4()); this.inv.copy(M).invert(); this.s.u.uFollow.value.identity(); this.b.u.uFollow.value.identity();
    for (const s of [this.s, this.b]) { s.u.uHairA.value.set(O.color); s.u.uHairB.value.set(O.tip); s.u.uGray.value = O.gray; }
    const sk = f.mat.skin.userData.u; sk.uScalp.value = st.groom || st.top ? 1 : 0; sk.uHair.value.set(O.color); sk.uShort.value = st.flat ? 1 : st.groom === 'fade' ? .7 : 0;
    for (const k in f.parts) if (k.startsWith('brow')) f.parts[k].mesh.material.userData.u.uHair.value.set(O.color).lerp(new THREE.Color('#a39c93'), O.gray * .8);
    this.field(); const D = f.data, g = st.groom && this.need(st.groom);
    if (g) { this.shade(0, st.groom, () => cover(D, g)); this.groom(this.s, st, g, M); } else if (!st.groom) { this.shade(0, st.top ? 'line' : 'none', st.top && (() => { const R = D.a.restMask, w = new Float32Array(D.nf); for (let i = 0; i < D.nf; i++) if (R[i * 3 + 1] > 17000) w[i] = ss(-6, 5, hairline(R[i * 3] / 30000, R[i * 3 + 1] / 30000, R[i * 3 + 2] / 30000)); return w; })); this.s.u.uPieces.value = this.s.u.uShine.value = 1; this.s.u.uFeather.value = 4; this.s.u.uRoot.value = .16; this.s.u.uTaper.value = .32; this.grow(st, M); }
    this.beard(M);
  }
  grow(st, M) {
    if (!st.top) return this.s.commit(0);
    const O = this.opt, rand = rng(7), N = Math.min(this.s.max, Math.floor(this.count * (st.n || 1))), rt = this.roots((x, y, z) => ss(-6.5, 6, hairline(x + .0016 * Math.sin(z * 900 + x * 700), y + .0022 * Math.sin(x * 640) * Math.sin(x * 233 + 1.), z)), N, rand, this.f.fine);
    const m = M.elements, c = this.c, S = this.scale, X = (x, y, z) => [m[0] * x + m[4] * y + m[8] * z, m[1] * x + m[5] * y + m[9] * z, m[2] * x + m[6] * y + m[10] * z];
    const hc = X(c[0], c[1], c[2]); hc[0] += m[12]; hc[1] += m[13]; hc[2] += m[14]; this.s.u.uCenter.value.set(...hc);
    const col = st.top > .15 ? this.colliders() : [], out = this.s.data, L = O.length, vol = st.vol * O.volume, grav = st.grav, part = ((st.part || 0) + O.part) / .1;
    const I = this.inv.elements, loc = (x, y, z, o) => { x -= hc[0]; y -= hc[1]; z -= hc[2]; o[0] = m[0] * x + m[1] * y + m[2] * z; o[1] = m[4] * x + m[5] * y + m[6] * z; o[2] = m[8] * x + m[9] * y + m[10] * z; };
    const o = [0, 0, 0], self = this; const hatOn = !!this.f.look.hat;
    const curtain = st.field === 'long' || st.field === 'part'; let sgn = 1, fb = 1; const cq = this.f.bone['spine01'].getWorldQuaternion(new THREE.Quaternion()), cz = new THREE.Vector3(0, 0, -1).applyQuaternion(cq), cl = Math.hypot(cz.x, cz.z) || 1, chest = [cz.x / cl, cz.z / cl];
    const face = p => { // front locks frame the face and neck instead of crossing them
      loc(p[0], p[1], p[2], o); if (o[2] < .015 * S || o[1] > .035 * S || o[1] < -.34 * S) return; const lim = .069 * S * ss(.035, -.015, o[1] / S) * lerp(1, .75, ss(-.12, -.3, o[1] / S)), v = o[0] * sgn; if (v >= lim) return;
      const e = (lim - v) * sgn; p[0] += m[0] * e; p[1] += m[1] * e; p[2] += m[2] * e; };
    const collide = (p, rad) => {
      loc(p[0], p[1], p[2], o); const r = Math.hypot(o[0], o[1], o[2]);
      if (r < .16 * S) { const R = self.R(o[0], o[1], o[2], r) + rad; if (r < R) { const k = R / r; const w = X(o[0] * k, o[1] * k, o[2] * k); p[0] = hc[0] + w[0]; p[1] = hc[1] + w[1]; p[2] = hc[2] + w[2]; } }
      for (const q of col) { const x = p[0] - q[0], y = p[1] - q[1], z = p[2] - q[2], t = sat((x * q[3] + y * q[4] + z * q[5]) / (q[3] * q[3] + q[4] * q[4] + q[5] * q[5])), dx = x - q[3] * t, dy = y - q[4] * t, dz = z - q[5] * t, d = Math.hypot(dx, dy, dz) || 1e-6, rr = q[6] + rad * .6; if (d < rr && q[7]) { // locks part around the shoulder, some in front and some behind
        const need = Math.sqrt(Math.max(0, rr * rr - dy * dy)), cur = -(dx * chest[0] + dz * chest[1]), e = (fb * need - cur) * .55; p[0] -= chest[0] * e; p[2] -= chest[1] * e; p[1] += (dy > 0 ? rr - d : 0) * .25; } else if (d < rr) { const k = rr / d - 1; p[0] += dx * k; p[1] += dy * k; p[2] += dz * k; } }
    };
    // gathering point and, for braids, the falling centre line
    let tie, tieW, axis, line; const tieLen = .30 * L;
    if (st.tie) {
      const l = Math.hypot(...st.tie), t = st.tie.map(a => a / l), r = this.R(t[0], t[1], t[2], 1) + (st.knot ? st.knot * .3 : .008); tie = t.map(a => a * r); tieW = X(...tie).map((a, i) => a + hc[i]); axis = X(...t);
      if (st.plait) {
        line = [[...tieW]]; let d = [axis[0] * .3, axis[1] * .3 - .8, axis[2] * .3]; const h = tieLen / 40;
        for (let i = 1; i <= 40; i++) { d[1] -= .16; const k = 1 / Math.hypot(...d); d = d.map(a => a * k); const p = line[i - 1].map((a, j) => a + d[j] * h); collide(p, .022); d = p.map((a, j) => a - line[i - 1][j]); const kk = h / Math.hypot(...d); line.push(p.map((a, j) => line[i - 1][j] + d[j] * kk)); d = d.map(a => a / h); }
      }
    }
    const sideW = X(1, 0, 0), backW = X(0, 0, -1), K = Math.floor(N / 34), clump = new Int32Array(N), grid = new Map(), key = (x, y, z) => Math.floor(x / .012) + ',' + Math.floor(y / .012) + ',' + Math.floor(z / .012), ph = new Float32Array(K * 2);
    for (let i = 0; i < K * 2; i++) ph[i] = rand();
    for (let i = 0; i < K; i++) { const r = Math.floor((i + .5) / K * N) * 6, k = key(rt[r], rt[r + 1], rt[r + 2]); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
    const p = [0, 0, 0], d = [0, 0, 0], cm = [0, 0, 0];
    for (let i = 0; i < N; i++) {
      const r = i * 6, x = rt[r] - c[0], y = rt[r + 1] - c[1], z = rt[r + 2] - c[2], ln = Math.hypot(x, y, z), nx = x / ln, ny = y / ln, nz = z / ln;
      let best = -1, bd = 9; const gx = Math.floor(rt[r] / .012), gy = Math.floor(rt[r + 1] / .012), gz = Math.floor(rt[r + 2] / .012);
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let e = -1; e < 2; e++) { const l = grid.get((gx + a) + ',' + (gy + b) + ',' + (gz + e)); if (l) for (const q of l) { const s = Math.floor((q + .5) / K * N) * 6, w = (rt[s] - rt[r]) ** 2 + (rt[s + 1] - rt[r + 1]) ** 2 + (rt[s + 2] - rt[r + 2]) ** 2; if (w < bd) { bd = w; best = q; } } }
      clump[i] = bd < 2.2e-4 ? best : -1;
      sgn = nx > part ? 1 : -1; fb = nz > -.12 ? 1 : -1; if (clump[i] >= 0) { const s = Math.floor((clump[i] + .5) / K * N) * 6; const gx0 = rt[s] - c[0], gl = Math.hypot(gx0, rt[s + 1] - c[1], rt[s + 2] - c[2]); if ((gx0 / gl > part ? 1 : -1) !== sgn) clump[i] = -1; }
      const u = rand(), j1 = rand() - .5, j2 = rand() - .5, j3 = rand() - .5, up = ss(.15, .65, ny), bk = ss(.1, -.5, nz);
      let len = lerp(lerp(st.side, st.back, bk), st.top, up) * L * S * (.72 + .36 * Math.sqrt(rand()));
      if (!st.tie && st.field !== 'long') len *= lerp(st.field === 'crown' ? .3 : .55, 1, ss(0, st.field === 'crown' ? 30 : 16, hairline(rt.rest[i * 3], rt.rest[i * 3 + 1], rt.rest[i * 3 + 2])));
      if (hatOn && ny > .1) len = Math.min(len, st.field === 'long' || st.tie ? len : .05);
      // combing direction on the scalp, head space
      if (st.field === 'forward') { cm[0] = nx * .35; cm[1] = -.1; cm[2] = 1 - bk * 1.1; if (up < .4) { cm[1] = -1; cm[2] = .1; } }
      else if (st.field === 'back') { cm[0] = nx * .15; cm[1] = up > .4 ? .1 : -.35; cm[2] = -1; }
      else if (st.field === 'part') { const s = nx * 10 - part * 10 > 0 ? 1 : -1; cm[0] = s * .9; cm[1] = up > .4 ? 0 : -1; cm[2] = s < 0 ? .25 : -.1; if (up < .4) cm[0] *= .2; }
      else if (st.field === 'long') { const s = nx > part ? 1 : -1, fr = ss(.1, .8, nz); cm[0] = s * (.9 + .3 * fr); cm[1] = -.55; cm[2] = -.42 * fr - .12; if (nz < -.25 || ny < .05) { cm[0] = nx; cm[2] = -.5; } }
      else if (st.field === 'gather') { cm[0] = tie[0] - x; cm[1] = tie[1] - y; cm[2] = tie[2] - z; }
      else { cm[0] = nx; cm[1] = -.35; cm[2] = nz + .35; }
      let k = cm[0] * nx + cm[1] * ny + cm[2] * nz; cm[0] -= k * nx; cm[1] -= k * ny; cm[2] -= k * nz; k = 1 / (Math.hypot(cm[0], cm[1], cm[2]) || 1); cm[0] *= k; cm[1] *= k; cm[2] *= k;
      const ms = st.mess || 0, lf = st.lift * (.7 + .6 * u) * (st.field === 'back' ? lerp(.3, 1.15, ss(.15, .75, nz)) : 1);
      const cw = X(cm[0] + j1 * ms, cm[1] + j2 * ms, cm[2] + j3 * ms), nw = X(nx, ny, nz);
      p[0] = m[0] * rt[r] + m[4] * rt[r + 1] + m[8] * rt[r + 2] + m[12]; p[1] = m[1] * rt[r] + m[5] * rt[r + 1] + m[9] * rt[r + 2] + m[13]; p[2] = m[2] * rt[r] + m[6] * rt[r + 1] + m[10] * rt[r + 2] + m[14];
      for (let a = 0; a < 3; a++) d[a] = nw[a] * lf + cw[a] * st.comb; k = 1 / Math.hypot(d[0], d[1], d[2]); d[0] *= k; d[1] *= k; d[2] *= k;
      const w0 = i * PTS * 4; let gathered = -1, gi = 0;
      if (st.tie) len = Math.max(len * (.8 + .2 * u), 0);
      const toTie = st.tie ? Math.hypot(tie[0] - x, tie[1] - y, tie[2] - z) * 1.22 : 0, inner = st.tie ? Math.max(4, Math.min(12, Math.ceil(toTie / .014))) : 0;
      const ang = rand() * 6.283, rad = Math.sqrt(rand());
      for (let j = 0; j < PTS; j++) {
        const t = j / SEG, q = w0 + j * 4, lay = .0015 + u * vol * ss(0, .25, t);
        if (j) {
          if (st.tie) {
            if (j <= inner) { // slide over the skull towards the tie
              const e = 1 / (inner - j + 1); for (let a = 0; a < 3; a++) { p[a] += (tieW[a] - p[a]) * e; } if (j < inner) collide(p, .002 + u * vol); gi = j;
              if (j === inner) for (let a = 0; a < 3; a++) d[a] = axis[a];
            } else if (st.knot) { // wrap around the bun
              const s = (j - inner) / (SEG - inner), R0 = st.knot * O.volume * S, th = ang + s * 5.2, la = (rad * 2 - 1) * 1.1 + Math.sin(s * 3 + ang) * .35, rr = R0 * (.82 + .2 * u);
              const a1 = Math.cos(th) * Math.cos(la) * rr, b1 = Math.sin(th) * Math.cos(la) * rr, c1 = Math.sin(la) * rr * .72, uy = [axis[1] * sideW[2] - axis[2] * sideW[1], axis[2] * sideW[0] - axis[0] * sideW[2], axis[0] * sideW[1] - axis[1] * sideW[0]], mx = ss(0, .18, s);
              for (let a = 0; a < 3; a++) p[a] = lerp(p[a], tieW[a] + axis[a] * R0 * .25 + sideW[a] * a1 + uy[a] * b1 + axis[a] * c1, mx);
            } else if (st.plait) {
              const s = (j - inner) / (SEG - inner), pos = s * 40 * (.97 + .03 * u), a0 = Math.min(39, Math.floor(pos)), fr = pos - a0, ls = i % 3, th = s * 6.283 * 4.2 * L + ls * 2.094, tp = lerp(1, .55, s) * S * (s > .93 ? 1.3 : 1);
              const bx = Math.sin(th) * .013 * tp + Math.cos(ang) * rad * .0085 * tp, bz = Math.sin(2 * th) * .0065 * tp + Math.sin(ang) * rad * .0085 * tp;
              for (let a = 0; a < 3; a++) p[a] = lerp(line[a0][a], line[a0 + 1][a], fr) + sideW[a] * bx + backW[a] * bz;
            } else {
              const s = (j - inner) / (SEG - inner), h = len * .82 / (SEG - inner); d[1] -= .42 + .1 * s; d[0] += j1 * .1; d[2] += j3 * .1; k = 1 / Math.hypot(d[0], d[1], d[2]); d[0] *= k; d[1] *= k; d[2] *= k;
              const fan = (.35 + .65 * Math.sin(Math.min(1, s * 1.6) * 1.6)) * .019 * S * rad * O.volume, px = p[0], py = p[1], pz = p[2]; p[0] += d[0] * h; p[1] += d[1] * h; p[2] += d[2] * h; collide(p, .012);
              d[0] = (p[0] - px) / h; d[1] = (p[1] - py) / h; d[2] = (p[2] - pz) / h;
              const ox = Math.cos(ang) * fan, oz = Math.sin(ang) * fan; out[q] = p[0] + sideW[0] * ox + backW[0] * oz; out[q + 1] = p[1] + sideW[1] * ox + backW[1] * oz; out[q + 2] = p[2] + sideW[2] * ox + backW[2] * oz; out[q + 3] = lerp(.45, 1, rad); continue;
            }
          } else {
            if (col.length && nz < .2) { const bw = .10 * (1 - t); d[0] += backW[0] * bw; d[1] += backW[1] * bw; d[2] += backW[2] * bw; } if (col.length) { // below the jaw, locks hang outside the neck and part around the shoulder
              const hx = p[0] - hc[0], hz = p[2] - hc[2], hl = Math.hypot(hx, hz) || 1, dt = (d[0] * hx + d[2] * hz) / hl; if (p[1] < hc[1] && dt < 0) { d[0] -= hx / hl * dt * .9; d[2] -= hz / hl * dt * .9; }
              if (p[1] < hc[1] - .13 * S) { const sg = nz > .2 ? -.16 : .2; d[0] += backW[0] * sg; d[2] += backW[2] * sg; } }
            const h = len / SEG, fall = grav * (.35 + t) * Math.min(1, len / .12), cb = st.comb * .16 * (1 - t);
            d[0] += cw[0] * cb; d[1] += cw[1] * cb - fall; d[2] += cw[2] * cb; k = 1 / Math.hypot(d[0], d[1], d[2]); const px = p[0], py = p[1], pz = p[2];
            p[0] += d[0] * k * h; p[1] += d[1] * k * h; p[2] += d[2] * k * h; collide(p, lay); if (curtain) face(p);
            d[0] = p[0] - px; d[1] = p[1] - py; d[2] = p[2] - pz; k = 1 / (Math.hypot(d[0], d[1], d[2]) || 1e-6); d[0] *= k; d[1] *= k; d[2] *= k;
            p[0] = px + d[0] * h; p[1] = py + d[1] * h; p[2] = pz + d[2] * h;
          }
        }
        out[q] = p[0]; out[q + 1] = p[1]; out[q + 2] = p[2]; out[q + 3] = lerp(lerp(.38, 1, ss(0, .35, t)), 1, u * .5) * lerp(.72, 1, u);
      }
    }
    // clumps pull neighbours into locks; curls give each lock its own phase
    const ca = (st.clump || 0), curl = (st.curl || 0) * O.wave * S, turns = st.turns || 0, src = ca ? out.slice(0, N * PTS * 4) : null;
    if (!st.knot && !st.plait && (ca || curl)) for (let i = 0; i < N; i++) {
      const b = clump[i]; if (b < 0) continue; const g = Math.floor((b + .5) / K * N), own = rand();
      const j0 = st.tie ? 13 : 0;
      for (let j = Math.max(1, j0); j < PTS; j++) {
        const t = (j - j0) / (SEG - j0), q = (i * PTS + j) * 4, e = (g * PTS + j) * 4, a = st.tie ? 0 : ca * ss(.05, .75, t) * (.75 + .25 * own); let x = lerp(out[q], src[e], a), y = lerp(out[q + 1], src[e + 1], a), z = lerp(out[q + 2], src[e + 2], a);
        if (curl) {
          const n0 = (g * PTS + Math.max(0, j - 1)) * 4, tx = src[e] - src[n0], ty = src[e + 1] - src[n0 + 1], tz = src[e + 2] - src[n0 + 2], l = Math.hypot(tx, ty, tz) || 1; let ax = tz / l, az = -tx / l, al = Math.hypot(ax, az); if (al < .2) { ax = 1; az = 0; al = 1; } ax /= al; az /= al;
          const bx = ty * az / l, by = (tz * ax - tx * az) / l, bz = -ty * ax / l, th = (ph[b] + t * turns * (.85 + .3 * ph[K + b])) * 6.283, am = curl * ss(.08, .5, t) * (.6 + .8 * ph[K + b]) * (1 + (own - .5) * .35), C = Math.cos(th) * am, Q = Math.sin(th) * am * .8;
          x += ax * C + bx * Q; y += by * Q; z += az * C + bz * Q;
        }
        out[q] = x; out[q + 1] = y; out[q + 2] = z;
      }
    }
    this.s.u.uSpread.value = .0023 * Math.sqrt(26000 / this.count); this.s.u.uWidth.value = .00017 * (st.w || 1) * Math.sqrt(26000 / this.count); this.s.commit(N);
  }
  // groomed styles arrive on demand; the last look stays up until the new one is here
  need(name) { const g = groomReady(name); if (!g) this.ready = Promise.all([this.ready, loadGroom(name)]).then(() => { clearTimeout(this.tw); this.tw = 0; if (!this.gone) { this.build(); this.onready?.(); } }, () => this.onfail?.()); return g; }
  groom(S, st, g, M) {
    const r = grow(this, g, st, M, S.data, SEG, Math.min(S.max, Math.ceil(g.n * Math.max(1, Math.round((g.k - 1) / SEG)) * this.share))); S.u.uPieces.value = r.pieces; const kids = S.u.uKids.value, live = r.N / r.pieces * kids;
    S.u.uCenter.value.set(...r.hc); if (st.face) S.u.uCenter.value.set(this.c[0], this.c[1] - .06, this.c[2]).applyMatrix4(M);
    S.u.uSpread.value = st.face ? .0011 : g.name === 'fade' ? .0016 : .0021; S.u.uWidth.value = (st.face ? .000085 : .00010) * (st.w || 1) * Math.sqrt((st.face ? 34000 : 42000) / Math.max(live, 9000)); S.u.uShine.value = st.flat ? .25 : 1; S.u.uFeather.value = st.fall ? 16 : 4; S.u.uRoot.value = st.fall ? .6 : .3; S.u.uTaper.value = st.flat ? .1 : .16; S.commit(r.N);
  }
  shade(ch, key, w) { // per-vertex cover under the hair, written once per style
    const D = this.f.data, at = this.f.body.geometry.attributes.aHair; if (this['k' + ch] === key) return; this['k' + ch] = key; const v = w?.(); for (let i = 0; i < D.nr; i++) at.array[i * 2 + ch] = v ? v[D.a.rv[i]] : 0; at.needsUpdate = true;
  }
  beard(M) {
    const O = this.opt, B = BEARDS[O.beard] || BEARDS.none, bu = this.f.mat.skin.userData.u.uBeard; bu.value = B.tint || 0;
    if (!B.face) { this.shade(1, 'none'); return this.b.commit(0); } const g = this.need('beard'); if (!g) return;
    this.shade(1, O.beard, () => cover(this.f.data, g, B.keep && (i => B.keep(i, g)))); this.groom(this.b, B, g, M);
  }
  // cheap rigid follow while a pose is being dragged
  follow() { const M = this.headMatrix(_m).multiply(this.inv); this.s.u.uFollow.value.copy(M); this.b.u.uFollow.value.copy(M); }
  dispose() { this.gone = true; this.s.dispose(); this.b.dispose(); this.group.removeFromParent(); }
}
const _m = new THREE.Matrix4();
