// Layouts (pure data) for NBA Story 01: the Luka trade, 22 months later.
// Real players are plain silhouettes with a jersey number only (no faces, no logos).
// tools/vcheck.mjs checks every frame of these.
import {Cue, Fig, Obj, ShotDef, cl, ease, keys, lerp, ramp} from '../vkit/m';

const FLOOR = 1300;
/** a player: kit 0 = Dallas blue, 1 = Los Angeles purple/gold */
export type Kit = {t: number; num: string};
const pl = (o: Partial<Fig> & {id: string}): Fig => ({x: 540, y: FLOOR, s: 1.25, floor: FLOOR, hair: 'short', rim: '#9CC8FF', ...o});
const txt = (id: string, box: [number, number, number, number], minPx: number, important = true): Obj => ({id, box, kind: 'text', minPx, important});
/** camera that puts the floor at screen y `fy` */
const camF = (x: number, z: number, fy = 1340) => ({x, y: FLOOR - (fy - 960) / z, z});

// 1. Dallas traded the best young player in the world. Now he's number one in the MVP race.
const hook: ShotDef = {
	id: 'hook',
	layout: (f, dur, cue) => {
		const now = cue('Now') - 2;
		if (f < now) {
			const tr = cue('traded');
			const w = ease((f - tr) / 30);
			const walking = f > tr && f < tr + 30;
			const L = pl({id: 'luka', x: lerp(330, 760, w), pose: walking ? 'walk' : 'stand', t: f, hero: true, s: 1.35, head: walking ? 0 : -4});
			return {
				cam: {...camF(lerp(470, 600, w), lerp(1.3, 1.36, f / now)), roll: 0},
				figs: [L],
				objs: [txt('dal', [80, 330, 500, 420], 64, f < tr + 10), txt('lal', [580, 330, 1000, 420], 64, f > tr + 20)],
				v: {mode: 0, split: 1, k: {luka: {t: cl((L.x - 470) / 140), num: '77'}}},
			};
		}
		const g = f - now;
		const steps = [
			{id: 'luka', x: 540, y: 1000, num: '77', lit: 1},
			{id: 'p2', x: 300, y: 1110, num: '', lit: 0},
			{id: 'p3', x: 780, y: 1170, num: '', lit: 0},
		];
		const figs = steps.map((p, i) => pl({id: p.id, x: p.x, y: p.y, floor: p.y, s: 1.05, hero: i === 0, flip: i === 2, color: i ? '#1A1D26' : undefined, rim: i ? '#5A6478' : '#FFD36B', armL: i === 0 ? [lerp(10, 165, ramp(g, cue('number one') - now, 10)), lerp(14, 175, ramp(g, cue('number one') - now, 10))] : undefined}));
		return {
			cam: {x: 540, y: lerp(900, 880, g / (dur - now)), z: lerp(1.12, 1.2, g / (dur - now))},
			figs,
			objs: [txt('mvp', [190, 300, 890, 420], 84), txt('one', [430, 1040, 650, 1180], 90, false)],
			cuts: [now],
			v: {mode: 1, g, rise: ramp(g, 0, 14), k: {luka: {t: 1, num: '77'}, p2: {t: 0.5, num: ''}, p3: {t: 0.5, num: ''}}},
		};
	},
};

