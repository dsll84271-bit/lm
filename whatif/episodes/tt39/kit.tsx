import React from 'react';
import {loadFont} from '@remotion/fonts';
import {interpolate, staticFile} from 'remotion';

// Vertical 1080x1920 silhouette kit for the format test.
export const VW = 1080;
export const VH = 1920;
export const CAP = 'Montserrat';
export const HEAD = 'Anton';
export const fontsTT = Promise.all([
	loadFont({family: CAP, url: staticFile('fonts/Montserrat-800.woff2'), weight: '800'}),
	loadFont({family: HEAD, url: staticFile('fonts/Anton.woff2'), weight: '400'}),
]);

export const C = {
	bg: '#0A0B0E',
	ink: '#07080A',
	amber: '#F2A33A',
	gold: '#E9B949',
	goldDark: '#A9741C',
	teal: '#3AD8C6',
	red: '#E8553F',
	pink: '#FF4F86',
	pale: '#E4E8E3',
	paleDark: '#9EA6A2',
	blue: '#3C4E6C',
	yellow: '#F7B731',
	slate: '#2A3242',
};

export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t: number) => {
	const x = cl(t);
	return x * x * (3 - 2 * x);
};
/** 0→1 between frames a and a+d (eased). */
export const ramp = (f: number, a: number, d = 12) => ease((f - a) / d);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (seed: number) => {
	let s = seed * 9301 + 49297;
	return () => {
		s = (s * 9301 + 49297) % 233280;
		return s / 233280;
	};
};
const rad = (d: number) => (d * Math.PI) / 180;
/** Point at angle a (degrees, 0 = straight down, positive = towards +x). */
export const off = (x: number, y: number, a: number, l: number): [number, number] => [x + Math.sin(rad(a)) * l, y + Math.cos(rad(a)) * l];

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<svg viewBox={`0 0 ${VW} ${VH}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', ...style}}>
		{children}
	</svg>
);

/** Slow camera push: scale around (cx, cy). */
export const Push: React.FC<{frame: number; dur: number; from?: number; to?: number; cx?: number; cy?: number; children: React.ReactNode}> = ({frame, dur, from = 1, to = 1.06, cx = 540, cy = 960, children}) => {
	const s = lerp(from, to, cl(frame / Math.max(1, dur)));
	return <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

// ---------- the cave ----------

/** Dark rock wall with cracks, lit by warm glows. */
export const Rock: React.FC<{seed?: number; tone?: string; glows?: {x: number; y: number; r: number; a?: number; color?: string}[]; floor?: number; spikes?: boolean}> = ({
	seed = 3,
	tone = '#121317',
	glows = [],
	floor = 1310,
	spikes = true,
}) => {
	const r = rnd(seed);
	const cracks: string[] = [];
	for (let i = 0; i < 26; i++) {
		let x = r() * VW;
		let y = r() * floor;
		let d = `M${x.toFixed(0)} ${y.toFixed(0)}`;
		const n = 2 + Math.floor(r() * 3);
		for (let k = 0; k < n; k++) {
			x += (r() - 0.5) * 220;
			y += (r() - 0.3) * 120;
			d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
		}
		cracks.push(d);
	}
	const sp: string[] = [];
	if (spikes) {
		const r2 = rnd(seed + 7);
		for (let i = 0; i < 9; i++) {
			const x = r2() * VW;
			const h = 14 + r2() * 30;
			sp.push(`M${x - 10} ${floor} L${x} ${floor - h} L${x + 9} ${floor} Z`);
		}
	}
	const id = `rk${seed}`;
	return (
		<g>
			<rect width={VW} height={VH} fill={tone} />
			<g stroke="#08090B" strokeWidth={5} fill="none" opacity={0.9} strokeLinejoin="round">
				{cracks.map((d, i) => (
					<path key={i} d={d} />
				))}
			</g>
			<defs>
				{glows.map((g, i) => (
					<radialGradient key={i} id={`${id}g${i}`}>
						<stop offset="0" stopColor={g.color ?? '#E8A048'} stopOpacity={0.55 * (g.a ?? 1)} />
						<stop offset="0.45" stopColor={g.color ?? '#C47E2E'} stopOpacity={0.26 * (g.a ?? 1)} />
						<stop offset="1" stopColor={g.color ?? '#7A4A18'} stopOpacity={0} />
					</radialGradient>
				))}
				<linearGradient id={`${id}fl`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0C0D10" />
					<stop offset="1" stopColor="#060708" />
				</linearGradient>
			</defs>
			{glows.map((g, i) => (
				<circle key={i} cx={g.x} cy={g.y} r={g.r} fill={`url(#${id}g${i})`} />
			))}
			<rect y={floor} width={VW} height={VH - floor} fill={`url(#${id}fl)`} opacity={0.92} />
			{glows.map((g, i) => (
				<ellipse key={`f${i}`} cx={g.x} cy={floor + 8} rx={g.r * 0.75} ry={28} fill="#E8A048" opacity={0.1 * (g.a ?? 1)} />
			))}
			<g fill="#07080A">{sp.map((d, i) => <path key={i} d={d} />)}</g>
		</g>
	);
};

