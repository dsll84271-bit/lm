import React from 'react';
import type {ShotP} from './Episode';
import {C, HEAD, VW, VH, Svg, Push, Rock, CapFade, Vignette, Fig, Lantern, Pale, Claw, Horn, Can, Timer, Inset, CapitolBg, Cavern, Burst, ramp, lerp, cl, off} from './kit';
import {PaleFace, CanPile, GoldRings, Gong, TunnelMap, MineTown, Profile, Rays, DistrictOne, Hall} from './props';

const FLOOR = 1310;

/** Teal-sleeved arm reaching in from the top right, holding a tilted can that pours to (tx, ty). */
const PourArm: React.FC<{hx: number; hy: number; tilt: number; pour: number; ty: number; s?: number}> = ({hx, hy, tilt, pour, ty, s = 1}) => {
	const spout = off(hx, hy, 180 + 90 + tilt, 0);
	const sx = hx - Math.cos((tilt * Math.PI) / 180) * 70 * s;
	const sy = hy + Math.sin((tilt * Math.PI) / 180) * 70 * s;
	void spout;
	return (
		<g>
			{pour > 0 ? <line x1={sx} y1={sy} x2={sx} y2={lerp(sy, ty, pour)} stroke="#F2B53A" strokeWidth={9 * s} strokeLinecap="round" /> : null}
			<line x1={VW + 200} y1={hy - 380 * s} x2={hx + 40 * s} y2={hy - 40 * s} stroke={C.ink} strokeWidth={70 * s} strokeLinecap="round" />
			<line x1={hx + 120 * s} y1={hy - 130 * s} x2={hx + 70 * s} y2={hy - 75 * s} stroke={C.teal} strokeWidth={74 * s} strokeLinecap="butt" />
			<g transform={`translate(${hx} ${hy}) rotate(${-tilt}) scale(${s})`}>
				<rect x={-60} y={-46} width={120} height={92} rx={10} fill="#8E939B" />
				<rect x={-60} y={-12} width={120} height={22} fill={C.gold} />
				<rect x={-92} y={-12} width={34} height={18} rx={4} fill="#6B6F76" />
				<rect x={-60} y={-46} width={120} height={92} rx={10} fill="none" stroke="#565A61" strokeWidth={4} />
			</g>
			<ellipse cx={hx + 20 * s} cy={hy - 30 * s} rx={42 * s} ry={34 * s} fill={C.ink} />
		</g>
	);
};

/** Lantern seen close, hanging from a dark arm at the top. */
const HangLantern: React.FC<{frame: number; lit: number; shutter?: number; oil?: number; armTeal?: boolean}> = ({frame, lit, shutter = 0, oil = 0.6, armTeal}) => (
	<g>
		<Rock seed={21} tone={lit > 0.1 ? '#2A2116' : '#101114'} glows={[{x: 540, y: 980, r: 900, a: lit}]} spikes={false} floor={2000} />
		<line x1={-100} y1={330} x2={500} y2={440} stroke={C.ink} strokeWidth={90} strokeLinecap="round" />
		{armTeal ? <line x1={300} y1={402} x2={360} y2={414} stroke={C.teal} strokeWidth={92} /> : null}
		<g transform={`rotate(${Math.sin(frame * 0.06) * 4} 540 470)`}>
			<Lantern x={540} y={430} s={2.6} lit={lit} frame={frame} shutter={shutter} oil={oil} dark={lit < 0.1} />
		</g>
		<ellipse cx={530} cy={450} rx={80} ry={60} fill={C.ink} />
	</g>
);

// 1 ─────────────────────────────────────────────────────────────
const Title: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cWhere = cue('where');
	const cOut = cue('without light');
	const cTorn = cue('torn');
	const cCre = cue('creatures');
	if (frame < cWhere) {
		const p = ramp(frame, 0, 10);
		return (
			<Svg>
				<Rock seed={2} glows={[{x: 540, y: 1150, r: 520}]} />
				<Lantern x={540} y={1060} s={1.0} lit={1} frame={frame} />
				<g opacity={p} transform={`translate(0 ${(1 - p) * 20})`}>
					<text x={540} y={420} textAnchor="middle" fontFamily={HEAD} fontSize={150} fill="#F4ECDA">
						THE 39TH
					</text>
					<text x={540} y={590} textAnchor="middle" fontFamily={HEAD} fontSize={150} fill="#F4ECDA">
						HUNGER GAMES
					</text>
					<rect x={420} y={630} width={240 * ramp(frame, 6, 14)} height={8} fill={C.yellow} />
				</g>
				<CapFade />
			</Svg>
		);
	}
	if (frame < cTorn) {
		const out = ramp(frame, cOut + 6, 8);
		const lit = 1 - out;
		return (
			<Svg>
				<Push frame={frame - cWhere} dur={cTorn - cWhere} from={1} to={1.05} cy={1100}>
					<Rock seed={2} tone={out > 0.5 ? '#0B0C0F' : '#121317'} glows={[{x: 610, y: 1080, r: 560, a: lit}]} />
					<Fig x={520} y={FLOOR} s={1.45} lantern="L" lit={lit} armL={[60, 70]} color={out > 0.5 ? C.blue : C.ink} />
				</Push>
				<CapFade />
			</Svg>
		);
	}
	if (frame < cCre) {
		const f = frame - cTorn;
		return (
			<Svg>
				<Rock seed={2} tone="#0B0C0F" />
				<Fig x={540} y={FLOOR} s={1.45} color={C.blue} armL={[30, 40]} armR={[-30, -40]} />
				<Pale x={lerp(-260, 170, ramp(f, 0, 30))} y={1300} s={0.85} t={f} />
				<Pale x={lerp(1340, 900, ramp(f, 4, 30))} y={1300} s={0.85} t={f + 9} flip />
				<Pale x={250} y={lerp(-300, 420, ramp(f, 2, 34))} s={0.7} t={f + 4} rot={90} />
				<Pale x={830} y={lerp(-200, 260, ramp(f, 8, 34))} s={0.7} t={f + 13} rot={180} flip />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cCre;
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#0C0D0F" />
			<Push frame={f} dur={dur - cCre} from={1} to={1.12} cy={1000}>
				<g transform="translate(540 760) scale(1.3) translate(-540 -760)">
					<PaleFace frame={f} open={ramp(f, 8, 26)} shake={f > 10 ? 4 : 0} />
				</g>
				<Claw x={lerp(-80, 170, ramp(f, 10, 14))} y={lerp(1400, 1180, ramp(f, 10, 14))} s={1.5} rot={144} />
				<Claw x={lerp(1160, 910, ramp(f, 12, 14))} y={lerp(1400, 1180, ramp(f, 12, 14))} s={1.5} rot={36} />
			</Push>
			<CapFade />
		</Svg>
	);
};