// 2. February 2025, just after midnight. The Mavericks sent Luka Dončić to the Lakers, for Anthony Davis.
const night: ShotDef = {
	id: 'night',
	layout: (f, dur, cue) => {
		const b = cue('The Mavericks') - 2;
		if (f < b) {
			return {
				cam: {x: 540, y: 860, z: lerp(1.0, 1.1, f / b)},
				figs: [],
				objs: [txt('clock', [300, 420, 780, 560], 120), txt('note', [250, 700, 830, 900], 40, f > 46)],
				v: {mode: 0, glow: ramp(f, 2, 10), note: ramp(f, 46, 12), buzz: f > 46 && f < 64 ? Math.sin(f * 2.2) * 6 : 0},
			};
		}
		const g = f - b;
		const go = cue('sent') - b;
		const w = ease((g - go) / 64);
		const walking = g > go && g < go + 64;
		const luka = pl({id: 'luka', x: lerp(290, 790, w), pose: walking ? 'walk' : 'stand', t: g, hero: true, layer: 1});
		const ad = pl({id: 'ad', x: lerp(800, 300, w), y: FLOOR - 60, floor: FLOOR - 60, s: 1.15, pose: walking ? 'walk' : 'stand', t: g + 11, flip: true, layer: 0, rim: '#C9B6FF'});
		const kt = (x: number) => cl((x - 470) / 140);
		return {
			cam: camF(540, 1.18),
			figs: [ad, luka],
			objs: [txt('dal', [70, 300, 520, 400], 70), txt('lal', [560, 300, 1010, 400], 70), txt('n1', [120, 420, 960, 500], 48, g > go + 20)],
			cuts: [b],
			v: {mode: 1, w, k: {luka: {t: kt(luka.x), num: '77'}, ad: {t: 1 - kt(ad.x) * 1, num: '3'}}},
		};
	},
};

// 3. Eight months earlier, Luka had carried Dallas to the NBA Finals.
const finals: ShotDef = {
	id: 'finals',
	layout: (f, dur) => {
		const x = lerp(240, 800, f / dur);
		const L = pl({id: 'luka', x, pose: 'run', t: f, hero: true, floor: FLOOR, armL: [70 + Math.sin(f * 0.5) * 18, 60]});
		return {
			cam: camF(lerp(420, 660, f / dur), 1.25),
			figs: [L],
			objs: [txt('banner', [170, 300, 910, 430], 96)],
			v: {k: {luka: {t: 0, num: '77'}}, f},
		};
	},
};

// 4. The general manager's reason? Defense wins championships.
const reason: ShotDef = {
	id: 'reason',
	layout: (f, dur, cue) => {
		const d = cue('Defense');
		const gm = pl({id: 'gm', x: 540, y: FLOOR, s: 1.2, coat: true, hair: 'bald', rim: '#FFE2A8', touch: ['podium'], hero: true, armL: [lerp(20, 120, ramp(f, d, 8)), lerp(30, 150, ramp(f, d, 8))], head: Math.sin(f * 0.25) * 3});
		return {
			cam: camF(540, lerp(1.25, 1.34, f / dur), 1360),
			figs: [gm],
			objs: [{id: 'podium', box: [420, 1080, 660, 1300], solid: true}, txt('q1', [150, 320, 930, 440], 100, f > d), txt('q2', [150, 450, 930, 570], 100, f > cue('wins') + 2)],
			v: {d, flash: f, q: [ramp(f, d - 2, 6), ramp(f, cue('wins') - 2, 6), ramp(f, cue('championships') - 2, 6)]},
		};
	},
};

// 5. Davis got hurt in his very first game.
const hurt: ShotDef = {
	id: 'hurt',
	layout: (f, dur, cue) => {
		const h = cue('hurt') - 4;
		const jump = f < h ? Math.sin(cl(f / h) * Math.PI) * 90 : 0;
		const s = ramp(f, h, 8);
		const ad = pl({id: 'ad', x: 520, y: FLOOR - jump, floor: f < h ? null : FLOOR, s: 1.3, hero: true, pose: f < h ? 'stand' : 'slump', lean: 26 * s, armL: f < h ? [160, 170] : [lerp(160, 40, s), lerp(170, 150, s)], armR: f < h ? [150, 160] : [lerp(150, 20, s), lerp(160, 120, s)], head: 18 * s});
		return {cam: camF(520, 1.3), figs: [ad], objs: [txt('g1', [250, 330, 830, 450], 90)], v: {s, k: {ad: {t: 0, num: '3'}}, f}};
	},
};

