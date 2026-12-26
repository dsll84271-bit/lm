// Layouts (pure data) for NBA Story 02: Luka vs Wemby, the moving goalposts.
// Real players are plain silhouettes with a jersey number only (no faces, no logos, no league graphics).
// tools/vcheck.mjs checks every frame of these.
import {Fig, Obj, ShotDef, cl, ease, lerp, ramp} from '../vkit/m';

export const FLOOR = 1300;
/** kit: team colours, number, and (for a trade) blend 0..1 from DAL to LAL */
export type Kit = {team: 'DAL' | 'LAL' | 'SAS'; num: string; b?: number};
const LUKA = (o: Partial<Fig> = {}): Fig => ({id: 'luka', x: 540, y: FLOOR, s: 1.7, floor: FLOOR, hair: 'short', rim: '#FFD36B', hero: true, ...o});
const WEMBY = (o: Partial<Fig> = {}): Fig => ({id: 'wemby', x: 540, y: FLOOR, s: 2.05, floor: FLOOR, hair: 'short', rim: '#CFE3FF', ...o});
const txt = (id: string, box: [number, number, number, number], minPx: number, important = true): Obj => ({id, box, kind: 'text', minPx, important});
/** camera with the floor at screen y `fy` */
const camF = (x: number, z: number, fy = 1340) => ({x, y: FLOOR - (fy - 960) / z, z});
const ARMS_UP: [number, number] = [168, 172];
const mixA = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** dribble: front hand pumps, ball bounces between hand and floor */
const dribble = (f: number) => {
	const ph = (f % 16) / 16;
	return {arm: [lerp(40, 60, Math.abs(Math.sin(ph * Math.PI))), lerp(40, 10, Math.abs(Math.sin(ph * Math.PI)))] as [number, number], ball: Math.abs(Math.cos(ph * Math.PI))};
};

// 1. Last season, Luka Dončić led the NBA in scoring. He got zero first-place MVP votes.
const hook: ShotDef = {
	id: 'hook',
	layout: (f, dur, cue) => {
		const led = ramp(f, cue('led') - 2, 8);
		const zero = ramp(f, cue('zero') - 2, 6);
		const L = LUKA({x: 540, armL: mixA([125, 150], [10, 14], zero), armR: mixA([-8, -6], [-8, -6], zero), head: 16 * zero, lean: 6 * zero});
		return {
			cam: camF(540, lerp(1.08, 1.18, f / dur), 1350),
			figs: [L],
			objs: [txt('yr', [380, 310, 700, 360], 44), txt('l1', [150, 390, 930, 490], 80, f > cue('led')), txt('l2', [150, 520, 930, 720], 80, f > cue('zero'))],
			v: {led, zero, k: {luka: {team: 'LAL', num: '77'}}, f},
		};
	},
};

// 2. This season, he's scoring even more. About 36 a night, the most in the league.
const more: ShotDef = {
	id: 'more',
	layout: (f, dur, cue) => {
		const d = dribble(f);
		const L = LUKA({x: 330, armL: d.arm, lean: 8});
		return {
			cam: camF(540, 1.1, 1350),
			figs: [L],
			objs: [txt('ppg', [150, 300, 930, 560], 200), txt('most', [150, 600, 930, 680], 60, f > cue('most')), txt('asof', [380, 700, 700, 740], 34, false)],
			v: {roll: ease((f - 2) / (cue('36') + 6)), most: ramp(f, cue('most') - 2, 6), ball: d.ball, k: {luka: {team: 'LAL', num: '77'}}, f},
		};
	},
};