/** Bottom fade so captions sit on dark. */
export const CapFade: React.FC<{from?: number; color?: string}> = ({from = 1250, color = '#050608'}) => (
	<g>
		<defs>
			<linearGradient id="capfade" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={color} stopOpacity={0} />
				<stop offset="0.35" stopColor={color} stopOpacity={0.7} />
				<stop offset="1" stopColor={color} stopOpacity={0.96} />
			</linearGradient>
		</defs>
		<rect y={from} width={VW} height={VH - from} fill="url(#capfade)" />
	</g>
);

export const Vignette: React.FC<{a?: number}> = ({a = 0.75}) => (
	<g>
		<defs>
			<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
				<stop offset="0.55" stopColor="#000" stopOpacity={0} />
				<stop offset="1" stopColor="#000" stopOpacity={a} />
			</radialGradient>
		</defs>
		<rect width={VW} height={VH} fill="url(#vig)" />
	</g>
);

// ---------- people ----------

export type Pose = 'stand' | 'walk' | 'run' | 'kneel' | 'sit' | 'crouch' | 'lunge';
export type FigProps = {
	x: number;
	y: number;
	s?: number;
	pose?: Pose;
	t?: number; // cycle phase in frames
	flip?: boolean;
	color?: string;
	armL?: [number, number];
	armR?: [number, number];
	hair?: 'short' | 'pony' | 'braid' | 'cap' | 'bun';
	sash?: boolean;
	prop?: 'trident' | 'spear' | 'knife' | 'sword' | 'pick' | 'can';
	lantern?: 'L' | 'R' | null;
	lit?: number; // lantern flame 0..1
	glow?: number; // radius of glow
	girl?: boolean;
	lean?: number;
	opacity?: number;
	crown?: boolean;
	shutter?: number; // 0 open .. 1 closed
};