// pods + tributes around the floor ellipse
const POD = (i: number, n: number, floorY: number) => {
	const a = Math.PI * (0.08 + (0.84 * i) / (n - 1));
	return [540 - Math.cos(a) * 520, floorY + 40 + Math.sin(a) * 160 - 60] as [number, number];
};

const Pods: React.FC<{frame: number; rise: number; floorY?: number; tributes?: boolean; n?: number; run?: number}> = ({frame, rise, floorY = 1120, tributes = true, n = 12, run = 0}) => (
	<g>
		{Array.from({length: n}).map((_, i) => {
			const [x, y] = POD(i, n, floorY);
			const tx = lerp(x, 540 + (x - 540) * 0.25, run);
			const ty = lerp(y, floorY - 20 + (i % 3) * 14, run);
			return (
				<g key={i}>
					<ellipse cx={x} cy={y} rx={34} ry={10} fill="#1A1E26" stroke="#5A6476" strokeWidth={3} />
					{tributes ? (
						<g opacity={cl(rise * 1.5)}>
							<Fig x={tx} y={ty - (1 - rise) * 40} s={0.32} pose={run > 0 && run < 1 ? 'run' : 'stand'} t={frame + i * 7} flip={tx > 540 && run > 0} lantern={run > 0 ? null : 'L'} lit={1} armL={[50, 60]} />
							{run === 0 ? <circle cx={x + 12} cy={y - 26} r={14} fill="#F2A33A" opacity={0.35} /> : null}
						</g>
					) : null}
				</g>
			);
		})}
	</g>
);

