// Painter's views of the same figure: simple forms, planes, gesture and construction lines.
import * as THREE from '../assets/vendor/three.module.min.js';
import { shared, WEAR } from './materials.js';
const V = THREE.Vector3;

export class Planes { // every region of the surface shares one normal, in the spirit of a plaster planes head
  constructor(fig) {
    const D = fig.data, t = D.tri, n = t.length, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); this.f = fig;
    for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { si[i * 4 + k] = D.skI[t[i] * 4 + k]; sw[i * 4 + k] = D.skW[t[i] * 4 + k]; }
    const col = new Float32Array(n * 3), R = D.a.restMask, nw = new Float32Array(n), wear = fig.look.outfit === 'studio' ? fig.hasTop() ? 2 : 1 : 0; for (let i = 0; i < n; i++) { const v = D.a.rv[t[i]]; for (let k = 0; k < 3; k++) col[i * 3 + k] = R[v * 3 + k] / 3e4; nw[i] = D.neckW ? D.neckW[v] : 0; }
    const g = this.g = new THREE.BufferGeometry(); g.setAttribute('aRest', new THREE.BufferAttribute(col, 3)); g.setAttribute('aNeck', new THREE.BufferAttribute(nw, 1)); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    this.mesh = fig.skinned(g, new THREE.MeshPhysicalMaterial({ color: '#b9b1a6', roughness: .8, specularIntensity: .25 })); this.mesh.material.onBeforeCompile = s => {
      s.uniforms.uWear = { value: wear }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aRest; attribute float aNeck; varying vec3 vRest; varying float vNeck;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = aRest; vNeck = aNeck;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest; varying float vNeck; uniform float uWear;\n' + WEAR).replace('#include <color_fragment>', 'float wd = uWear > .5 ? wearD(vRest) : -1.; if (uWear > 1.5) wd = mix(wd, vNeck, smoothstep(.42, .46, vRest.y) * smoothstep(.15, .13, abs(vRest.x))); float wa = max(fwidth(wd), 1e-5); diffuseColor.rgb *= mix(1., .6, smoothstep(-wa, wa, wd));');
    }; this.mesh.visible = false;
  }
  update() {
    const f = this.f, D = f.data, t = D.tri, rv = D.a.rv, P = f.fine, pl = D.a.planes, m = 1 + pl.reduce((a, b) => a > b ? a : b, 0), N = new Float32Array(m * 3), p = this.g.attributes.position, q = this.g.attributes.normal;
    for (let i = 0; i < t.length; i++) { const v = rv[t[i]] * 3; p.array[i * 3] = P[v]; p.array[i * 3 + 1] = P[v + 1]; p.array[i * 3 + 2] = P[v + 2]; }
    const A = p.array; for (let i = 0; i < t.length; i += 3) { const o = i * 3, r = pl[i / 6 | 0] * 3, ux = A[o + 3] - A[o], uy = A[o + 4] - A[o + 1], uz = A[o + 5] - A[o + 2], vx = A[o + 6] - A[o], vy = A[o + 7] - A[o + 1], vz = A[o + 8] - A[o + 2]; N[r] += uy * vz - uz * vy; N[r + 1] += uz * vx - ux * vz; N[r + 2] += ux * vy - uy * vx; }
    for (let i = 0; i < N.length; i += 3) { const l = 1 / (Math.hypot(N[i], N[i + 1], N[i + 2]) || 1); N[i] *= l; N[i + 1] *= l; N[i + 2] *= l; }
    // a narrow bevel between planes: average the plane normals that meet at each vertex, twice
    const nf = D.nf, W = this.w ||= new Float32Array(nf * 3); let Q = null;
    for (let k = 0; k < 2; k++) { W.fill(0); for (let i = 0; i < t.length; i++) { const v = rv[t[i]] * 3, r = pl[i / 6 | 0] * 3, f = Q ? Q.subarray((i / 6 | 0) * 3) : N.subarray(r); W[v] += f[0]; W[v + 1] += f[1]; W[v + 2] += f[2]; }
      for (let i = 0; i < W.length; i += 3) { const l = 1 / (Math.hypot(W[i], W[i + 1], W[i + 2]) || 1); W[i] *= l; W[i + 1] *= l; W[i + 2] *= l; }
      if (!k) { Q = new Float32Array(t.length / 2); for (let i = 0; i < t.length; i++) { const v = rv[t[i]] * 3, o = (i / 6 | 0) * 3; Q[o] += W[v]; Q[o + 1] += W[v + 1]; Q[o + 2] += W[v + 2]; } } }
    for (let i = 0; i < t.length; i++) { const v = rv[t[i]] * 3; q.array[i * 3] = W[v]; q.array[i * 3 + 1] = W[v + 1]; q.array[i * 3 + 2] = W[v + 2]; }
    p.needsUpdate = q.needsUpdate = true;
  }
}