// 6. Dallas did get one lucky break. A 1.8% lottery chance hit, and handed them Cooper Flagg.
const lottery: ShotDef = {
	id: 'lottery',
	layout: (f, dur, cue) => {
		const c = cue('Cooper') - 4;
		if (f < c) {
			const hit = cue('hit');
			return {
				cam: {x: 540, y: 860, z: lerp(1.0, 1.08, f / c)},
				figs: [],
				objs: [txt('pct', [300, 290, 780, 470], 170, f > cue('1.8%') - 2), {id: 'ball', box: [440, 1060, 640, 1260], kind: 'text', minPx: 80, important: f > hit + 10}],
				v: {mode: 0, f, pct: ramp(f, cue('1.8%') - 3, 8), out: ramp(f, hit - 2, 18)},
			};
		}
		const g = f - c;
		const cf = pl({id: 'cf', x: 540, s: 1.35, hero: true, hair: 'side', rim: '#FFD36B', armL: [lerp(10, 165, ramp(g, 4, 10)), lerp(14, 170, ramp(g, 4, 10))]});
		return {
			cam: camF(540, lerp(1.22, 1.3, g / (dur - c))),
			figs: [cf],
			objs: [txt('name', [140, 300, 940, 420], 96), txt('pick', [300, 440, 780, 520], 60)],
			cuts: [c],
			v: {mode: 1, g, k: {cf: {t: 0, num: ''}}},
		};
	},
};

// 7. But the fans never stopped chanting. Fire Nico. Nine months after the trade, Dallas fired him.
const fired: ShotDef = {
	id: 'fired',
	layout: (f, dur, cue) => {
		const n = cue('Nine') - 3;
		if (f < n) {
			const figs: Fig[] = [];
			const rows = [
				{y: 1030, s: 0.95, n: 4, x0: 200, dx: 230, layer: 1},
				{y: 1300, s: 1.1, n: 3, x0: 260, dx: 280, layer: 2},
			];
			const chant = ramp(f, cue('Fire') - 6, 6);
			rows.forEach((r, ri) =>
				Array.from({length: r.n}).forEach((_, i) => {
					const bob = Math.max(0, Math.sin(f * 0.42 + i * 1.3 + ri)) * 16 * (0.4 + chant);
					figs.push({id: `c${ri}${i}`, x: r.x0 + i * r.dx, y: r.y, s: r.s, pose: 'sit', floor: null, layer: r.layer, hair: (['side', 'bun', 'short', 'long'] as const)[(i + ri * 2) % 4], flip: i >= r.n / 2, armL: [lerp(150, 175, chant) - bob * 0.4, 175], armR: [lerp(140, 172, chant), 175], rim: '#8FB8FF', head: -bob * 0.2});
				}),
			);
			return {cam: {x: 540, y: 900, z: lerp(1.0, 1.08, f / n)}, figs, objs: [], v: {mode: 0, f, chant}};
		}
		const g = f - n;
		const fi = cue('fired') - n;
		const months = Math.min(9, Math.floor(cl(g / (fi - 6)) * 9.99));
		return {
			cam: {x: 540, y: 860, z: lerp(1.05, 1.12, g / (dur - n))},
			figs: [],
			objs: [txt('cal', [270, 420, 810, 1000], 150), txt('stamp', [200, 680, 880, 900], 130, g > fi)],
			cuts: [n],
			v: {mode: 1, months, stamp: ramp(g, fi - 1, 5)},
		};
	},
};

// 8. Then they traded Davis too, for role players and late picks.
const again: ShotDef = {
	id: 'again',
	layout: (f, dur, cue) => {
		const w = ease(f / (dur * 0.95));
		const ad = pl({id: 'ad', x: lerp(380, 760, w), pose: 'walk', t: f, hero: true, s: 1.25, armR: [-6, -2]});
		return {
			cam: camF(lerp(480, 620, w), 1.25),
			figs: [ad],
			objs: [txt('door', [700, 520, 960, 590], 44, false), txt('r1', [120, 300, 560, 400], 52, f > cue('role')), txt('r2', [560, 300, 960, 400], 52, f > cue('late'))],
			v: {k: {ad: {t: 0, num: '3'}}, r1: ramp(f, cue('role') - 3, 7), r2: ramp(f, cue('late') - 3, 7), f},
		};
	},
};