// 2
const CavernShot: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cDay = cue('the only daylight');
	if (frame < cDay) {
		return (
			<Svg>
				<Push frame={frame} dur={cDay} from={1.0} to={1.06} cy={1000}>
					<Cavern frame={frame} />
					<Pods frame={frame} rise={ramp(frame, 20, 40)} />
				</Push>
				<Vignette a={0.6} />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cDay;
	return (
		<Svg>
			<Push frame={f} dur={dur - cDay} from={1} to={1.15} cy={760}>
				<Burst frame={f} />
			</Push>
			<CapFade />
		</Svg>
	);
};

// 3
const HornShot: React.FC<ShotP> = ({frame, dur}) => (
	<Svg>
		<Push frame={frame} dur={dur} from={1.04} to={1.1} cy={1000}>
			<Cavern frame={frame + 400} />
			<Horn x={740} y={950} s={0.8} glow={1} />
			<Pods frame={frame} rise={1} />
		</Push>
		<Vignette a={0.6} />
		<CapFade />
	</Svg>
);

// 4
const LanternShot: React.FC<ShotP> = ({frame, dur, cue}) => {
	const oil = cue('one night');
	return (
		<Svg>
			<Push frame={frame} dur={dur} from={1} to={1.06} cy={1000}>
				<Rock seed={8} tone="#141418" glows={[{x: 540, y: 1000, r: 820}]} floor={1250} spikes={false} />
				<ellipse cx={540} cy={1255} rx={420} ry={60} fill="#3A3A40" />
				<ellipse cx={540} cy={1250} rx={400} ry={50} fill="#4A4A52" />
				{/* boots behind */}
				<path d="M780 1240 L780 1120 L850 1120 L850 1200 L940 1210 L950 1240 Z M880 1240 L880 1100 L950 1100 L950 1190 L1040 1200 L1050 1240 Z" fill={C.ink} />
				<Lantern x={540} y={640} s={2.5} lit={1} frame={frame} oil={0.25 + 0.65 * ramp(frame, oil, 18)} />
				{frame > oil ? <rect x={540 - 120} y={640 + 198 * 2.5 - 10} width={240} height={10} fill="#FFE7A0" opacity={0.6 * (1 - ramp(frame, oil + 20, 20))} /> : null}
			</Push>
			<CapFade />
		</Svg>
	);
};

// 5
const Cans: React.FC<ShotP> = ({frame, dur}) => (
	<Svg>
		<GoldRings frame={frame} />
		<Push frame={frame} dur={dur} from={1} to={1.05} cy={1100}>
			<CanPile y={1290} s={0.95} show={ramp(frame, 0, 40)} />
		</Push>
		<CapFade color="#1A1206" />
	</Svg>
);

// 6
const GongShot: React.FC<ShotP> = ({frame}) => (
	<Svg>
		<Gong frame={frame} hit={8} />
		<CapFade color="#14080A" />
	</Svg>
);

// 7
const CAREERS: {x: number; s: number; hair: 'short' | 'pony' | 'bun' | 'braid'; prop?: 'spear' | 'trident' | 'sword' | 'knife'; sash?: boolean; girl?: boolean}[] = [
	{x: 140, s: 1.25, hair: 'short', prop: 'spear'},
	{x: 290, s: 1.2, hair: 'pony', prop: 'trident', girl: true},
	{x: 450, s: 1.45, hair: 'short', prop: 'sword'},
	{x: 620, s: 1.15, hair: 'bun', prop: 'knife', girl: true},
	{x: 780, s: 1.3, hair: 'short', prop: 'spear'},
	{x: 935, s: 1.15, hair: 'braid', sash: true, girl: true},
];
const Careers: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cSix = cue('so six');
	if (frame < cSix) {
		const run = ramp(frame, 0, cSix - 8);
		return (
			<Svg>
				<Push frame={frame} dur={cSix} from={1.02} to={1.12} cy={1000}>
					<Cavern frame={frame + 200} />
					<Horn x={740} y={950} s={0.8} glow={1} />
					<Pods frame={frame} rise={1} run={run} />
				</Push>
				<Vignette a={0.6} />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cSix;
	return (
		<Svg>
			<Push frame={f} dur={dur - cSix} from={1} to={1.05} cy={1100}>
				<Cavern frame={frame} tunnels={false} floorY={1260} />
				<Horn x={860} y={900} s={1.25} glow={1} />
				{CAREERS.map((c, i) => (
					<g key={i} opacity={ramp(f, i * 3, 8)}>
						<Fig x={c.x} y={1300} s={c.s} hair={c.hair} prop={c.prop} sash={c.sash} girl={c.girl} armL={c.prop ? [20, -10] : [10, 14]} />
					</g>
				))}
			</Push>
			<CapFade />
		</Svg>
	);
};

// 8
const Eight: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cBurn = cue('burn down');
	const cWhite = cue('something white');
	const cRips = cue('rips');
	if (frame < cRips) {
		const lit = 1 - ramp(frame, cBurn, 22);
		const f = frame - cWhite;
		return (
			<Svg>
				<Push frame={frame} dur={cRips} from={1} to={1.08} cx={460} cy={1150}>
					<Rock seed={14} tone={lit < 0.3 ? '#0C0D10' : '#121317'} glows={[{x: 520, y: 1220, r: 460, a: lit}]} />
					<path d="M0 1310 L0 900 Q60 860 120 900 L170 1000 L240 1080 L300 1310 Z" fill="#08090B" />
					<Fig x={360} y={FLOOR} s={1.3} pose="sit" hair="pony" girl color={lit < 0.5 ? C.blue : C.ink} armL={[60, 90]} armR={[40, 70]} />
					<Lantern x={560} y={1200} s={0.45} lit={lit} frame={frame} oil={0.05} dark={lit < 0.1} />
					{frame >= cWhite ? <Pale x={lerp(820, 700, ramp(f, 0, 40))} y={lerp(-400, 820, ramp(f, 0, cRips - cWhite))} s={1.25} t={f} rot={90} /> : null}
				</Push>
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cRips;
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#C9CCCB" />
			<rect width={VW} height={VH} fill="#FFFFFF" opacity={1 - ramp(f, 0, 14)} />
			<Fig x={540} y={FLOOR} s={1.4} color="#B5B9B8" pose="sit" hair="pony" girl armL={[120, 170]} armR={[120, 160]} />
			<g transform={`translate(${lerp(1300, 620, ramp(f, 0, 6))} 820)`}>
				<Claw x={0} y={0} s={1.4} rot={180 + 15} color="#FFFFFF" />
			</g>
			<CapFade color="#5A5E5E" />
		</Svg>
	);
};

// 9
const PaleShot: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cLight = cue("they won't");
	if (frame < cLight) {
		return (
			<Svg>
				<Push frame={frame} dur={cLight} from={1.05} to={1}>
					<Rock seed={30} tone="#0E0F12" />
					<Pale x={lerp(60, 380, ramp(frame, 0, 60))} y={1290} s={1.1} t={frame} />
					<Pale x={lerp(1000, 760, ramp(frame, 0, 60))} y={1240} s={0.95} t={frame + 8} flip rear />
					<Pale x={300} y={lerp(150, 560, ramp(frame, 0, 70))} s={0.9} t={frame + 3} rot={90} />
					<Pale x={780} y={lerp(80, 420, ramp(frame, 5, 70))} s={0.9} t={frame + 15} rot={-90} flip />
					<Pale x={lerp(1000, 600, ramp(frame, 10, 80))} y={200} s={0.7} t={frame + 20} rot={180} />
				</Push>
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cLight;
	return (
		<Svg>
			<Rock seed={30} glows={[{x: 560, y: 1080, r: 470}]} />
			<Pale x={lerp(170, 90, ramp(f, 0, 16))} y={1300} s={0.9} t={f * 0.4} rear />
			<Pale x={lerp(900, 990, ramp(f, 0, 16))} y={1300} s={0.9} t={f * 0.4} flip rear />
			<Fig x={540} y={FLOOR} s={1.4} lantern="L" lit={1} armL={[110, 150]} />
			<CapFade />
		</Svg>
	);
};

// 10
const Clock: React.FC<ShotP> = ({frame, dur, cue}) => {
	const c1 = cue('one minute');
	const secs = 60 - Math.max(0, frame - c1) / 30;
	return (
		<Svg>
			<CapitolBg frame={frame} />
			<Inset x={130} y={230} w={820} h={1000} id="clk" pop={ramp(frame, 0, 8) * 0.1 + 0.9}>
				<rect width={820} height={1000} fill="#0E0F13" />
				<path d="M0 760 L820 760 L820 1000 L0 1000 Z" fill="#08090B" />
				<Lantern x={200} y={560} s={0.8} lit={0} dark oil={0} />
				<Pale x={lerp(900, 560, ramp(frame, 0, dur))} y={760} s={0.85} t={frame * 0.6} flip />
				<g opacity={frame >= c1 ? 1 : 0}>
					<Timer x={410} y={240} r={110} secs={secs} pop={0.8 + 0.2 * ramp(frame, c1, 6)} />
				</g>
			</Inset>
			<CapFade from={1300} color="#2A1034" />
		</Svg>
	);
};

// 11
const Bet: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cB = cue('because');
	if (frame < cB) {
		const coins = Math.floor(ramp(frame, 14, cB - 20) * 9);
		return (
			<Svg>
				<CapitolBg frame={frame} />
				<Inset x={130} y={230} w={820} h={1000} id="bet">
					<rect width={820} height={1000} fill="#1C1230" />
					{[
						[90, 300, 0.85, false],
						[620, 300, 0.85, false],
						[250, 180, 1.25, true],
					].map(([x, y, s, mid], i) => (
						<g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
							<rect width={260} height={320} rx={14} fill={mid ? '#2A6E72' : '#3A2A52'} stroke={mid ? '#F7D46A' : '#5A4878'} strokeWidth={6} />
							<g transform="translate(130 330)">
								<Fig x={0} y={0} s={0.9} hair={mid ? 'cap' : i === 0 ? 'pony' : 'short'} lit={0.3} />
							</g>
						</g>
					))}
					{Array.from({length: coins}).map((_, i) => (
						<ellipse key={i} cx={410} cy={850 - i * 24} rx={70} ry={20} fill={C.gold} stroke="#A9741C" strokeWidth={5} />
					))}
					<ellipse cx={160} cy={880} rx={50} ry={14} fill={C.gold} stroke="#A9741C" strokeWidth={4} />
					<ellipse cx={660} cy={880} rx={50} ry={14} fill={C.gold} stroke="#A9741C" strokeWidth={4} />
				</Inset>
				<CapFade from={1300} color="#2A1034" />
			</Svg>
		);
	}
	const f = frame - cB;
	return (
		<Svg>
			<Push frame={f} dur={dur - cB} from={1} to={1.08} cy={1000}>
				<MineTown frame={f} />
			</Push>
			<CapFade />
		</Svg>
	);
};

// 12
const Miner: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cThree = cue('last three');
	const cThen = cue('and then');
	if (frame < cThen) {
		const marks = frame < cThree - 14 ? 1 : frame < cThree ? 2 : 3;
		return (
			<Svg>
				<Push frame={frame} dur={cThen} from={1.06} to={1} cy={1150}>
					<Rock seed={40} glows={[{x: 600, y: 1200, r: 400, a: 0.7}]} />
					<Fig x={470} y={FLOOR} s={1.35} pose="kneel" hair="cap" armL={[60, 90]} lit={0.4} />
					<Lantern x={660} y={1200} s={0.45} lit={0.7} frame={frame} oil={0.2} />
					<g stroke="#8A7A5A" strokeWidth={9} strokeLinecap="round" opacity={0.85}>
						{Array.from({length: marks}).map((_, i) => (
							<line key={i} x1={790 + i * 34} y1={980} x2={796 + i * 34} y2={1100} />
						))}
					</g>
				</Push>
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cThen;
	const caught = cue('catches');
	return (
		<Svg>
			<Push frame={f} dur={dur - cThen} from={1} to={1.06} cy={1100}>
				<Rock seed={44} tone="#0F1013" glows={[{x: 560, y: 1150, r: 520, a: 0.8}]} />
				<Horn x={860} y={1020} s={1.05} cans={1} />
				<Fig x={600} y={FLOOR} s={1.2} pose="crouch" hair="cap" armL={[100, 60]} lit={0.4} />
				<Can x={760} y={FLOOR} s={0.6} />
				{frame >= caught ? (
					<g>
						<g opacity={ramp(frame, caught, 6)}>
							<Fig x={lerp(80, 240, ramp(frame, caught, 10))} y={FLOOR} s={1.35} prop="spear" lantern="R" glow={260} armL={[30, 0]} armR={[70, 80]} />
						</g>
						<g opacity={ramp(frame, caught + 4, 6)}>
							<Fig x={lerp(-60, 380, ramp(frame, caught + 4, 10))} y={FLOOR} s={1.45} prop="sword" lantern="R" glow={260} armL={[60, 120]} armR={[60, 70]} />
						</g>
					</g>
				) : null}
			</Push>
			<CapFade />
		</Svg>
	);
};

// 13
const Hunt: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cGirl = cue('and the girl');
	const cRefill = cue('and refill');
	if (frame < cGirl) {
		const lights: [number, number, number][] = [
			[-80, (frame % 120) / 120, 1],
			[15, 0.2 + ((frame + 40) % 140) / 180, 1],
			[60, 0.25 + ((frame + 40) % 140) / 200, 1],
			[160, 0.15 + (frame % 160) / 200, 1],
			[210, 0.35 + ((frame + 70) % 120) / 220, 1],
			[255, 0.5, 1],
			[110, 0.65, 1],
			[-30, 0.8, 1],
		];
		return (
			<Svg>
				<CapitolBg frame={frame} />
				<Inset x={130} y={230} w={820} h={1000} id="hunt">
					<TunnelMap w={820} h={1000} lights={lights} frame={frame} />
				</Inset>
				<CapFade from={1300} color="#2A1034" />
			</Svg>
		);
	}
	if (frame < cRefill) {
		const f = frame - cGirl;
		return (
			<Svg>
				<Push frame={f} dur={cRefill - cGirl} from={1} to={1.06} cy={1100}>
					<Cavern frame={frame} tunnels={false} floorY={1260} />
					<Horn x={820} y={960} s={1.1} glow={1} />
					<Fig x={620} y={1290} s={1.2} pose="sit" hair="braid" sash girl prop="spear" armL={[160, 175]} />
					{[220, 300, 380].map((x) => (
						<Lantern key={x} x={x} y={1190} s={0.4} lit={0} oil={0} />
					))}
					<Can x={470} y={1290} s={0.7} />
					<Can x={420} y={1290} s={0.7} />
				</Push>
				<Vignette a={0.5} />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cRefill;
	const fill = (k: number) => 0.1 + 0.8 * ramp(f, 8 + k * 26, 18);
	const target = f < 34 ? 0 : f < 60 ? 1 : 2;
	const tx = [220, 540, 860][target];
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#2A1C0E" />
			<Rock seed={51} tone="#22180D" glows={[{x: 540, y: 1100, r: 700}]} spikes={false} floor={2000} />
			{[220, 540, 860].map((x, k) => (
				<g key={x}>
					<Lantern x={x} y={700} s={1.6} lit={0} oil={fill(k)} />
				</g>
			))}
			<PourArm hx={tx + 150} hy={560} tilt={50} pour={ramp(f % 26, 2, 6)} ty={760} s={1.7} />
			<CapFade color="#1A1208" />
		</Svg>
	);
};

// 14
const Four: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cFlame = cue('when her flame');
	const cHours = cue('hours');
	if (frame < cFlame) {
		return (
			<Svg>
				<Push frame={frame} dur={cFlame} from={1} to={1.08} cx={520} cy={1100}>
					<Rock seed={60} glows={[{x: 520, y: 1130, r: 470}]} />
					<Fig x={500} y={FLOOR} s={1.4} pose="walk" t={frame} hair="pony" girl prop="trident" lantern="R" armR={[60, 80]} />
				</Push>
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cFlame;
	const lit = 1 - ramp(f, 10, 12) + (f > 6 && f < 10 ? -0.4 : 0);
	return (
		<Svg>
			<HangLantern frame={frame} lit={cl(lit)} oil={0} />
			{frame >= cHours ? <Timer x={860} y={340} r={95} secs={60 - (frame - cHours) / 30} pop={0.7 + 0.3 * ramp(frame, cHours, 6)} /> : null}
			<CapFade />
		</Svg>
	);
};

// 15
const Blame: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cPack = cue('and the pack');
	if (frame < cPack) {
		const lights: [number, number, number][] = [
			[-80, 0.7, 1 - ramp(frame, 12, 6)],
			[60, 0.55, 1],
			[160, 0.6, 1 - ramp(frame, 40, 6)],
			[255, 0.3, 1],
			[15, 0.05, 1],
			[200, 0.05, 1],
		];
		return (
			<Svg>
				<CapitolBg frame={frame} />
				<Inset x={130} y={230} w={820} h={1000} id="blame">
					<TunnelMap w={820} h={1000} lights={lights} frame={frame} />
				</Inset>
				<CapFade from={1300} color="#2A1034" />
			</Svg>
		);
	}
	const f = frame - cPack;
	return (
		<Svg>
			<Push frame={f} dur={dur - cPack} from={1} to={1.06} cy={1100}>
				<Cavern frame={frame} tunnels={false} floorY={1260} />
				<path d="M0 1400 L0 700 Q60 560 160 640 L230 1400 Z" fill="#07080A" />
				<Horn x={860} y={950} s={1.15} glow={1} />
				<Fig x={330} y={1300} s={1.45} prop="sword" armL={[20, -10]} armR={[30, 20]} />
				<Fig x={500} y={1300} s={1.3} armL={[40, 120]} armR={[-20, -10]} />
				<Fig x={720} y={1300} s={1.2} pose="kneel" hair="braid" girl sash armL={[70, 100]} />
				<Lantern x={600} y={1210} s={0.38} lit={0} oil={0.1} />
				<Lantern x={650} y={1210} s={0.38} lit={0} oil={0.1} />
			</Push>
			<Vignette a={0.5} />
			<CapFade />
		</Svg>
	);
};

// 16
const Sixth: React.FC<ShotP> = ({frame}) => {
	const lights: [number, number, number][] = [
		[-80, 0.7, 0],
		[60, 0.55, 1 - ramp(frame, 20, 6)],
		[160, 0.6, 0],
		[255, 0.3, 1 - ramp(frame, 50, 6)],
		[110, 0.45, 1 - ramp(frame, 70, 6)],
		[-40, -0.05, 1],
		[80, -0.05, 1],
		[200, -0.05, 1],
	];
	return (
		<Svg>
			<CapitolBg frame={frame} />
			<Inset x={130} y={230} w={820} h={1000} id="six">
				<TunnelMap w={820} h={1000} lights={lights} frame={frame} />
			</Inset>
			<CapFade from={1300} color="#2A1034" />
		</Svg>
	);
};

// 17
const Roof: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cOne = cue("and there's one");
	if (frame < cOne) {
		return (
			<Svg>
				<Burst frame={frame} close={ramp(frame, 6, cOne - 16)} />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cOne;
	return (
		<Svg>
			<Push frame={f} dur={dur - cOne} from={1.04} to={1.0} cy={1150}>
				<Rock seed={70} tone="#101114" glows={[{x: 540, y: 1180, r: 560, a: 0.8}]} />
				<Horn x={900} y={980} s={1.1} cans={0} />
				<Fig x={230} y={FLOOR} s={1.45} prop="sword" lantern="R" armR={[60, 70]} glow={200} />
				<Fig x={830} y={FLOOR} s={1.2} hair="braid" girl sash lantern="L" armL={[60, 60]} glow={200} />
				<Fig x={420} y={FLOOR} s={1.3} lantern="R" armR={[60, 70]} glow={200} />
				<g transform={`translate(0 ${-Math.sin(f * 0.1) * 4})`}>
					<ellipse cx={600} cy={FLOOR} rx={70} ry={14} fill="#F2B53A" opacity={0.35} />
					<Can x={600} y={FLOOR} s={0.9} />
				</g>
			</Push>
			<CapFade />
		</Svg>
	);
};

// 18
const Split: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cGirl = cue('and the girl');
	const levels = [0.35, 0.9, 0.35];
	const step = Math.max(24, (dur - 10) / 3);
	const k = Math.min(2, Math.floor(Math.max(0, frame - 6) / step));
	const loc = Math.max(0, frame - 6) - k * step;
	void cGirl;
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#1E160C" />
			<Rock seed={51} tone="#1E160C" glows={[{x: 540, y: 1000, r: 700}]} spikes={false} floor={2000} />
			{[220, 540, 860].map((x, i) => {
				const o = i < k ? levels[i] : i === k ? lerp(0.05, levels[i], ramp(loc, 6, step - 14)) : 0.05;
				return <Lantern key={x} x={x} y={700} s={1.6} lit={0.9} frame={frame + i * 5} oil={o} />;
			})}
			<PourArm hx={[220, 540, 860][k] + 150} hy={560} tilt={50 + Math.sin(loc * 0.2) * 3} pour={ramp(loc, 4, 6) * (1 - ramp(loc, step - 8, 4))} ty={760} s={1.7} />
			<CapFade color="#140E06" />
		</Svg>
	);
};

// 19
const Chase: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cComes = cue('and comes');
	const cRuns = cue('and she runs');
	if (frame < cRuns) {
		const swing = ramp(frame, 8, 8);
		const fall = ramp(frame, 18, 10);
		const turned = frame >= cComes;
		return (
			<Svg>
				<Push frame={frame} dur={cRuns} from={1} to={1.08} cy={1100}>
					<Rock seed={80} tone="#101114" glows={[{x: 600, y: 1150, r: 560, a: 0.85}]} />
					<Horn x={940} y={960} s={1.05} cans={0} />
					<g transform={`rotate(${fall * -80} 600 ${FLOOR})`}>
						<Fig x={600} y={FLOOR} s={1.3} lantern="R" armR={[60, 70]} armL={[120, 160]} />
					</g>
					<Fig x={turned ? 380 : 420} y={FLOOR} s={1.45} pose="lunge" prop="sword" armL={[lerp(170, 80, swing), lerp(150, 70, swing)]} flip={turned} />
					{swing > 0 && swing < 1 ? <path d="M450 880 A200 200 0 0 1 640 1060" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.8} /> : null}
					<Fig x={850} y={FLOOR} s={1.15} hair="braid" girl sash lantern="R" armR={[60, 70]} armL={[120, 150]} />
				</Push>
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cRuns;
	const scroll = (f * 14) % 1080;
	return (
		<Svg>
			<g transform={`translate(${-scroll} 0)`}>
				<Rock seed={90} glows={[{x: 250 + scroll, y: 1130, r: 360, a: 0.9}, {x: 760 + scroll, y: 1130, r: 360, a: 0.9}]} />
			</g>
			<g transform={`translate(${1080 - scroll} 0)`}>
				<Rock seed={90} glows={[{x: 250 - 1080 + scroll, y: 1130, r: 360, a: 0.9}, {x: 760 - 1080 + scroll, y: 1130, r: 360, a: 0.9}]} />
			</g>
			<Fig x={260 + Math.sin(f * 0.05) * 20} y={FLOOR} s={1.3} pose="run" t={f} prop="sword" lantern="R" />
			<Fig x={760} y={FLOOR} s={1.15} pose="run" t={f + 11} hair="braid" girl sash lantern="R" />
			<CapFade />
		</Svg>
	);
};

// 20
const HisOut: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cEarly = cue('early');
	const cEx = cue('exactly');
	if (frame < cEx) {
		const lit = 1 - ramp(frame, cEarly - 22, 14);
		return (
			<Svg>
				<HangLantern frame={frame} lit={lit} oil={0} />
				{frame >= cEarly ? <Timer x={860} y={340} r={95} secs={60} pop={0.7 + 0.3 * ramp(frame, cEarly, 6)} /> : null}
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cEx;
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#0B0C0F" />
			{[0, 1, 2].map((i) => (
				<g key={i} opacity={ramp(f, i * 6, 5)}>
					<defs>
						<clipPath id={`tri${i}`}>
							<rect x={60 + i * 330} y={420} width={300} height={880} rx={10} />
						</clipPath>
					</defs>
					<rect x={60 + i * 330} y={420} width={300} height={880} rx={10} fill="#16181D" stroke="#2A2E36" strokeWidth={4} />
					<g clipPath={`url(#tri${i})`}>
						<Lantern x={140 + i * 330} y={1010} s={0.6} lit={0} oil={0} dark />
						<Claw x={lerp(500, 280, ramp(f, i * 6, 8)) + i * 330} y={820} s={0.8} rot={180 + 10} />
					</g>
				</g>
			))}
			<CapFade />
		</Svg>
	);
};

// 21
const Shutter: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cClose = cue('before she closes');
	if (frame < cClose) {
		const run = ramp(frame, 0, cClose);
		return (
			<Svg>
				<Rock seed={95} tone="#0C0D10" glows={[{x: 800, y: 1120, r: 380}]} />
				<Fig x={lerp(80, 470, run)} y={FLOOR} s={1.3} pose="run" t={frame} color={C.blue} prop="sword" />
				<Fig x={820} y={FLOOR} s={1.15} hair="braid" girl sash lantern="L" flip armL={[60, 70]} />
				<Timer x={150} y={330} r={80} secs={50 - frame / 30} />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cClose;
	const sh = ramp(f, 8, 16);
	return (
		<Svg>
			<HangLantern frame={frame} lit={1 - sh * 0.95} shutter={sh} oil={0.85} armTeal />
			<CapFade />
		</Svg>
	);
};

// 22
const Head: React.FC<{x: number; y: number; color: string; girl?: boolean}> = ({x, y, color, girl}) => (
	<g transform={`translate(${x} ${y})`} fill={color}>
		<ellipse cx={0} cy={-120} rx={70} ry={78} />
		{girl ? [0, 1, 2].map((i) => <ellipse key={i} cx={-70 - i * 4} cy={-80 + i * 40} rx={22} ry={24} />) : null}
		<path d="M-150 60 Q-140 -30 0 -36 Q140 -30 150 60 Z" />
		{girl ? <line x1={80} y1={-20} x2={-40} y2={56} stroke={C.ink} strokeWidth={14} opacity={0.4} /> : null}
	</g>
);
const Clocks: React.FC<ShotP> = ({frame, cue}) => {
	const cHis = cue('but his minute');
	const t = frame / 30;
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#0B0C0F" />
			<Timer x={300} y={620} r={170} secs={30 - t} color={C.red} pop={0.85 + 0.15 * ramp(frame, 0, 6)} />
			<Timer x={780} y={620} r={170} secs={60 - t} color={C.teal} pop={0.85 + 0.15 * ramp(frame, 4, 6)} />
			<Head x={300} y={1150} color="#A33A22" />
			<Head x={780} y={1150} color="#1E7A70" girl />
			{frame >= cHis ? <rect x={150} y={1220} width={300} height={8} rx={4} fill={C.red} opacity={ramp(frame, cHis, 6)} /> : null}
			<CapFade />
		</Svg>
	);
};

// 23
const Wall: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cReach = cue('reach him');
	const cOpen = cue('she opens');
	const his = Math.max(0, 5 - (frame / Math.max(1, cReach)) * 5);
	const hers = frame < cOpen ? 35 - (frame / Math.max(1, cOpen)) * 5 : 30;
	if (frame < cReach) {
		return (
			<Svg>
				<Rock seed={100} tone="#0B0C0F" />
				<Fig x={820} y={FLOOR} s={1.2} hair="braid" girl sash color={C.blue} lantern="R" lit={0} shutter={1} armR={[20, 10]} />
				<Pale x={lerp(-200, 380, ramp(frame, 0, cReach))} y={1300} s={0.95} t={frame * 0.7} />
				<Timer x={200} y={330} r={70} secs={his} color={C.red} />
				<Timer x={880} y={330} r={70} secs={hers} color={C.teal} />
				<CapFade />
			</Svg>
		);
	}
	if (frame < cOpen) {
		const f = frame - cReach;
		return (
			<Svg>
				<rect width={VW} height={VH} fill="#7E8488" />
				<rect width={VW} height={VH} fill="#FFFFFF" opacity={0.5 * (1 - ramp(f, 0, 10))} />
				{[0, 1, 2, 3].map((i) => (
					<Pale key={i} x={180 + i * 230} y={1260 - (i % 2) * 80} s={1.0} t={f + i * 6} flip={i % 2 === 1} color="#F2F4F0" rear />
				))}
				<Timer x={540} y={330} r={100} secs={0} color={C.red} dim />
				<CapFade color="#3A3E40" />
			</Svg>
		);
	}
	const f = frame - cOpen;
	const lit = ramp(f, 0, 8);
	return (
		<Svg>
			<Rock seed={100} glows={[{x: 690, y: 1120, r: 470, a: lit}]} />
			<Fig x={760} y={FLOOR} s={1.4} hair="braid" girl sash lantern="L" lit={lit} shutter={1 - lit} armL={[110, 150]} flip />
			<Timer x={880} y={330} r={90} secs={30} color={C.teal} />
			<CapFade />
		</Svg>
	);
};

// 24
const Victor: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cHun = cue('39th');
	const cName = cue('sable');
	const crown = frame >= cHun ? lerp(-500, 40, ramp(frame, cHun, 14)) : null;
	const nameP = ramp(frame, cName, 10);
	return (
		<Svg>
			<Rays frame={frame} cy={760} />
			<Push frame={frame} dur={dur} from={1} to={1.05} cy={900}>
				<Profile x={520} y={1260} s={1.35} crownY={crown} />
			</Push>
			<rect y={1080} width={VW} height={840} fill="#0B0805" opacity={0.55 * nameP} />
			<g opacity={nameP} transform={`translate(0 ${(1 - nameP) * 20})`}>
				<text x={540} y={1250} textAnchor="middle" fontFamily={HEAD} fontSize={140} fill="#F4ECDA">
					SABLE VOSS
				</text>
				<rect x={380} y={1278} width={320} height={6} fill={C.yellow} />
				<text x={540} y={1330} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#E8DCC0" letterSpacing={3}>
					DISTRICT 1 · VICTOR OF THE 39TH GAMES
				</text>
			</g>
			<CapFade color="#0B0805" />
		</Svg>
	);
};

