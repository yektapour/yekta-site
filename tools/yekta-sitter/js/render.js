// Progressive renderer. While you move it draws one fast frame; when you stop it keeps adding frames,
// each with the lights nudged across their own surface and one ray of sky from a new direction.
// The average converges to true area-light penumbrae, ambient occlusion and clean hair.
import * as THREE from '../assets/vendor/three.module.min.js';
import { shared } from './materials.js';

const FS = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const body = k => { // black body to linear sRGB
  const t = k / 100; let r, g, b; if (t <= 66) { r = 255; g = 99.47 * Math.log(t) - 161.12; b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04; } else { r = 329.7 * Math.pow(t - 60, -.1332); g = 288.12 * Math.pow(t - 60, -.0755); b = 255; }
  const c = v => Math.min(1, Math.max(0, v / 255)); const o = new THREE.Color().setRGB(c(r), c(g), c(b), THREE.SRGBColorSpace); const l = o.r * .2126 + o.g * .7152 + o.b * .0722; return o.multiplyScalar(1 / Math.max(l, .35) * .9);
};
const WB = body(4900); // the eye adapts: a studio lamp of this warmth reads as white
export const kelvin = k => { const c = body(k); c.r *= .9 / WB.r; c.g *= .9 / WB.g; c.b *= .9 / WB.b; return c; };