/** Blocky silhouette person; feet at (x, y); about 300·s tall; faces +x. */
export const Fig: React.FC<FigProps> = (p) => {
	const {x, y, s = 1, pose = 'stand', t = 0, flip, color = C.ink, hair = 'short', sash, prop, lantern = null, lit = 1, glow = 0, girl, lean = 0, opacity = 1, crown, shutter = 0} = p;
	let armL = p.armL;
	let armR = p.armR;
	let hip = -140;
	let legs: [[number, number], [number, number]] = [
		[4, 2],
		[-4, -2],
	];
	let tilt = lean;
	const ph = (t / 30) * Math.PI * 2;
	if (pose === 'walk') {
		const a = Math.sin(ph * 1.6) * 24;
		legs = [
			[a, a - 6 - Math.max(0, Math.sin(ph * 1.6 + 1.2)) * 20],
			[-a, -a - 6 - Math.max(0, -Math.sin(ph * 1.6 + 1.2)) * 20],
		];
		hip = -140 + Math.abs(Math.cos(ph * 1.6)) * 4;
		armL = armL ?? [-a * 0.8, -a * 0.8 + 20];
		armR = armR ?? [a * 0.8, a * 0.8 + 20];
	} else if (pose === 'run') {
		const a = Math.sin(ph * 2.4) * 48;
		const b = Math.sin(ph * 2.4 + Math.PI) * 48;
		legs = [
			[a + 8, a + 8 - 30 - Math.max(0, Math.sin(ph * 2.4 - 1)) * 70],
			[b + 8, b + 8 - 30 - Math.max(0, Math.sin(ph * 2.4 + Math.PI - 1)) * 70],
		];
		hip = -132 + Math.abs(Math.sin(ph * 2.4)) * -10;
		tilt = lean || 14;
		armL = armL ?? [-a * 0.9 + 10, -a * 0.9 + 90];
		armR = armR ?? [-b * 0.9 + 10, -b * 0.9 + 90];
	} else if (pose === 'kneel') {
		hip = -78;
		legs = [
			[84, 0],
			[-30, -96],
		];
	} else if (pose === 'sit') {
		hip = -34;
		legs = [
			[100, 30],
			[92, 10],
		];
	} else if (pose === 'crouch') {
		hip = -86;
		legs = [
			[110, -20],
			[-70, 10],
		];
		tilt = lean || 18;
	} else if (pose === 'lunge') {
		hip = -112;
		legs = [
			[55, 10],
			[-48, -40],
		];
		tilt = lean || 10;
	}
	armL = armL ?? [10, 14];
	armR = armR ?? [-8, -6];
	const sh: [number, number] = [0, hip - 100];
	// torso lean around hip
	const top = off(0, hip, 180 - tilt, 100); // shoulder centre (angle 180 = up)
	const head = off(top[0], top[1], 180 - tilt, 42);
	const hipL: [number, number] = [6, hip];
	const hipR: [number, number] = [-6, hip];
	const knee0 = off(hipL[0], hipL[1], legs[0][0], 72);
	const foot0 = off(knee0[0], knee0[1], legs[0][1], 70);
	const knee1 = off(hipR[0], hipR[1], legs[1][0], 72);
	const foot1 = off(knee1[0], knee1[1], legs[1][1], 70);
	const shL: [number, number] = [top[0] + 4, top[1] + 8];
	const shR: [number, number] = [top[0] - 4, top[1] + 8];
	const elL = off(shL[0], shL[1], armL[0], 56);
	const hdL = off(elL[0], elL[1], armL[1], 54);
	const elR = off(shR[0], shR[1], armR[0], 56);
	const hdR = off(elR[0], elR[1], armR[1], 54);
	void sh;
	const lantHand = lantern === 'L' ? hdL : lantern === 'R' ? hdR : null;
	const L = (a: [number, number], b: [number, number], w: number, k: string, c = color) => (
		<line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />
	);
	const torso = `M${top[0] - 27} ${top[1] - 2} L${top[0] + 27} ${top[1] - 2} L${hipL[0] + 22} ${hip + 6} L${hipR[0] - 22} ${hip + 6} Z`;
	const sx = flip ? -s : s;
	return (
		<g transform={`translate(${x} ${y}) scale(${sx} ${s})`} opacity={opacity}>
			{glow > 0 && lantHand ? (
				<g>
					<defs>
						<radialGradient id={`fg${Math.round(x)}${Math.round(y)}`}>
							<stop offset="0" stopColor="#F3B25A" stopOpacity={0.5 * lit} />
							<stop offset="0.5" stopColor="#C9812F" stopOpacity={0.2 * lit} />
							<stop offset="1" stopColor="#7A4A18" stopOpacity={0} />
						</radialGradient>
					</defs>
					<circle cx={lantHand[0]} cy={lantHand[1] + 30} r={glow / s} fill={`url(#fg${Math.round(x)}${Math.round(y)})`} />
				</g>
			) : null}
			{/* back limbs */}
			{L(hipR, knee1, 24, 'l1a')}
			{L(knee1, foot1, 22, 'l1b')}
			{L(shR, elR, 16, 'a1a')}
			{L(elR, hdR, 15, 'a1b')}
			{hair === 'pony' ? <path d={`M${head[0] - 18} ${head[1] - 10} q-26 6 -30 44 q14 -16 24 -30 Z`} fill={color} /> : null}
			{hair === 'braid' ? (
				<g fill={color}>
					{[0, 1, 2, 3, 4].map((i) => (
						<ellipse key={i} cx={head[0] - 22 - i * 2} cy={head[1] + 8 + i * 17} rx={9 - i * 0.6} ry={10} />
					))}
				</g>
			) : null}
			<path d={torso} fill={color} />
			{L(hipL, knee0, 24, 'l0a')}
			{L(knee0, foot0, 22, 'l0b')}
			<rect x={top[0] - 7} y={top[1] - 16} width={14} height={18} fill={color} />
			<ellipse cx={head[0]} cy={head[1]} rx={girl ? 22 : 24} ry={26} fill={color} />
			{hair === 'bun' ? <circle cx={head[0] - 16} cy={head[1] - 20} r={11} fill={color} /> : null}
			{hair === 'cap' ? (
				<g>
					<path d={`M${head[0] - 27} ${head[1] - 4} Q${head[0]} ${head[1] - 44} ${head[0] + 27} ${head[1] - 4} L${head[0] + 44} ${head[1] - 2} L${head[0] + 27} ${head[1] + 3} Z`} fill={color} />
					<circle cx={head[0] + 8} cy={head[1] - 20} r={6} fill="#F3C562" opacity={0.85 * lit} />
				</g>
			) : null}
			{crown ? (
				<path
					d={`M${head[0] - 22} ${head[1] - 22} l0 -26 l11 14 l11 -20 l11 20 l11 -14 l0 26 Z`}
					fill={C.gold}
					stroke="#FFE7A0"
					strokeWidth={2}
				/>
			) : null}
			{sash ? <line x1={top[0] + 22} y1={top[1] + 4} x2={hipR[0] - 14} y2={hip - 4} stroke={C.teal} strokeWidth={9} strokeLinecap="butt" /> : null}
			{L(shL, elL, 16, 'a0a')}
			{L(elL, hdL, 15, 'a0b')}
			{prop === 'trident' ? (
				<g stroke={color} strokeWidth={6} fill="none" strokeLinecap="round">
					<line x1={hdL[0]} y1={hdL[1] + 60} x2={hdL[0]} y2={hdL[1] - 120} />
					<path d={`M${hdL[0] - 18} ${hdL[1] - 140} L${hdL[0] - 18} ${hdL[1] - 118} L${hdL[0] + 18} ${hdL[1] - 118} L${hdL[0] + 18} ${hdL[1] - 140} M${hdL[0]} ${hdL[1] - 146} L${hdL[0]} ${hdL[1] - 118}`} />
				</g>
			) : null}
			{prop === 'spear' ? <line x1={hdL[0] - 10} y1={hdL[1] + 80} x2={hdL[0] + 10} y2={hdL[1] - 170} stroke={color} strokeWidth={6} strokeLinecap="round" /> : null}
			{prop === 'knife' || prop === 'sword' ? (
				<line
					x1={hdL[0]}
					y1={hdL[1]}
					x2={off(hdL[0], hdL[1], armL[1] + 20, prop === 'sword' ? 120 : 60)[0]}
					y2={off(hdL[0], hdL[1], armL[1] + 20, prop === 'sword' ? 120 : 60)[1]}
					stroke="#D9DEE6"
					strokeWidth={6}
					strokeLinecap="round"
				/>
			) : null}
			{prop === 'pick' ? (
				<g stroke={color} strokeWidth={7} fill="none" strokeLinecap="round">
					<line x1={hdL[0]} y1={hdL[1]} x2={hdL[0] + 10} y2={hdL[1] - 90} />
					<path d={`M${hdL[0] - 30} ${hdL[1] - 78} Q${hdL[0] + 10} ${hdL[1] - 108} ${hdL[0] + 50} ${hdL[1] - 78}`} />
				</g>
			) : null}
			{lantHand ? <Lantern x={lantHand[0]} y={lantHand[1]} s={0.42} lit={lit} shutter={shutter} /> : null}
		</g>
	);
};

