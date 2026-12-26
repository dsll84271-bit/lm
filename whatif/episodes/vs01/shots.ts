// Layouts (pure data) for Vertical Story 01. The views draw exactly what these return,
// and tools/vcheck.mjs checks every frame of them.
import {Cue, Fig, Layout, Obj, ShotDef, cl, figGeom, keys, lerp, ramp} from '../vkit/m';

const FLOOR = 1300;
const box = (cx: number, cy: number, w: number, h: number): [number, number, number, number] => [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
const hero = (o: Partial<Fig>): Fig => ({id: 'hero', x: 540, y: FLOOR, s: 1.15, coat: true, hair: 'side', hero: true, floor: FLOOR, ...o});
const path = (o: Partial<Fig>): Fig => ({id: 'path', x: 400, y: FLOOR, s: 1.15, coat: true, hair: 'bald', glasses: true, floor: FLOOR, ...o});
/** an object held in fig's front hand */
const held = (id: string, f: Fig, w: number, h: number, kind: Obj['kind'] = 'prop', dy = 0): Obj => {
	const hd = figGeom(f).hands[0];
	return {id, box: box(hd[0], hd[1] - dy, w, h), kind, grip: hd, heldBy: f.id};
};
const ARM_UP: [number, number] = [120, 150]; // holding something up at eye level
const ARM_MOUTH: [number, number] = [70, -178]; // hand just in front of the mouth (glass at the lips)
const mixArm = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// 1. He drank a glass of bacteria. On purpose.
const hook: ShotDef = {
	id: 'hook',
	layout: (f, dur, cue) => {
		const drink = ramp(f, cue('drank') + 2, 14);
		const h = hero({x: 650, flip: true, rim: '#8FC4FF', armL: mixArm(ARM_UP, ARM_MOUTH, drink), head: -18 * drink, lean: -6 * drink});
		const p = cue('On purpose');
		const z = keys(f, [
			[0, 2.05],
			[p, 2.15],
			[p + 16, 2.55],
			[dur, 2.62],
		]);
		const g = held('glass', h, 70, 100, 'prop', 30);
		return {cam: {x: lerp(610, 560, ramp(f, p, 16)), y: lerp(960, 930, ramp(f, p, 16)), z}, figs: [h], objs: [g], v: {drink, swirl: f}};
	},
};

// 2. Back then, every doctor knew what caused stomach ulcers. Stress. Spicy food. Too much acid.
const dogma: ShotDef = {
	id: 'dogma',
	layout: (f, dur, cue) => {
		const items = [cue('Stress'), cue('Spicy food'), cue('Too much acid')];
		const nod = (i: number) => items.reduce((a, c) => a + Math.sin(cl((f - c - i * 3) / 10) * Math.PI) * 10, 0);
		const point = ramp(f, cue('every doctor'), 10);
		const docs: Fig[] = [
			{id: 'd1', x: 250, y: FLOOR, s: 1.05, coat: true, hair: 'side', floor: FLOOR, head: nod(0), armL: mixArm([10, 14], [150, 165], point), rim: '#FFC983'},
			{id: 'd2', x: 520, y: FLOOR, s: 1.08, coat: true, hair: 'bald', glasses: true, floor: FLOOR, head: nod(1), rim: '#FFC983', flip: true},
			{id: 'd3', x: 790, y: FLOOR, s: 1.02, coat: true, hair: 'bun', floor: FLOOR, head: nod(2), rim: '#FFC983', flip: true},
		];
		const shown = items.map((c) => ramp(f, c - 2, 8));
		const objs: Obj[] = [
			{id: 'board', box: [130, 300, 950, 860], kind: 'screen'},
			{id: 'title', box: [200, 340, 880, 450], kind: 'text', minPx: 78, important: true},
			...items.map((c, i): Obj => ({id: `item${i}`, box: [200, 480 + i * 120, 880, 580 + i * 120], kind: 'text', minPx: 64, important: f >= c})),
		];
		const z = keys(f, [
			[0, 1.0],
			[items[0], 1.04],
			[dur, 1.1],
		]);
		return {cam: {x: 540, y: lerp(980, 900, ramp(f, 30, 90)), z}, figs: docs, objs, v: {s0: shown[0], s1: shown[1], s2: shown[2]}};
	},
};

// 3. But in Perth, Australia, a pathologist kept finding the same tiny spiral bug in sick stomachs.
//    And one young doctor believed him.
const spiral: ShotDef = {
	id: 'spiral',
	layout: (f, dur, cue) => {
		const inA = cue('kept finding') + 4; // dive into the eyepiece
		const inB = cue('And one young'); // back out
		const micro = f >= inA && f < inB;
		const P = path({x: 400, y: FLOOR, pose: 'sit', floor: null, armL: [150, 170], armR: [120, 150], lean: 18, rim: '#FFCF8A', flip: false, touch: ['bench']});
		// sitting: hip at y; stool under him
		P.y = FLOOR - 190;
		if (micro) {
			const t = (f - inA) / (inB - inA);
			return {cam: {x: 540, y: 820, z: lerp(1.0, 1.08, t)}, figs: [], objs: [{id: 'field', box: [160, 440, 920, 1200], kind: 'screen', important: true}], cuts: [inA], v: {micro: 1, t, f, bugs: ramp(f, cue('tiny spiral') , 10)}};
		}
		if (f < inA) {
			// wide: hospital lab, push towards the eyepiece
			const dive = ramp(f, inA - 30, 30);
			const eye = [580, 790];
			return {
				cam: {x: lerp(540, eye[0], dive), y: lerp(930, eye[1], dive), z: lerp(1.0, 1.06, f / inA) * lerp(1, 5.5, dive * dive)},
				figs: [{...P, offOk: dive > 0.3}],
				objs: [
					{id: 'door', box: [590, 520, 850, 640], kind: 'text', minPx: 40, important: dive < 0.2},
					{id: 'bench', box: [460, 1010, 1000, 1300], solid: true},
				],
				v: {micro: 0, dive},
			};
		}
		// young doctor walks in and leans in to look
		const g = f - inB;
		const walkEnd = 34;
		const hx = lerp(1180, 820, ease01(g / walkEnd));
		const H = hero({x: hx, flip: true, pose: g < walkEnd ? 'walk' : 'stand', t: g, rim: '#FFCF8A', lean: g < walkEnd ? 0 : 8 * ramp(g, walkEnd, 10), offOk: hx > 880, touch: ['bench']});
		const bel = cue('believed him') - inB;
		H.head = Math.sin(cl((g - bel) / 14) * Math.PI * 2) * 14;
		return {
			cam: {x: lerp(560, 600, ramp(g, 0, 60)), y: 930, z: lerp(1.02, 1.1, g / (dur - inB))},
			figs: [P, H],
			objs: [{id: 'bench', box: [460, 1010, 1000, 1300], solid: true}],
			cuts: [inB],
			v: {micro: 0, dive: 0},
		};
	},
};
function ease01(t: number) {
	const x = cl(t);
	return x * x * (3 - 2 * x);
}

// 4. "Bacteria? In the stomach?" "Nothing lives in that acid."
const laugh: ShotDef = {
	id: 'laugh',
	layout: (f, dur, cue) => {
		const a = cue('Bacteria');
		const b = cue('Nothing lives');
		const figs: Fig[] = [];
		const rows = [
			{y: 800, s: 0.8, n: 4, x0: 225, dx: 210, layer: 1},
			{y: 1030, s: 0.95, n: 4, x0: 190, dx: 235, layer: 2},
			{y: 1280, s: 1.1, n: 3, x0: 260, dx: 280, layer: 3},
		];
		rows.forEach((r, ri) =>
			Array.from({length: r.n}).forEach((_, i) => {
				const id = `a${ri}${i}`;
				const standA = ri === 1 && i === 0 ? ramp(f, a - 6, 8) : 0;
				const standB = ri === 2 && i === 2 ? ramp(f, b - 6, 8) : 0;
				const st = Math.max(standA, standB);
				const shake = Math.sin(f * 0.9 + i * 1.7 + ri) * 7 * ramp(f, a + 10, 12);
				figs.push({
					id,
					x: r.x0 + i * r.dx + (ri % 2 ? 0 : 0),
					y: r.y,
					s: r.s,
					pose: st > 0.5 ? 'stand' : 'sit',
					floor: null,
					layer: r.layer,
					hair: (['side', 'bald', 'bun', 'short'] as const)[(i + ri) % 4],
					glasses: (i + ri) % 3 === 0,
					flip: i >= r.n / 2,
					head: shake,
					lean: st > 0.5 ? 0 : 6 + shake * 0.4,
					armL: st > 0.5 ? [140, 150] : [40 + shake, 80],
					rim: '#C9A2FF',
				});
			}),
		);
		const H = hero({x: 170, y: 1560, s: 1.5, floor: null, flip: false, rim: '#6E8BFF', layer: 5, armL: [60, 40], offOk: true});
		return {
			cam: {x: 540, y: lerp(900, 860, f / dur), z: lerp(1.0, 1.07, f / dur)},
			figs: [...figs, H],
			objs: [{id: 'screen', box: [300, 200, 900, 560], kind: 'screen', important: true}],
			v: {a, b},
		};
	},
};

// 5. So they tried to grow it. Thirty samples. Nothing. Because the lab threw every dish away after two days.
const thirty: ShotDef = {
	id: 'thirty',
	layout: (f, dur, cue) => {
		const c30 = cue('30 samples');
		const nothing = cue('Nothing');
		const thr = cue('threw every dish');
		const count = Math.round(lerp(0, 30, cl((f - 6) / Math.max(1, c30 + 8 - 6))));
		const binT = cl((f - thr) / 46);
		const sl = ramp(f, nothing, 12);
		const H = hero({x: 860, flip: true, rim: '#8EC9FF', lean: 22 * sl, touch: ['bench'], armL: mixArm([40, 90], [-6, -2], sl), armR: mixArm([-8, -6], [-10, -4], sl), head: 14 * sl});
		return {
			cam: {x: lerp(560, 540, binT), y: lerp(860, 940, binT), z: keys(f, [[0, 1.18], [c30, 1.12], [thr, 1.05], [dur, 1.0]])},
			figs: [H],
			objs: [
				{id: 'tally', box: [150, 300, 560, 470], kind: 'text', minPx: 70, important: true},
				{id: 'bin', box: [140, 1000, 420, 1300], solid: true},
				{id: 'binlabel', box: [150, 1080, 410, 1160], kind: 'text', minPx: 36, important: binT > 0},
				{id: 'bench', box: [430, 1000, 1000, 1300], solid: true},
			],
			v: {count, nothing: ramp(f, nothing - 2, 6), binT, clock: ramp(f, cue('after two days'), 22)},
		};
	},
};

// 6. Then one dish got left from Thursday to Monday. And there it was.
//    The bug was just slow, like dough that needs all night to rise.
const weekend: ShotDef = {
	id: 'weekend',
	layout: (f, dur, cue) => {
		const t0 = cue('Thursday');
		const t1 = cue('Monday') + 6;
		const day = cl((f - t0) / (t1 - t0)) * 4; // 0 THU .. 4 MON
		const there = cue('there it was');
		const dough = cue('like dough');
		const zoomIn = ramp(f, there - 4, 16);
		const doughT = f >= dough + 1 ? 1 : 0;
		const H = hero({x: 1200, flip: true, rim: '#FFCE85', offOk: true});
		const enter = ramp(f, there - 26, 24);
		H.x = lerp(1250, 830, enter);
		H.pose = enter > 0 && enter < 1 ? 'walk' : 'stand';
		H.t = f;
		H.lean = 12 * ramp(f, there, 10);
		H.offOk = H.x > 980;
		H.touch = ['bench'];
		H.opacity = doughT > 0.5 ? 0 : 1 - ramp(f, there - 6, 8);
		const cam = doughT > 0.5 ? {x: 540, y: 900, z: 1} : {x: lerp(560, 560, zoomIn), y: lerp(930, 1010, zoomIn), z: lerp(1.0, 1.9, zoomIn)};
		return {
			cam,
			figs: doughT > 0.5 ? [] : [H],
			objs: doughT > 0.5 ? [{id: 'bowl', box: [240, 600, 840, 1200], kind: 'prop', important: true}] : [{id: 'calendar', box: [130, 330, 430, 640], kind: 'text', minPx: 64, important: zoomIn < 0.02}, {id: 'bench', box: [300, 1060, 1000, 1300], solid: true}],
			cuts: [dough + 1],
			v: {day, grow: ramp(f, there - 6, 24), zoomIn, doughT, rise: ramp(f, cue('all night to rise') - 10, 30), night: 0},
		};
	},
};

// 7. They sent their work to Australia's stomach experts. Rejected. Rated in the bottom ten percent.
const rejected: ShotDef = {
	id: 'rejected',
	layout: (f, dur, cue) => {
		const close = cue('stomach experts') - 4;
		const stamp = cue('Rejected');
		const rate = cue('Rated in the bottom');
		if (f < close) {
			const H = hero({x: 380, pose: 'sit', y: FLOOR - 190, floor: null, armL: [100, 60], lean: 10, rim: '#E9C38A', touch: ['desk']});
			return {cam: {x: 540, y: 930, z: lerp(1.0, 1.08, f / close)}, figs: [H], objs: [{id: 'desk', box: [440, 1030, 980, 1300], solid: true}], v: {close: 0, send: ramp(f, 4, 20)}};
		}
		const k = f - stamp;
		const shake = k >= 0 && k < 8 ? Math.sin(k * 2.4) * (8 - k) * 1.2 : 0;
		return {
			cam: {x: 540 + shake, y: 880, z: lerp(1.0, 1.06, (f - close) / (dur - close))},
			figs: [],
			objs: [
				{id: 'letterhead', box: [190, 360, 890, 470], kind: 'text', minPx: 36, important: true},
				{id: 'stamp', box: [210, 620, 870, 820], kind: 'text', minPx: 110, important: f >= stamp},
				{id: 'rank', box: [250, 900, 830, 1300], kind: 'text', minPx: 44, important: f >= rate},
			],
			cuts: [close],
			v: {close: 1, stamp: ramp(f, stamp - 3, 4), rank: ramp(f, rate, 26)},
		};
	},
};

// 8. They tried to infect piglets. Nothing.
const piglets: ShotDef = {
	id: 'piglets',
	layout: (f, dur, cue) => {
		const n = cue('Nothing');
		const sl = ramp(f, n + 2, 10);
		const H = hero({x: 820, flip: true, rim: '#FFE0A0', lean: 22 * sl, head: 14 * sl, armL: mixArm([60, 100], [20, 40], sl)});
		return {
			cam: {x: 540, y: lerp(980, 940, f / dur), z: lerp(1.06, 1.0, f / dur)},
			figs: [H],
			objs: [{id: 'clip', box: [580, 860, 760, 1040], kind: 'text', minPx: 34, important: f > n}],
			v: {n, look: ramp(f, n - 4, 8)},
		};
	},
};

// 9. So he made himself the experiment, and swallowed a broth full of the bacteria.
const drink: ShotDef = {
	id: 'drink',
	layout: (f, dur, cue) => {
		const sw = cue('swallowed');
		const pour = ramp(f, 14, 30);
		const lift = ramp(f, sw - 16, 14);
		const sip = ramp(f, sw - 2, 10);
		const H = hero({x: 420, flip: false, rim: '#7FB0FF', touch: ['bench']});
		H.armL = lift > 0 ? mixArm([60, 80], ARM_MOUTH, sip > 0 ? 1 : lift * 0.85) : [60, 80];
		H.armR = [-10, 30];
		H.head = -16 * sip;
		const g = held('glass', H, 60, 90, 'prop', 26);
		return {
			cam: {x: lerp(520, 470, lift), y: lerp(980, 880, lift), z: keys(f, [[0, 1.12], [sw - 16, 1.2], [sw + 10, 1.75], [dur, 1.85]])},
			figs: [H],
			objs: [g, {id: 'flask', box: [640, 880, 780, 1060], kind: 'prop', important: lift < 0.25}, {id: 'bench', box: [520, 1060, 1000, 1300], solid: true}],
			v: {pour, lift, sip, level: 1 - sip * cl((f - sw) / 30)},
		};
	},
};

// 10. Three days later, nausea, and breath so bad his wife noticed. By day five, he was vomiting.
const sick: ShotDef = {
	id: 'sick',
	layout: (f, dur, cue) => {
		const d5 = cue('By day five');
		const vom = cue('vomiting');
		const wife = cue('his wife noticed');
		const run = ramp(f, vom - 10, 22);
		const H = hero({x: 430, y: 1040, pose: 'sit', floor: null, coat: false, rim: '#8DB4FF', lean: 10 + 10 * ramp(f, cue('nausea'), 10), flip: false});
		const W: Fig = {id: 'wife', x: 690, y: 1040, s: 1.1, pose: 'sit', floor: null, hair: 'long', flip: true, rim: '#8DB4FF', lean: lerp(0, -24, ramp(f, wife - 6, 8)), armL: mixArm([20, 40], [130, 150], ramp(f, wife - 4, 6))};
		W.armL = W.armL && f > wife ? [130 + Math.sin(f * 0.8) * 16, 150] : W.armL;
		const up = f >= d5;
		if (up) {
			H.pose = 'stand';
			H.y = FLOOR;
			H.floor = FLOOR;
			H.x = 300;
			H.lean = 16;
			H.armL = [40, 110];
		}
		if (run > 0) {
			H.pose = 'run';
			H.y = FLOOR;
			H.floor = FLOOR;
			H.x = lerp(300, 1260, run);
			H.t = f;
			H.offOk = true;
		}
		return {
			cam: {x: 560, y: 900, z: lerp(1.05, 1.12, f / dur)},
			figs: [W, H],
			objs: [{id: 'clock', box: [170, 380, 420, 560], kind: 'text', minPx: 70, important: true}],
			cuts: [d5],
			v: {day: f >= d5 - 4 ? 5 : 3, stink: ramp(f, cue('breath so bad') - 6, 10) * (1 - run), run, light: ramp(f, vom - 4, 4)},
		};
	},
};

// 11. A camera down his throat showed his stomach red and swollen, and the bug living in it.
const scope: ShotDef = {
	id: 'scope',
	layout: (f, dur, cue) => {
		const red = cue('red and swollen');
		const bug = cue('the bug living');
		const toMon = ramp(f, cue('showed his stomach') - 6, 22);
		const H = hero({x: 300, y: 1130, rot: 90, flip: true, floor: null, coat: false, rim: '#9FC1FF', armL: [30, 30], armR: [20, 10], opacity: 1 - toMon, offOk: toMon > 0.3});
		const D = path({x: 760, rim: '#9FC1FF', flip: true, armL: [70, 120], hair: 'side', glasses: false, opacity: 1 - toMon, offOk: toMon > 0.3});
		return {
			cam: {x: lerp(540, 560, toMon), y: lerp(980, 560, toMon), z: lerp(1.0, 1.6, toMon)},
			figs: [H, D],
			objs: [{id: 'monitor', box: [270, 330, 850, 760], kind: 'screen', important: toMon > 0.6}, {id: 'daylabel', box: [300, 350, 520, 420], kind: 'text', minPx: 38, important: toMon > 0.6}],
			v: {red: ramp(f, red - 4, 14), bug: ramp(f, bug, 14), toMon},
		};
	},
};

// 12. He was right. Today, ulcers caused by that bug are treated with antibiotics.
const right: ShotDef = {
	id: 'right',
	layout: (f, dur, cue) => {
		const today = cue('Today');
		const dawn = ramp(f, 0, 22);
		if (f < today + 6) {
			const H = hero({x: 560, flip: false, rim: '#FFD08A', armL: mixArm([10, 14], [160, 175], ramp(f, 6, 10)), armR: [-170, -175]});
			H.armR = mixArm([-8, -6], [-160, -175], ramp(f, 6, 10));
			return {cam: {x: 540, y: 930, z: lerp(1.0, 1.08, f / (today + 6))}, figs: [H], objs: [], v: {mode: 0, dawn}};
		}
		const g = f - today - 6;
		const abx = cue('antibiotics') - today - 6;
		return {
			cam: {x: 540, y: 900, z: lerp(1.0, 1.08, g / (dur - today))},
			figs: [],
			objs: [
				{id: 'stomach', box: [190, 360, 890, 1120], kind: 'prop', important: true},
				{id: 'box', box: [600, 1080, 930, 1300], kind: 'text', minPx: 40, important: g > abx - 6},
			],
			cuts: [today + 6],
			v: {mode: 1, bugs: 1 - ramp(g, abx + 2, 26), pills: ramp(g, abx - 8, 12), g},
		};
	},
};

// 13. Twenty one years after that drink, he and the pathologist won the Nobel Prize.
const nobel: ShotDef = {
	id: 'nobel',
	layout: (f, dur, cue) => {
		const stage = cue('he and the pathologist') - 4;
		const won = cue('won the Nobel');
		if (f < stage) {
			return {cam: {x: 540, y: 900, z: lerp(1.0, 1.08, f / stage)}, figs: [], objs: [{id: 'years', box: [200, 560, 880, 900], kind: 'text', minPx: 180, important: true}], v: {mode: 0, yr: cl((f - 2) / 40)}};
		}
		const g = f - stage;
		const walk = ramp(g, 0, 30);
		const H = hero({x: lerp(1200, 600, walk), pose: walk < 1 ? 'walk' : 'stand', t: g, flip: true, rim: '#FFE1A1', offOk: walk < 0.6, armL: g > won - stage + 4 ? [150, 170] : undefined});
		const P = path({x: lerp(1400, 830, walk), pose: walk < 1 ? 'walk' : 'stand', t: g + 9, flip: true, rim: '#FFE1A1', offOk: true});
		const crowd: Fig[] = Array.from({length: 7}).map((_, i) => ({
			id: `c${i}`,
			x: 90 + i * 150,
			y: 1420,
			s: 0.95,
			pose: 'sit',
			floor: null,
			layer: 4,
			hair: (['side', 'bald', 'bun', 'short'] as const)[i % 4],
			glasses: i % 3 === 0,
			flip: i < 3,
			armL: [120 + Math.sin(g * 1.3 + i) * 18 * ramp(g, won - stage, 6), 160],
			armR: [110 + Math.sin(g * 1.3 + i + 1.5) * 18 * ramp(g, won - stage, 6), 150],
			color: '#050505',
		}));
		return {
			cam: {x: 540, y: lerp(950, 900, g / (dur - stage)), z: lerp(1.0, 1.06, g / (dur - stage))},
			figs: [H, P, ...crowd],
			objs: [{id: 'banner', box: [210, 300, 870, 470], kind: 'text', minPx: 76, important: true}],
			cuts: [stage],
			v: {mode: 1, won: ramp(g, won - stage, 10), g},
		};
	},
};

// 14. Barry Marshall and Robin Warren. And about half the people on Earth are carrying that bug right now.
const name: ShotDef = {
	id: 'name',
	layout: (f, dur, cue) => {
		const half = cue('about half') - 6;
		if (f < half) {
			return {
				cam: {x: 540, y: 880, z: lerp(1.04, 1.12, f / half)},
				figs: [],
				objs: [
					{id: 'n1', box: [200, 700, 880, 800], kind: 'text', minPx: 56, important: f > cue('Barry')},
					{id: 'n2', box: [200, 830, 880, 930], kind: 'text', minPx: 56, important: f > cue('Robin')},
				],
				v: {mode: 0, n1: ramp(f, cue('Barry') - 2, 8), n2: ramp(f, cue('Robin') - 2, 8)},
			};
		}
		const g = f - half;
		return {
			cam: {x: 540, y: 880, z: lerp(1.35, 1.0, ease01(g / 40))},
			figs: [],
			objs: [{id: 'crowd', box: [120, 380, 960, 1260], kind: 'prop', important: g > 24}],
			cuts: [half],
			v: {mode: 1, g, lit: ramp(g, cue('carrying') - half - 4, 30)},
		};
	},
};

/** Tighter framing for shots with people: bigger figures, floor just above the captions. */
const tight = (d: ShotDef, k = 1.3, dy = 70): ShotDef => ({
	id: d.id,
	layout: (f, dur, cue) => {
		const L = d.layout(f, dur, cue);
		if (!L.figs.length || L.v?.noTight) return L;
		return {...L, cam: {...L.cam, z: L.cam.z * k, y: L.cam.y + dy}};
	},
});
export const DEFS: ShotDef[] = [hook, tight(dogma, 1.18, 40), tight(spiral, 1.25, 60), laugh, tight(thirty, 1.1, 50), tight(weekend, 1.2, 60), tight(rejected), tight(piglets), tight(drink, 1.25, 60), tight(sick, 1.2, 60), scope, tight(right), tight(nobel, 1.2, 40), name];
export const FLOOR_Y = FLOOR;
export type {Cue, Layout};
