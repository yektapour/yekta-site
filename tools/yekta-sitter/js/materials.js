// Surface shading. Skin scatters red light past the terminator, hair uses a two-lobe fibre model,
// and clay replaces every surface with one neutral material so form reads without local colour.
import * as THREE from '../assets/vendor/three.module.min.js';

// image based light only feeds reflections; diffuse ambient comes from the sampled sky
THREE.ShaderChunk.lights_fragment_maps = THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '');

export const shared = { uClay: { value: 0 }, uClayColor: { value: new THREE.Color('#b9b1a6') }, uFlat: { value: 0 },
  uClayR: { value: .72 }, uClayW: { value: .58 }, uMetal: { value: 0 }, uGloss: { value: .3 }, uSpec: { value: 1 }, uDepth: { value: 1 }, uCel: { value: 0 }, uEdge: { value: .06 } };

// flat steps of light, for cel painting. uEdge softens the border between two steps
export const BAND = `uniform float uClayR, uClayW, uMetal, uGloss, uSpec, uDepth, uCel, uEdge;
float band(float d) { if (uCel < 1.5) return d; float x = clamp(d, 0., 1.) * uCel + .5, f = floor(x); return min(1., (f + smoothstep(1. - uEdge * 2., 1., x - f)) / uCel); }`;
const CELL = `#include <lights_physical_pars_fragment>
void RE_Direct_Cel(const in IncidentLight dl, const in vec3 gp, const in vec3 N, const in vec3 V, const in vec3 cc, const in PhysicalMaterial material, inout ReflectedLight r) {
  if (uCel < 1.5) { RE_Direct_Physical(dl, gp, N, V, cc, material, r); return; }
  r.directDiffuse += band(max(dot(N, dl.direction), 0.)) * dl.color * BRDF_Lambert(material.diffuseColor);
}
#undef RE_Direct
#define RE_Direct RE_Direct_Cel`;

function patch(m, u, edit) {
  m.userData.u = u; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u, shared); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + BAND); edit(s);
    if (!s.fragmentShader.includes('#undef RE_Direct')) s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', CELL);
    s.fragmentShader = s.fragmentShader.replace('#include <metalnessmap_fragment>', 'if (uClay > .5) roughnessFactor = uClayR;\n#include <metalnessmap_fragment>\nif (uClay > .5) metalnessFactor = uMetal; // a cast is one material all over');
  };
  m.customProgramCacheKey = () => m.userData.key; return m;
}
const CLAY = `
  if (uClay > 0.5) { diffuseColor.rgb = uClayColor; }`;

export const WEAR = `float wearD(vec3 p) {
        float ax = abs(p.x); float d = ax < .26 ? min(p.y - (-.175 - .06 * ax), .098 - p.y) : -1.;
        if (uWear > 1.5) {
          float f = clamp((p.z + .07) / .10, 0., 1.), neck = length(vec2(ax / .098, min(p.y - .575, 0.) / mix(.07, .13, f))) - 1.;
          float arm = length(vec2((ax - .232) / .085, (p.y - .465) / .125)) - 1.;
          d = max(d, min(min(min(p.y - .238, .62 - p.y), min(neck * .08, arm * .08)), .2 - ax));
        }
        return d;
      }`;