// ---------- lantern ----------

/** Hurricane lantern hanging from (x, y) (top of its handle); about 220·s tall. */
export const Lantern: React.FC<{x: number; y: number; s?: number; lit?: number; frame?: number; oil?: number; shutter?: number; dark?: boolean}> = ({x, y, s = 1, lit = 1, frame = 0, oil = 0.7, shutter = 0, dark}) => {
	const fl = 1 + Math.sin(frame * 0.7) * 0.05 + Math.sin(frame * 1.9) * 0.03;
	const frameC = dark ? '#2A2D35' : '#2A2418';
	const id = `ln${Math.round(x)}${Math.round(y)}`;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<defs>
				<radialGradient id={`${id}g`} cx="0.5" cy="0.62" r="0.6">
					<stop offset="0" stopColor="#FFF2C2" stopOpacity={lit} />
					<stop offset="0.35" stopColor="#F7B54A" stopOpacity={0.85 * lit} />
					<stop offset="1" stopColor="#5A3A14" stopOpacity={0.25 + 0.4 * lit} />
				</radialGradient>
				<radialGradient id={`${id}h`}>
					<stop offset="0" stopColor="#FFD27A" stopOpacity={0.45 * lit} />
					<stop offset="1" stopColor="#FFB040" stopOpacity={0} />
				</radialGradient>
			</defs>
			<circle cx={0} cy={130} r={150} fill={`url(#${id}h)`} />
			<path d="M-34 30 Q0 -14 34 30" fill="none" stroke={frameC} strokeWidth={7} />
			<rect x={-30} y={28} width={60} height={16} rx={4} fill={frameC} />
			<path d="M-40 44 L40 44 L34 60 L-34 60 Z" fill={frameC} />
			<ellipse cx={0} cy={128} rx={48} ry={70} fill={`url(#${id}g)`} stroke={frameC} strokeWidth={5} />
			{lit > 0.02 ? (
				<g transform={`translate(0 150) scale(${fl * lit} ${fl * (0.6 + 0.4 * lit)})`}>
					<path d="M0 -52 C14 -30 20 -12 14 4 C9 16 -9 16 -14 4 C-20 -12 -14 -30 0 -52 Z" fill="#FFB43C" />
					<path d="M0 -34 C8 -20 10 -8 7 2 C4 9 -4 9 -7 2 C-10 -8 -8 -20 0 -34 Z" fill="#FFF3C8" />
				</g>
			) : null}
			<line x1={-46} y1={70} x2={-46} y2={190} stroke={frameC} strokeWidth={6} />
			<line x1={46} y1={70} x2={46} y2={190} stroke={frameC} strokeWidth={6} />
			{shutter > 0 ? (
				<g>
					<rect x={-54} y={58} width={108} height={140 * shutter} rx={6} fill="#2B2F37" stroke="#4A505B" strokeWidth={4} />
					{[0, 1, 2, 3, 4, 5].map((i) => (i * 24 < 140 * shutter - 10 ? <line key={i} x1={-46} y1={70 + i * 24} x2={46} y2={70 + i * 24} stroke="#1A1D23" strokeWidth={6} /> : null))}
				</g>
			) : null}
			<rect x={-54} y={192} width={108} height={46} rx={8} fill={frameC} />
			<rect x={-48} y={198 + 34 * (1 - oil)} width={96} height={34 * oil} rx={4} fill={C.gold} opacity={0.95} />
			<rect x={-58} y={232} width={116} height={10} rx={4} fill={frameC} />
		</g>
	);
};

