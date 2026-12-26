/**
 * Case File 004's own world: 1941 Navy paperwork on warm paper, battleship
 * grey and signal-flag colours, archive prints that slap onto the board, a
 * wall clock for the morning's timeline, and ten signal pennants that become
 * the Reality Score meter. Red is kept for the house stamp only.
 */
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, lerp} from '../../docs-kit/kit';
import type {CaseTheme} from '../../docs-kit/series';
import {HOUSE_RED} from '../../docs-kit/series';
import {TV} from '../../docs-kit/tv';
import LEN from '../../public/case004/film/durations.json';
import HAVE from '../../public/case004/img/manifest.json';
import {PaperFinish, Piece, useBoil, useTwos, V} from '../../docs-kit/vox';

export {Sfx, sec} from '../case001/parts';

export const NAVY = '#2F5F8F';
export const FIRE = '#D9822B';
export const STEEL = '#6F7C88';
export const NIGHT = '#0C1219';
export const SIGNAL_Y = '#E6B530';

export const T: CaseTheme = {no: 4, title: 'PEARL HARBOR', accent: NAVY, accent2: FIRE, dir: 'case004', paper: '#E9E4D6', stamp: HOUSE_RED};

export const I = (n: string) => `case004/img/${n}.jpg`;
/** Is this archive photo downloaded yet? (public/case004/img/manifest.json) */
export const has = (src: string) => (HAVE as string[]).includes(src.split('/').pop()!);
export const F = (n: string) => `case004/film/${n}.mp4`;

/** The paper board every collage scene sits on, with a slow camera that never stops. */
export const Board: React.FC<{children?: React.ReactNode; dark?: boolean; tone?: string; d?: number; still?: boolean}> = ({children, dark, tone, d = 300, still}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [0, Math.max(1, d)], [0, 1], clamp);
	const s = still ? 1 : 1.0 + 0.035 * Easing.inOut(Easing.sin)(p);
	const x = still ? 0 : -14 * p;
	return (
		<AbsoluteFill style={{background: dark ? NIGHT : tone ?? T.paper, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${s}) translateX(${x}px)`, transformOrigin: '50% 45%'}}>{children}</AbsoluteFill>
			{!dark && <PaperFinish />}
		</AbsoluteFill>
	);
};

/** A clip from the 2001 film's trailer, silent, on the series TV. */
export const Clip: React.FC<{n: string; x?: number; y?: number; w?: number; rot?: number; on?: number; rate?: number; from?: number; mono?: boolean}> = ({n, x = 1340, y = 520, w = 820, rot = 1.5, on = 2, rate = 0.6, from = 0, mono}) => (
	<TV src={F(n)} x={x} y={y} w={w} rot={rot} on={on} grade={mono ? 'mono' : 'colour'} rate={rate} startFrom={from} tint={mono ? undefined : NAVY} len={(LEN as Record<string, number>)[n]} />
);

/** Small typed credit. */
export const Credit: React.FC<{text: string; x: number; y: number; at?: number; id: string; dark?: boolean}> = ({text, x, y, at = 6, id, dark}) => (
	<Piece id={id} x={x} y={y} rot={-0.6} at={at}>
		<div style={{fontFamily: 'Elite', fontSize: 19, letterSpacing: 2, color: dark ? '#d5dde6' : '#4a4740', background: dark ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.55)', padding: '3px 10px'}}>{text.toUpperCase()}</div>
	</Piece>
);

/** An archive print: white border, typed caption strip, slaps onto the board and keeps a tiny float. */
export const Print: React.FC<{src: string; x: number; y: number; w: number; h: number; at: number; id: string; rot?: number; cap?: string; pos?: string; end?: number; fallback?: React.ReactNode}> = ({src, x, y, w, h, at, id, rot = 0, cap, pos = '50% 50%', end, fallback}) => {
	const frame = useCurrentFrame();
	const fl = Math.sin((frame + x) / 40) * 0.5;
	const zoom = interpolate(frame, [at, at + 240], [1.0, 1.08], clamp);
	return (
		<Piece id={id} x={x} y={y} rot={rot + fl} at={at} end={end}>
			<div style={{width: w, background: '#F7F4EC', padding: 12, paddingBottom: cap ? 46 : 12, boxShadow: '8px 12px 22px rgba(20,22,28,.38)'}}>
				<div style={{width: w - 24, height: h, overflow: 'hidden', background: '#222'}}>
					{has(src) ? (
						<Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: 'grayscale(1) contrast(1.12) brightness(1.02)', transform: `scale(${zoom})`}} />
					) : (
						<div style={{width: '100%', height: '100%', background: '#d9d3c2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{fallback}</div>
					)}
				</div>
				{cap && <div style={{fontFamily: 'Elite', fontSize: 19, letterSpacing: 2, color: '#3d3a35', marginTop: 10, whiteSpace: 'nowrap', overflow: 'hidden'}}>{cap.toUpperCase()}</div>}
			</div>
		</Piece>
	);
};

/** An archive photo, full frame, with a slow push and a cold steel grade. */
export const Plate: React.FC<{src: string; d: number; from?: number; to?: number; pos?: string; dark?: number; ox?: [number, number]; oy?: [number, number]; color?: boolean}> = ({src, d, from = 1.04, to = 1.16, pos = '50% 50%', dark = 0.1, ox = [0, 0], oy = [0, 0], color}) => {
	const frame = useCurrentFrame();
	const e = interpolate(frame, [0, d], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<Img
				src={staticFile(src)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					objectPosition: pos,
					filter: color ? 'saturate(.85) contrast(1.06)' : 'grayscale(1) contrast(1.14) brightness(.96)',
					transform: `scale(${from + (to - from) * e}) translate(${ox[0] + (ox[1] - ox[0]) * e}px, ${oy[0] + (oy[1] - oy[0]) * e}px)`,
				}}
			/>
			{!color && <AbsoluteFill style={{background: NAVY, mixBlendMode: 'soft-light', opacity: 0.4}} />}
			<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,${dark}) 45%, rgba(0,0,0,${0.55 + dark}) 100%)`}} />
		</AbsoluteFill>
	);
};

