// Posing: logical joints over the anatomical rig, twist spread along the forearm and thigh,
// shoulder girdle that follows the arm, analytic limb IK and pinned hands and feet.
import * as THREE from '../assets/vendor/three.module.min.js';
const V = THREE.Vector3, Q = THREE.Quaternion, rad = Math.PI / 180, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const v = () => new V(), I = new Q();

export const JOINTS = {
  pelvis: { b: ['root'], label: 'Pelvis' }, waist: { b: ['spine05', 'spine04', 'spine03'], label: 'Waist' }, chest: { b: ['spine02', 'spine01'], label: 'Chest' },
  neck: { b: ['neck01', 'neck02', 'neck03'], label: 'Neck' }, head: { b: ['head'], label: 'Head' }
};
for (const s of ['L', 'R']) {
  const n = s === 'L' ? 'Left' : 'Right';
  Object.assign(JOINTS, {
    ['clavicle' + s]: { b: ['clavicle.' + s], label: n + ' shoulder' }, ['arm' + s]: { b: ['upperarm01.' + s, 'upperarm02.' + s], limb: 'lowerarm01.' + s, tw: .35, label: n + ' upper arm' },
    ['elbow' + s]: { b: ['lowerarm01.' + s, 'lowerarm02.' + s], limb: 'wrist.' + s, tw: .3, label: n + ' forearm' }, ['hand' + s]: { b: ['wrist.' + s], label: n + ' hand' },
    ['thigh' + s]: { b: ['upperleg01.' + s, 'upperleg02.' + s], limb: 'lowerleg01.' + s, tw: .4, label: n + ' thigh' }, ['knee' + s]: { b: ['lowerleg01.' + s, 'lowerleg02.' + s], limb: 'foot.' + s, tw: .4, label: n + ' shin' },
    ['foot' + s]: { b: ['foot.' + s], label: n + ' foot' }, ['toes' + s]: { b: ['toe1-1.' + s], label: n + ' toes' }
  });
}
// what you can grab on the figure, and which bone marks its place
export const HANDLES = { head: ['head', 'Head'], neck: ['neck02', 'Neck'], chest: ['spine01', 'Chest'], waist: ['spine03', 'Waist'], pelvis: ['root', 'Pelvis'],
  clavicleL: ['upperarm01.L', 'Left shoulder'], clavicleR: ['upperarm01.R', 'Right shoulder'], elbowL: ['lowerarm01.L', 'Left elbow'], elbowR: ['lowerarm01.R', 'Right elbow'], handL: ['wrist.L', 'Left hand'], handR: ['wrist.R', 'Right hand'],
  thighL: ['upperleg01.L', 'Left hip'], thighR: ['upperleg01.R', 'Right hip'], kneeL: ['lowerleg01.L', 'Left knee'], kneeR: ['lowerleg01.R', 'Right knee'], footL: ['foot.L', 'Left foot'], footR: ['foot.R', 'Right foot'], toesL: ['toe2-1.L', 'Left toes'], toesR: ['toe2-1.R', 'Right toes'] };

export const HAND_POSES = {
  relaxed: { label: 'Relaxed', c: [.30, .16, .22, .27, .32], s: .08, t: .2 }, open: { label: 'Open', c: [0, 0, 0, 0, 0], s: .2, t: 0 }, splay: { label: 'Splayed', c: [-.1, -.08, -.08, -.08, -.08], s: 1, t: -.3 },
  fist: { label: 'Fist', c: [.75, .98, 1, 1, 1], s: 0, t: .8 }, point: { label: 'Pointing', c: [.65, 0, .92, .97, 1], s: 0, t: .7 }, brush: { label: 'Holding a brush', c: [.42, .42, .52, .66, .74], s: 0, t: .75 },
  pinch: { label: 'Pinch', c: [.46, .52, .36, .26, .2], s: .1, t: .85 }, claw: { label: 'Tense claw', c: [.4, .5, .5, .52, .55], s: .8, t: .1 }, cup: { label: 'Cupped', c: [.25, .32, .34, .36, .38], s: -.1, t: .55 }, grip: { label: 'Gripping', c: [.55, .62, .66, .7, .74], s: 0, t: .8 }
};