export class Studio {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor(0, 0); r.info.autoReset = true;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(24, 1, .05, 60); this.overlay = new THREE.Scene();
    this.maxSamples = 160; this.n = 0; this.quality = 1; this.dirty = true; this.sizeV = new THREE.Vector2();
    // lights
    this.lights = {}; const px = 2048;
    for (const k of ['key', 'fill', 'rim']) {
      const l = new THREE.SpotLight('#fff', 1, 0, .5, .35, 2); l.castShadow = true; l.shadow.mapSize.set(px, px); l.shadow.normalBias = .0045; l.shadow.bias = -.0004; l.shadow.radius = 3; this.scene.add(l, l.target); this.lights[k] = l;
    }
    const s = this.sky = new THREE.DirectionalLight('#fff', 0); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.normalBias = .006; s.shadow.bias = -.0008; this.scene.add(s, s.target);
    this.hemi = new THREE.HemisphereLight('#fff', '#fff', 1); this.scene.add(this.hemi);
    // floor and wall
    const fm = new THREE.MeshStandardMaterial({ color: '#777', roughness: .95 }); this.setU = { uBg: { value: new THREE.Color('#1a1816') }, uFade: { value: 5 }, uFlatBg: { value: 0 }, ...shared };
    fm.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.setU); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform vec3 uBg; uniform float uFade;').replace('#include <opaque_fragment>', `#include <opaque_fragment>\n gl_FragColor.rgb = mix(gl_FragColor.rgb, uBg, smoothstep(uFade * .35, uFade, length(vW.xz))); gl_FragColor.a = .02;`);
    };
    this.floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64).rotateX(-Math.PI / 2), fm); this.floor.receiveShadow = true; this.scene.add(this.floor); this.fm = fm;
    this.wall = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), fm); this.wall.receiveShadow = true; this.wall.position.set(0, 4, -1.2); this.wall.visible = false; this.scene.add(this.wall);
    // targets
    const T = (type, o = {}) => new THREE.WebGLRenderTarget(4, 4, { type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
    this.rtS = T(THREE.HalfFloatType, { depthBuffer: true, samples: 0 }); const F = r.extensions.has('EXT_color_buffer_float') ? THREE.FloatType : THREE.HalfFloatType; this.linF = r.extensions.has('OES_texture_float_linear') || F === THREE.HalfFloatType;
    this.rtA = T(F, this.linF ? {} : { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.rtB = this.rtA.clone(); this.rtN = T(THREE.HalfFloatType, { depthBuffer: true }); this.rtN.depthTexture = new THREE.DepthTexture(4, 4);
    this.rtX = T(THREE.HalfFloatType); this.rtY = T(THREE.HalfFloatType);
    this.fs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null); this.fs.frustumCulled = false; this.fsS = new THREE.Scene().add(this.fs); this.fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: FS, fragmentShader: f, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
    this.mAcc = M({ a: { value: null }, b: { value: null }, k: { value: 1 } }, `varying vec2 vUv; uniform sampler2D a, b; uniform float k; void main() { vec4 n = texture2D(b, vUv); n.rgb = min(n.rgb, vec3(24.)); gl_FragColor = mix(texture2D(a, vUv), n, k); }`);
    this.mBlur = M({ t: { value: null }, d: { value: new THREE.Vector2() }, s: { value: 4 } }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 d; uniform float s; void main() { vec4 c = vec4(0.); float w = 0.; for (int i = -14; i <= 14; i++) { float x = float(i) / 14. * 2.4, g = exp(-.5 * x * x); c += texture2D(t, vUv + d * x * s) * g; w += g; } gl_FragColor = c / w; }`);
    // Kuwahara block-in: each pixel takes the calmest of eight neighbouring sectors
    this.mKuw = M({ t: { value: null }, px: { value: new THREE.Vector2() }, R: { value: 8 } }, `varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float R;
      void main() { vec3 best = vec3(0.); float bv = 1e9, al = texture2D(t, vUv).a; vec3 acc = vec3(0.); float aw = 0.;
        for (int s = 0; s < 8; s++) { float a0 = float(s) * .785398; vec3 m = vec3(0.), q = vec3(0.); float n = 0.;
          for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) { float r = (float(i) + .5) / 4. * R, a = a0 + (float(j) - 1.5) * .22; vec3 c = sqrt(max(texture2D(t, vUv + vec2(cos(a), sin(a)) * r * px).rgb, 0.)); m += c; q += c * c; n += 1.; }
          m /= n; q = abs(q / n - m * m); float v = dot(q, vec3(1.)); float w = pow(1. / (1e-4 + v), 4.) * 1e-12; acc += m * w; aw += w; }
        vec3 c = acc / max(aw, 1e-20); gl_FragColor = vec4(c * c, al); }`);
    this.look = { exposure: 1, contrast: 1, mode: 0, levels: 5, thr: .42, soft: .02, squint: 0, block: 0, gray: 0, flip: false, temp: 0, line: 0, transparent: false, bg: '#26231f', saturation: 1, tint: '#3a5480', tintAmt: 0, iso: -1 };
    this.mOut = M({ t: { value: null }, nt: { value: null }, dt: { value: null }, px: { value: new THREE.Vector2() }, uExp: { value: 1 }, uCon: { value: 1 }, uMode: { value: 0 }, uLev: { value: 5 }, uThr: { value: .42 }, uSoft: { value: .02 }, uGray: { value: 0 }, uFlip: { value: 0 }, uTemp: { value: 0 }, uLine: { value: 0 }, uSat: { value: 1 }, uBg: { value: new THREE.Color() }, uTrans: { value: 0 }, uNear: { value: .1 }, uFar: { value: 50 }, uTint: { value: new THREE.Vector3(1, 1, 1) }, uTintA: { value: 0 }, uIso: { value: -1 } }, `
      varying vec2 vUv; uniform sampler2D t, nt, dt; uniform vec2 px; uniform float uExp, uCon, uLev, uThr, uSoft, uGray, uFlip, uTemp, uLine, uSat, uTrans, uNear, uFar, uTintA, uIso; uniform int uMode; uniform vec3 uBg, uTint;
      vec3 neutral(vec3 c) { float p = max(c.r, max(c.g, c.b)); const float s = .76 - .04; if (p < s) return c; float d = 1. - s, np = 1. - d * d / (p + d - s); c *= np / p; float g = 1. - 1. / (.15 * (p - np) + 1.); return mix(c, vec3(np), g); }
      vec3 enc(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
      float val(vec3 e) { vec3 l = mix(e / 12.92, pow((e + .055) / 1.055, vec3(2.4)), step(.04045, e)); float y = dot(l, vec3(.2126, .7152, .0722)); return y > .008856 ? (116. * pow(y, 1. / 3.) - 16.) / 100. : y * 9.033; }
      float lin(vec2 u) { float d = texture2D(dt, u).r; return uNear * uFar / (uFar - d * (uFar - uNear)); }
      void main() {
        vec2 u = vUv; if (uFlip > .5) u.x = 1. - u.x; vec4 s = texture2D(t, u); float mask = clamp((s.a - .02) / .98, 0., 1.); vec3 c = s.rgb;
        if (uTrans > .5) c = mask > .004 ? max((s.rgb - uBg * (1. - mask)) / mask, 0.) : vec3(0.);
        if (uTintA > .001) { float y = dot(c, vec3(.2126, .7152, .0722)); c = mix(c, y * uTint, uTintA * (1. - pow(clamp(y / .22, 0., 1.), .8)) * mask); } // a colour of your choice in the shadows
        c = neutral(c * uExp); vec3 e = enc(clamp(c, 0., 1.)); e = clamp((e - .5) * uCon + .5, 0., 1.);
        float g0 = dot(e, vec3(.3, .59, .11)); e = clamp(mix(vec3(g0), e, uSat), 0., 1.);
        float v = val(e);
        if (uTemp > .5) { float w = (e.r - e.b) * .5 + (e.r - e.g) * .15; vec3 cool = vec3(.16, .36, .72), warm = vec3(.86, .34, .16); w = clamp((w - .10) * 3.4, -1., 1.); e = mix(vec3(v * .9), w > 0. ? warm * (.35 + v) : cool * (.45 + v), abs(w) * .85); }
        if (uMode == 1) { e = vec3(smoothstep(uThr - uSoft, uThr + uSoft, v)); e = mix(vec3(.075, .07, .066), vec3(.93, .915, .885), e); }
        if (uMode == 2) { float x = clamp(v, 0., .9999) * uLev, f = floor(x), h = smoothstep(1. - max(uSoft * uLev, .001), 1., fract(x)); float q = clamp((f + h * .999) / (uLev - 1.), 0., 1.); if (uGray > .5) e = vec3(mix(.07, .94, q)); else e = clamp(e * (mix(.07, .94, q) / max(v, .03)), 0., 1.); }
        else if (uGray > .5 && uMode != 1) e = vec3(v);
        if (uLine > .001) {
          vec2 o = px * 1.15; float z = lin(u), dz = 0., dv = 0.; vec3 n = texture2D(nt, u).xyz; float dn = 0.;
          for (int i = 0; i < 4; i++) { vec2 d = i == 0 ? vec2(o.x, 0.) : i == 1 ? vec2(-o.x, 0.) : i == 2 ? vec2(0., o.y) : vec2(0., -o.y); dz = max(dz, abs(lin(u + d) + lin(u - d) - 2. * z)); dn += length(texture2D(nt, u + d).xyz - n); if (i == 0 || i == 2) dv = max(dv, abs(dot(texture2D(t, u + d).rgb - texture2D(t, u - d).rgb, vec3(.33))) / (.05 + dot(texture2D(t, u + d).rgb + texture2D(t, u - d).rgb, vec3(.33)))); }
          float k = max(smoothstep(.004, .016, dz / max(z, .3) * 1.6), smoothstep(.42, 1.15, dn) * .85); k = max(k, smoothstep(.16, .34, dv) * .7 * step(.5, mask));
          float hatch = smoothstep(.40, .30, v) * smoothstep(.55, .35, abs(fract((gl_FragCoord.x + gl_FragCoord.y) / 7.) - .5) * 2.) * .30 * mask + smoothstep(.24, .15, v) * smoothstep(.55, .35, abs(fract((gl_FragCoord.x - gl_FragCoord.y) / 7.) - .5) * 2.) * .26 * mask;
          vec3 paper = vec3(.925, .905, .87); e = mix(e, mix(paper, vec3(.10, .09, .085), clamp(max(k, hatch), 0., 1.)), uLine);
        }
        if (uIso >= 0.) { float k = smoothstep(.032, .020, abs(v - uIso)) * step(.5, mask); e = mix(mix(e, vec3(v), .85) * .55, vec3(.886, .314, .239) * (.72 + .4 * v), k); } // everywhere this value lives
        e += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.; // no banding in the dark
        float a = 1.; if (uTrans > .5) a = uLine > .5 ? 1. : mask;
        gl_FragColor = vec4(e, a);
      }`);
    this.mNorm = new THREE.MeshNormalMaterial();
    this.R = { x: 0, y: 0, z: 0 }; this.focus = new THREE.Vector3(0, .9, 0);
    this.env();
  }
  env() { // soft studio reflections for eyes and skin
    const s = new THREE.Scene(), g = new THREE.SphereGeometry(5, 32, 16); this.envMat = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(.5, .5, .5) }, b: { value: new THREE.Color(.1, .1, .1) }, m: shared.uMetal }, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 p; uniform vec3 a, b; uniform float m; void main() { vec3 q = normalize(p); vec3 c = mix(b, a, smoothstep(-.35, .75, q.y)); float w = smoothstep(.25, .32, q.y) * smoothstep(.92, .8, q.y) * smoothstep(-.12, .0, sin(atan(q.x, q.z) * 3. + .6)); c = mix(c, mix(b * .25, a * .7, smoothstep(-.03, .05, q.y)) + a * w * 1.6, m); gl_FragColor = vec4(c, 1.); }' });
    s.add(new THREE.Mesh(g, this.envMat)); this.envS = s; this.pm = new THREE.PMREMGenerator(this.r);
  }
  // state: see main.js LIGHT defaults
  setLights(L) {
    this.L = L; const f = this.focus, D = 3.2;
    for (const k of ['key', 'fill', 'rim']) {
      const l = this.lights[k], s = L[k]; l.visible = s.on && s.power > 0; if (!l.visible) continue;
      const az = s.az / 57.2958, el = s.el / 57.2958, d = s.dist || D; const p = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(f); if (p.y < .06) p.y = .06;
      l.userData.p = p; l.userData.size = s.size; l.position.copy(p); l.target.position.copy(f); l.angle = Math.min(1.25, Math.atan(2.7 / d) * (s.spot ? s.spot : 1)); l.penumbra = s.spot && s.spot < 1 ? .5 : .8;
      l.color.copy(s.tint ? new THREE.Color(s.tint) : kelvin(s.kelvin)); l.intensity = s.power * d * d * Math.PI; l.map = s.gobo && s.gobo !== 'none' ? gobo(s.gobo) : null; l.shadow.camera.near = Math.max(.1, d - 2.6); l.shadow.camera.far = d + 5; l.shadow.needsUpdate = true;
    }
    const sk = new THREE.Color(L.sky), gr = new THREE.Color(L.ground), a = L.ambient; this.skyC = sk; this.grC = gr; this.hemi.color.copy(sk); this.hemi.groundColor.copy(gr); this.hemi.intensity = a * Math.PI;
    this.envMat.uniforms.a.value.copy(sk).multiplyScalar(a * 1.4 + .03); this.envMat.uniforms.b.value.copy(gr).multiplyScalar(a * .7 + .01); const old = this.envT; this.envT = this.pm.fromScene(this.envS, 0, .1, 10); this.scene.environment = this.envT.texture; this.scene.environmentIntensity = 1 + shared.uMetal.value * 1.4; old?.dispose();
    this.touch();
  }
  setBackdrop(b) {
    const c = new THREE.Color(b.color); this.setU.uBg.value.copy(c); this.fm.color.set(b.floor); this.floor.visible = b.kind !== 'none'; this.wall.visible = b.kind === 'wall'; this.wall.position.z = -b.dist; this.setU.uFade.value = b.kind === 'wall' ? 30 : 4.2; this.look.transparent = b.kind === 'none' && b.transparent; this.touch();
  }
  touch() { this.n = 0; this.dirty = true; }
  resize(w, h, dpr) {
    this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.alloc(Math.round(w * dpr), Math.round(h * dpr)); this.touch();
  }
  alloc(W, H) { this.W = W; this.H = H; for (const t of [this.rtS, this.rtA, this.rtB, this.rtN, this.rtX, this.rtY]) t.setSize(W, H); }
  onBeforeSample(px, seed = 0) { this.strandU?.forEach(u => { u.uPx.value = px; u.uSeed.value = seed; }); }
  sample(moving) {
    this.ghost?.(this.n, moving); const i = this.n, r = this.r, cam = this.cam, L = this.L;
    // sub-pixel camera jitter gives free antialiasing
    const jx = moving ? 0 : halton(i + 1, 2) - .5, jy = moving ? 0 : halton(i + 1, 3) - .5; cam.setViewOffset(this.W, this.H, jx, jy, this.W, this.H);
    for (const k of ['key', 'fill', 'rim']) {
      const l = this.lights[k]; if (!l.visible) continue; const p = l.userData.p; l.position.copy(p);
      if (!moving) { const a = halton(i + 1, 2) * 6.2832 + (k === 'fill' ? 2 : 0), q = Math.sqrt(halton(i + 1, 5)) * l.userData.size * (shared.uCel.value > 1 ? shared.uEdge.value : 1); _d.copy(p).sub(this.focus).normalize(); _x.set(0, 1, 0).cross(_d).normalize(); _y.copy(_d).cross(_x); l.position.addScaledVector(_x, Math.cos(a) * q).addScaledVector(_y, Math.sin(a) * q); }
      l.shadow.radius = moving ? 2 + l.userData.size * 6 : 1.5; l.shadow.needsUpdate = true;
    }
    if (moving || shared.uCel.value > 1) { this.sky.visible = false; this.hemi.visible = true; }
    else {
      this.sky.visible = L.ambient > 0; this.hemi.visible = false; const z = 1 - 2 * ((i * .7548776662 + .5) % 1), a = 6.2832 * ((i * .5698402910 + .5) % 1), q = Math.sqrt(1 - z * z);
      this.sky.position.set(Math.cos(a) * q, z, Math.sin(a) * q).multiplyScalar(4).add(this.focus); this.sky.target.position.copy(this.focus); this.sky.color.copy(this.grC).lerp(this.skyC, z * .5 + .5); this.sky.intensity = L.ambient * Math.PI * 4;
      const sc = this.sky.shadow.camera, R = this.reach || 1.4; if (sc.right !== R) { sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = .5; sc.far = 8; sc.updateProjectionMatrix(); } this.sky.shadow.needsUpdate = true;
    }
    this.floor.castShadow = false; r.shadowMap.needsUpdate = true; this.onBeforeSample(2 * Math.tan(cam.fov * Math.PI / 360) / this.H, moving ? 0 : i + 1);
    r.setRenderTarget(this.rtS); r.setClearColor(this.setU.uBg.value, 0); r.clear(); r.render(this.scene, cam);
    const m = this.mAcc.uniforms; m.a.value = this.rtA.texture; m.b.value = this.rtS.texture; m.k.value = moving ? 1 : 1 / (i + 1); this.pass(this.mAcc, this.rtB);[this.rtA, this.rtB] = [this.rtB, this.rtA];
    if (!moving) this.n++;
  }
  pass(mat, target) { this.fs.material = mat; this.r.setRenderTarget(target); this.r.render(this.fsS, this.fsC); }
  normals() { const cam = this.cam; cam.clearViewOffset(); const hide = []; this.scene.traverse(o => { if (o.isMesh && (o.material.transparent || o.name === 'strands' || o === this.floor || o === this.wall) && o.visible) { hide.push(o); o.visible = false; } }); this.scene.overrideMaterial = this.mNorm; const e = this.scene.environment; this.r.setRenderTarget(this.rtN); this.r.clear(); this.r.render(this.scene, cam); this.scene.overrideMaterial = null;
    const ac = this.r.autoClear; this.r.autoClear = false; // keep the body's depth, so hair behind the head stays hidden
    for (const o of hide) if (o.name === 'strands' && o.userData.nm && o.parent?.visible) { const m = o.material; o.visible = true; o.material = o.userData.nm; this.r.render(o, cam); o.material = m; }
    this.r.autoClear = ac; hide.forEach(o => o.visible = true); }
  present(target = null) {
    const l = this.look, u = this.mOut.uniforms; let t = this.rtA.texture; const s = this.H / 1000;
    if (l.line > 0 && (this.normDirty || this.n <= 1)) { this.normals(); this.normDirty = false; }
    if (l.block > 0) { this.mKuw.uniforms.px.value.set(1 / this.W, 1 / this.H); this.mKuw.uniforms.t.value = t; this.mKuw.uniforms.R.value = l.block * s; this.pass(this.mKuw, this.rtX); t = this.rtX.texture; this.mKuw.uniforms.t.value = t; this.mKuw.uniforms.R.value = l.block * s * .6; this.pass(this.mKuw, this.rtY); t = this.rtY.texture; }
    if (l.squint > 0) { const b = this.mBlur.uniforms, o = t === this.rtY.texture ? [this.rtX, this.rtY] : [this.rtX, this.rtY]; b.s.value = l.squint * s; b.t.value = t; b.d.value.set(1 / this.W, 0); this.pass(this.mBlur, o[0]); b.t.value = o[0].texture; b.d.value.set(0, 1 / this.H); this.pass(this.mBlur, o[1]); t = o[1].texture; }
    u.t.value = t; u.nt.value = this.rtN.texture; u.dt.value = this.rtN.depthTexture; u.px.value.set(1 / this.W, 1 / this.H).multiplyScalar(Math.max(1, s * .75)); u.uExp.value = l.exposure; u.uCon.value = l.contrast; u.uMode.value = l.mode; u.uLev.value = l.levels; u.uThr.value = l.thr; u.uSoft.value = l.soft; u.uGray.value = l.gray; u.uFlip.value = l.flip ? 1 : 0; u.uTemp.value = l.temp; u.uLine.value = l.line; u.uSat.value = l.saturation; u.uBg.value.copy(this.setU.uBg.value); u.uTrans.value = l.transparent ? 1 : 0; u.uIso.value = l.iso; u.uTintA.value = l.tintAmt; if (l.tintAmt > 0) { const t = _c.set(l.tint), y = Math.max(.02, t.r * .2126 + t.g * .7152 + t.b * .0722); u.uTint.value.set(Math.min(3, t.r / y), Math.min(3, t.g / y), Math.min(3, t.b / y)); } u.uNear.value = this.cam.near; u.uFar.value = this.cam.far;
    this.pass(this.mOut, target);
  }
  // one step of the loop. Returns true while the picture is still improving.
  tick(moving) {
    if (moving) { this.n = 0; this.sample(true); this.present(); this.settle = 1; this.drawOverlay(); return true; }
    if (this.n >= this.maxSamples && !this.dirty) return false;
    if (this.n < this.maxSamples) { this.sample(false); if (this.settle) { const t = performance.now(); while (this.n < 6 && performance.now() - t < 40) this.sample(false); this.settle = 0; } }
    this.dirty = false; this.present(); this.drawOverlay(); return this.n < this.maxSamples;
  }
  drawOverlay() { if (!this.overlay.visible) return; this.cam.clearViewOffset(); const r = this.r; r.autoClear = false; r.setRenderTarget(null); r.clearDepth(); const c = this.cam.projectionMatrix; if (this.look.flip) { c.elements[0] *= -1; c.elements[8] *= -1; } r.render(this.overlay, this.cam); r.autoClear = true; if (this.look.flip) this.cam.updateProjectionMatrix(); }
  // offline still at any size
  async still(W, H, samples, onStep, look) {
    const ow = this.W, oh = this.H, asp = this.cam.aspect, keep = { ...this.look }, mx = this.r.capabilities.maxTextureSize; const k = Math.min(1, mx / Math.max(W, H)); W = Math.round(W * k); H = Math.round(H * k);
    this.alloc(W, H); this.cam.aspect = W / H; this.cam.updateProjectionMatrix(); Object.assign(this.look, look || {}); this.n = 0;
    for (let i = 0; i < samples; i++) { this.sample(false); if (i % 8 === 7) { onStep?.(i / samples); await new Promise(r => setTimeout(r)); } }
    const read = (over) => { Object.assign(this.look, keep, look || {}, over || {}); this.normDirty = true; const t = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false }); this.present(t); const b = new Uint8Array(W * H * 4); this.r.readRenderTargetPixels(t, 0, 0, W, H, b); t.dispose(); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H); for (let y = 0; y < H; y++) d.data.set(b.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); x.putImageData(d, 0, 0); return c; };
    const done = () => { Object.assign(this.look, keep); this.alloc(ow, oh); this.cam.aspect = asp; this.cam.clearViewOffset(); this.cam.updateProjectionMatrix(); this.r.setRenderTarget(null); this.touch(); };
    return { read, done };
  }
}
const _c = new THREE.Color(), _d = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3();

// shadow patterns
const gobos = {};
export const GOBOS = { none: 'None', window: 'Window', blinds: 'Blinds', leaves: 'Leaves', slit: 'Door slit', lattice: 'Lattice' };
function gobo(name) {
  if (gobos[name]) return gobos[name]; const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, S, S); x.fillStyle = x.strokeStyle = '#fff';
  if (name === 'window') { x.filter = 'blur(5px)'; for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) x.fillRect(300 + i * 220, 170 + j * 232, 200, 212); }
  if (name === 'blinds') { x.filter = 'blur(4px)'; for (let i = 0; i < 22; i++) x.fillRect(130, 90 + i * 39, 764, 21); }
  if (name === 'slit') { x.filter = 'blur(5px)'; x.fillRect(452, 40, 120, 944); }
  if (name === 'lattice') { x.filter = 'blur(4px)'; x.fillRect(0, 0, S, S); x.strokeStyle = '#000'; x.lineWidth = 26; for (let i = -12; i < 24; i++) { x.beginPath(); x.moveTo(i * 92, 0); x.lineTo(i * 92 + S, S); x.moveTo(i * 92, S); x.lineTo(i * 92 + S, 0); x.stroke(); } }
  if (name === 'leaves') { x.fillRect(0, 0, S, S); x.fillStyle = '#000'; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 230; i++) { x.save(); x.filter = `blur(${2 + r() * 9}px)`; x.translate(r() * S, r() * S); x.rotate(r() * 6.3); x.globalAlpha = .75 + r() * .25; x.beginPath(); const a = 26 + r() * 46; x.ellipse(0, 0, a, a * .38, 0, 0, 6.3); x.fill(); x.restore(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return gobos[name] = t;
}