/** A white typed label with a dark backing, for use over photos. */
export const Caption: React.FC<{text: string; x: number; y: number; at: number; id: string; size?: number}> = ({text, x, y, at, id, size = 26}) => (
	<Piece id={id} x={x} y={y} rot={-1} at={at}>
		<div style={{fontFamily: 'Elite', fontSize: size, letterSpacing: size * 0.15, color: '#F3EEE3', background: 'rgba(12,18,25,.8)', padding: '6px 14px', whiteSpace: 'nowrap'}}>{text.toUpperCase()}</div>
	</Piece>
);

/** A big number that counts up. */
export const CountUp: React.FC<{to: number; at: number; dur?: number; x: number; y: number; size?: number; color?: string; suffix?: string; comma?: boolean; id: string}> = ({to, at, dur = 30, x, y, size = 200, color = V.ink, suffix = '', comma = true, id}) => {
	const frame = useCurrentFrame();
	const boil = useBoil(id);
	if (frame < at) return null;
	const v = Math.round(interpolate(frame, [at, at + dur], [0, to], {...clamp, easing: Easing.out(Easing.cubic)}));
	const s = interpolate(frame, [at, at + 5, at + 10], [1.25, 0.97, 1], clamp);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `${boil} scale(${s})`, transformOrigin: '0% 50%', fontFamily: 'Anton', fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap'}}>
			{comma ? v.toLocaleString('en-US') : v}
			{suffix}
		</div>
	);
};

/**
 * A 1941 Navy message form (the case's signature document): header, routing
 * boxes, and a message typed in capitals.
 */