// 25
const Reveal: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cFour = cue('and four');
	if (frame < cFour) {
		const step = Math.max(12, (cFour - 8) / 5);
		const k = Math.min(4, Math.floor(frame / step));
		return (
			<Svg>
				<Push frame={frame} dur={cFour} from={1.0} to={1.1} cx={620} cy={1150}>
					<Cavern frame={frame} tunnels={false} floorY={1260} />
					<Horn x={760} y={900} s={1.2} glow={1} cans={1} />
					{[200, 300, 400, 500, 600].map((x, i) => (
						<Lantern key={x} x={x} y={1170} s={0.42} lit={0} oil={i <= k ? 0.25 : 0} />
					))}
					<Fig x={780} y={1290} s={1.2} pose="kneel" hair="braid" girl sash armL={[130, 90]} />
					<g transform={`translate(${[200, 300, 400, 500, 600][k] + 70} 1110) rotate(-50) scale(0.45)`}>
						<Can x={0} y={0} />
					</g>
				</Push>
				<Vignette a={0.5} />
				<CapFade />
			</Svg>
		);
	}
	const f = frame - cFour;
	return (
		<Svg>
			<Rock seed={110} tone="#0E0F12" glows={[{x: 540, y: 1150, r: 460}]} spikes={false} />
			{[180, 420, 660, 900].map((x, i) => {
				const lit = 1 - ramp(f, 4 + i * 10, 6);
				return <Lantern key={x} x={x} y={330} s={0.7} lit={lit} oil={0.05} frame={frame} dark={lit < 0.1} />;
			})}
			<Lantern x={540} y={880} s={1.25} lit={1} oil={0.95} frame={frame} />
			<CapFade />
		</Svg>
	);
};