// ---------- the Pale Ones ----------

/** Crawling skeletal creature; (x, y) = ground under the body centre; faces +x; about 420·s long. */
export const Pale: React.FC<{x: number; y: number; s?: number; t?: number; flip?: boolean; rot?: number; color?: string; opacity?: number; rear?: boolean}> = ({x, y, s = 1, t = 0, flip, rot = 0, color = C.pale, opacity = 1, rear}) => {
	const ph = (t / 30) * Math.PI * 2 * 1.3;
	const by = -150 + Math.sin(ph * 2) * 4;
	const sw = (o: number) => Math.sin(ph + o) * 16;
	const lift = (o: number) => Math.max(0, Math.sin(ph + o + 1.2)) * 18;
	// front limbs = arms (elbow back), rear = legs (knee forward)
	const limb = (hx: number, hy: number, front: boolean, o: number, k: string, dim = 1) => {
		const a1 = front ? 30 + sw(o) : -35 + sw(o);
		const el = off(hx, hy, a1, 105);
		const a2 = front ? -25 + sw(o) * 0.6 : 30 + sw(o) * 0.6;
		const ft = off(el[0], el[1], a2, 100 - lift(o));
		return (
			<g key={k} opacity={dim}>
				<line x1={hx} y1={hy} x2={el[0]} y2={el[1]} stroke={color} strokeWidth={14} strokeLinecap="round" />
				<line x1={el[0]} y1={el[1]} x2={ft[0]} y2={ft[1]} stroke={color} strokeWidth={10} strokeLinecap="round" />
				<circle cx={el[0]} cy={el[1]} r={9} fill={color} />
				<path d={`M${ft[0]} ${ft[1]} l26 4 M${ft[0]} ${ft[1]} l22 -8 M${ft[0]} ${ft[1]} l14 12`} stroke={color} strokeWidth={6} strokeLinecap="round" />
			</g>
		);
	};
	const ribs = [0, 1, 2, 3, 4, 5, 6];
	const sp = (u: number) => [-150 + u * 290, by - Math.sin(u * Math.PI) * 26] as [number, number];
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
			{limb(100, by + 4, true, Math.PI, 'fa', 0.7)}
			{limb(-130, by + 4, false, 0, 'ra', 0.7)}
			{/* tail */}
			<path d={`M-150 ${by} q-60 0 -90 46`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" />
			{/* rib cage: curved ribs hanging from the spine */}
			<g stroke={color} strokeWidth={10} fill="none" strokeLinecap="round">
				{ribs.map((i) => {
					const [rx, ry] = sp(0.22 + i * 0.09);
					const h = 58 - Math.abs(i - 2.5) * 7;
					return <path key={i} d={`M${rx} ${ry} q-34 ${h * 0.5} -10 ${h}`} />;
				})}
			</g>
			<path d={`M${sp(0.2)[0]} ${by + 46} Q${sp(0.5)[0]} ${by + 66} ${sp(0.85)[0]} ${by + 30}`} stroke={C.paleDark} strokeWidth={6} fill="none" opacity={0.7} />
			{/* spine */}
			<path d={`M-150 ${by} Q-5 ${by - 52} 140 ${by - 6}`} stroke={color} strokeWidth={18} fill="none" strokeLinecap="round" />
			<ellipse cx={-130} cy={by + 6} rx={36} ry={24} fill={color} />
			{/* neck + skull */}
			<path d={`M136 ${by - 6} Q168 ${by - 30} 186 ${by - 26}`} stroke={color} strokeWidth={13} fill="none" strokeLinecap="round" />
			<g transform={`translate(214 ${by - 26}) rotate(${rear ? -28 : 12})`}>
				<path d="M-34 -6 C-30 -34 20 -36 40 -12 C50 0 44 16 30 18 L-20 20 C-34 18 -36 8 -34 -6 Z" fill={color} />
				<ellipse cx={10} cy={-8} rx={9} ry={7} fill="#2E3230" />
				<path d="M18 12 l4 9 M28 12 l3 8 M8 13 l3 9" stroke="#6E7672" strokeWidth={3} />
			</g>
			{limb(100, by + 8, true, 0, 'fb')}
			{limb(-130, by + 8, false, Math.PI, 'rb')}
		</g>
	);
};