// 9. His whole Dallas career? 29 games. 16 wins.
export const GAMES = (() => {
	// 83 possible games, 29 played; the first one played (debut), then mostly missed
	const played = new Set<number>([0]);
	let s = 7;
	while (played.size < 29) {
		s = (s * 9301 + 49297) % 233280;
		const i = 1 + Math.floor((s / 233280) * 82);
		played.add(i);
	}
	return Array.from({length: 83}, (_, i) => played.has(i));
})();
const games: ShotDef = {
	id: 'games',
	layout: (f, dur, cue) => {
		const fill = cl(f / (cue('29') + 4));
		return {
			cam: {x: 540, y: 880, z: lerp(1.0, 1.06, f / dur)},
			figs: [],
			objs: [txt('title', [150, 290, 930, 380], 64), txt('c29', [110, 1150, 530, 1300], 110, f > cue('29')), txt('c16', [560, 1150, 970, 1300], 110, f > cue('16'))],
			v: {fill, a: ramp(f, cue('29') - 2, 6), b: ramp(f, cue('16') - 2, 6), f},
		};
	},
};

// 10. So Luka Dončić turned into 16 wins.
const line: ShotDef = {
	id: 'line',
	layout: (f, dur, cue) => {
		const m = ramp(f, cue('turned'), 16);
		return {cam: {x: 540, y: 880, z: lerp(1.0, 1.1, f / dur)}, figs: [], objs: [txt('w16', [190, 960, 890, 1200], 200, f > cue('16'))], v: {m, w: ramp(f, cue('16') - 3, 6), f}};
	},
};

// 11. Last season, Dallas went 26 and 56.
const crash: ShotDef = {
	id: 'crash',
	layout: (f, dur, cue) => ({
		cam: {x: 540, y: lerp(820, 880, ease(f / dur)), z: lerp(1.12, 1.0, ease(f / dur))},
		figs: [],
		objs: [txt('rec', [200, 560, 880, 800], 200, f > cue('26')), txt('yr', [300, 440, 780, 520], 60)],
		v: {a: ramp(f, cue('26') - 2, 5), b: ramp(f, cue('56') - 2, 5), drop: ramp(f, cue('56'), 20), f},
	}),
};

// 12. And Luka? Over 36 points a game, the most in the league. The Lakers are 18 and 5.
const luka: ShotDef = {
	id: 'luka',
	layout: (f, dur, cue) => {
		const sh = cue('Over') - 6;
		const up = ramp(f, sh, 10);
		const jump = Math.sin(cl((f - sh) / 22) * Math.PI) * 70;
		const L = pl({id: 'luka', x: 330, y: FLOOR - jump, floor: jump > 0.5 ? null : FLOOR, s: 1.25, hero: true, rim: '#FFD36B', armL: [lerp(20, 168, up), lerp(30, 172, up)], armR: [lerp(-8, 160, up), lerp(-6, 168, up)]});
		return {
			cam: camF(540, 1.12, 1330),
			figs: [L],
			objs: [txt('ppg', [150, 300, 930, 440], 110, f > cue('36')), txt('top', [150, 450, 930, 520], 52, f > cue('most')), txt('rec', [150, 560, 930, 680], 90, f > cue('Lakers')), txt('asof', [380, 690, 700, 730], 34, f > cue('Lakers'))],
			v: {k: {luka: {t: 1, num: '77'}}, sh, f, ppg: ramp(f, cue('36') - 2, 6), top: ramp(f, cue('most') - 2, 6), rec: ramp(f, cue('Lakers') - 2, 6)},
		};
	},
};

// 13. Worst trade in NBA history? Yes or no?
const end: ShotDef = {
	id: 'end',
	layout: (f, dur, cue) => ({
		cam: {x: 540, y: 900, z: lerp(1.0, 1.05, f / dur)},
		figs: [],
		objs: [txt('q', [120, 300, 960, 560], 110), txt('yes', [110, 760, 510, 1020], 130, f > cue('Yes')), txt('no', [570, 760, 970, 1020], 130, f > cue('no'))],
		v: {q: ramp(f, 0, 8), y: ramp(f, cue('Yes') - 2, 6), n: ramp(f, cue('no') - 2, 6), f},
	}),
};

export const DEFS: ShotDef[] = [hook, night, finals, reason, hurt, lottery, fired, again, games, line, crash, luka, end];
void keys;