// 26
const Mentor: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cTwo = cue('and two');
	if (frame < cTwo) {
		return (
			<Svg>
				<Push frame={frame} dur={cTwo} from={1} to={1.06} cy={1100}>
					<DistrictOne frame={frame} />
					<Fig x={lerp(520, 540, ramp(frame, 0, cTwo))} y={lerp(1360, 1240, ramp(frame, 0, cTwo))} s={0.45} pose="walk" t={frame} hair="braid" girl sash color="#2A1A10" />
				</Push>
				<CapFade color="#2A180C" />
			</Svg>
		);
	}
	const f = frame - cTwo;
	return (
		<Svg>
			<Push frame={f} dur={dur - cTwo} from={1} to={1.05} cy={1100}>
				<Hall frame={f} />
				<Fig x={150} y={1340} s={1.2} hair="braid" girl sash color="#120A04" armL={[40, 20]} />
				<Fig x={420} y={1340} s={1.3} color="#120A04" prop="knife" armL={[lerp(150, 90, ramp(f % 40, 0, 6)), 90]} />
				<Fig x={640} y={1340} s={1.2} hair="pony" girl color="#120A04" prop="knife" armL={[lerp(150, 90, ramp((f + 20) % 40, 0, 6)), 90]} />
			</Push>
			<CapFade color="#1A0E06" />
		</Svg>
	);
};