/** A long white claw hand reaching from the right edge. */
export const Claw: React.FC<{x: number; y: number; s?: number; rot?: number; color?: string}> = ({x, y, s = 1, rot = 0, color = C.pale}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<line x1={0} y1={0} x2={260} y2={-40} stroke={color} strokeWidth={22} strokeLinecap="round" />
		<ellipse cx={0} cy={0} rx={38} ry={28} fill={color} />
		{[-50, -25, 0, 25, 50].map((a, i) => {
			const k = off(0, 0, 270 + a * 0.9, 70);
			const e = off(k[0], k[1], 270 + a * 1.2, 70);
			return <path key={i} d={`M0 0 L${k[0]} ${k[1]} L${e[0]} ${e[1]}`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
		})}
	</g>
);

// ---------- the cornucopia ----------

/** Golden horn; (x, y) = centre of its open mouth, mouth faces +x; about 560·s long. */
export const Horn: React.FC<{x: number; y: number; s?: number; cans?: number; glow?: number}> = ({x, y, s = 1, cans = 1, glow = 0}) => {
	const ribs = [];
	for (let i = 0; i < 15; i++) {
		const u = i / 15;
		const bx = -20 - u * 430;
		const h = 120 * (1 - u * 0.82);
		const cy = -u * u * 60;
		ribs.push(`M${bx} ${cy - h} Q${bx - 22} ${cy} ${bx} ${cy + h}`);
	}
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<defs>
				<linearGradient id="hornG" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#F7D068" />
					<stop offset="0.55" stopColor="#E0A92E" />
					<stop offset="1" stopColor="#9C6A16" />
				</linearGradient>
			</defs>
			{glow > 0 ? <ellipse cx={-150} cy={0} rx={420} ry={210} fill="#F5C04A" opacity={0.12 * glow} /> : null}
			<path d="M-10 -122 C-160 -118 -330 -100 -460 -84 C-520 -78 -560 -96 -560 -130 C-560 -158 -528 -164 -516 -140 C-508 -126 -530 -118 -536 -128 C-520 -60 -470 -40 -440 -36 C-300 -10 -150 60 -10 122 Z" fill="url(#hornG)" />
			<g stroke="#B07A1C" strokeWidth={5} fill="none" opacity={0.85}>
				{ribs.map((d, i) => (
					<path key={i} d={d} />
				))}
			</g>
			<ellipse cx={0} cy={0} rx={66} ry={124} fill="#E9B949" />
			<ellipse cx={4} cy={0} rx={52} ry={110} fill="#2A1E0E" />
			{cans > 0 ? (
				<g opacity={cans}>
					{[-60, -24, 12, 48].map((cy, r) =>
						[0, 1].map((c) => (
							<g key={`${r}${c}`} transform={`translate(${-12 + c * 26} ${cy})`}>
								<rect x={-10} y={-14} width={20} height={28} rx={3} fill="#8B8F96" />
								<rect x={-10} y={-3} width={20} height={6} fill={C.gold} />
							</g>
						)),
					)}
				</g>
			) : null}
			<ellipse cx={0} cy={0} rx={66} ry={124} fill="none" stroke="#FBE08A" strokeWidth={6} />
		</g>
	);
};

/** Oil can, bottom-centre (x, y); 100·s tall. */
export const Can: React.FC<{x: number; y: number; s?: number; rot?: number; empty?: boolean}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-40} y={-100} width={80} height={100} rx={8} fill="#8E939B" />
		<rect x={-40} y={-100} width={18} height={100} rx={6} fill="#A9AEB5" />
		<rect x={-40} y={-62} width={80} height={20} fill={C.gold} />
		<rect x={-14} y={-114} width={28} height={16} rx={3} fill="#6B6F76" />
		<rect x={-40} y={-100} width={80} height={100} rx={8} fill="none" stroke="#5E6269" strokeWidth={4} />
	</g>
);