export class Forms { // boxes, eggs and tapered cylinders hung on the real skeleton
  constructor(fig) { this.f = fig; this.m = new THREE.MeshPhysicalMaterial({ color: '#b9b1a6', roughness: .85, specularIntensity: .2, flatShading: false }); this.list = []; }
  clear() { for (const o of this.list) { o.removeFromParent(); o.geometry.dispose(); } this.list = []; }
  build() {
    this.clear(); const f = this.f, D = f.data, H = n => f.heads[D.index[n]], T = n => f.tails[D.index[n]], sh = f.shape, k = f.stature / 1.62, wt = 1 + (sh.weight - .5) * .7 + (sh.muscle - .5) * .25, mm = f.shape.gender;
    const put = (bone, geo, pos, quat) => { const m = new THREE.Mesh(geo, this.m); m.castShadow = m.receiveShadow = true; m.position.copy(pos).sub(H(bone)); if (quat) m.quaternion.copy(quat); f.bone[bone].add(m); this.list.push(m); return m; };
    const limb = (bone, a, b, r1, r2, flat = 1) => { const d = b.clone().sub(a), L = d.length(), g = new THREE.CylinderGeometry(r2 * k * wt, r1 * k * wt, L * .94, 20, 1); if (flat !== 1) g.scale(1, 1, flat); put(bone, g, a.clone().lerp(b, .5), new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.normalize())); };
    const ball = (bone, p, r) => put(bone, new THREE.SphereGeometry(r * k * wt, 20, 14), p);
    const box = (bone, p, w, h, d, tx = 1, tz = 1, q) => { const g = new THREE.BoxGeometry(w * k, h * k, d * k), a = g.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) < 0) { a.setX(i, a.getX(i) * tx); a.setZ(i, a.getZ(i) * tz); } g.computeVertexNormals(); return put(bone, g.toNonIndexed(), p, q); };
    // head: cranium ball, face wedge
    const e = H('eye.L').clone().add(H('eye.R')).multiplyScalar(.5), c = new V(0, e.y + .032 * k, e.z - .07 * k); const cr = put('head', new THREE.SphereGeometry(.088 * k, 28, 20), c); cr.scale.set(.86, 1, 1.08);
    box('head', new V(0, e.y - .042 * k, e.z - .022 * k), .118, .125, .10, .52, .62); box('head', new V(0, e.y - .022 * k, e.z + .036 * k), .017, .045, .03, 1.7, 1.2);
    limb('neck02', H('spine01').clone().lerp(H('neck01'), .6), H('head').clone().lerp(H('neck03'), .2), .052 + .008 * mm, .046 + .008 * mm);
    const rib = put('spine02', new THREE.SphereGeometry(.15 * k, 28, 20), H('spine02').clone().lerp(H('spine01'), .55).add(new V(0, 0, .02 * k))); rib.scale.set((.9 + .14 * mm) * Math.sqrt(wt), 1.12, .72 * wt);
    limb('spine04', H('spine05'), H('spine02'), .098, .10, .8); box('root', H('upperleg01.L').clone().add(H('upperleg01.R')).multiplyScalar(.5).add(new V(0, .045 * k, 0)), (.30 - .02 * mm) * Math.sqrt(wt), .17, .18 * wt, .78, .85);
    for (const s of ['L', 'R']) {
      const B = n => H(n + '.' + s), b = n => n + '.' + s; ball(b('upperarm01'), B('upperarm01'), .055 + .008 * mm); limb(b('upperarm01'), B('upperarm01'), B('lowerarm01'), .044 + .006 * mm, .036); ball(b('lowerarm01'), B('lowerarm01'), .035); limb(b('lowerarm02'), B('lowerarm01'), B('wrist'), .037, .024);
      limb(b('clavicle'), B('clavicle'), B('upperarm01'), .02, .024);
      const kn = B('finger3-1'), w = B('wrist'), y = kn.clone().sub(w), L = y.length(); y.normalize(); const x = B('finger5-1').sub(B('finger2-1')); x.addScaledVector(y, -x.dot(y)).normalize(); const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)));
      box(b('wrist'), w.clone().lerp(kn, .5), .078, L / k, .026, .7, 1.1, q);
      for (let i = 1; i <= 5; i++) for (let j = 1; j <= 3; j++) { const n = `finger${i}-${j}.${s}`, r = .0095 - j * .0011 + (i === 1 ? .002 : 0); const e = T(n), a = H(n); if (e.distanceTo(a) > .05 * k || j === 3) e.copy(a).addScaledVector(a.clone().sub(H(`finger${i}-${j - 1 || 1}.${s}`)).normalize(), .022 * k); limb(n, a, e, r, r * .85); }
      ball(b('upperleg01'), B('upperleg01').lerp(B('lowerleg01'), .06), .082); limb(b('upperleg01'), B('upperleg01').lerp(B('lowerleg01'), .06), B('lowerleg01'), .08, .052); ball(b('lowerleg01'), B('lowerleg01'), .052); limb(b('lowerleg01'), B('lowerleg01').lerp(B('foot'), .02), B('foot'), .053, .031); ball(b('foot'), B('foot'), .034);
      const ft = B('foot'), to = B('toe3-1'), fl = f.floorY; const g = new THREE.BoxGeometry(.078 * k, .06 * k, (to.z - ft.z) + .06 * k), a = g.attributes.position; for (let i = 0; i < a.count; i++) { if (a.getY(i) > 0 && a.getZ(i) > 0) a.setY(i, -.004 * k); if (a.getZ(i) < 0) a.setX(i, a.getX(i) * .72); } g.computeVertexNormals(); put(b('foot'), g.toNonIndexed(), new V((ft.x + to.x) / 2, fl + .03 * k, (ft.z + to.z) / 2 - .02 * k)); box(b('toe3-1'), new V(to.x, fl + .013 * k, to.z + .034 * k), .084, .026, .055);
    }
    for (const o of this.list) { const g = o.geometry; if (!g.index) g.computeVertexNormals(); }
  }
  show(on) { if (on && !this.list.length) this.build(); for (const o of this.list) o.visible = on; }
}