export function skinMaterial() {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .5, normalScale: new THREE.Vector2(1, 1), specularIntensity: .75 });
  m.userData.key = 'skin';
  return patch(m, { uSpecMap: { value: null }, uTone: { value: .5 }, uWear: { value: 2 }, uCloth: { value: new THREE.Color('#6b6660') }, uScatter: { value: 1 }, uHair: { value: new THREE.Color('#2a1c14') }, uScalp: { value: 0 }, uShort: { value: 0 }, uHeadC: { value: new THREE.Vector3(0, .76, .02) }, uBeard: { value: 0 }, uFold: { value: new THREE.Vector4() }, uDef: { value: .4 }, uRG: { value: 9 } }, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aRest, aTint; varying vec3 vTint; attribute float aNeck; attribute vec2 aHair; varying vec2 vHair; varying vec3 vRest; varying float vNeck;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvNeck = aNeck; vTint = aTint; vHair = aHair; vRest = aRest;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vRest; varying float vNeck; uniform sampler2D uSpecMap; uniform float uTone, uWear, uScatter, uClay, uScalp, uShort, uDef, uFlat; uniform vec3 uCloth, uClayColor, uHair, uHeadC; uniform vec4 uFold; uniform float uBeard; varying vec3 vTint; uniform float uRG; varying vec2 vHair;
      float crease(float d, float w) { return exp(-d * d / (w * w)); }
      float folds(vec3 p) { // expression lines: forehead, between the brows, outer eye, nose to mouth. metres of depth
        float a = abs(p.x), h = 0.; if (p.z < .03 || p.y < .64 || p.y > .84) return 0.;
        if (uFold.x > .01) { float y = p.y + .0030 * cos(p.x * 62.) + .0005 * sin(p.x * 190.), m = smoothstep(.052, .030, a) * smoothstep(.766, .772, p.y); h += uFold.x * m * (crease(y - .7775, .0015) * .8 + crease(y - .7875, .0016) + crease(y - .7985, .0016) * .9 * smoothstep(.045, .025, a) + crease(y - .8085, .0015) * .5 * smoothstep(.035, .015, a)); }
        if (uFold.y > .01) h += uFold.y * crease(a - .0068 - (p.y - .755) * .10, .0024) * smoothstep(.744, .752, p.y) * smoothstep(.776, .759, p.y) * 1.1;
        if (uFold.z > .01) { vec2 q = vec2(a - .046, p.y - .737); float r = length(q), an = atan(q.y, q.x); h += uFold.z * .7 * smoothstep(.004, .008, r) * smoothstep(.024, .013, r) * smoothstep(1.1, .7, abs(an)) * pow(abs(cos(an * 4.6 + .3)), 9.); h += uFold.z * .5 * crease(p.y - .722 + a * .10, .0016) * smoothstep(.018, .024, a) * smoothstep(.046, .038, a); }
        if (uFold.w > .01) { float t = (.710 - p.y) / .054, xl = .0155 + .0175 * t + .0035 * sin(clamp(t, 0., 1.) * 3.14); h += uFold.w * 1.0 * crease(a - xl, mix(.0036, .0062, clamp(t, 0., 1.))) * smoothstep(-.05, .15, t) * smoothstep(1.15, .8, t); }
        return -h * .00075;
      }
      float gWear, gSpec;
      ${WEAR}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        float wd = uWear > .5 ? wearD(vRest) : -1.; if (uWear > 1.5) wd = mix(wd, vNeck, smoothstep(.42, .46, vRest.y) * smoothstep(.15, .13, abs(vRest.x))); float aa = max(fwidth(wd), 1e-5); gWear = smoothstep(-aa, aa, wd);
        diffuseColor.rgb *= vTint; // one skin across the texture seams
        vec3 sk = diffuseColor.rgb; float lum = dot(sk, vec3(.3, .55, .15));
        sk = mix(sk, sk * vec3(1.02, .96, .93), .6);
        { float ex = max(sk.r / max(sk.g, .001) - uRG, 0.) * smoothstep(-.02, -.12, vRest.y); sk.gb *= 1. + ex * .75; sk *= 1. + ex * .18; } // knees no redder than the rest of the leg
        sk *= mix(vec3(.42, .33, .29), vec3(1.), clamp(uTone * 2., 0., 1.)); sk = mix(sk, sqrt(sk) * vec3(1., .96, .93), clamp(uTone * 2. - 1., 0., 1.) * .55);
        float hl = vHair.x * uScalp; sk = mix(sk, sk * mix(.45, .30, uShort) + uHair * mix(.35, .55, uShort), smoothstep(0., mix(1., .8, uShort), hl) * mix(.8, .92, uShort));
        { float a = abs(vRest.x) / .03, zi = .131 - a * a * .022; if (vRest.y > .650 && vRest.y < .692 && vRest.z > .05 && a < 1.) sk *= mix(.16, 1., smoothstep(zi - .012, zi - .003, vRest.z)); } // the hollow of the mouth
        sk = mix(sk, sk * .5 + uHair * .22, vHair.y * uBeard);
        gSpec = texture2D(uSpecMap, vMapUv).r;
        float hem = smoothstep(.0052, .0046, abs(wd - .0072)) * smoothstep(.0, .002, wd) * .0 + (1. - smoothstep(0., .0035, wd)) * .35;
        vec3 cl = uCloth * (1. - hem);
        diffuseColor.rgb = mix(sk, cl, gWear);${CLAY} if (uClay > .5) diffuseColor.rgb *= mix(1., uClayW * (1. - hem * .6), gWear);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = mix(mix(.58, .34, gSpec), .86, gWear); roughnessFactor = mix(roughnessFactor, 1., clamp(vHair.x * uScalp, 0., 1.)); // hair breaks up the shine of the scalp
 roughnessFactor = uGloss < .3 ? mix(1., roughnessFactor, uGloss / .3) : mix(roughnessFactor, .12, (uGloss - .3) / .7 * (1. - gWear));`)
      .replace('#include <normal_fragment_maps>', `vec3 nBase = normal;\n#include <normal_fragment_maps>\n float faceW = smoothstep(.60, .66, vRest.y); normal = normalize(mix(nBase, normal, mix(uDef * (1. - gWear), .5, faceW) * (1. - uFlat)));
        if (faceW > .5 && dot(uFold, uFold) > 1e-4) { vec3 sp = -vViewPosition, sx = dFdx(sp), sy = dFdy(sp); float fh = folds(vRest); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 gr = sign(dt) * (dFdx(fh) * r1 + dFdy(fh) * r2); normal = normalize(abs(dt) * normal - gr); }`)
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor *= (1. - .8 * clamp(vHair.x * uScalp, 0., 1.)) * (uClay > .5 ? 1. : mix(uSpec, 1., gWear));')
      .replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
        void RE_Direct_Skin(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
          float nl = dot(geometryNormal, directLight.direction);
          float dp = uDepth * uScatter * (uClay > .5 ? 1. : 1. - gWear); vec3 w = vec3(.23, .128, .095) * dp;
          vec3 d = clamp((vec3(nl) + w) / (1. + w), 0., 1.); d = d * mix(vec3(1.), d, min(w * 1.6, 1.));
          if (uCel > 1.5) d = vec3(band(d.r), band(d.g), band(d.b)); else { float x = (nl - .02) / .20; d += exp(-x * x) * dp * vec3(.12, .022, .012) * smoothstep(-.3, -.1, nl); } // blood shows where the light turns away
          reflectedLight.directDiffuse += d * directLight.color * BRDF_Lambert(material.diffuseColor);
          float c = max(nl, 0.); if (c > 0. && uCel < 1.5) reflectedLight.directSpecular += c * directLight.color * BRDF_GGX(directLight.direction, geometryViewDir, geometryNormal, material);
          float sheen = pow(1. - max(dot(geometryNormal, geometryViewDir), 0.), 4.) * gWear; reflectedLight.directDiffuse += sheen * c * directLight.color * material.diffuseColor * .5;
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Skin`);
  });
}

