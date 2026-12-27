// Curated starting points. Angles are degrees around the sitter: az 0 = camera side, 90 = sitter's left.
const K = (power, az, el, size, kelvin, x = {}) => ({ on: true, power, az, el, size, kelvin, dist: 3.2, gobo: 'none', tint: '', ...x }), O = (x = {}) => ({ on: false, power: .4, az: 45, el: 10, size: .7, kelvin: 6000, dist: 3.2, tint: '', ...x });
export const LIGHTS = {
  rembrandt: { label: 'Rembrandt', key: K(1.55, -48, 42, .3, 4900), fill: O(), rim: O(), ambient: .13, sky: '#a9b6c9', ground: '#7a6350' },
  studio: { label: 'Studio soft', key: K(1.15, -35, 32, .9, 5400), fill: K(.3, 55, 8, 1, 6000), rim: K(.7, 155, 38, .4, 6500), ambient: .26, sky: '#c9d0da', ground: '#8a7a6c' },
  chiaroscuro: { label: 'Chiaroscuro', key: K(2.1, -66, 46, .16, 4100), fill: O(), rim: O(), ambient: .035, sky: '#8b93a6', ground: '#6b4a35' },
  butterfly: { label: 'Butterfly', key: K(1.35, 0, 52, .35, 5600), fill: K(.22, 0, -18, .8, 5600), rim: O(), ambient: .15, sky: '#c4cbd6', ground: '#8f8176' },
  loop: { label: 'Loop', key: K(1.4, -32, 36, .3, 5200), fill: K(.18, 50, 6, .8, 6200), rim: O(), ambient: .16, sky: '#b9c3d1', ground: '#7d6b5c' },
  split: { label: 'Split', key: K(1.7, -92, 12, .22, 5200), fill: O(), rim: O(), ambient: .07, sky: '#a4b0c4', ground: '#5c4c42' },
  rim: { label: 'Rim', key: K(.28, -30, 20, .8, 6000), fill: K(2.2, 148, 26, .2, 6800), rim: K(2.4, -150, 30, .2, 6400), ambient: .05, sky: '#93a3bd', ground: '#3e3733' },
  under: { label: 'Underlight', key: K(1.5, -14, -38, .28, 3000, { dist: 2 }), fill: O(), rim: K(.4, 160, 40, .3, 9000), ambient: .04, sky: '#7f8fb0', ground: '#7a4a2a' },
  window: { label: 'Window', key: K(1.9, -62, 34, .05, 5600, { gobo: 'window' }), fill: O(), rim: O(), ambient: .16, sky: '#a5b7cf', ground: '#8a7868' },
  blinds: { label: 'Blinds', key: K(2, -48, 26, .03, 4300, { gobo: 'blinds' }), fill: O(), rim: K(.4, 150, 20, .3, 8500), ambient: .08, sky: '#8193b3', ground: '#5d4a3d' },
  leaves: { label: 'Under a tree', key: K(2, -28, 58, .04, 5300, { gobo: 'leaves' }), fill: O(), rim: O(), ambient: .3, sky: '#aac2de', ground: '#7d8a58' },
  sun: { label: 'Noon sun', key: K(2.2, -22, 68, .02, 5500), fill: O(), rim: O(), ambient: .3, sky: '#9dbbe4', ground: '#b09a7c' },
  golden: { label: 'Golden hour', key: K(1.9, -72, 10, .05, 2900), fill: O(), rim: O(), ambient: .24, sky: '#8fa3cf', ground: '#8d6a52' },
  overcast: { label: 'Overcast', key: O({ on: false, power: 1 }), fill: O(), rim: O(), ambient: .95, sky: '#d5dce4', ground: '#6b655c' },
  moon: { label: 'Moonlight', key: K(.75, 124, 50, .06, 9500, { tint: '#9db8f0' }), fill: O(), rim: O(), ambient: .06, sky: '#4e6596', ground: '#232c40' },
  candle: { label: 'Candle', key: K(1.2, 22, -8, .05, 2350, { dist: 1.15 }), fill: O(), rim: O(), ambient: .02, sky: '#4a5578', ground: '#6b3b1c' },
  duo: { label: 'Two colours', key: K(1.5, -68, 14, .3, 5000, { tint: '#ff5a3c' }), fill: K(1.2, 78, 16, .3, 5000, { tint: '#2f8fd8' }), rim: O(), ambient: .04, sky: '#6b6f9a', ground: '#3b2c3a' },
  slit: { label: 'Door slit', key: K(2.6, -20, 12, .02, 4600, { gobo: 'slit' }), fill: O(), rim: O(), ambient: .045, sky: '#7486a8', ground: '#4b3d33' }
};
export const FACES = {
  neutral: ['Neutral', {}],
  joy: ['Joy', { mouthSmileLeft: .85, mouthSmileRight: .85, mouthStretchLeft: .3, mouthStretchRight: .3, mouthDimpleLeft: .25, mouthDimpleRight: .25, jawOpen: .06, cheekSquintLeft: .6, cheekSquintRight: .6, eyeSquintLeft: .35, eyeSquintRight: .35, mouthUpperUpLeft: .25, mouthUpperUpRight: .25 }],
  laugh: ['Laughter', { jawOpen: .5, mouthStretchLeft: .35, mouthStretchRight: .35, mouthSmileLeft: .9, mouthSmileRight: .9, cheekSquintLeft: .9, cheekSquintRight: .9, eyeSquintLeft: .6, eyeSquintRight: .6, eyeBlinkLeft: .3, eyeBlinkRight: .3, mouthUpperUpLeft: .5, mouthUpperUpRight: .5, noseSneerLeft: .2, noseSneerRight: .2 }],
  tender: ['Tenderness', { mouthSmileLeft: .3, mouthSmileRight: .3, browInnerUp: .35, eyeBlinkLeft: .28, eyeBlinkRight: .28, cheekSquintLeft: .2, cheekSquintRight: .2 }],
  smirk: ['Smirk', { mouthSmileLeft: .62, mouthDimpleLeft: .5, eyeSquintLeft: .3, browOuterUpLeft: .3, mouthPressRight: .3 }],
  contempt: ['Contempt', { mouthDimpleRight: .8, mouthSmileRight: .3, mouthPressLeft: .5, eyeBlinkLeft: .3, eyeBlinkRight: .3, noseSneerRight: .25, browDownLeft: .25 }],
  sad: ['Sadness', { browInnerUp: .8, mouthFrownLeft: .6, mouthFrownRight: .6, mouthShrugLower: .4, eyeBlinkLeft: .3, eyeBlinkRight: .3, eyeSquintLeft: .15, eyeSquintRight: .15 }],
  grief: ['Grief', { browInnerUp: 1, browDownLeft: .4, browDownRight: .4, eyeSquintLeft: .8, eyeSquintRight: .8, eyeBlinkLeft: .55, eyeBlinkRight: .55, jawOpen: .3, mouthFrownLeft: .8, mouthFrownRight: .8, mouthStretchLeft: .6, mouthStretchRight: .6, mouthLowerDownLeft: .4, mouthLowerDownRight: .4, cheekSquintLeft: .6, cheekSquintRight: .6 }],
  anger: ['Anger', { browDownLeft: .95, browDownRight: .95, eyeSquintLeft: .45, eyeSquintRight: .45, noseSneerLeft: .4, noseSneerRight: .4, mouthPressLeft: .7, mouthPressRight: .7, mouthFrownLeft: .35, mouthFrownRight: .35, jawForward: .3 }],
  rage: ['Rage', { browDownLeft: 1, browDownRight: 1, eyeWideLeft: .35, eyeWideRight: .35, noseSneerLeft: 1, noseSneerRight: 1, jawOpen: .55, mouthUpperUpLeft: .85, mouthUpperUpRight: .85, mouthLowerDownLeft: .8, mouthLowerDownRight: .8, mouthStretchLeft: .4, mouthStretchRight: .4, cheekSquintLeft: .5, cheekSquintRight: .5 }],
  fear: ['Fear', { browInnerUp: .9, browOuterUpLeft: .5, browOuterUpRight: .5, browDownLeft: .3, browDownRight: .3, eyeWideLeft: 1, eyeWideRight: 1, mouthStretchLeft: .75, mouthStretchRight: .75, jawOpen: .22, mouthLowerDownLeft: .3, mouthLowerDownRight: .3 }],
  surprise: ['Surprise', { browInnerUp: .9, browOuterUpLeft: .9, browOuterUpRight: .9, eyeWideLeft: .8, eyeWideRight: .8, jawOpen: .55, mouthFunnel: .25 }],
  disgust: ['Disgust', { noseSneerLeft: .95, noseSneerRight: .95, mouthUpperUpLeft: .7, mouthUpperUpRight: .7, browDownLeft: .6, browDownRight: .6, eyeSquintLeft: .5, eyeSquintRight: .5, mouthFrownLeft: .4, mouthFrownRight: .4, mouthShrugLower: .3 }],
  pain: ['Pain', { browDownLeft: .8, browDownRight: .8, browInnerUp: .4, eyeBlinkLeft: .85, eyeBlinkRight: .85, eyeSquintLeft: 1, eyeSquintRight: 1, cheekSquintLeft: .9, cheekSquintRight: .9, mouthStretchLeft: .7, mouthStretchRight: .7, mouthUpperUpLeft: .5, mouthUpperUpRight: .5, jawOpen: .14, noseSneerLeft: .5, noseSneerRight: .5 }],
  doubt: ['Doubt', { browDownRight: .7, browOuterUpLeft: .8, browInnerUp: .2, eyeSquintRight: .5, mouthLeft: .35, mouthPressLeft: .4, mouthPressRight: .4 }],
  sing: ['Singing', { jawOpen: .75, mouthFunnel: .45, browInnerUp: .5, eyeBlinkLeft: .6, eyeBlinkRight: .6 }],
  sleep: ['Sleep', { eyeBlinkLeft: 1, eyeBlinkRight: 1, jawOpen: .04 }]
};
export const FACE_GROUPS = { Brows: ['browInnerUp', 'browDown', 'browOuterUp'], Eyes: ['eyeBlink', 'eyeWide', 'eyeSquint'], 'Nose and cheeks': ['noseSneer', 'cheekSquint', 'cheekPuff'], Mouth: ['mouthSmile', 'mouthFrown', 'mouthDimple', 'mouthStretch', 'mouthPress', 'mouthUpperUp', 'mouthLowerDown', 'mouthPucker', 'mouthFunnel', 'mouthRollUpper', 'mouthRollLower', 'mouthShrugUpper', 'mouthShrugLower', 'mouthClose', 'mouthLeft', 'mouthRight'], 'Jaw and tongue': ['jawOpen', 'jawForward', 'jawLeft', 'jawRight', 'tongueOut'] };
export const UNIT_LABEL = { browInnerUp: 'Inner brow up', browDown: 'Brow down', browOuterUp: 'Outer brow up', eyeBlink: 'Close lid', eyeWide: 'Widen', eyeSquint: 'Squint', noseSneer: 'Sneer', cheekSquint: 'Cheek raise', cheekPuff: 'Puff', mouthSmile: 'Smile', mouthFrown: 'Frown', mouthDimple: 'Dimple', mouthStretch: 'Stretch', mouthPress: 'Press', mouthUpperUp: 'Upper lip up', mouthLowerDown: 'Lower lip down', mouthPucker: 'Pucker', mouthFunnel: 'Funnel', mouthRollUpper: 'Roll upper lip', mouthRollLower: 'Roll lower lip', mouthShrugUpper: 'Upper shrug', mouthShrugLower: 'Chin raise', mouthClose: 'Lips together', mouthLeft: 'Shift left', mouthRight: 'Shift right', jawOpen: 'Open jaw', jawForward: 'Jaw forward', jawLeft: 'Jaw left', jawRight: 'Jaw right', tongueOut: 'Tongue out' };
// grab points on the face: rest position, then what each drag direction does
export const FACE_HANDLES = [
  { id: 'browIn', p: [0, .760, .13], up: ['browInnerUp'], down: ['browDownLeft', 'browDownRight'], label: 'Inner brows' },
  { id: 'brow', side: 1, p: [.042, .757, .115], up: ['browOuterUp'], down: ['browDown'], label: 'Brow' },
  { id: 'lid', side: 1, p: [.030, .742, .125], up: ['eyeWide'], down: ['eyeBlink'], label: 'Upper lid' }, { id: 'lidLow', side: 1, p: [.030, .725, .12], up: ['eyeSquint'], down: [], label: 'Lower lid' },
  { id: 'nose', side: 1, p: [.014, .706, .135], up: ['noseSneer'], down: [], label: 'Nostril' }, { id: 'cheek', side: 1, p: [.05, .702, .10], up: ['cheekSquint'], out: ['*cheekPuff'], label: 'Cheek' },
  { id: 'corner', side: 1, p: [.026, .672, .125], up: ['mouthSmile'], down: ['mouthFrown'], out: ['mouthStretch'], in: ['*mouthPucker'], label: 'Mouth corner' },
  { id: 'lipUp', p: [0, .680, .15], up: ['mouthUpperUpLeft', 'mouthUpperUpRight'], down: ['mouthRollUpper'], label: 'Upper lip' }, { id: 'lipLow', p: [0, .664, .148], down: ['mouthLowerDownLeft', 'mouthLowerDownRight'], up: ['mouthShrugLower'], label: 'Lower lip' },
  { id: 'jaw', p: [0, .636, .14], down: ['jawOpen'], up: ['mouthClose'], left: ['jawLeft'], right: ['jawRight'], label: 'Jaw' }
];
export const PEOPLE = {
  woman: ['Woman', { gender: 0, age: .05, muscle: .44, weight: .44, height: .5, proportion: .7, african: .33, asian: .33, caucasian: .34, d: {} }], man: ['Man', { gender: 1, age: .08, muscle: .62, weight: .48, height: .55, proportion: .7, african: .33, asian: .33, caucasian: .34, d: {} }],
  heroine: ['Strong woman', { gender: .1, age: .05, muscle: .9, weight: .42, height: .62, proportion: .95, african: .5, asian: .2, caucasian: .3, d: { shoulders: .3 } }], hero: ['Strong man', { gender: 1, age: .1, muscle: 1, weight: .5, height: .7, proportion: 1, african: .3, asian: .2, caucasian: .5, d: { vshape: .6, shoulders: .3 } }],
  elderW: ['Older woman', { gender: 0, age: .95, muscle: .3, weight: .5, height: .35, proportion: .5, african: .2, asian: .4, caucasian: .4, d: {} }], elderM: ['Older man', { gender: 1, age: .95, muscle: .35, weight: .4, height: .45, proportion: .5, african: .3, asian: .2, caucasian: .5, d: {} }],
  full: ['Fuller woman', { gender: .05, age: .3, muscle: .4, weight: .95, height: .5, proportion: .55, african: .4, asian: .2, caucasian: .4, d: {} }], gaunt: ['Lean man', { gender: 1, age: .4, muscle: .2, weight: .05, height: .65, proportion: .6, african: .2, asian: .3, caucasian: .5, d: { cheekFull: -.6, cheekbone: .5 } }]
};
export const SHAPE_SLIDERS = { Head: { headW: 'Head width', headH: 'Head height', headShape: 'Round / square', headTri: 'Heart / wedge', forehead: 'Forehead', browRidge: 'Brow ridge', cheekbone: 'Cheekbones', cheekFull: 'Cheek fullness', jawW: 'Jaw width', chinW: 'Chin width', chinH: 'Chin height', chinOut: 'Chin forward' }, Features: { eyeSize: 'Eye size', eyeDist: 'Eye spacing', eyeTilt: 'Eye tilt', noseW: 'Nose width', noseL: 'Nose length', noseOut: 'Nose depth', noseHump: 'Bridge', noseTip: 'Nose tip', mouthW: 'Mouth width', lipUp: 'Upper lip', lipLow: 'Lower lip' }, Body: { neckL: 'Neck length', neckW: 'Neck width', shoulders: 'Shoulders', vshape: 'Torso taper', waist: 'Waist', hips: 'Hips', bust: 'Chest' } };
export const OUTFITS = { studio: 'Studio wear', tee: 'T-shirt', sweater: 'Sweater', jeans: 'Jeans', suit: 'Suit', blouse: 'Blouse, skirt', dress: 'Dress', kimono: 'Robe', work: 'Overalls', sport: 'Sportswear' };
export const HAIRCOL = [['#15100d', '#1f1713'], ['#2e1d14', '#5a3a26'], ['#5b3a22', '#8a5f3a'], ['#8f6a3f', '#c69d64'], ['#c4a371', '#e6cf9f'], ['#6b2614', '#a8482a'], ['#8d8a86', '#b9b6b1'], ['#e9e5de', '#f5f2ec']];
export const EYECOL = ['#5b4230', '#2e1c12', '#7a6236', '#5f7048', '#56788c', '#7d8a90'];
export const CLOTHCOL = ['#6b6660', '#23211f', '#ddd8cf', '#8f2f22', '#3d5166', '#6c6a45'];
// what the sitter is made of. cast: the whole figure is one material
const M = (label, o = {}) => ({ label, gloss: .3, spec: 1, metal: 0, depth: 1, cast: false, base: '#d8d2c8', cel: 0, edge: .06, tint: '#3a5480', tintAmt: 0, ...o });
export const MATERIALS = {
  skin: M('Skin'), glow: M('Backlit skin', { depth: 2.6 }), oiled: M('Oiled skin', { gloss: .72, spec: 2 }),
  cool: M('Cool shadows', { tint: '#35528a', tintAmt: .42 }), warm: M('Warm shadows', { tint: '#8a2f1c', tintAmt: .42 }), cel: M('Anime cel', { cel: 2, edge: .04, tint: '#5b4a94', tintAmt: .45 }),
  plaster: M('Plaster', { cast: true, gloss: .1, depth: 0 }), terracotta: M('Terracotta', { cast: true, base: '#a8623f', gloss: 0, depth: 0 }), marble: M('Marble', { cast: true, base: '#e4dfd8', gloss: .62, spec: 1.2, depth: .35 }),
  bronze: M('Bronze', { cast: true, base: '#94602f', gloss: .55, metal: 1, depth: 0 }), chrome: M('Chrome', { cast: true, base: '#dfe1e4', gloss: .92, metal: 1, depth: 0 }), plastic: M('Red plastic', { cast: true, base: '#b8321f', gloss: .85, spec: 1.6, depth: .2 })
};