// Gesture drawn over the picture. P projects a world point to canvas pixels.
export function drawGesture(x, rig, P, view, ink, accent, k) {
  const g = n => rig.pos(n), p = (n) => P(g(n)), L = s => n => n + '.' + s; x.save(); x.lineCap = x.lineJoin = 'round';
  const stroke = (pts, w, c = ink, a = 1) => { x.globalAlpha = a; x.strokeStyle = c; x.lineWidth = w * k; x.beginPath(); x.moveTo(...pts[0]); if (pts.length === 2) x.lineTo(...pts[1]); else { for (let i = 0; i < pts.length - 1; i++) { const a0 = pts[Math.max(0, i - 1)], a1 = pts[i], a2 = pts[i + 1], a3 = pts[Math.min(pts.length - 1, i + 2)]; x.bezierCurveTo(a1[0] + (a2[0] - a0[0]) / 6, a1[1] + (a2[1] - a0[1]) / 6, a2[0] - (a3[0] - a1[0]) / 6, a2[1] - (a3[1] - a1[1]) / 6, a2[0], a2[1]); } } x.stroke(); };
  const mid = (a, b, t = .5) => a.clone().lerp(b, t), q = rig.worldQ('head'), h = g('head'), hs = rig.f.stature / 1.62;
  // egg shapes for the skull, ribcage and pelvis: great circles of an ellipsoid
  const ell = (c, qq, r, w, ax, a = .9) => { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * 6.2832, v = ax === 'x' ? new V(0, Math.cos(t) * r[1], Math.sin(t) * r[2]) : ax === 'y' ? new V(Math.cos(t) * r[0], 0, Math.sin(t) * r[2]) : new V(Math.cos(t) * r[0], Math.sin(t) * r[1], 0); v.applyQuaternion(qq).add(c); pts.push([P(v), v]); } x.lineWidth = w * k; x.strokeStyle = ink; for (let i = 0; i < 40; i++) { const n = pts[i][1].clone().sub(c), f = n.dot(view.clone().sub(c)) > 0; x.globalAlpha = f ? a : a * .22; x.beginPath(); x.moveTo(...pts[i][0]); x.lineTo(...pts[i + 1][0]); x.stroke(); } };
  const outline = (c, qq, r, w) => { const vd = view.clone().sub(c).applyQuaternion(qq.clone().invert()).divide(new V(...r)).normalize(), u = new V(0, 1, 0).cross(vd).normalize(), v = vd.clone().cross(u), pts = []; for (let i = 0; i <= 48; i++) { const t = i / 48 * 6.2832; pts.push(P(u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v, Math.sin(t)).multiply(new V(...r)).applyQuaternion(qq).add(c))); } stroke(pts, w); };
  const hc = new V(0, .115 * hs, .045 * hs).applyQuaternion(q).add(h), hr = [.075 * hs, .108 * hs, .092 * hs]; outline(hc, q, hr, 2.2); ell(hc, q, hr, 1.2, 'x', .7); ell(new V(0, .1 * hs, .045 * hs).applyQuaternion(q).add(h), q, [hr[0], hr[1], hr[2]], 1.2, 'y', .7);
  const cq = rig.worldQ('spine02'), cc = mid(g('spine02'), g('spine01'), .55), cr = [.145 * hs, .165 * hs, .11 * hs]; outline(cc, cq, cr, 1.8); ell(cc, cq, cr, 1, 'x', .55); ell(new V(0, -.05, 0).applyQuaternion(cq).add(cc), cq, [cr[0] * .95, 1, cr[2] * .95], 1, 'y', .45);
  const pq = rig.worldQ('root'), pc = new V(0, .03, 0).applyQuaternion(pq).add(g('root')), pr = [.145 * hs, .095 * hs, .105 * hs]; outline(pc, pq, pr, 1.8); ell(pc, pq, pr, 1, 'x', .55); ell(new V(0, .05, 0).applyQuaternion(pq).add(pc), pq, [pr[0] * .9, 1, pr[2] * .9], 1, 'y', .45);
  for (const s of ['L', 'R']) {
    const n = L(s), side = new V(s === 'L' ? .05 : -.05, 0, 0); const bow = (a, b, amt, w) => { const A = g(a), B = g(b), d = B.clone().sub(A), o = new V(0, 0, 1).applyQuaternion(rig.worldQ(a)); const m1 = mid(A, B, .4).addScaledVector(o, amt * d.length()); stroke([P(A), P(m1), P(B)], w); };
    bow(n('upperarm01'), n('lowerarm01'), .06, 2.4); bow(n('lowerarm01'), n('wrist'), -.04, 2.1); stroke([p(n('wrist')), p(n('finger3-1')), p(n('finger3-3'))], 1.7); stroke([p(n('wrist')), p(n('finger1-2')), p(n('finger1-3'))], 1.2);
    bow(n('upperleg01'), n('lowerleg01'), .08, 2.8); bow(n('lowerleg01'), n('foot'), -.07, 2.5); stroke([p(n('foot')), p(n('toe3-1')), p(n('toe3-3'))], 2);
    for (const j of ['upperarm01', 'lowerarm01', 'wrist', 'upperleg01', 'lowerleg01', 'foot']) { const c = p(n(j)); x.globalAlpha = 1; x.fillStyle = ink; x.beginPath(); x.arc(...c, 2.6 * k, 0, 7); x.fill(); }
  }
  // tilt of shoulders and hips, then the line of action
  const ext = (a, b, e) => { const A = P(a), B = P(b), d = [B[0] - A[0], B[1] - A[1]]; return [[A[0] - d[0] * e, A[1] - d[1] * e], [B[0] + d[0] * e, B[1] + d[1] * e]]; };
  stroke(ext(g('upperarm01.L'), g('upperarm01.R'), .28), 1.6, accent, .85); stroke(ext(g('upperleg01.L'), g('upperleg01.R'), .55), 1.6, accent, .85);
  const fl = g('foot.L'), fr = g('foot.R'), com = centre(rig), low = Math.min(fl.y, fr.y), wl = Math.exp(-(fl.y - low) * 30) / (.02 + Math.hypot(fl.x - com.x, fl.z - com.z)), wr = Math.exp(-(fr.y - low) * 30) / (.02 + Math.hypot(fr.x - com.x, fr.z - com.z)), s = wl > wr ? 'L' : 'R';
  stroke([P(new V(0, .2 * hs, .02).applyQuaternion(q).add(h)), p('neck01'), p('spine02'), p('spine04'), P(mid(g('root'), g('upperleg01.' + s), .45)), p('lowerleg01.' + s), p('foot.' + s)], 4.2, accent, 1);
  // balance: centre of mass dropped to the floor
  const f = com.clone(); f.y = 0; x.setLineDash([5 * k, 6 * k]); stroke([P(com), P(f)], 1.2, accent, .8); x.setLineDash([]); x.globalAlpha = 1; x.strokeStyle = accent; x.lineWidth = 1.4 * k; const c = P(com), b = P(f); x.beginPath(); x.arc(...c, 6 * k, 0, 7); x.moveTo(c[0] - 6 * k, c[1]); x.lineTo(c[0] + 6 * k, c[1]); x.moveTo(c[0], c[1] - 6 * k); x.lineTo(c[0], c[1] + 6 * k); x.moveTo(b[0] - 9 * k, b[1]); x.lineTo(b[0] + 9 * k, b[1]); x.stroke(); x.restore();
}
export function centre(rig) { const M = [['head', null, .08], ['spine02', 'spine01', .27], ['root', 'spine04', .23]]; for (const s of ['L', 'R']) M.push(['upperarm01.' + s, 'lowerarm01.' + s, .027], ['lowerarm01.' + s, 'wrist.' + s, .022], ['upperleg01.' + s, 'lowerleg01.' + s, .11], ['lowerleg01.' + s, 'foot.' + s, .05]); const c = new V(); let t = 0; for (const [a, b, w] of M) { const p = rig.pos(a); if (b) p.lerp(rig.pos(b), .5); c.addScaledVector(p, w); t += w; } return c.divideScalar(t); }