export function eyeMaterial() {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .08, clearcoat: 1, clearcoatRoughness: .06, specularIntensity: 1 });
  m.userData.key = 'eye';
  return patch(m, { uIris: { value: new THREE.Color('#5b4230') }, uPupil: { value: .38 } }, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying vec3 vOV; varying vec3 vAx;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vO = normalize(position); float cr = length(vO.xy); if (vO.z > 0.) transformed += vec3(0., 0., 1.) * .075 * smoothstep(.5, .0, cr);
      vOV = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position; vAx = normalize(normalMatrix * vec3(0., 0., 1.));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vO; varying vec3 vOV; varying vec3 vAx; uniform vec3 uIris, uClayColor; uniform float uPupil, uClay; float gIris;
      float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + 1.), f.x), f.y); }`)
      .replace('#include <map_fragment>', `
        vec3 o = normalize(vO), v = normalize(vOV); vec2 q = o.xy;
        const float R = .47; float r0 = length(q);
        if (o.z > 0. && r0 < R) q += -v.xy / max(v.z, .35) * .07 * smoothstep(R, R * .5, r0); // iris sits behind the cornea
        float r = length(q), a = atan(q.y, q.x); gIris = o.z > 0. ? smoothstep(R + .012, R - .012, r0) : 0.;
        float fib = vn(vec2(a * 26., r * 7.)) * .55 + vn(vec2(a * 60. + 9., r * 16.)) * .45;
        float t = clamp((r - R * uPupil) / (R * (1. - uPupil)), 0., 1.);
        vec3 ir = uIris * mix(.65, 1.75, fib) * mix(1.25, .8, t); ir = mix(ir, ir * vec3(1.5, 1.2, .75), smoothstep(.42, .1, t) * .5);
        ir *= 1. - .8 * smoothstep(.76, 1., t); ir *= smoothstep(-.02, .06, r - R * uPupil);
        float vein = smoothstep(.62, .9, vn(vec2(a * 9., r * 5.)) ) * smoothstep(.6, 1., r0);
        vec3 sc = mix(vec3(.66, .615, .575), vec3(.56, .35, .30), clamp(smoothstep(.72, 1.02, length(o.xy * vec2(1., .55))) * .55 + vein * .12, 0., 1.));
        diffuseColor.rgb = mix(sc, ir, gIris);
        diffuseColor.rgb *= mix(.38, 1., smoothstep(.50, .10, o.y)) * mix(.72, 1., smoothstep(-.62, -.25, o.y)) * mix(.62, 1., smoothstep(.92, .55, abs(o.x))); // lids and lashes shade the ball
        if (uClay > .5) diffuseColor.rgb = uClayColor * mix(1., .52, gIris) * mix(1., .35, gIris * smoothstep(R * uPupil + .01, R * uPupil - .01, r));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.32, .5, gIris);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 A = normalize(vAx); float d = dot(normal, A); normal = normalize(A * d + (normal - A * d) * mix(1., 1.75, smoothstep(.62, .44, length(normalize(vO).xy)) * step(0., vO.z))); } // the cornea bulges, which pulls the highlight towards the pupil`)
      .replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
        void RE_Direct_Eye(const in IncidentLight dl, const in vec3 gp, const in vec3 N, const in vec3 V, const in vec3 cc, const in PhysicalMaterial material, inout ReflectedLight r) {
          float nl = max(dot(N, dl.direction), 0.); r.directDiffuse += band(nl) * dl.color * BRDF_Lambert(material.diffuseColor);
          float s = dot(reflect(-V, N), dl.direction); // the lamp mirrored as one clean shape, not a point
          r.directSpecular += dl.color * smoothstep(.955, .975, s) * .42 * smoothstep(0., .15, nl) * (1. - uClay * .7);
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Eye`);
  });
}

export function clothMaterial(map, normal) {
  const m = new THREE.MeshPhysicalMaterial({ map, normalMap: normal, roughness: .88, side: THREE.DoubleSide, specularIntensity: .4, polygonOffset: true, polygonOffsetFactor: -.5, polygonOffsetUnits: -350 });
  m.userData.key = 'cloth' + (normal ? 'n' : '');
  return patch(m, { uTint: { value: new THREE.Color('#888') }, uTintAmt: { value: 0 } }, s => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uTint, uClayColor; uniform float uTintAmt, uClay;')
      .replace('#include <map_fragment>', `#include <map_fragment>\n float cl = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uTint * (.35 + 1.5 * sqrt(cl)), uTintAmt); diffuseColor.a = 1.;${CLAY}`);
  });
}

