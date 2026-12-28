// Reads a pose or an expression from a picture or the webcam. Everything runs on this device; no image is uploaded.
import * as THREE from '../assets/vendor/three.module.min.js';
const V = THREE.Vector3, Q = THREE.Quaternion, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const BASE = new URL('../assets/vendor/mediapipe/', import.meta.url).href;
let lib, set; const tasks = {};
async function task(kind, mode = 'IMAGE') {
  lib ||= await import(BASE + 'vision_bundle.mjs'); set ||= await lib.FilesetResolver.forVisionTasks(BASE.replace(/\/$/, ''));
  if (!tasks[kind]) {
    const o = f => ({ baseOptions: { modelAssetPath: BASE + f, delegate: 'CPU' }, runningMode: 'IMAGE' });
    tasks[kind] = kind === 'pose' ? lib.PoseLandmarker.createFromOptions(set, { ...o('pose.task'), numPoses: 1 }) : kind === 'hand' ? lib.HandLandmarker.createFromOptions(set, { ...o('hand.task'), numHands: 2, minHandDetectionConfidence: .35 }) : lib.FaceLandmarker.createFromOptions(set, { ...o('face.task'), outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true, numFaces: 1 });
  }
  const t = await tasks[kind]; if (t._mode !== mode) { if (t._mode || mode !== 'IMAGE') await t.setOptions({ runningMode: mode }); t._mode = mode; } return t;
}
export function warm() { return task('face'); }
export async function toCanvas(file, max = 1280) { const b = await createImageBitmap(file), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c; }

function readFace(res) {
  const c = res.faceBlendshapes?.[0]?.categories; if (!c) return null; const u = {}, raw = {};
  for (const { categoryName: n, score } of c) { if (n === '_neutral') continue; raw[n] = score; if (n.startsWith('eyeLook')) continue; const v = clamp(n.startsWith('browDown') ? (score - .25) * .7 : n.startsWith('eyeSquint') ? (score - .2) * .7 : n.startsWith('eyeBlink') ? (score - .2) * 1.3 : (score - .04) * 1.12, 0, 1); if (v > .02) u[n] = +v.toFixed(3); }
  // laughing lowers the brow skin without a frown behind it
  const sm = ((u.mouthSmileLeft || 0) + (u.mouthSmileRight || 0)) / 2; for (const k of ['browDownLeft', 'browDownRight']) if (u[k]) u[k] *= 1 - .85 * sm;
  const g = n => raw['eyeLook' + n] || 0, gaze = { x: clamp((g('OutLeft') + g('InRight') - g('InLeft') - g('OutRight')) * .6, -1, 1), y: clamp((g('UpLeft') + g('UpRight') - g('DownLeft') - g('DownRight')) * .55, -1, 1) };
  let head = null; const m = res.facialTransformationMatrixes?.[0]?.data; if (m) head = new Q().setFromRotationMatrix(new THREE.Matrix4().extractRotation(new THREE.Matrix4().fromArray(m)));
  return { units: u, gaze, head };
}
export async function faceFromImage(canvas) {
  const t = await task('face'); let r = readFace(t.detect(canvas));
  if (!r) { // small face in a large picture: look again at the person's head
    const p = (await task('pose')).detect(canvas).landmarks?.[0]; if (!p) return null; const x = p[0].x * canvas.width, y = p[0].y * canvas.height, s = Math.max(60, Math.hypot((p[11].x - p[12].x) * canvas.width, (p[11].y - p[12].y) * canvas.height) * 1.3), c = document.createElement('canvas'); c.width = c.height = 512; c.getContext('2d').drawImage(canvas, x - s / 2, y - s / 2, s, s, 0, 0, 512, 512); r = readFace(t.detect(c));
  }
  return r;
}
export async function faceVideo(video, onFace) {
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false }); video.srcObject = stream; await video.play(); const t = await task('face', 'VIDEO'); let on = true, last = -1;
  const loop = () => { if (!on) return; if (video.currentTime !== last && video.videoWidth) { last = video.currentTime; const r = readFace(t.detectForVideo(video, performance.now())); if (r) onFace(r); } requestAnimationFrame(loop); }; loop();
  return () => { on = false; stream.getTracks().forEach(t => t.stop()); video.srcObject = null; };
}