// composition guides inside a frame rectangle
export const GUIDES = { none: 'None', thirds: 'Thirds', golden: 'Golden section', spiral: 'Golden spiral', diagonals: 'Diagonals', armature: 'Armature', cross: 'Centre' };
export function drawGuide(x, kind, X, Y, W, H, k) {
  x.save(); x.strokeStyle = 'rgba(242,239,234,.42)'; x.lineWidth = k; x.beginPath(); const l = (a, b, c, d) => { x.moveTo(X + a * W, Y + b * H); x.lineTo(X + c * W, Y + d * H); };
  if (kind === 'thirds' || kind === 'golden') for (const t of kind === 'thirds' ? [1 / 3, 2 / 3] : [.382, .618]) { l(t, 0, t, 1); l(0, t, 1, t); }
  if (kind === 'cross') { l(.5, 0, .5, 1); l(0, .5, 1, .5); } if (kind === 'diagonals' || kind === 'armature') { l(0, 0, 1, 1); l(1, 0, 0, 1); }
  if (kind === 'armature') { l(0, 0, .5, 1); l(.5, 1, 1, 0); l(0, 1, .5, 0); l(.5, 0, 1, 1); l(0, 0, 1, .5); l(0, 1, 1, .5); l(1, 0, 0, .5); l(1, 1, 0, .5); l(.5, 0, .5, 1); l(0, .5, 1, .5); }
  x.stroke(); if (kind === 'spiral') { let a = 0, b = 0, w = W, h = H, d = W >= H ? 0 : 1; x.beginPath(); const F = .618034; for (let i = 0; i < 9; i++) { const m = (d + (W >= H ? 0 : 0)) % 4; let rw, rh; if (m === 0) { rw = w * F; rh = h; x.ellipse(X + a + rw, Y + b + rh, rw, rh, 0, Math.PI, 1.5 * Math.PI); a += rw; w -= rw; } else if (m === 1) { rw = w; rh = h * F; x.ellipse(X + a, Y + b + rh, rw, rh, 0, -Math.PI / 2, 0); b += rh; h -= rh; } else if (m === 2) { rw = w * F; rh = h; x.ellipse(X + a + w - rw, Y + b, rw, rh, 0, 0, Math.PI / 2); w -= rw; } else { rw = w; rh = h * F; x.ellipse(X + a + rw, Y + b + h - rh, rw, rh, 0, Math.PI / 2, Math.PI); h -= rh; } d++; } x.stroke(); }
  x.restore();
}
