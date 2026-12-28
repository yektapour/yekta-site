// Posing: logical joints over the anatomical rig, twist spread along the forearm and thigh,
// shoulder girdle that follows the arm, analytic limb IK and pinned hands and feet.
import * as THREE from '../assets/vendor/three.module.min.js';
import { Limits, fingerBend, thumbBend, kind } from './limits.js';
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

for (const s of 'LR') ['thumb', 'index finger', 'middle finger', 'ring finger', 'little finger'].forEach((n, i) => { HANDLES[`finger${i + 1}${s}`] = [`finger${i + 1}-3.${s}`, (s === 'L' ? 'Left ' : 'Right ') + n]; });

export const HAND_POSES = {
  relaxed: { label: 'Relaxed', c: [.30, .16, .22, .27, .32], s: .08, t: .2 }, open: { label: 'Open', c: [0, -.08, -.08, -.08, -.08], s: .2, t: 0 }, splay: { label: 'Splayed', c: [-.1, -.12, -.12, -.12, -.12], s: 1, t: -.3 },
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
  // ---- the body's own rules: everything that moves a joint goes through put() ----
  get anat() { const p = this.f.heads, d = this.f.data.index, k = ['wrist.L', 'lowerarm01.L', 'foot.L', 'lowerleg01.L'].map(n => p[d[n]].x + p[d[n]].y * 3 + p[d[n]].z * 7).join(); if (this._ak !== k) { this._ak = k; this._an = new Limits(this); } return this._an; }
  clav(j) { return j.startsWith('arm') ? this.getQ('clavicle' + j.slice(-1)) : null; }
  put(j, q) { this.setQ(j, this.free ? q : this.anat.clamp(j, q, this.flex, this.slack?.[j], this.clav(j))); }
  // remember how far a pose already goes past the range, so touching it never makes it jump
  ease() { this.update(); const s = this.slack = {}; for (const j in JOINTS) if (j !== 'pelvis') s[j] = this.anat.slack(j, this.getQ(j), this.flex, this.clav(j)); }
  align(s, arm) { const a = (arm ? 'arm' : 'thigh') + s, b = (arm ? 'elbow' : 'knee') + s, [p, q] = this.anat.align(b, this.getQ(a), this.getQ(b)); this.setQ(a, p); this.setQ(b, q); }
  // a joint led to a world orientation: what it cannot do itself passes to the bone above, as in life
  putWorld(j, q) {
    const s = j.slice(-1), k = kind(j); if (k === 'hand' && !this.free) { const e = 'elbow' + s, a = this.rest('wrist.' + s).sub(this.rest('lowerarm01.' + s)).normalize(), h = this.parentQ(j).invert().multiply(q); if (h.w < 0) h.set(-h.x, -h.y, -h.z, -h.w); const d = a.x * h.x + a.y * h.y + a.z * h.z, t = new Q(a.x * d, a.y * d, a.z * d, h.w); if (t.lengthSq() > 1e-6) { this.put(e, this.getQ(e).multiply(t.normalize())); this.update(); } }
    this.setQ(j, this.parentQ(j).invert().multiply(q)); if ((k === 'elbow' || k === 'knee') && !this.free) { this.align(s, k === 'elbow'); const u = (k === 'elbow' ? 'arm' : 'thigh') + s; this.put(u, this.getQ(u)); } this.put(j, this.getQ(j)); if (k === 'clavicle') this.put('arm' + s, this.getQ('arm' + s)); this.update();
  }
  // bring a whole pose inside what a body can do
  settle(flex = 'dancer') {
    const f = this.flex, sl = this.slack; this.flex = flex; this.slack = null; this.update(); for (const s of 'LR') { this.align(s, true); this.align(s, false); }
    for (const s of 'LR') { // a correction in one bone is taken up by its neighbour, so the pose keeps its shape
      const T = this.getQ('clavicle' + s).multiply(this.getQ('arm' + s)); this.put('clavicle' + s, this.getQ('clavicle' + s)); this.setQ('arm' + s, this.getQ('clavicle' + s).invert().multiply(T)); this.update(); this.putWorld('hand' + s, this.worldQ('wrist.' + s));
    }
    const S = this.getQ('waist').multiply(this.getQ('chest')); this.put('waist', this.getQ('waist')); this.setQ('chest', this.getQ('waist').invert().multiply(S));
    for (const j in JOINTS) if (j !== 'pelvis') this.put(j, this.getQ(j)); this.update(); this.flex = f; this.slack = sl;
  }
  // the movements of a joint in degrees, for the panel
  dials(j) {
    const c = this.anat.read(j, this.getQ(j), this.clav(j)), r = this.anat.range(kind(j), c, this.flex), k = kind(j); return this.anat.dials(j).map((label, i) => label && { label, i, v: c[i], min: k === 'arm' && i === 2 ? -80 : Math.round(r[i][0]), max: k === 'arm' && i === 2 ? 150 : Math.round(r[i][1]) }).filter(Boolean);
  }
  dial(j, c) { const q = this.anat.build(j, this.anat.clampC(j, c, this.flex, this.slack?.[j]), this.clav(j)); this.setQ(j, q); this.update(); }
  coords(j) { return this.anat.read(j, this.getQ(j), this.clav(j)); }
  // rotate a joint by a world-space delta
  turn(j, dq) { const p = this.parentQ(j), pi = p.clone().invert(); this.put(j, pi.multiply(dq).multiply(p).multiply(this.getQ(j))); this.update(); }
  aim(j, from, to) { const a = from.clone().normalize(), b = to.clone().normalize(); if (a.lengthSq() && b.lengthSq()) this.turn(j, new Q().setFromUnitVectors(a, b)); }
  // the collarbone lifts and swings with the arm, about a third of the way
  girdle(s) { const d = this.pos('lowerarm01.' + s).sub(this.pos('upperarm01.' + s)).normalize(), q = new Q(); this.bone('spine01').getWorldQuaternion(q); d.applyQuaternion(q.invert()); const k = clamp((Math.asin(clamp(d.y, -1, 1)) + .15) / 1.6, 0, 1), sg = s === 'L' ? 1 : -1; return new Q().setFromEuler(new THREE.Euler(0, -sg * clamp(d.z, -.5, 1) * 13 * rad, sg * k * 26 * rad)); }
  // Two bones reach a point: the hinge opens or closes to the right length, then the ball joint aims the whole limb.
  // The elbow or knee keeps its own plane, so it can never bend the wrong way.
  limb(j1, j2, end, target, pole) {
    const A = this.pos(JOINTS[j1].b[0]), a = A.distanceTo(this.pos(JOINTS[j2].b[0])), b = this.pos(JOINTS[j2].b[0]).distanceTo(this.pos(end)), t = target.clone().sub(A), L = clamp(t.length(), Math.abs(a - b) + .01, (a + b) * .9995); t.normalize();
    for (let i = 0; i < 10; i++) {
      const B = this.pos(JOINTS[j2].b[0]), C = this.pos(end), now = Math.acos(clamp(B.clone().sub(A).normalize().dot(C.clone().sub(B).normalize()), -1, 1)), want = Math.acos(clamp((L * L - a * a - b * b) / (2 * a * b), -1, 1)), c = this.coords(j2); if (i || Math.abs(c[2]) < 4) c[2] = 0; else c[2] *= .5; c[0] = i ? c[0] + (want - now) / rad : want / rad;
      this.setQ(j2, this.anat.build(j2, this.free ? c : this.anat.clampC(j2, c, this.flex, this.slack?.[j2]))); this.update(); this.aim(j1, this.pos(end).sub(A), t);
      if (pole && i < 4) { const e = this.pos(JOINTS[j2].b[0]).sub(A), p = pole.clone(); e.addScaledVector(t, -e.dot(t)); p.addScaledVector(t, -p.dot(t)); if (e.length() > .004 && p.length() > .004) { e.normalize(); p.normalize(); this.turn(j1, new Q().setFromAxisAngle(t, Math.atan2(e.clone().cross(p).dot(t), e.dot(p)))); } }
      else if (this.pos(end).distanceTo(A.clone().addScaledVector(t, L)) < .0006) break;
    }
  }
  // foot on the floor: past the ankle's range the heel comes up and the ball stays down
  plant(s, p, q) {
    const n = 'foot.' + s, r = this.rest('toe2-1.' + s).sub(this.rest(n)), go = P => { this.limb('thigh' + s, 'knee' + s, n, P); this.putWorld('foot' + s, q); }; go(p); if (this.free) return; const ball = r.clone().applyQuaternion(q).add(p);
    if (this.worldQ(n).angleTo(q) > .02 && r.clone().applyQuaternion(this.worldQ(n)).y < r.clone().applyQuaternion(q).y - .002) { for (let i = 0; i < 7; i++) go(ball.clone().sub(r.clone().applyQuaternion(this.worldQ(n)))); this.put('toes' + s, this.worldQ(n).invert().multiply(q)); this.update(); }
  }
  worldQ(n) { return this.bone(n).getWorldQuaternion(new Q()); }
  setWorldQ(n, q) { const b = this.bone(n), p = new Q(); b.parent.getWorldQuaternion(p); b.quaternion.copy(p.invert().multiply(q)); this.update(); }
  hold() { const h = {}; for (const k in this.pins) if (this.pins[k]) { const s = k.slice(-1), n = (k.startsWith('foot') ? 'foot.' : 'wrist.') + s; h[k] = { p: this.pos(n), q: this.worldQ(n), n, s }; } return h; }
  restore(h, skip) { for (const k in h) { if (k === skip) continue; const { p, q, n, s } = h[k]; if (k.startsWith('foot')) this.plant(s, p, q); else { this.limb('arm' + s, 'elbow' + s, n, p); this.putWorld('hand' + s, q); } } }
  // ---- dragging: always solved from the pose the drag started with, so it never drifts ----
  begin(h) { this.ease(); this.drag = { h, pose: this.get(), hands: structuredClone(this.hands), hold: this.hold(), start: this.pos(HANDLES[h][0]) }; }
  move(target) {
    const { h, pose, hold, start } = this.drag; this.set(pose, true); const s = h.slice(-1), T = target.clone();
    if (h.startsWith('finger')) return this.moveFinger(+h[6], s, T);
    if (h === 'pelvis') { const d = T.clone().sub(start), g = this.f.group.getWorldQuaternion(new Q()).invert(); this.f.root.position.add(d.applyQuaternion(g)); this.update(); this.restore(hold); }
    else if (h.startsWith('hand')) {
      const reach = () => { const A = this.pos('upperarm01.' + s), l = A.distanceTo(this.pos('lowerarm01.' + s)) + this.pos('lowerarm01.' + s).distanceTo(this.pos('wrist.' + s)); return A.distanceTo(T) / l; };
      const g0 = this.girdle(s); this.limb('arm' + s, 'elbow' + s, 'wrist.' + s, T); this.follow(s, g0);
      for (let i = 0; i < 4 && reach() > .985; i++) for (const [j, w] of [['chest', .22], ['waist', .22]]) { const P = this.pos(JOINTS[j].b[0]), A = this.pos('upperarm01.' + s), q = new Q().setFromUnitVectors(A.clone().sub(P).normalize(), T.clone().sub(P).normalize()); this.turn(j, I.clone().slerp(q, w * clamp((reach() - .95) * 3, .1, 1))); }
      this.limb('arm' + s, 'elbow' + s, 'wrist.' + s, T); this.restore(hold, h);
    }
    else if (h.startsWith('foot')) { // near the floor the sole stays level; once the leg swings free the foot goes with the shin
      const q = this.worldQ('foot.' + s), own = this.getQ('foot' + s), up = clamp((T.distanceTo(start) - .06) / .3, 0, 1); this.limb('thigh' + s, 'knee' + s, 'foot.' + s, T); this.putWorld('foot' + s, q.slerp(this.parentQ('foot' + s).multiply(own), up));
      for (const k in hold) if (k !== h && k.startsWith('foot')) this.restore({ [k]: hold[k] });
    }
    else if (h.startsWith('elbow') || h.startsWith('knee')) {
      const arm = h.startsWith('elbow'), j1 = (arm ? 'arm' : 'thigh') + s, end = (arm ? 'wrist.' : 'foot.') + s, k = (arm ? 'hand' : 'foot') + s, A = this.pos(JOINTS[j1].b[0]);
      if (hold[k]) { const C = this.pos(end), q = this.worldQ(end), ax = C.clone().sub(A).normalize(), p = T.clone().sub(A); p.addScaledVector(ax, -p.dot(ax)); if (p.length() > .01) { this.limb(j1, h, end, C, p); arm ? this.putWorld(k, q) : this.plant(s, C, q); } }
      else { const g0 = arm && this.girdle(s), hang = this.worldQ('lowerleg01.' + s).multiply(this.bone('lowerleg02.' + s).quaternion); this.aim(j1, this.pos(HANDLES[h][0]).sub(A), T.clone().sub(A)); if (arm) this.follow(s, g0); else this.putWorld(h, hang); } // a lifted knee lets the shin hang
    }
    else if (h.startsWith('clavicle')) { const A = this.pos('clavicle.' + s); this.aim(h, this.pos('upperarm01.' + s).sub(A), T.sub(A)); this.put('arm' + s, this.getQ('arm' + s)); this.restore(hold); }
    else if (h.startsWith('thigh')) { const A = this.pos('root').add(this.pos('upperleg01.' + (s === 'L' ? 'R' : 'L'))).multiplyScalar(.5); this.aim('pelvis', this.pos('upperleg01.' + s).sub(A), T.sub(A)); this.restore(hold); }
    else if (h.startsWith('toes')) { const A = this.pos('foot.' + s); this.aim('foot' + s, this.pos('toe2-1.' + s).sub(A), T.sub(A)); }
    else { // spine, neck, head: bend the segment below the point you hold
      const [js, base] = { chest: [['waist', 'chest'], 'spine05'], waist: [['waist'], 'spine05'], neck: [['chest'], 'spine02'], head: [['neck', 'head'], 'neck01'] }[h], A = this.pos(base), tip = h === 'head' ? this.headTip() : this.pos(HANDLES[h][0]), to = h === 'head' ? T.clone().add(tip).sub(start) : T; const q = new Q().setFromUnitVectors(tip.sub(A).normalize(), to.sub(A).normalize());
      for (const j of js) this.turn(j, I.clone().slerp(q, 1 / js.length)); this.restore(hold);
    }
    this.update();
  }
  follow(s, g0) { const g = this.girdle(s), e = this.worldQ('upperarm01.' + s), c = 'clavicle' + s; this.put(c, g.multiply(g0.invert()).multiply(this.getQ(c))); this.update(); const j = 'arm' + s, w = this.parentQ(j).invert().multiply(e).multiply(this.bone('upperarm02.' + s).quaternion); this.put(j, w); this.update(); }
  headTip() { return new V(0, .16, .02).applyQuaternion(this.worldQ('head')).add(this.pos('head')); }
  end() { this.drag = null; this.slack = null; }
  cancel() { if (!this.drag) return; this.hands = this.drag.hands; this.set(this.drag.pose, true); this.end(); }
  // ---- hands ----
  handAxes(s) { const f = this.f, R = n => this.rest(n + '.' + s), k = R('finger5-1').sub(R('finger2-1')).normalize(), d = R('finger3-1').sub(R('wrist')).normalize(), n = d.clone().cross(k).normalize(); if (n.dot(R('finger1-2').sub(R('finger3-1'))) < 0) n.negate(); return { k, d, n }; }
  applyHand(s) { const X = this.handAxes(s); for (let i = 1; i <= 5; i++) this.applyFinger(i, s, X); this.update(); }
  applyFinger(i, s, { k, n }) {
    const H = this.hands[s], F = i === 1 ? thumbBend(H) : fingerBend(i, H); for (let j = 1; j <= 3; j++) {
      const b = `finger${i}-${j}.${s}`, ix = this.f.data.index[b], dir = this.f.tails[ix].clone().sub(this.f.heads[ix]).normalize(), q = new Q();
      if (i === 1) { q.setFromAxisAngle(dir.clone().cross(n.clone().multiplyScalar(.45).add(k.clone().multiplyScalar(.9)).normalize()).normalize(), F.b[j - 1] * rad); if (j === 1) q.premultiply(new Q().setFromAxisAngle(dir.clone().cross(n).normalize(), F.t * rad)).premultiply(new Q().setFromAxisAngle(dir.clone().cross(k).normalize(), -F.s * rad)); }
      else { q.setFromAxisAngle(dir.clone().cross(n).normalize(), F.b[j - 1] * rad); if (j === 1) q.premultiply(new Q().setFromAxisAngle(dir.clone().cross(k).normalize(), F.s * rad)); }
      this.bone(b).quaternion.copy(q);
    }
  }
  // a finger led by its last joint: knuckle, curl and spread find the nearest place a finger can really be
  moveFinger(i, s, T) {
    const H = this.hands[s] = structuredClone(this.drag.hands[s]), X = this.handAxes(s), b = this.bone(`finger${i}-1.${s}`), e = `finger${i}-3.${s}`; H.m ||= [0, 0, 0, 0, 0]; H.a ||= [0, 0, 0, 0, 0]; const th = i === 1, x = [H.c[i - 1], th ? H.t : H.m[i - 1], H.a[i - 1]], x0 = [...x], lo = [-.2, th ? -.5 : -70, th ? -12 : -25], hi = [1, th ? 1.2 : 70, th ? 26 : 25], st = [.3, th ? .4 : 30, 10];
    const cost = y => { H.c[i - 1] = y[0]; if (th) H.t = y[1]; else H.m[i - 1] = y[1]; H.a[i - 1] = y[2]; this.applyFinger(i, s, X); b.updateWorldMatrix(false, true); return this.pos(e).distanceToSquared(T) * 1e4 + y.reduce((t, v, k) => t + ((v - x0[k]) / (hi[k] - lo[k])) ** 2, 0) * .03; };
    let c = cost(x); for (let n = 0; n < 11; n++) { for (let k = 0; k < 3; k++) for (const d of [st[k], -st[k]]) { const y = [...x]; y[k] = clamp(y[k] + d, lo[k], hi[k]); const v = cost(y); if (v < c) { c = v; x.splice(0, 3, ...y); break; } } if (n > 1) st.forEach((_, k) => { st[k] *= .62; }); } cost(x); this.update();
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
  const keep = rig.get(); rig.free = true; rig.set({ q: {}, p: [0, 0, 0] }, true); const f = rig.f;
  for (const j in S.j) rig.setQ(j, E(...S.j[j])); rig.update();
  for (const s of ['L', 'R']) { rig.hands[s] = structuredClone(HAND_POSES[S.hand || 'relaxed']); rig.applyHand(s); }
  const k = f.stature / 1.62;
  if (S.feet) { // stand on flat soles: the pelvis is placed first, the legs reach the floor
    const an = {}; for (const s of 'LR') an[s] = rig.rest('foot.' + s).y - f.floorY; const y0 = f.floorY; f.root.position.add(new V(...S.shift).multiplyScalar(k)); rig.update();
    for (const s in S.feet) { const [x, z, yaw] = S.feet[s], g = f.group, T = g.localToWorld(new V(x * k, y0 + an[s], rig.rest('foot.' + s).z + z * k)), q = g.getWorldQuaternion(new Q()).multiply(E(0, yaw, 0)), hint = new V(Math.sin(yaw * .8 * rad), 0, 1).applyQuaternion(g.getWorldQuaternion(new Q())); rig.limb('thigh' + s, 'knee' + s, 'foot.' + s, T, hint); rig.setWorldQ('foot.' + s, q); }
  }
  for (const s in S.hang || {}) rig.hang(s, ...S.hang[s]);
  for (const s in S.ik || {}) { const [bn, ...o] = S.ik[s], t = new V(...o).multiplyScalar(k).applyQuaternion(rig.worldQ(bn)).add(rig.pos(bn)); rig.limb('arm' + s, 'elbow' + s, 'wrist.' + s, t, S.pole?.[s] && new V(...S.pole[s]).normalize().applyQuaternion(rig.worldQ('root'))); if (S.wrist?.[s]) rig.setQ('hand' + s, E(...S.wrist[s])); }
  rig.free = false; rig.settle(); const p = rig.get(); rig.set(keep, true); return p;
}