// 3. Dallas traded him, saying defense wins championships. Then LeBron left. The Lakers got better anyway. 18 and 5.
const trade: ShotDef = {
	id: 'trade',
	layout: (f, dur, cue) => {
		const tr = cue('traded');
		const w = ease((f - tr) / 34);
		const walking = f > tr && f < tr + 34;
		const L = LUKA({x: lerp(300, 700, w), pose: walking ? 'walk' : 'stand', t: f, layer: 1});
		const lb = cue('LeBron') - 4;
		const lw = ease((f - lb) / 40);
		const LB: Fig = {id: 'lb', x: lerp(430, 1300, lw), y: FLOOR - 50, floor: FLOOR - 50, s: 1.6, pose: f > lb ? 'walk' : 'stand', t: f + 9, rim: '#FFD36B', hair: 'short', layer: 0, offOk: true, opacity: f < lb - 30 ? ramp(f, cue('Then') - 34, 10) : 1};
		const rec = ramp(f, cue('18') - 3, 6);
		return {
			cam: camF(lerp(440, 620, w), 1.12, 1350),
			figs: f > cue('Then') - 34 ? [LB, L] : [L],
			objs: [
				{...txt('dal', [80, 300, 500, 380], 64, f < tr + 30), hudOk: true},
				{...txt('lal', [580, 300, 940, 380], 64, f > tr + 10), hudOk: true},
				txt('quote', [120, 450, 960, 560], 56, f > cue('defense') && f < cue('Then')),
				txt('rec', [260, 450, 820, 640], 150, f > cue('18')),
			],
			v: {w, quote: ramp(f, cue('defense') - 3, 6) * (1 - ramp(f, cue('Then') - 6, 8)), better: ramp(f, cue('better') - 3, 8), rec, k: {luka: {team: 'LAL', num: '77', b: cl((L.x - 460) / 120)}, lb: {team: 'LAL', num: '23'}}, f},
		};
	},
};

// 4. And for a month, he was number one in the MVP race.
const month: ShotDef = {
	id: 'month',
	layout: (f, dur, cue) => {
		const L = LUKA({y: 1010, floor: 1010, s: 1.4, armL: mixA([10, 14], [125, 150], ramp(f, cue('number one') - 2, 8))});
		return {
			cam: {x: 540, y: 880, z: lerp(1.06, 1.12, f / dur)},
			figs: [L],
			objs: [txt('weeks', [110, 300, 970, 470], 44), {id: 'podium', box: [370, 1010, 710, 1300], solid: true}],
			v: {weeks: cl((f - 4) / 50) * 4, k: {luka: {team: 'LAL', num: '77'}}, f},
		};
	},
};

// 5. The most points through 12 games in 50 years. Then 45 points, a triple-double, five steals, seven threes. Nobody in NBA history had done that.
const records: ShotDef = {
	id: 'records',
	layout: (f, dur, cue) => {
		const b = cue('Then') - 3;
		if (f < b) {
			const up = ramp(f, 4, 10);
			const jump = Math.sin(cl((f - 4) / 24) * Math.PI) * 70;
			const L = LUKA({x: 300, y: FLOOR - jump, floor: jump > 0.5 ? null : FLOOR, armL: mixA([20, 30], ARMS_UP, up), armR: mixA([-8, -6], [160, 168], up)});
			return {
				cam: camF(540, 1.1, 1350),
				figs: [L],
				objs: [txt('c468', [150, 290, 930, 520], 190), txt('c12', [150, 540, 930, 620], 56), txt('c50', [150, 640, 930, 730], 64, f > cue('50'))],
				v: {mode: 0, n: Math.round(468 * ease((f - 2) / (cue('12') + 4))), y50: ramp(f, cue('50') - 3, 6), k: {luka: {team: 'LAL', num: '77'}}, f},
			};
		}
		const at = (p: string) => ramp(f, cue(p) - 3, 5);
		return {
			cam: {x: 540, y: 860, z: lerp(1.0, 1.05, (f - b) / (dur - b))},
			figs: [],
			objs: [txt('date', [300, 300, 780, 360], 44), txt('rows', [170, 390, 910, 1000], 96), txt('first', [150, 1050, 930, 1220], 96, f > cue('Nobody'))],
			cuts: [b],
			v: {mode: 1, r: [at('45'), at('triple-double'), at('triple-double'), at('five'), at('seven')], td: at('triple-double'), first: ramp(f, cue('Nobody') - 2, 6), f},
		};
	},
};