const basis = (x, y) => { x = x.clone().normalize(); const z = x.clone().cross(y).normalize(), Y = z.clone().cross(x); return new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, Y, z)); };
export async function poseFromImage(canvas, rig) {
  const res = (await task('pose')).detect(canvas); if (!res.worldLandmarks?.length) return null;
  const P = res.worldLandmarks[0].map(p => new V(p.x, -p.y, -p.z)), L2 = res.landmarks[0], vis = i => (L2[i].visibility ?? 1), mid = (a, b) => P[a].clone().add(P[b]).multiplyScalar(.5), dir = (a, b) => P[b].clone().sub(P[a]).normalize();
  rig.free = true; const f = rig.f, keep = rig.get(), gq = f.group.getWorldQuaternion(new Q()); f.group.quaternion.identity(); rig.set({ q: {}, p: [0, 0, 0] }, true);
  const setW = (j, w) => { rig.setQ(j, rig.parentQ(j).invert().multiply(w)); rig.update(); };
  const up = mid(11, 12).sub(mid(23, 24)).normalize(), root = basis(dir(24, 23), up), chest = basis(dir(12, 11), up), rel = root.clone().invert().multiply(chest);
  setW('pelvis', root); const half = new Q().slerp(rel, .5); rig.setQ('waist', half); rig.setQ('chest', half); rig.update();
  const seg = (j, a, b) => rig.aim(j, rig.pos(JL[j]).sub(rig.pos(JB[j])), dir(a, b)), JB = {}, JL = {};
  for (const s of 'LR') Object.assign(JB, { ['arm' + s]: 'upperarm01.' + s, ['elbow' + s]: 'lowerarm01.' + s, ['thigh' + s]: 'upperleg01.' + s, ['knee' + s]: 'lowerleg01.' + s }), Object.assign(JL, { ['arm' + s]: 'lowerarm01.' + s, ['elbow' + s]: 'wrist.' + s, ['thigh' + s]: 'lowerleg01.' + s, ['knee' + s]: 'foot.' + s });
  const hinge = (j, hr, d1, d2) => { const ax = d1.clone().cross(d2); if (ax.length() < .26) return; ax.normalize(); const w = rig.worldQ(JB[j]).multiply(rig.bone(rig.constructor.second(j)).quaternion), cur = hr.clone().applyQuaternion(w); cur.addScaledVector(d1, -cur.dot(d1)).normalize(); const a = Math.atan2(cur.clone().cross(ax).dot(d1), cur.dot(ax)); rig.turn(j, new Q().setFromAxisAngle(d1, a)); };
  for (const [s, o] of [['L', 0], ['R', 1]]) {
    if (vis(13 + o) > .3) { const g0 = rig.girdle(s); seg('arm' + s, 11 + o, 13 + o); rig.follow(s, g0); seg('arm' + s, 11 + o, 13 + o); const r = rig.rest('lowerarm01.' + s).sub(rig.rest('upperarm01.' + s)).normalize().cross(new V(0, 0, 1)); hinge('arm' + s, r, dir(11 + o, 13 + o), dir(13 + o, 15 + o)); if (vis(15 + o) > .3) seg('elbow' + s, 13 + o, 15 + o); }
    else { rig.setQ('arm' + s, new Q().setFromEuler(new THREE.Euler(0, 0, s === 'L' ? -.6 : .6))); rig.update(); }
    if (vis(25 + o) > .35) { seg('thigh' + s, 23 + o, 25 + o); if (vis(27 + o) > .35) { hinge('thigh' + s, new V(1, 0, 0), dir(23 + o, 25 + o), dir(25 + o, 27 + o)); seg('knee' + s, 25 + o, 27 + o); if (vis(31 + o) > .4) { const d = P[31 + o].clone().sub(P[29 + o]), r = rig.pos('toe2-1.' + s).sub(rig.pos('foot.' + s)), q = new Q(); r.y += .0; rig.bone('foot.' + s).getWorldQuaternion(q); const rr = rig.rest('toe2-1.' + s).sub(rig.rest('foot.' + s)); rr.y = 0; rig.aim('foot' + s, rr.applyQuaternion(q), d); } } }
  }
  // head from ears and nose, refined by the face model when it finds one
  const face = await faceFromImage(canvas).catch(() => null), ear = dir(8, 7), nose = P[0].clone().sub(mid(7, 8)), hq = face?.head || basis(ear, nose.clone().normalize().cross(ear)); const nr = rig.worldQ('spine01').invert().multiply(hq), a = 2 * Math.acos(clamp(Math.abs(nr.w), 0, 1)); if (a < 1.9) { rig.setQ('neck', new Q().slerp(nr, .45)); rig.update(); setW('head', hq); }
  for (const s of 'LR') { rig.hands[s] = { c: [.18, .22, .3, .38, .46], s: .05, t: .25 }; rig.applyHand(s); }
  const hr = (await task('hand')).detect(canvas); hr.worldLandmarks?.forEach((w, i) => {
    const l = hr.landmarks[i][0], dl = Math.hypot(l.x - L2[15].x, l.y - L2[15].y), dr = Math.hypot(l.x - L2[16].x, l.y - L2[16].y), s = dl < dr ? 'L' : 'R'; if (Math.min(dl, dr) > .12) return;
    const H = w.map(p => new V(p.x, -p.y, -p.z)), d = (a, b) => H[b].clone().sub(H[a]).normalize(), ang = (a, b, c) => d(a, b).angleTo(d(b, c)) * 57.3;
    const c = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]].map((q, k) => k ? clamp((ang(0, q[0], q[1]) - 12 + ang(q[0], q[1], q[2]) + ang(q[1], q[2], q[3]) * .8) / 215, -.1, 1) : clamp((ang(1, 2, 3) + ang(2, 3, 4) - 12) / 95, -.1, 1));
    rig.hands[s] = { c, s: clamp((d(5, 6).angleTo(d(17, 18)) - .15) * 1.4, -.1, 1), t: .3 }; rig.applyHand(s);
    const { k, d: rd } = rig.handAxes(s), side = d(5, 17), fw = d(0, 9), A = (x, y) => new THREE.Matrix4().makeBasis(x.clone().addScaledVector(y, -x.dot(y)).normalize(), y, x.clone().addScaledVector(y, -x.dot(y)).normalize().cross(y)); const q = new Q().setFromRotationMatrix(A(side, fw)).multiply(new Q().setFromRotationMatrix(A(k, rd)).invert()); const wq = rig.parentQ('hand' + s).invert().multiply(q); if (2 * Math.acos(clamp(Math.abs(wq.w), 0, 1)) < 2) { // share pronation with the forearm
      const e = 'elbow' + s, ax = rig.rest('wrist.' + s).sub(rig.rest('lowerarm01.' + s)).normalize(), t = ax.x * wq.x + ax.y * wq.y + ax.z * wq.z, tw = new Q(ax.x * t, ax.y * t, ax.z * t, wq.w).normalize(); rig.setQ(e, rig.getQ(e).multiply(tw)); rig.update(); setW('hand' + s, q); }
  });
  rig.free = false; rig.settle(); const out = rig.get(); f.group.quaternion.copy(gq); rig.set(keep, true); return { pose: out, face };
}