// ---------- broadcast UI ----------

/** Countdown ring: shows m:ss of `secs`, arc = secs/60. */
export const Timer: React.FC<{x: number; y: number; r?: number; secs: number; color?: string; pop?: number; dim?: boolean}> = ({x, y, r = 70, secs, color = C.red, pop = 1, dim}) => {
	const s = Math.max(0, secs);
	const whole = Math.ceil(s - 1e-6);
	const txt = `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
	const frac = cl(s / 60);
	const circ = 2 * Math.PI * r;
	return (
		<g transform={`translate(${x} ${y}) scale(${pop})`} opacity={dim ? 0.55 : 1}>
			<circle r={r} fill="#0C0D11" stroke="#2A2D35" strokeWidth={r * 0.11} />
			<circle r={r} fill="none" stroke={color} strokeWidth={r * 0.11} strokeDasharray={`${circ * frac} ${circ}`} transform="rotate(-90)" strokeLinecap="round" />
			<text y={r * 0.25} textAnchor="middle" fontFamily={HEAD} fontSize={r * 0.72} fill="#F4F1EA">
				{txt}
			</text>
		</g>
	);
};

/** Pink-framed broadcast inset (children drawn in its own 0..w × 0..h space, clipped). */
export const Inset: React.FC<{x: number; y: number; w: number; h: number; pop?: number; id: string; children: React.ReactNode; bg?: string}> = ({x, y, w, h, pop = 1, id, children, bg = '#120C1A'}) => (
	<g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${pop}) translate(${-w / 2} ${-h / 2})`}>
		<defs>
			<clipPath id={id}>
				<rect width={w} height={h} rx={22} />
			</clipPath>
		</defs>
		<rect x={-10} y={-10} width={w + 20} height={h + 20} rx={30} fill="none" stroke={C.pink} strokeWidth={18} opacity={0.18} />
		<rect width={w} height={h} rx={22} fill={bg} />
		<g clipPath={`url(#${id})`}>{children}</g>
		<rect width={w} height={h} rx={22} fill="none" stroke={C.pink} strokeWidth={8} />
	</g>
);

/** Purple Capitol background with a crowd of silhouettes at the bottom. */
export const CapitolBg: React.FC<{frame?: number}> = ({frame = 0}) => {
	const r = rnd(41);
	const heads = [];
	for (let i = 0; i < 22; i++) heads.push({x: r() * VW, y: 1660 + r() * 140, s: 0.7 + r() * 0.5, ph: r() * 6});
	return (
		<g>
			<defs>
				<linearGradient id="capbg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#0E0B14" />
					<stop offset="0.6" stopColor="#25112F" />
					<stop offset="1" stopColor="#3A1546" />
				</linearGradient>
			</defs>
			<rect width={VW} height={VH} fill="url(#capbg)" />
			<g fill="#1A0B22" opacity={0.9}>
				{heads.map((h, i) => (
					<g key={i} transform={`translate(${h.x} ${h.y + Math.sin(frame * 0.12 + h.ph) * 3}) scale(${h.s})`}>
						<circle cy={-70} r={30} />
						<path d="M-55 0 Q-50 -45 0 -45 Q50 -45 55 0 Z" />
						<path d={`M-30 -95 q-20 -40 10 -60 M30 -95 q24 -30 -6 -56`} stroke="#1A0B22" strokeWidth={10} fill="none" />
					</g>
				))}
			</g>
		</g>
	);
};