export class Rig {
  constructor(fig) { this.f = fig; this.pins = { footL: true, footR: true, handL: false, handR: false }; this.hands = { L: structuredClone(HAND_POSES.relaxed), R: structuredClone(HAND_POSES.relaxed) }; }
  static second(j) { return JOINTS[j].b[1]; }
  bone(n) { return this.f.bone[n]; }
  rest(n, o = v()) { return o.copy(this.f.heads[this.f.data.index[n]]); }
  pos(n, o = v()) { return this.bone(n).getWorldPosition(o); }
  update() { this.f.group.updateMatrixWorld(true); }
  parentQ(j) { const o = new Q(); this.bone(JOINTS[j].b[0]).parent.getWorldQuaternion(o); return o; }
  getQ(j) { const o = new Q(); for (const b of JOINTS[j].b) o.multiply(this.bone(b).quaternion); return o; }
  setQ(j, q) {
    const J = JOINTS[j]; q = q.clone().normalize(); if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w);
    if (J.limb) {
      const a = this.rest(J.limb).sub(this.rest(J.b[0])).normalize(), d = a.x * q.x + a.y * q.y + a.z * q.z, t = new Q(a.x * d, a.y * d, a.z * d, q.w); if (t.lengthSq() < 1e-8) t.identity(); else t.normalize();
      const s = q.clone().multiply(t.clone().invert()), t1 = I.clone().slerp(t, J.tw), t2 = t1.clone().invert().multiply(t);
      this.bone(J.b[0]).quaternion.copy(s.multiply(t1)); this.bone(J.b[1]).quaternion.copy(t2);
    } else if (j.startsWith('toes')) { const s = j.slice(-1); for (let i = 1; i < 6; i++) this.bone(`toe${i}-1.${s}`).quaternion.copy(q); }
    else { const n = J.b.length, p = I.clone().slerp(q, 1 / n); for (const b of J.b) this.bone(b).quaternion.copy(p); }
  }
  // rotate a joint by a world-space delta
  turn(j, dq) { const p = this.parentQ(j), pi = p.clone().invert(); this.setQ(j, pi.multiply(dq).multiply(p).multiply(this.getQ(j))); this.update(); }
  aim(j, from, to) { const a = from.clone().normalize(), b = to.clone().normalize(); if (a.lengthSq() && b.lengthSq()) this.turn(j, new Q().setFromUnitVectors(a, b)); }
  // the collarbone lifts and swings with the arm, about a third of the way
  girdle(s) { const d = this.pos('lowerarm01.' + s).sub(this.pos('upperarm01.' + s)).normalize(), q = new Q(); this.bone('spine01').getWorldQuaternion(q); d.applyQuaternion(q.invert()); const k = clamp((Math.asin(clamp(d.y, -1, 1)) + .15) / 1.6, 0, 1), sg = s === 'L' ? 1 : -1; return new Q().setFromEuler(new THREE.Euler(0, -sg * clamp(d.z, -.5, 1) * 13 * rad, sg * k * 26 * rad)); }
  limb(j1, j2, end, target, poleHint, opts = {}) {
    const A = this.pos(JOINTS[j1].b[0]), B = this.pos(JOINTS[j2].b[0]), C = this.pos(end), a = A.distanceTo(B), b = B.distanceTo(C), t = target.clone().sub(A); let L = t.length(); const mx = (a + b) * .9985, mn = Math.abs(a - b) + .16 * Math.min(a, b);
    L = clamp(L, mn, mx); t.normalize(); let pole = B.clone().sub(A); const ac = C.clone().sub(A).normalize(); pole.addScaledVector(ac, -pole.dot(ac));
    // carry the current bend direction along with the new aim
    if (pole.length() < .012 * (a + b)) pole = poleHint.clone(); else { pole.normalize(); if (poleHint && pole.dot(poleHint) < -.2 && opts.knee) pole.copy(poleHint); }
    pole.applyQuaternion(new Q().setFromUnitVectors(ac, t)); if (opts.pole) pole.copy(opts.pole); pole.addScaledVector(t, -pole.dot(t)).normalize();
    const c = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), sn = Math.sqrt(1 - c * c), B2 = A.clone().addScaledVector(t, c * a).addScaledVector(pole, sn * a), C2 = A.clone().addScaledVector(t, L);
    this.aim(j1, B.sub(A), B2.clone().sub(A)); const B3 = this.pos(JOINTS[j2].b[0]), C3 = this.pos(end); this.aim(j2, C3.sub(B3), C2.sub(B3));
  }
  poleHint(kind, s) { const q = new Q(); this.bone(kind === 'leg' ? 'root' : 'spine01').getWorldQuaternion(q); return (kind === 'leg' ? new V(s === 'L' ? .15 : -.15, 0, 1) : new V(s === 'L' ? .35 : -.35, -.4, -1)).normalize().applyQuaternion(q); }
  worldQ(n) { return this.bone(n).getWorldQuaternion(new Q()); }
  setWorldQ(n, q) { const b = this.bone(n), p = new Q(); b.parent.getWorldQuaternion(p); b.quaternion.copy(p.invert().multiply(q)); this.update(); }
  hold() { const h = {}; for (const k in this.pins) if (this.pins[k]) { const s = k.slice(-1), n = (k.startsWith('foot') ? 'foot.' : 'wrist.') + s; h[k] = { p: this.pos(n), q: this.worldQ(n), n, s }; } return h; }
  restore(h, skip) { for (const k in h) { if (k === skip) continue; const { p, q, n, s } = h[k]; k.startsWith('foot') ? this.limb('thigh' + s, 'knee' + s, n, p, this.poleHint('leg', s), { knee: true }) : this.limb('arm' + s, 'elbow' + s, n, p, this.poleHint('arm', s)); this.setWorldQ(n, q); } }
  // ---- dragging: always solved from the pose the drag started with, so it never drifts ----
  begin(h) { this.update(); this.drag = { h, pose: this.get(), hold: this.hold(), start: this.pos(HANDLES[h][0]) }; }
  move(target) {
    const { h, pose, hold, start } = this.drag; this.set(pose, true); const s = h.slice(-1), T = target.clone();
    if (h === 'pelvis') { const d = T.clone().sub(start), g = this.f.group.getWorldQuaternion(new Q()).invert(); this.f.root.position.add(d.applyQuaternion(g)); this.update(); this.restore(hold); }
    else if (h.startsWith('hand')) {
      const reach = () => { const A = this.pos('upperarm01.' + s), l = A.distanceTo(this.pos('lowerarm01.' + s)) + this.pos('lowerarm01.' + s).distanceTo(this.pos('wrist.' + s)); return A.distanceTo(T) / l; };
      const g0 = this.girdle(s); this.limb('arm' + s, 'elbow' + s, 'wrist.' + s, T, this.poleHint('arm', s)); this.follow(s, g0);
      for (let i = 0; i < 4 && reach() > .985; i++) for (const [j, w] of [['chest', .22], ['waist', .22]]) { const P = this.pos(JOINTS[j].b[0]), A = this.pos('upperarm01.' + s), q = new Q().setFromUnitVectors(A.clone().sub(P).normalize(), T.clone().sub(P).normalize()); this.turn(j, I.clone().slerp(q, w * clamp((reach() - .95) * 3, .1, 1))); }
      this.limb('arm' + s, 'elbow' + s, 'wrist.' + s, T, this.poleHint('arm', s)); this.restore(hold, h);
    }
    else if (h.startsWith('foot')) { const q = this.worldQ('foot.' + s); this.limb('thigh' + s, 'knee' + s, 'foot.' + s, T, this.poleHint('leg', s), { knee: true }); this.setWorldQ('foot.' + s, q); }
    else if (h.startsWith('elbow') || h.startsWith('knee')) {
      const arm = h.startsWith('elbow'), j1 = (arm ? 'arm' : 'thigh') + s, end = (arm ? 'wrist.' : 'foot.') + s, k = (arm ? 'hand' : 'foot') + s, A = this.pos(JOINTS[j1].b[0]);
      if (hold[k]) { const C = this.pos(end), q = this.worldQ(end), ax = C.clone().sub(A).normalize(), p = T.clone().sub(A); p.addScaledVector(ax, -p.dot(ax)); if (p.length() > .01) { this.limb(j1, h, end, C, p, { pole: p.normalize() }); this.setWorldQ(end, q); } }
      else { const g0 = arm && this.girdle(s); this.aim(j1, this.pos(HANDLES[h][0]).sub(A), T.clone().sub(A)); if (arm) this.follow(s, g0); }
    }
    else if (h.startsWith('clavicle')) { const A = this.pos('clavicle.' + s); this.aim(h, this.pos('upperarm01.' + s).sub(A), T.sub(A)); this.restore(hold); }
    else if (h.startsWith('thigh')) { const A = this.pos('root').add(this.pos('upperleg01.' + (s === 'L' ? 'R' : 'L'))).multiplyScalar(.5); this.aim('pelvis', this.pos('upperleg01.' + s).sub(A), T.sub(A)); this.restore(hold); }
    else if (h.startsWith('toes')) { const A = this.pos('foot.' + s); this.aim('foot' + s, this.pos('toe2-1.' + s).sub(A), T.sub(A)); }
    else { // spine, neck, head: bend the segment below the point you hold
      const [js, base] = { chest: [['waist', 'chest'], 'spine05'], waist: [['waist'], 'spine05'], neck: [['chest'], 'spine02'], head: [['neck', 'head'], 'neck01'] }[h], A = this.pos(base), tip = h === 'head' ? this.headTip() : this.pos(HANDLES[h][0]), to = h === 'head' ? T.clone().add(tip).sub(start) : T; const q = new Q().setFromUnitVectors(tip.sub(A).normalize(), to.sub(A).normalize());
      for (const j of js) this.turn(j, I.clone().slerp(q, 1 / js.length)); this.restore(hold);
    }
    this.update();
  }
  follow(s, g0) { const g = this.girdle(s), e = this.worldQ('upperarm01.' + s), c = this.bone('clavicle.' + s); c.quaternion.copy(g.multiply(g0.invert()).multiply(c.quaternion)); this.update(); const j = 'arm' + s, w = this.parentQ(j).invert().multiply(e).multiply(this.bone('upperarm02.' + s).quaternion); this.setQ(j, w); this.update(); }
  headTip() { return new V(0, .16, .02).applyQuaternion(this.worldQ('head')).add(this.pos('head')); }
  end() { this.drag = null; }
  // ---- hands ----
  handAxes(s) { const f = this.f, R = n => this.rest(n + '.' + s), k = R('finger5-1').sub(R('finger2-1')).normalize(), d = R('finger3-1').sub(R('wrist')).normalize(), n = d.clone().cross(k).normalize(); if (n.dot(R('finger1-2').sub(R('finger3-1'))) < 0) n.negate(); return { k, d, n }; }
  applyHand(s) {
    const H = this.hands[s], { k, n } = this.handAxes(s), F = [0, 0, 0].map(v);
    for (let i = 1; i <= 5; i++) for (let j = 1; j <= 3; j++) {
      const b = `finger${i}-${j}.${s}`, ix = this.f.data.index[b], dir = this.f.tails[ix].clone().sub(this.f.heads[ix]).normalize(), c = H.c[i - 1], q = new Q();
      if (i === 1) { const ax = dir.clone().cross(n.clone().multiplyScalar(.45).add(k.clone().multiplyScalar(.9)).normalize()).normalize(); q.setFromAxisAngle(ax, c * [18, 42, 62][j - 1] * rad); if (j === 1) q.premultiply(new Q().setFromAxisAngle(dir.clone().cross(n).normalize(), H.t * 34 * rad)); }
      else { q.setFromAxisAngle(dir.clone().cross(n).normalize(), c * [78, 96, 62][j - 1] * rad); if (j === 1) q.premultiply(new Q().setFromAxisAngle(dir.clone().cross(k).normalize(), (i - 3) * H.s * 11 * rad * (1 - clamp(c, 0, 1)))); }
      this.bone(b).quaternion.copy(q);
    }
    this.update();
  }
  // turn the thigh about its own length until the kneecap looks where the knee bends
  faceKnee(s, dir) { const j = 'thigh' + s, a = this.pos('lowerleg01.' + s).sub(this.pos('upperleg01.' + s)).normalize(), f = new V(0, 0, 1).applyQuaternion(this.worldQ('lowerleg01.' + s)), d = dir.clone(); f.addScaledVector(a, -f.dot(a)).normalize(); d.addScaledVector(a, -d.dot(a)).normalize(); this.turn(j, new Q().setFromAxisAngle(a, Math.atan2(f.clone().cross(d).dot(a), f.dot(d)))); }
  // an arm at rest: out from the body, swung forward, elbow softly bent, palm to the thigh (degrees)
  hang(s, out, fwd, flex, palm) {
    const sg = s === 'L' ? 1 : -1, g = this.f.group.getWorldQuaternion(new Q()), dir = (o, f) => new V(sg * Math.sin(o * rad), -Math.cos(o * rad) * Math.cos(f * rad), Math.cos(o * rad) * Math.sin(f * rad)).normalize().applyQuaternion(g), P = n => this.pos(n + '.' + s);
    this.aim('arm' + s, P('lowerarm01').sub(P('upperarm01')), dir(out, fwd - flex * .3)); this.aim('elbow' + s, P('wrist').sub(P('lowerarm01')), dir(out * .35, fwd + flex * .7)); this.aim('hand' + s, P('finger3-1').sub(P('wrist')), dir(out * .2, fwd + flex * .55));
    const { n } = this.handAxes(s), a = P('finger3-1').sub(P('wrist')).normalize(), N = n.clone().applyQuaternion(this.worldQ('wrist.' + s)), T = new V(-sg * Math.cos(palm * rad), 0, -Math.sin(palm * rad)).applyQuaternion(g); N.addScaledVector(a, -N.dot(a)).normalize(); T.addScaledVector(a, -T.dot(a)).normalize();
    const w = Math.atan2(N.clone().cross(T).dot(a), N.dot(T)), ax = P('wrist').sub(P('lowerarm01')).normalize(); this.turn('elbow' + s, new Q().setFromAxisAngle(ax, w)); this.aim('hand' + s, P('finger3-1').sub(P('wrist')), dir(out * .2, fwd + flex * .55));
  }
  // ---- whole pose ----
  get() { const q = {}; for (const b of this.f.bones) { if (b.name.startsWith('eye')) continue; const a = b.quaternion; if (Math.abs(a.w) < .999995) q[b.name] = [a.x, a.y, a.z, a.w].map(x => +x.toFixed(5)); } const p = this.f.root.position, r = this.f.root.userData.rest; return { q, p: [p.x - r.x, p.y - r.y, p.z - r.z].map(x => +x.toFixed(5)) }; }
  set(pose, quick) { for (const b of this.f.bones) { if (b.name.startsWith('eye')) continue; const a = pose.q[b.name]; a ? b.quaternion.set(...a) : b.quaternion.identity(); } if (pose.p) this.f.root.position.copy(this.f.root.userData.rest).add(new V(...pose.p)); this.update(); if (!quick) this.f.onPose?.(); }
  tween(pose, ms = 380, step) { // glide between poses so the eye can follow what changed
    const a = this.get(), t0 = performance.now(), id = this.tw = {}; const qa = {}, names = this.f.bones.map(b => b.name).filter(n => !n.startsWith('eye'));
    return new Promise(done => { const run = () => { if (this.tw !== id) return done(false); const t = Math.min(1, (performance.now() - t0) / ms), e = t * t * (3 - 2 * t); for (const n of names) this.bone(n).quaternion.set(...(a.q[n] || [0, 0, 0, 1])).slerp(_q.set(...(pose.q[n] || [0, 0, 0, 1])), e); this.f.root.position.copy(this.f.root.userData.rest).add(_v.set(...a.p).lerp(_w.set(...(pose.p || [0, 0, 0])), e)); this.update(); step?.(t); t < 1 ? requestAnimationFrame(run) : done(true); }; run(); });
  }
  mirrored(p) { const q = {}; for (const n in p.q) { const m = n.endsWith('.L') ? n.slice(0, -1) + 'R' : n.endsWith('.R') ? n.slice(0, -1) + 'L' : n, a = p.q[n]; q[m] = [a[0], -a[1], -a[2], a[3]]; } return { q, p: [-(p.p?.[0] || 0), p.p?.[1] || 0, p.p?.[2] || 0] }; }
  // lowest skinned point, to stand, sit or lie on the floor
  lowest(pose) {
    const keep = pose && this.get(); if (pose) this.set(pose, true); const f = this.f, D = f.data, { skI, skW } = D.a, F = f.fine, M = f.bones.map((b, i) => new THREE.Matrix4().multiplyMatrices(b.matrixWorld, f.skeleton.boneInverses[i]).elements); let lo = 1e9;
    for (let i = 0; i < D.nf; i++) { const o = i * 3, w = i * 4; let y = 0, s = 0; for (let k = 0; k < 4; k++) { const wt = skW[w + k]; if (!wt) continue; const m = M[skI[w + k]]; y += (m[1] * F[o] + m[5] * F[o + 1] + m[9] * F[o + 2] + m[13]) * wt; s += wt; } y /= s; if (y < lo) lo = y; }
    if (keep) this.set(keep, true); return lo;
  }
  ground(floor = 0) { this.update(); this.f.root.position.y += floor - this.lowest(); this.update(); }
}
const _q = new Q(), _v = v(), _w = v();