// 6. Then one night in San Antonio. Spurs by three. Luka went 1 for 13 from three.
const spurs: ShotDef = {
	id: 'spurs',
	layout: (f, dur, cue) => {
		const b = cue('Luka') - 3;
		if (f < b) {
			const L = LUKA({x: 330, armL: dribble(f).arm, lean: 10});
			const W = WEMBY({x: 720, flip: true, armL: [120 + Math.sin(f * 0.2) * 6, 150], armR: [100, 140], hero: false});
			return {
				cam: camF(lerp(520, 540, f / b), lerp(1.0, 1.06, f / b), 1360),
				figs: [L, W],
				objs: [txt('score', [200, 300, 880, 480], 100, f > cue('Spurs'))],
				v: {mode: 0, score: ramp(f, cue('Spurs') - 3, 6), ball: dribble(f).ball, k: {luka: {team: 'LAL', num: '77'}, wemby: {team: 'SAS', num: '1'}}, f},
			};
		}
		const g = f - b;
		return {
			cam: {x: 540, y: 860, z: lerp(1.0, 1.06, g / (dur - b))},
			figs: [],
			objs: [txt('chart', [160, 400, 920, 1000], 60), txt('big', [300, 1050, 780, 1240], 150, g > 20)],
			cuts: [b],
			v: {mode: 1, shots: cl(g / 34) * 13, big: ramp(g, cue('13') - b - 2, 6), f},
		};
	},
};

// 7. A week later, he wasn't number one anymore. ESPN's Brian Windhorst said, it's not really close.
const drop: ShotDef = {
	id: 'drop',
	layout: (f, dur, cue) => {
		const sw = ease((f - cue('wasnt') + 2) / 18);
		const yL = lerp(1080, 1200, sw);
		const yW = lerp(1200, 1080, sw);
		const L = LUKA({x: lerp(540, 300, sw), y: yL, floor: yL, s: 1.3, head: 14 * sw});
		const W = WEMBY({x: lerp(800, 560, sw), y: yW, floor: yW, s: 1.5, flip: true, layer: 1, armL: mixA([10, 14], [125, 150], ramp(f, cue('anymore'), 10))});
		return {
			cam: {x: 540, y: 880, z: lerp(1.06, 1.12, f / dur)},
			figs: [L, W],
			objs: [txt('quote', [110, 290, 970, 560], 76, f > cue('its')), txt('who', [200, 580, 880, 640], 40, f > cue('its'))],
			v: {sw, quote: ramp(f, cue('its') - 2, 6), k: {luka: {team: 'LAL', num: '77'}, wemby: {team: 'SAS', num: '1'}}, f},
		};
	},
};