// 27
const Siblings: React.FC<ShotP> = ({frame, dur, cue}) => {
	const cEnd = cue('games') + 26;
	if (frame < cEnd) {
		const conf = Array.from({length: 70}).map((_, i) => {
			const x = (i * 157) % VW;
			const y = ((i * 263 + frame * (4 + (i % 5))) % 1500) - 100;
			return <rect key={i} x={x + Math.sin(frame * 0.1 + i) * 20} y={y} width={10} height={18} fill={['#F7D46A', '#FF7FB0', '#7FE0FF', '#FFFFFF'][i % 4]} transform={`rotate(${frame * 3 + i * 40} ${x} ${y})`} opacity={0.85} />;
		});
		return (
			<Svg>
				<CapitolBg frame={frame} />
				{[360, 720].map((x) => (
					<path key={x} d={`M${x - 40} 0 L${x + 40} 0 L${x + 220} 1350 L${x - 220} 1350 Z`} fill="#E8C8FF" opacity={0.18} />
				))}
				<ellipse cx={540} cy={1320} rx={480} ry={40} fill="#E8C8FF" opacity={0.15} />
				<Fig x={380} y={1320} s={1.5} crown armL={[150, 170]} armR={[30, 20]} color="#120A18" />
				<Fig x={700} y={1320} s={1.4} crown hair="pony" girl armL={[150, 170]} armR={[-30, -20]} color="#120A18" />
				{conf}
				<CapFade from={1320} color="#2A1034" />
			</Svg>
		);
	}
	const f = frame - cEnd;
	return (
		<Svg>
			<rect width={VW} height={VH} fill="#0A0B10" />
			<rect x={190} y={520} width={700} height={620} fill="#141B33" />
			{Array.from({length: 30}).map((_, i) => (
				<circle key={i} cx={210 + ((i * 97) % 660)} cy={540 + ((i * 53) % 580)} r={6} fill="#F2C56A" opacity={0.25 + 0.2 * Math.sin(f * 0.1 + i)} />
			))}
			<line x1={540} y1={520} x2={540} y2={1140} stroke="#0A0B10" strokeWidth={16} />
			<line x1={190} y1={830} x2={890} y2={830} stroke="#0A0B10" strokeWidth={16} />
			<rect x={150} y={1140} width={780} height={40} fill="#1A1410" />
			<Lantern x={540} y={880} s={1.0} lit={1} frame={frame} oil={0.4} />
			<rect width={VW} height={VH} fill="#000" opacity={ramp(f, 30, 20)} />
		</Svg>
	);
};

export const SCENES: Record<string, React.FC<ShotP>> = {
	title: Title,
	cavern: CavernShot,
	horn: HornShot,
	lantern: LanternShot,
	cans: Cans,
	gong: GongShot,
	careers: Careers,
	eight: Eight,
	pale: PaleShot,
	clock: Clock,
	bet: Bet,
	miner: Miner,
	hunt: Hunt,
	four: Four,
	blame: Blame,
	sixth: Sixth,
	roof: Roof,
	split: Split,
	chase: Chase,
	hisout: HisOut,
	shutter: Shutter,
	clocks: Clocks,
	wall: Wall,
	victor: Victor,
	reveal: Reveal,
	mentor: Mentor,
	siblings: Siblings,
};