// Hand authored poses in plain degrees: [pitch, yaw, roll] per joint, x = forward bend, y = turn left, z = lean.
const E = (x = 0, y = 0, z = 0) => new Q().setFromEuler(new THREE.Euler(x * rad, y * rad, z * rad, 'YXZ'));
export const STUDIES = [
  { name: 'Contrapposto', j: { pelvis: [0, -8, -6], waist: [-1, 4, 6], chest: [1, 6, 5], neck: [2, 6, -3], head: [2, 12, -4] }, shift: [-.045, -.012, 0], feet: { R: [-.045, 0, -14], L: [.135, .075, 26] }, hang: { L: [11, 2, 16, 14], R: [15, -4, 20, 8] } },
  { name: 'Standing', j: { head: [0, 0, 0] }, shift: [0, -.004, 0], feet: { L: [.085, 0, 9], R: [-.085, 0, -9] }, hang: { L: [10, 0, 14, 10], R: [10, 0, 14, 10] } },
  { name: 'Hand on hip', j: { pelvis: [0, 6, 6], waist: [0, -4, -6], chest: [0, -4, -4], head: [-2, -14, 4] }, shift: [.045, -.012, 0], feet: { L: [.045, 0, 12], R: [-.145, .07, -28] }, hang: { L: [13, 0, 16, 10] }, ik: { R: ['root', -.185, .075, -.01] }, pole: { R: [-1, -.1, -.35] }, wrist: { R: [0, -30, 40] } },
  { name: 'Walking', j: { pelvis: [3, 7, 0], waist: [1, -6, 0], chest: [1, -9, 0], head: [-3, 7, 0], armL: [24, 0, -38], armR: [-24, 0, 38], elbowL: [-12, 0, 0], elbowR: [-30, 0, 0], thighL: [-26, 0, -3], thighR: [22, 0, 3], kneeL: [6, 0, 0], kneeR: [22, 0, 0], footL: [10, 0, 0], footR: [22, 0, 0], toesR: [-28, 0, 0] } },
  { name: 'Running', j: { pelvis: [14, 10, 0], waist: [4, -10, 0], chest: [4, -14, 0], neck: [-6, 6, 0], head: [-10, 8, 0], armL: [44, 0, -36], armR: [-34, 0, 36], elbowL: [-84, 0, 0], elbowR: [-92, 0, 0], thighL: [-68, 0, 0], thighR: [16, 0, 0], kneeL: [82, 0, 0], kneeR: [34, 0, 0], footL: [6, 0, 0], footR: [34, 0, 0], toesR: [-26, 0, 0] }, hand: 'cup' },
  { name: 'Reaching', j: { pelvis: [0, -14, 4], waist: [-6, -6, -10], chest: [-8, -10, -10], neck: [-10, 4, -4], head: [-22, 8, -4], armL: [-20, 10, 88], armR: [18, 0, 30], elbowL: [-10, 0, 0], elbowR: [-18, 0, 0], thighR: [16, 0, 2], thighL: [-6, 0, 0], kneeR: [18, 0, 0], footR: [20, 0, 0], footL: [6, 0, 0], toesR: [-30, 0, 0] }, hand: 'open' },
  { name: 'Thinking', j: { pelvis: [4, 6, 0], waist: [10, -2, 0], chest: [12, -4, 0], neck: [14, 0, 0], head: [12, -8, 6], armL: [-20, 0, -40], elbowL: [-76, 30, 0], thighL: [0, 6, -5], thighR: [-6, -8, 4], kneeR: [8, 0, 0], footR: [-2, 0, 0] }, ik: { R: ['head', -.035, -.075, .145] }, pole: { R: [-.25, -1, .35] }, wrist: { R: [-20, 0, -10] }, hand: 'fist' },
  { name: 'Shielding', j: { pelvis: [8, 16, 0], waist: [8, 10, 4], chest: [10, 12, 6], neck: [10, 14, 0], head: [10, 22, 8], thighL: [-24, 10, 0], thighR: [6, -10, 4], kneeL: [40, 0, 0], kneeR: [26, 0, 0], footL: [-20, 0, 0], footR: [-28, 0, 0] }, ik: { R: ['head', -.10, .13, .27], L: ['head', .13, -.01, .29] }, pole: { R: [-1, -.7, .2], L: [1, -.7, .2] }, wrist: { R: [-35, 0, 0], L: [-35, 0, 0] }, hand: 'splay' },
  { name: 'Kneeling', j: { pelvis: [-4, 0, 0], waist: [6, 0, 0], chest: [8, 0, 0], neck: [12, 0, 0], head: [16, 0, 0], armL: [-6, 0, -34], armR: [-6, 0, 34], elbowL: [-34, 20, 0], elbowR: [-34, -20, 0], thighL: [-14, 4, -4], thighR: [-14, -4, 4], kneeL: [128, 0, 0], kneeR: [128, 0, 0], footL: [48, 0, 0], footR: [48, 0, 0] } },
  { name: 'One knee', j: { pelvis: [2, 0, 0], waist: [6, 0, 0], chest: [6, -6, 0], neck: [6, 0, 0], head: [8, -8, 0], armR: [4, 0, 34], elbowR: [-14, 0, 0], thighL: [-88, 6, 4], thighR: [4, -2, 2], kneeL: [90, 0, 0], kneeR: [86, 0, 0], footL: [-2, 0, 0], footR: [38, 0, 0], toesR: [-40, 0, 0] }, ik: { L: ['lowerleg01.L', 0, .075, -.06] } },
  { name: 'Lying on back', j: { pelvis: [-90, 0, 0], waist: [-2, 0, 0], neck: [6, 0, 0], head: [2, 24, 0], armL: [0, 0, 26], armR: [0, 0, 30], elbowL: [-20, 0, 40], elbowR: [-10, 0, 0], thighL: [-38, 14, 0], thighR: [-2, -8, 0], kneeL: [66, 0, 0], kneeR: [4, 0, 0], footL: [24, 0, 0], footR: [28, 0, 0] }, hand: 'cup' },
  { name: 'Falling', j: { pelvis: [-34, 14, 20], waist: [-10, 6, 8], chest: [-12, 6, 6], neck: [-10, 0, 0], head: [-16, 14, 0], armL: [-18, 0, 62], armR: [-10, 0, -50], elbowL: [-26, 0, 0], elbowR: [-34, 0, 0], thighL: [-58, 8, 0], thighR: [-10, -14, 0], kneeL: [58, 0, 0], kneeR: [44, 0, 0], footL: [26, 0, 0], footR: [30, 0, 0] }, hand: 'splay', air: .35 }
];
export function studyPose(rig, S) {
  const keep = rig.get(); rig.set({ q: {}, p: [0, 0, 0] }, true); const f = rig.f;
  for (const j in S.j) rig.setQ(j, E(...S.j[j])); rig.update();
  for (const s of ['L', 'R']) { rig.hands[s] = structuredClone(HAND_POSES[S.hand || 'relaxed']); rig.applyHand(s); }
  const k = f.stature / 1.62;
  if (S.feet) { // stand on flat soles: the pelvis is placed first, the legs reach the floor
    const an = {}; for (const s of 'LR') an[s] = rig.rest('foot.' + s).y - f.floorY; const y0 = f.floorY; f.root.position.add(new V(...S.shift).multiplyScalar(k)); rig.update();
    for (const s in S.feet) { const [x, z, yaw] = S.feet[s], g = f.group, T = g.localToWorld(new V(x * k, y0 + an[s], rig.rest('foot.' + s).z + z * k)), q = g.getWorldQuaternion(new Q()).multiply(E(0, yaw, 0)), hint = new V(Math.sin(yaw * .8 * rad), 0, 1).applyQuaternion(g.getWorldQuaternion(new Q())); rig.limb('thigh' + s, 'knee' + s, 'foot.' + s, T, hint, { pole: hint }); rig.faceKnee(s, hint); rig.setWorldQ('foot.' + s, q); }
  }
  for (const s in S.hang || {}) rig.hang(s, ...S.hang[s]);
  for (const s in S.ik || {}) { const [bn, ...o] = S.ik[s], t = new V(...o).multiplyScalar(k).applyQuaternion(rig.worldQ(bn)).add(rig.pos(bn)); rig.limb('arm' + s, 'elbow' + s, 'wrist.' + s, t, rig.poleHint('arm', s), S.pole?.[s] ? { pole: new V(...S.pole[s]).normalize().applyQuaternion(rig.worldQ('root')) } : {}); if (S.wrist?.[s]) rig.setQ('hand' + s, E(...S.wrist[s])); }
  rig.update(); const p = rig.get(); rig.set(keep, true); return p;
}