// 8. The biggest case for Wemby? Defense. But since when is MVP a defense award? That's what Defensive Player of the Year is for.
//    Since it began in 1983, only three players have won both in the same season.
const defense: ShotDef = {
	id: 'defense',
	layout: (f, dur, cue) => {
		const b = cue('But') - 3;
		const c = cue('Since it') - 3;
		if (f < b) {
			const blk = cue('Defense') - 8;
			const jump = Math.sin(cl((f - blk) / 26) * Math.PI) * 110;
			const up = ramp(f, blk - 6, 8);
			const W = WEMBY({x: 560, y: FLOOR - jump, floor: jump > 0.5 ? null : FLOOR, hero: true, armL: mixA([20, 30], [178, 180], up), armR: mixA([-8, -6], [150, 160], up), flip: true});
			return {
				cam: camF(560, 1.0, 1360),
				figs: [W],
				objs: [txt('def', [130, 280, 950, 520], 200, f > cue('Defense'))],
				v: {mode: 0, blk, def: ramp(f, cue('Defense') - 2, 5), k: {wemby: {team: 'SAS', num: '1'}}, f},
			};
		}
		if (f < c) {
			const g = f - b;
			return {
				cam: {x: 540, y: 860, z: lerp(1.0, 1.06, g / (c - b))},
				figs: [],
				objs: [txt('t1', [130, 1000, 520, 1080], 56), txt('t2', [560, 1000, 950, 1080], 56), txt('qm', [150, 280, 930, 420], 90, f > cue('award'))],
				cuts: [b],
				v: {mode: 1, g, qm: ramp(f, cue('award') - 3, 6), dpoy: ramp(f, cue('Defensive') - 3, 10), f},
			};
		}
		const at = (k: number) => ramp(f, cue('three') + k * 7, 6);
		return {
			cam: {x: 540, y: 860, z: lerp(1.04, 1.0, (f - c) / (dur - c))},
			figs: [],
			objs: [txt('since', [180, 280, 900, 380], 72), txt('both', [140, 400, 940, 470], 48), txt('names', [130, 540, 950, 1060], 60, f > cue('three'))],
			cuts: [c],
			v: {mode: 2, yr: ramp(f, cue('1983') - 3, 6), n: [at(0), at(1), at(2)], f},
		};
	},
};

// 9. To be fair, Wemby is the best defender alive, and the Spurs have the best record in the West.
const fair: ShotDef = {
	id: 'fair',
	layout: (f, dur, cue) => {
		const W = WEMBY({x: 330, hero: true, armL: [lerp(20, 60, ramp(f, 6, 12)), 70]});
		return {
			cam: camF(520, lerp(1.0, 1.05, f / dur), 1360),
			figs: [W],
			objs: [txt('dpoy', [430, 330, 900, 470], 56, f > cue('defender')), txt('west', [430, 560, 900, 900], 54, f > cue('record'))],
			v: {dpoy: ramp(f, cue('defender') - 3, 6), west: ramp(f, cue('record') - 3, 8), k: {wemby: {team: 'SAS', num: '1'}}, f},
		};
	},
};

// 10. But Dallas let Luka go because defense wins championships. Now defense might cost him the MVP too. Is Luka getting enough credit? Yes or no?
const end: ShotDef = {
	id: 'end',
	layout: (f, dur, cue) => {
		const q = cue('Is') - 3;
		if (f < q) {
			const now = cue('Now');
			const fade = ramp(f, cue('cost'), 20);
			const L = LUKA({x: 540, s: 1.3, head: 10 * fade});
			return {
				cam: camF(540, lerp(1.1, 1.2, f / q), 1350),
				figs: [L],
				objs: [txt('quote', [120, 300, 960, 420], 56, f < now), {id: 'cup', box: [400, 380, 680, 760], kind: 'prop', important: f > now}],
				v: {mode: 0, quote: ramp(f, 2, 8) * (1 - ramp(f, now - 6, 8)), cup: ramp(f, now - 4, 10), fade, k: {luka: {team: 'LAL', num: '77'}}, f},
			};
		}
		const g = f - q;
		const L = LUKA({x: 540, y: 1230, floor: 1230, s: 1.15});
		return {
			cam: {x: 540, y: 900, z: 1.04},
			figs: [L],
			objs: [txt('ask', [120, 290, 960, 500], 90), txt('yes', [110, 600, 480, 820], 120, f > cue('Yes')), txt('no', [600, 600, 950, 820], 120, f > cue('no'))],
			cuts: [q],
			v: {mode: 1, g, y: ramp(f, cue('Yes') - 3, 6), n: ramp(f, cue('no') - 3, 6), k: {luka: {team: 'LAL', num: '77'}}, f},
		};
	},
};

export const DEFS: ShotDef[] = [hook, more, trade, month, records, spurs, drop, defense, fair, end];