export function cardMaterial(map, name) {
  const m = new THREE.MeshPhysicalMaterial({ map, roughness: .7, side: THREE.DoubleSide, transparent: true, depthWrite: false, specularIntensity: .2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.key = 'card' + (name === 'lashes' ? 'l' : 'b');
  return patch(m, { uHair: { value: new THREE.Color('#2a1c14') } }, s => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uHair, uClayColor; uniform float uClay;')
      .replace('#include <map_fragment>', `#include <map_fragment>\n diffuseColor.rgb = ${name === 'lashes' ? 'vec3(.012)' : 'uHair * .55'}; if (uClay > .5) { diffuseColor.rgb = uClayColor * .55; }`);
  });
}

export function teethMaterial(map, name) {
  const T = name === 'teeth', m = new THREE.MeshPhysicalMaterial({ map, roughness: T ? .34 : .5, specularIntensity: T ? .45 : .5 }); m.userData.key = 'mouth' + (T ? 't' : '');
  return patch(m, { uFront: { value: .13 }, uOpen: { value: 1 }, uGum: { value: new THREE.Vector2(.7, .65) } }, s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; uniform vec3 uClayColor; uniform vec2 uGum; uniform float uClay, uFront, uOpen; float gWet;').replace('#include <map_fragment>', `#include <map_fragment>
 { vec3 c = diffuseColor.rgb; float back = smoothstep(uFront - .024, uFront - .003, vO.z); back *= mix(.75, 1., back);
 ${T ? `float ivory = smoothstep(.10, .30, min(c.g, c.b) / max(c.r, .02) - .45); // enamel is warm and a little translucent, gums stay pink
 c = mix(c * vec3(1.05, .80, .78), vec3(.66, .56, .42) * mix(.80, 1.06, clamp(dot(c, vec3(.33)) * 1.5, 0., 1.)), ivory);
 float lip = smoothstep(0., .0095, uGum.x - vO.y) * smoothstep(0., .008, vO.y - uGum.y); c *= mix(vec3(.42, .30, .27), vec3(1.), lip); // the lips keep the roots in shade
 c *= mix(vec3(.05, .025, .02), vec3(1.), back);` : 'c *= vec3(.95, .62, .60) * mix(.05, .75, back);'}
 diffuseColor.rgb = c * uOpen; diffuseColor.a = 1.;${CLAY.replace('uClayColor;', 'uClayColor * mix(.12, .9, back);')} gWet = back * back * uOpen${T ? ' * lip' : ''}; }`)
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor *= gWet; material.specularF90 *= gWet;'); // nothing glints in the dark of the mouth
  });
}

export function propMaterial(color = '#8d867c') {
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: .9, specularIntensity: .3 }); m.userData.key = 'prop';
  return patch(m, {}, s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uClayColor; uniform float uClay;').replace('#include <map_fragment>', `#include <map_fragment>${CLAY}`); });
}