export const Dispatch: React.FC<{id: string; x: number; y: number; at: number; w?: number; rot?: number; head?: string; from?: string; time?: string; text: string; cps?: number; size?: number; end?: number}> = ({
	id,
	x,
	y,
	at,
	w = 860,
	rot = -1.5,
	head = 'NAVAL MESSAGE',
	from = '',
	time = '',
	text,
	cps = 1.6,
	size = 40,
	end,
}) => {
	const f2 = useTwos();
	const n = Math.max(0, Math.floor((f2 - at - 6) * cps));
	return (
		<Piece id={id} x={x} y={y} rot={rot} at={at} end={end}>
			<div style={{width: w, background: '#F4EFDD', boxShadow: '8px 12px 22px rgba(20,22,28,.32)', fontFamily: 'Elite', color: V.ink}}>
				<div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '3px solid #2a2a2a', padding: '14px 24px', fontSize: 24, letterSpacing: 4}}>
					<span>{head}</span>
					<span style={{color: NAVY}}>U.S. NAVY · 1941</span>
				</div>
				<div style={{display: 'flex', fontSize: 18, letterSpacing: 2, borderBottom: '1px solid #8c877a'}}>
					<div style={{flex: 2, padding: '8px 24px', borderRight: '1px solid #8c877a'}}>FROM: {from}</div>
					<div style={{flex: 1, padding: '8px 24px'}}>TIME: {time}</div>
				</div>
				<div style={{padding: '26px 28px 30px', fontSize: size, lineHeight: 1.3, letterSpacing: 1.5, minHeight: size * 2.6}}>
					{text.slice(0, n)}
					<span style={{opacity: 0}}>{text.slice(n)}</span>
				</div>
			</div>
		</Piece>
	);
};