/** Cavern seen wide: slate rock, back-wall tunnels, a beam from the roof onto the floor. */
export const Cavern: React.FC<{frame: number; beam?: number; floorY?: number; tunnels?: boolean; dust?: boolean}> = ({frame, beam = 1, floorY = 1120, tunnels = true, dust = true}) => {
	const r = rnd(12);
	const motes = [];
	for (let i = 0; i < 40; i++) motes.push({x: 400 + r() * 280, y: r() * 1100, sp: 0.3 + r() * 0.6, ph: r() * 1000});
	const cr = rnd(5);
	const cracks: string[] = [];
	for (let i = 0; i < 18; i++) {
		let x = cr() * VW;
		let y = cr() * floorY;
		let d = `M${x.toFixed(0)} ${y.toFixed(0)}`;
		for (let k = 0; k < 3; k++) {
			x += (cr() - 0.5) * 200;
			y += (cr() - 0.3) * 100;
			d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
		}
		cracks.push(d);
	}
	return (
		<g>
			<defs>
				<linearGradient id="cavbg" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#151922" />
					<stop offset="0.6" stopColor="#252C3A" />
					<stop offset="1" stopColor="#1A1F29" />
				</linearGradient>
				<linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#F2F6FF" stopOpacity={0.75 * beam} />
					<stop offset="1" stopColor="#B8C6DE" stopOpacity={0.12 * beam} />
				</linearGradient>
				<radialGradient id="floorG" cx="0.5" cy="0.5" r="0.5">
					<stop offset="0" stopColor="#AEB8CA" stopOpacity={0.9 * beam + 0.1} />
					<stop offset="0.7" stopColor="#6C7689" stopOpacity={0.6 * beam + 0.1} />
					<stop offset="1" stopColor="#2A3140" stopOpacity={0} />
				</radialGradient>
			</defs>
			<rect width={VW} height={VH} fill="url(#cavbg)" />
			<g stroke="#10131A" strokeWidth={5} fill="none" opacity={0.8}>
				{cracks.map((d, i) => (
					<path key={i} d={d} />
				))}
			</g>
			{/* roof */}
			<path d={`M0 0 L${VW} 0 L${VW} 160 Q900 230 700 150 Q600 120 560 60 L520 60 Q470 130 350 160 Q160 230 0 150 Z`} fill="#0D1016" />
			{tunnels ? (
				<g fill="#07080B">
					{[30, 190, 860, 1010].map((tx, i) => (
						<path key={i} d={`M${tx - 62} ${floorY - 70} L${tx - 62} ${floorY - 190} Q${tx} ${floorY - 290} ${tx + 62} ${floorY - 190} L${tx + 62} ${floorY - 70} Z`} />
					))}
				</g>
			) : null}
			<ellipse cx={540} cy={floorY} rx={620} ry={160} fill="#3A4252" />
			<ellipse cx={540} cy={floorY} rx={560} ry={140} fill="url(#floorG)" />
			<path d={`M505 40 L575 40 L${540 + 330} ${floorY + 20} L${540 - 330} ${floorY + 20} Z`} fill="url(#beamG)" />
			<ellipse cx={540} cy={46} rx={40} ry={10} fill="#F6F9FF" opacity={0.9 * beam} />
			{dust ? (
				<g fill="#FFFFFF">
					{motes.map((m, i) => {
						const yy = (m.y + frame * m.sp * 2) % 1100;
						const xx = m.x + Math.sin((frame + m.ph) * 0.03) * 20;
						const spread = (yy / 1100) * 280;
						return <circle key={i} cx={540 + (xx - 540) * (0.25 + spread / 280)} cy={yy + 50} r={2} opacity={0.5 * beam} />;
					})}
				</g>
			) : null}
		</g>
	);
};

/** Radial light burst: a hole in the roof seen from below. */
export const Burst: React.FC<{frame: number; close?: number}> = ({frame, close = 0}) => {
	const rays = [];
	const r = rnd(77);
	for (let i = 0; i < 44; i++) rays.push({a: (i / 44) * 360 + r() * 5, w: 2 + r() * 5, l: 700 + r() * 500, o: 0.25 + r() * 0.5});
	const rot = frame * 0.08;
	const disc = 150 * (1 - close);
	return (
		<g>
			<rect width={VW} height={VH} fill="#141A26" />
			<g transform={`translate(540 760) rotate(${rot})`}>
				{rays.map((y, i) => {
					const a1 = (y.a - y.w) * (Math.PI / 180);
					const a2 = (y.a + y.w) * (Math.PI / 180);
					return <path key={i} d={`M0 0 L${Math.cos(a1) * y.l} ${Math.sin(a1) * y.l} L${Math.cos(a2) * y.l} ${Math.sin(a2) * y.l} Z`} fill="#C9D6EE" opacity={y.o * (1 - close * 0.8)} />;
				})}
			</g>
			<g fill="#1C2433" opacity={0.85}>
				{rays.slice(0, 20).map((y, i) => (
					<path key={i} d={`M540 760 L${540 + Math.cos(y.a * 0.0174 + 0.12) * 1400} ${760 + Math.sin(y.a * 0.0174 + 0.12) * 1400} L${540 + Math.cos(y.a * 0.0174 + 0.2) * 1400} ${760 + Math.sin(y.a * 0.0174 + 0.2) * 1400} Z`} />
				))}
			</g>
			<circle cx={540} cy={760} r={disc + 60} fill="#E4ECFA" opacity={0.25 * (1 - close)} />
			<circle cx={540} cy={760} r={Math.max(0, disc)} fill="#FFFFFF" />
			{close > 0 ? <circle cx={540} cy={760} r={150} fill="none" stroke="#3A4558" strokeWidth={30} /> : null}
		</g>
	);
};