/** A 1940s office wall clock; the hands sweep to `time` ("6:37") from `prev`. */
export const WallClock: React.FC<{x: number; y: number; size?: number; time: string; prev?: string; at: number; sweep?: number; id: string; label?: string}> = ({x, y, size = 380, time, prev, at, sweep = 24, id, label}) => {
	const frame = useCurrentFrame();
	const toMin = (s: string) => {
		const [h, m] = s.split(':').map(Number);
		return h * 60 + m;
	};
	const a = toMin(prev ?? time);
	const b = toMin(time);
	const m = interpolate(frame, [at, at + sweep], [a, b], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const minDeg = (m % 60) * 6;
	const hrDeg = ((m / 60) % 12) * 30;
	const r = size / 2;
	return (
		<Piece id={id} x={x} y={y} rot={0} at={Math.max(0, at - 10)}>
			<div style={{position: 'relative', width: size, height: size}}>
				<svg width={size} height={size} viewBox="-100 -100 200 200" style={{filter: 'drop-shadow(8px 12px 14px rgba(20,22,28,.35))'}}>
					<circle r={98} fill="#3b2a1c" />
					<circle r={90} fill="#F5F0E2" />
					{Array.from({length: 60}).map((_, i) => (
						<line key={i} x1={0} y1={-84} x2={0} y2={i % 5 ? -80 : -72} stroke="#1D1C20" strokeWidth={i % 5 ? 1 : 3} transform={`rotate(${i * 6})`} />
					))}
					{[12, 3, 6, 9].map((n, i) => (
						<text key={n} x={[0, 58, 0, -58][i]} y={[-52, 8, 66, 8][i]} textAnchor="middle" fontFamily="Bebas" fontSize={22} fill="#1D1C20">
							{n}
						</text>
					))}
					<line x1={0} y1={8} x2={0} y2={-44} stroke="#1D1C20" strokeWidth={6} strokeLinecap="round" transform={`rotate(${hrDeg})`} />
					<line x1={0} y1={10} x2={0} y2={-70} stroke="#1D1C20" strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${minDeg})`} />
					<circle r={5} fill={FIRE} />
				</svg>
				{label && (
					<div style={{position: 'absolute', left: 0, right: 0, top: size + 14, textAlign: 'center', fontFamily: 'Bebas', fontSize: size * 0.2, color: V.ink, letterSpacing: 4}}>{label}</div>
				)}
			</div>
		</Piece>
	);
};

// signal flag designs (simplified international code flags)
const FLAGS: ((w: number, h: number) => React.ReactNode)[] = [
	(w, h) => <rect width={w} height={h} fill={SIGNAL_Y} />,
	(w, h) => (
		<>
			<rect width={w} height={h} fill="#F5F0E2" />
			<rect x={w / 3} width={w / 3} height={h} fill={NAVY} />
		</>
	),
	(w, h) => (
		<>
			<rect width={w} height={h} fill={HOUSE_RED} />
			<rect x={w * 0.15} y={h * 0.15} width={w * 0.7} height={h * 0.7} fill="#F5F0E2" />
		</>
	),
	(w, h) => (
		<>
			<rect width={w} height={h} fill={NAVY} />
			<rect x={w * 0.3} y={h * 0.3} width={w * 0.4} height={h * 0.4} fill="#F5F0E2" />
		</>
	),
	(w, h) => (
		<>
			<rect width={w} height={h / 2} fill={SIGNAL_Y} />
			<rect y={h / 2} width={w} height={h / 2} fill={HOUSE_RED} />
		</>
	),
];

/**
 * Ten signal flags on a halyard: the Reality Score meter. The first `fill`
 * flags break out in colour one by one from `fillAt`; the rest stay furled grey.
 */
export const SignalFlags: React.FC<{x?: number; y?: number; fill: number; fillAt: number; step?: number; scale?: number}> = ({x = 960, y = 400, fill, fillAt, step = 9, scale = 1}) => {
	const frame = useCurrentFrame();
	const W = 120;
	const H = 92;
	const gap = 26;
	const total = 10 * W + 9 * gap;
	return (
		<div style={{position: 'absolute', left: x - (total * scale) / 2, top: y, width: total, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
			<div style={{position: 'absolute', left: -40, right: -40, top: -14, height: 4, background: '#B9B2A2'}} />
			{Array.from({length: 10}).map((_, i) => {
				const on = i < fill && frame >= fillAt + i * step;
				const p = on ? interpolate(frame, [fillAt + i * step, fillAt + i * step + 8], [0, 1], clamp) : 0;
				const wave = Math.sin((frame + i * 9) / 7) * (on ? 4 : 1.5);
				return (
					<div key={i} style={{position: 'absolute', left: i * (W + gap), top: 0}}>
						<div style={{width: 2, height: 14, background: '#B9B2A2', position: 'absolute', left: 4, top: -14}} />
						<svg width={W} height={H} style={{transform: `skewY(${wave * 0.6}deg) scaleY(${0.92 + 0.08 * p})`, transformOrigin: '0 0', filter: on ? `drop-shadow(0 0 ${18 * p}px rgba(230,181,48,.45))` : 'none'}}>
							<g opacity={0.25 + 0.75 * p}>{on ? FLAGS[i % FLAGS.length](W, H) : <rect width={W} height={H} fill="#3a4450" />}</g>
							{!on && <rect width={W} height={H} fill="#3a4450" />}
						</svg>
						<div style={{textAlign: 'center', fontFamily: 'Elite', fontSize: 20, color: on ? '#E9E4D6' : '#6d7783', marginTop: 8, width: W}}>{i + 1}</div>
					</div>
				);
			})}
		</div>
	);
};

/** Battleship Row as a top-down diagram: seven hulls moored along Ford Island. */
export const ROW: {name: string; out?: boolean; lost?: boolean}[] = [
	{name: 'CALIFORNIA'},
	{name: 'MARYLAND'},
	{name: 'OKLAHOMA', out: true, lost: true},
	{name: 'TENNESSEE'},
	{name: 'WEST VIRGINIA', out: true},
	{name: 'ARIZONA', lost: true},
	{name: 'NEVADA'},
];

export const RowDiagram: React.FC<{x: number; y: number; at: number; hitAt?: number; returnAt?: number; id: string; scale?: number}> = ({x, y, at, hitAt, returnAt, id, scale = 1}) => {
	const frame = useCurrentFrame();
	return (
		<Piece id={id} x={x} y={y} rot={-1} at={at}>
			<div style={{position: 'relative', width: 1500, height: 380, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 1500, height: 90, background: '#C9BFA4', borderRadius: '0 0 60px 60px', boxShadow: 'inset 0 -6px 0 rgba(0,0,0,.12)'}}>
					<div style={{position: 'absolute', left: 30, top: 24, fontFamily: 'Elite', fontSize: 26, letterSpacing: 6, color: '#5d5545'}}>FORD ISLAND</div>
				</div>
				{ROW.map((s, i) => {
					const inner = ['CALIFORNIA', 'MARYLAND', 'TENNESSEE', 'ARIZONA', 'NEVADA'].includes(s.name);
					const col = [0, 1, 1, 2, 2, 3, 4][i];
					const left = 40 + col * 290;
					const top = s.out ? 230 : 120;
					const hit = hitAt !== undefined && frame >= hitAt + i * 4;
					const ret = returnAt !== undefined && frame >= returnAt + i * 5;
					const appear = frame >= at + 4 + i * 3;
					const colr = ret ? (s.lost ? HOUSE_RED : NAVY) : hit ? FIRE : '#5b6672';
					return (
						<div key={s.name} style={{position: 'absolute', left, top, opacity: appear ? 1 : 0}}>
							<svg width={250} height={70}>
								<path d="M6 35 L40 8 L222 8 Q246 35 222 62 L40 62 Z" fill={colr} />
								<rect x={92} y={22} width={60} height={26} fill="rgba(0,0,0,.22)" />
							</svg>
							<div style={{fontFamily: 'Bebas', fontSize: 30, letterSpacing: 2, color: V.ink, marginTop: 2, lineHeight: 1}}>
								<span style={{textDecoration: ret && s.lost ? 'line-through' : 'none'}}>{s.name}</span>
								{ret && <div style={{fontFamily: 'Elite', fontSize: 18, letterSpacing: 2, color: s.lost ? HOUSE_RED : NAVY}}>{s.lost ? 'LOST' : 'BACK TO WAR'}</div>}
							</div>
							{!inner && null}
						</div>
					);
				})}
			</div>
		</Piece>
	);
};

export const fadeIn = (f: number, a: number, len = 8) => lerp(f, a, a + len, 0, 1);

/** Fallback drawing of a four-stack destroyer (the USS Ward's class), used until the photo arrives. */
export const DestroyerArt: React.FC = () => (
	<svg width="90%" viewBox="0 0 600 160">
		<path d="M10 110 L60 120 L540 120 L590 100 L560 96 L40 96 Z" fill="#4a5560" />
		<rect x={150} y={70} width={260} height={28} fill="#4a5560" />
		{[190, 240, 290, 340].map((x) => (
			<rect key={x} x={x} y={36} width={20} height={40} fill="#3a444e" />
		))}
		<rect x={120} y={50} width={6} height={50} fill="#3a444e" />
		<rect x={440} y={58} width={5} height={40} fill="#3a444e" />
		<path d="M0 124 Q150 136 300 124 T600 124 L600 160 L0 160 Z" fill="#9fb2bf" />
		<text x={300} y={150} textAnchor="middle" fontFamily="Elite" fontSize={16} fill="#2a3138">DD-139 · WICKES CLASS · DIAGRAM</text>
	</svg>
);

/** Fallback drawing of a B-25 bomber taking off, used until the photo arrives. */
export const BomberArt: React.FC = () => (
	<svg width="90%" viewBox="0 0 600 260">
		<g transform="rotate(-8 300 130)" fill="#4a5560">
			<rect x={140} y={118} width={320} height={26} rx={12} />
			<path d="M60 128 L560 128 L560 136 L60 136 Z" />
			<rect x={200} y={106} width={26} height={46} rx={6} />
			<rect x={370} y={106} width={26} height={46} rx={6} />
			<path d="M440 112 L470 80 L480 80 L470 118 Z" />
			<path d="M440 150 L470 182 L480 182 L470 146 Z" />
		</g>
		<rect x={0} y={220} width={600} height={40} fill="#b9b2a2" />
		<text x={300} y={248} textAnchor="middle" fontFamily="Elite" fontSize={16} fill="#2a3138">B-25 · DIAGRAM</text>
	</svg>
);
