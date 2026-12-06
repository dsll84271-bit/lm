import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {UI} from '../../../components/ui';
import {rand} from '../../../flat/kit';

// Ep18 props, all flat SVG in a 1920x1080 space: balloons (the sky-blue and
// gold one, the sackcloth one, the small hydrogen one), the basket with its
// passengers, fire, the palace, crowds, the paper mill, villagers, windmills
// and the rooftops of old Paris. No real person is ever drawn.

export const INK = UI.ink;
const GOLD = '#E3B341';
const GOLD_D = '#A87A1C';

export const SvgBox: React.FC<{children: React.ReactNode}> = ({children}) => (
	<AbsoluteFill>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			{children}
		</svg>
	</AbsoluteFill>
);

// ---------------------------------------------------------------- sky and land

export const Sky: React.FC<{top?: string; bottom?: string; children?: React.ReactNode}> = ({top = '#6FB4E8', bottom = '#DDF0FB', children}) => (
	<AbsoluteFill style={{background: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`}}>{children}</AbsoluteFill>
);

export const Clouds: React.FC<{frame: number; seed?: number; n?: number; speed?: number; y0?: number; y1?: number; scale?: number; opacity?: number}> = ({frame, seed = 1, n = 7, speed = 0.4, y0 = 80, y1 = 520, scale = 1, opacity = 0.9}) => (
	<g opacity={opacity}>
		{Array.from({length: n}, (_, i) => {
			const r = rand(seed * 100 + i);
			const w = (160 + rand(seed * 50 + i) * 220) * scale;
			const x = ((r * 2400 + frame * speed * (0.6 + rand(i + seed) * 0.8)) % 2400) - 240;
			const y = y0 + rand(seed * 70 + i) * (y1 - y0);
			return (
				<g key={i} transform={`translate(${x} ${y})`}>
					<ellipse cx={0} cy={0} rx={w * 0.5} ry={w * 0.16} fill="#fff" />
					<circle cx={-w * 0.18} cy={-w * 0.1} r={w * 0.16} fill="#fff" />
					<circle cx={w * 0.08} cy={-w * 0.16} r={w * 0.2} fill="#fff" />
					<circle cx={w * 0.28} cy={-w * 0.06} r={w * 0.12} fill="#fff" />
				</g>
			);
		})}
	</g>
);

/** Rolling green hills along the bottom, with a few trees. */
export const Hills: React.FC<{y?: number; seed?: number; tint?: number; trees?: number}> = ({y = 820, seed = 3, tint = 0, trees = 10}) => {
	const c1 = tint ? '#6E9E5A' : '#86B86C';
	const c2 = tint ? '#5C8A4B' : '#6FA35A';
	return (
		<g>
			<path d={`M 0 ${y} Q 300 ${y - 70} 640 ${y - 20} T 1280 ${y - 30} T 1920 ${y - 10} L 1920 1080 L 0 1080 Z`} fill={c1} />
			<path d={`M 0 ${y + 80} Q 420 ${y + 20} 900 ${y + 70} T 1920 ${y + 50} L 1920 1080 L 0 1080 Z`} fill={c2} />
			{Array.from({length: trees}, (_, i) => {
				const x = rand(seed * 30 + i) * 1920;
				const yy = y + 10 + rand(seed * 40 + i) * 60;
				const s = 0.7 + rand(seed * 20 + i) * 0.6;
				return (
					<g key={i} transform={`translate(${x} ${yy}) scale(${s})`}>
						<rect x={-6} y={-10} width={12} height={34} fill="#6A4A2A" />
						<circle cx={0} cy={-34} r={34} fill="#3F7A3A" stroke={INK} strokeWidth={4} />
					</g>
				);
			})}
		</g>
	);
};

// ---------------------------------------------------------------- balloons

export type BalloonKind = 'blue' | 'sack' | 'hydrogen' | 'royal';

/** A sun with rays, for the balloon's decoration. */
const Sun: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
	<g transform={`translate(${x} ${y})`}>
		{Array.from({length: 12}, (_, i) => (
			<path key={i} d={`M 0 ${-r * 1.15} L ${r * 0.18} ${-r * 1.6} L ${-r * 0.18} ${-r * 1.6} Z`} transform={`rotate(${i * 30})`} fill={GOLD} />
		))}
		<circle r={r} fill={GOLD} stroke={GOLD_D} strokeWidth={r * 0.12} />
		<circle cx={-r * 0.32} cy={-r * 0.15} r={r * 0.1} fill={GOLD_D} />
		<circle cx={r * 0.32} cy={-r * 0.15} r={r * 0.1} fill={GOLD_D} />
		<path d={`M ${-r * 0.35} ${r * 0.3} Q 0 ${r * 0.55} ${r * 0.35} ${r * 0.3}`} stroke={GOLD_D} strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
	</g>
);

/** Simple zodiac-like glyphs (just shapes, not text). */
const Glyph: React.FC<{x: number; y: number; s: number; i: number}> = ({x, y, s, i}) => {
	const d = [
		'M -10 -10 Q 0 10 10 -10 M 0 0 L 0 12', // aries-like
		'M -10 -6 A 10 10 0 1 0 10 -6 M -12 -12 Q 0 -4 12 -12', // taurus-like
		'M -8 -12 L -8 12 M 8 -12 L 8 12 M -12 -12 L 12 -12 M -12 12 L 12 12', // gemini-like
		'M -12 4 Q -6 -10 0 4 Q 6 18 12 4', // aquarius-like wave
		'M -10 -12 L 10 12 M 4 12 L 10 12 L 10 6', // sagittarius-like
		'M -12 0 A 6 6 0 1 1 0 0 A 6 6 0 1 0 12 0', // pisces-like
	][i % 6];
	return <path d={d} transform={`translate(${x} ${y}) scale(${s})`} stroke={GOLD} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
};

/**
 * A balloon. (x, y) is the bottom of the basket; h is the height of the
 * envelope. `inflate` 0..1 takes it from a heap on the ground to full.
 */
export const Balloon: React.FC<{
	x: number;
	y: number;
	h: number;
	frame: number;
	kind?: BalloonKind;
	inflate?: number;
	sway?: number;
	basket?: React.ReactNode;
	noBasket?: boolean;
	cool?: number;
	holes?: number;
	burner?: boolean;
	tether?: number;
}> = ({x, y, h, frame, kind = 'blue', inflate = 1, sway = 1, basket, noBasket = false, cool = 0, holes = 0, burner = false, tether}) => {
	const id = `bl${kind}${Math.round(x)}${Math.round(h)}`;
	const w = h * (kind === 'hydrogen' ? 1 : kind === 'sack' ? 0.95 : 0.8);
	const ropes = noBasket ? 0 : h * 0.22;
	const bh = noBasket ? 0 : h * 0.1;
	const neckY = -bh - ropes; // relative to (x, y)
	const top = neckY - h;
	const nw = kind === 'hydrogen' ? w * 0.12 : w * 0.2;
	const rot = Math.sin(frame * 0.05) * 1.6 * sway;
	const sag = 1 - inflate;
	// the envelope shape
	const env =
		kind === 'hydrogen' || kind === 'sack'
			? `M ${-nw} ${neckY} C ${-w * 0.62} ${neckY - h * 0.12} ${-w * 0.58} ${top} 0 ${top} C ${w * 0.58} ${top} ${w * 0.62} ${neckY - h * 0.12} ${nw} ${neckY} Z`
			: `M ${-nw} ${neckY} C ${-w * 0.58} ${neckY - h * 0.28} ${-w * 0.6} ${top + h * 0.02} 0 ${top} C ${w * 0.6} ${top + h * 0.02} ${w * 0.58} ${neckY - h * 0.28} ${nw} ${neckY} Z`;
	const base = kind === 'blue' || kind === 'royal' ? '#3E86D6' : kind === 'sack' ? '#CDB48A' : '#E2C04A';
	const light = kind === 'blue' || kind === 'royal' ? '#6FB0F2' : kind === 'sack' ? '#E6D3AE' : '#F4DD7A';
	const dark = kind === 'blue' || kind === 'royal' ? '#245A9E' : kind === 'sack' ? '#9C845C' : '#B8932A';
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot} 0 ${neckY})`}>
			<defs>
				<clipPath id={`${id}c`}>
					<path d={env} />
				</clipPath>
				<radialGradient id={`${id}g`} cx="35%" cy="30%" r="80%">
					<stop offset="0%" stopColor={light} />
					<stop offset="60%" stopColor={base} />
					<stop offset="100%" stopColor={dark} />
				</radialGradient>
			</defs>
			{tether !== undefined ? <path d={`M 0 0 L 0 ${tether}`} stroke="#7A5A30" strokeWidth={5} /> : null}
			<g transform={`translate(0 ${neckY}) scale(${1 + sag * 0.35} ${Math.max(0.08, inflate)}) translate(0 ${-neckY})`}>
				<path d={env} fill={`url(#${id}g)`} stroke={INK} strokeWidth={h * 0.012} />
				<g clipPath={`url(#${id}c)`}>
					{kind === 'blue' || kind === 'royal' ? (
						<g>
							{/* gold bands */}
							{[0.18, 0.46, 0.72].map((f, i) => (
								<rect key={i} x={-w} y={top + h * f} width={w * 2} height={h * 0.035} fill={GOLD} />
							))}
							{/* zodiac row */}
							{Array.from({length: 6}, (_, i) => (
								<Glyph key={i} x={-w * 0.42 + i * w * 0.17} y={top + h * 0.32} s={h / 260} i={i} />
							))}
							{/* suns */}
							{[-0.24, 0, 0.24].map((f, i) => (
								<Sun key={i} x={w * f} y={top + h * 0.59} r={h * (i === 1 ? 0.055 : 0.042)} />
							))}
							{/* swags */}
							{Array.from({length: 6}, (_, i) => (
								<path key={i} d={`M ${-w * 0.5 + i * w * 0.2} ${top + h * 0.755} q ${w * 0.1} ${h * 0.08} ${w * 0.2} 0`} stroke={GOLD} strokeWidth={h * 0.012} fill="none" />
							))}
							{kind === 'royal'
								? Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-w * 0.45 + i * w * 0.15} ${top + h * 0.1} l 6 -10 l 6 10 l -6 12 Z`} transform={`scale(${h / 500})`} fill={GOLD} />)
								: null}
						</g>
					) : kind === 'sack' ? (
						<g>
							{/* paper patches and seams with buttons */}
							{Array.from({length: 14}, (_, i) => (
								<rect key={i} x={-w * 0.5 + rand(i + 3) * w * 0.9} y={top + rand(i + 9) * h * 0.85} width={w * 0.12} height={h * 0.08} fill="#F1E6CC" opacity={0.55} transform={`rotate(${(rand(i) - 0.5) * 30})`} />
							))}
							{[-0.3, 0, 0.3].map((f, i) => (
								<g key={i}>
									<path d={`M ${w * f * 0.4} ${top} Q ${w * f * 1.6} ${top + h * 0.5} ${w * f * 0.5} ${neckY}`} stroke="#7E6640" strokeWidth={h * 0.008} fill="none" />
									{Array.from({length: 9}, (_, k) => {
										const t = (k + 0.5) / 9;
										const bx = (1 - t) * (1 - t) * w * f * 0.4 + 2 * (1 - t) * t * w * f * 1.6 + t * t * w * f * 0.5;
										const by = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * (top + h * 0.5) + t * t * neckY;
										return <circle key={k} cx={bx} cy={by} r={h * 0.008} fill="#4A3820" />;
									})}
								</g>
							))}
							{/* the rope net */}
							{Array.from({length: 9}, (_, i) => (
								<path key={i} d={`M ${-w} ${top + h * (i + 1) * 0.1} L ${w} ${top + h * (i + 1) * 0.1}`} stroke="#6E5A3A" strokeWidth={h * 0.004} opacity={0.6} />
							))}
						</g>
					) : (
						<g>
							{Array.from({length: 8}, (_, i) => (
								<path key={i} d={`M ${-w + i * w * 0.28} ${top} L ${-w + i * w * 0.28 + w * 0.1} ${neckY}`} stroke="#C0302A" strokeWidth={w * 0.07} opacity={0.75} />
							))}
							{Array.from({length: 7}, (_, i) => (
								<path key={i} d={`M ${-w} ${top + h * (i + 1) * 0.12} L ${w} ${top + h * (i + 1) * 0.12}`} stroke={INK} strokeWidth={h * 0.004} opacity={0.4} />
							))}
						</g>
					)}
					{/* shading */}
					<path d={`M ${w * 0.18} ${top} C ${w * 0.6} ${top + h * 0.1} ${w * 0.6} ${neckY - h * 0.3} ${nw} ${neckY} L ${w} ${neckY} L ${w} ${top} Z`} fill="#000" opacity={0.12} />
					<ellipse cx={-w * 0.22} cy={top + h * 0.2} rx={w * 0.08} ry={h * 0.12} fill="#fff" opacity={0.25} />
					{cool > 0 ? <rect x={-w} y={top} width={w * 2} height={h * 1.2} fill="#5A6A80" opacity={cool * 0.25} /> : null}
					{holes > 0
						? Array.from({length: 5}, (_, i) => (
								<g key={i} opacity={Math.min(1, holes * 5 - i)}>
									<circle cx={-w * 0.3 + i * w * 0.15} cy={neckY - h * (0.1 + rand(i + 40) * 0.12)} r={h * 0.02} fill="#2A160A" />
									<circle cx={-w * 0.3 + i * w * 0.15} cy={neckY - h * (0.1 + rand(i + 40) * 0.12)} r={h * 0.028} fill="none" stroke="#FF8A2A" strokeWidth={h * 0.006} />
								</g>
							))
						: null}
				</g>
			</g>
			{/* the neck / gallery */}
			{kind === 'blue' || kind === 'royal' ? (
				<g>
					<path d={`M ${-nw * 1.1} ${neckY} Q 0 ${neckY + h * 0.05} ${nw * 1.1} ${neckY} L ${nw * 0.9} ${neckY + h * 0.04} Q 0 ${neckY + h * 0.08} ${-nw * 0.9} ${neckY + h * 0.04} Z`} fill="#B0303A" stroke={INK} strokeWidth={h * 0.006} />
				</g>
			) : null}
			{burner ? <Fire x={0} y={neckY + h * 0.07} s={h / 900} frame={frame} /> : null}
			{noBasket ? null : (
				<g>
					{/* ropes */}
					{[-1, -0.35, 0.35, 1].map((f, i) => (
						<path key={i} d={`M ${f * nw * 0.9} ${neckY + h * 0.03} L ${f * h * 0.12} ${-bh}`} stroke="#6E5A3A" strokeWidth={h * 0.004} />
					))}
					{basket}
					<Basket x={0} y={0} w={h * 0.3} h={bh} />
				</g>
			)}
		</g>
	);
};

/** A wicker basket; (x, y) is its bottom centre. */
export const Basket: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w * 0.44} 0 L ${-w * 0.44} 0 Z`} fill="#C9954E" stroke={INK} strokeWidth={Math.max(2, w * 0.02)} strokeLinejoin="round" />
		{Array.from({length: 4}, (_, i) => (
			<path key={i} d={`M ${-w * 0.48} ${-h + (i + 1) * h * 0.2} L ${w * 0.48} ${-h + (i + 1) * h * 0.2}`} stroke="#8E6430" strokeWidth={Math.max(1.5, w * 0.012)} />
		))}
		{Array.from({length: 9}, (_, i) => (
			<path key={i} d={`M ${-w * 0.45 + i * w * 0.11} ${-h} L ${-w * 0.4 + i * w * 0.1} 0`} stroke="#A9783A" strokeWidth={Math.max(1, w * 0.008)} />
		))}
		<rect x={-w * 0.54} y={-h - w * 0.03} width={w * 1.08} height={w * 0.06} rx={w * 0.03} fill="#B07E3E" stroke={INK} strokeWidth={Math.max(2, w * 0.016)} />
	</g>
);

// ---------------------------------------------------------------- fire and smoke

export const Fire: React.FC<{x: number; y: number; s?: number; frame: number; smoke?: number}> = ({x, y, s = 1, frame, smoke = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{smoke > 0
			? Array.from({length: 8}, (_, i) => {
					const t = ((frame * 0.012 + i / 8) % 1);
					return <circle key={`s${i}`} cx={Math.sin(i * 2 + frame * 0.03) * 30 * t} cy={-80 - t * 520} r={30 + t * 90} fill="#6A6470" opacity={smoke * 0.5 * (1 - t)} />;
				})
			: null}
		{[
			[0, 1, '#FF5A1A', 1],
			[0, 0.72, '#FFA62A', 0.95],
			[0, 0.42, '#FFE27A', 1],
		].map(([dx, k, c, o], i) => {
			const f = 1 + Math.sin(frame * 0.5 + i * 2) * 0.08;
			const kk = (k as number) * f;
			return (
				<path
					key={i}
					d={`M ${-60 * kk} 0 C ${-70 * kk} ${-60 * kk} ${-20 * kk} ${-90 * kk} ${Math.sin(frame * 0.3 + i) * 10} ${-180 * kk} C ${30 * kk} ${-100 * kk} ${70 * kk} ${-60 * kk} ${60 * kk} 0 Z`}
					fill={c as string}
					opacity={o as number}
					transform={`translate(${dx} 0)`}
				/>
			);
		})}
		<path d="M -80 6 L 80 6 L 70 22 L -70 22 Z" fill="#5A3A22" stroke={INK} strokeWidth={4} />
	</g>
);

// ---------------------------------------------------------------- animals

export const Sheep: React.FC<{x: number; y: number; s?: number; frame: number; flip?: boolean; look?: number; bob?: number}> = ({x, y, s = 1, frame, flip = false, look = 0, bob = 1}) => {
	const b = Math.sin(frame * 0.12 + x) * 4 * bob;
	return (
		<g transform={`translate(${x} ${y + b}) scale(${flip ? -s : s} ${s})`}>
			{/* legs */}
			{[-50, -20, 25, 55].map((lx, i) => (
				<rect key={i} x={lx - 7} y={-40} width={14} height={40} rx={6} fill="#2E2A36" />
			))}
			{/* wool */}
			{[
				[-60, -70, 34],
				[-25, -88, 40],
				[15, -88, 40],
				[50, -72, 34],
				[-40, -50, 32],
				[0, -48, 36],
				[38, -50, 32],
			].map(([cx, cy, r], i) => (
				<circle key={i} cx={cx} cy={cy} r={r + 6} fill={INK} />
			))}
			{[
				[-60, -70, 34],
				[-25, -88, 40],
				[15, -88, 40],
				[50, -72, 34],
				[-40, -50, 32],
				[0, -48, 36],
				[38, -50, 32],
			].map(([cx, cy, r], i) => (
				<circle key={i} cx={cx} cy={cy} r={r} fill="#F6F2EA" />
			))}
			{/* head */}
			<g transform={`translate(88 -84) rotate(${look * 12})`}>
				<ellipse cx={0} cy={0} rx={30} ry={38} fill="#2E2A36" stroke={INK} strokeWidth={5} />
				<ellipse cx={-26} cy={-18} rx={16} ry={8} fill="#2E2A36" stroke={INK} strokeWidth={4} transform="rotate(-25 -26 -18)" />
				<circle cx={10} cy={-8} r={7} fill="#fff" />
				<circle cx={12} cy={-8} r={3.5} fill={INK} />
				<circle cx={-4} cy={-34} r={14} fill="#F6F2EA" />
			</g>
		</g>
	);
};

export const Duck: React.FC<{x: number; y: number; s?: number; frame: number; flip?: boolean; quack?: number}> = ({x, y, s = 1, frame, flip = false, quack = 0}) => {
	const b = Math.sin(frame * 0.15 + x * 0.7) * 3;
	const open = quack > 0 ? Math.abs(Math.sin(frame * 0.9)) * 10 * quack : 0;
	return (
		<g transform={`translate(${x} ${y + b}) scale(${flip ? -s : s} ${s})`}>
			<path d="M -20 0 L -14 0 M 14 0 L 20 0" stroke="#F2902A" strokeWidth={8} strokeLinecap="round" />
			<path d="M -70 -50 Q -80 -10 -30 -6 L 40 -6 Q 70 -10 64 -46 Q 40 -36 10 -44 Q -30 -56 -70 -50 Z" fill="#FAFAF5" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
			<path d="M -40 -40 Q -10 -60 26 -36" stroke="#D8D8D0" strokeWidth={6} fill="none" />
			<path d="M -80 -60 L -70 -50 L -86 -44 Z" fill="#FAFAF5" stroke={INK} strokeWidth={4} />
			<circle cx={50} cy={-80} r={30} fill="#FAFAF5" stroke={INK} strokeWidth={6} />
			<path d={`M 74 ${-82 - open * 0.3} L 112 ${-80 - open * 0.2} Q 112 -72 76 -74 Z`} fill="#F2902A" stroke={INK} strokeWidth={4} />
			<path d={`M 74 -72 L 106 ${-68 + open} Q 100 ${-62 + open} 76 -66 Z`} fill="#E07A1A" stroke={INK} strokeWidth={4} />
			<circle cx={60} cy={-88} r={5} fill={INK} />
		</g>
	);
};

export const Rooster: React.FC<{x: number; y: number; s?: number; frame: number; flip?: boolean; stare?: boolean}> = ({x, y, s = 1, frame, flip = false, stare = false}) => {
	const b = Math.sin(frame * 0.18 + x * 0.3) * 3;
	return (
		<g transform={`translate(${x} ${y + b}) scale(${flip ? -s : s} ${s})`}>
			<path d="M -10 0 L -10 -36 M 12 0 L 12 -36 M -10 0 L -22 4 M 12 0 L 0 4" stroke="#E8A02A" strokeWidth={7} strokeLinecap="round" />
			{/* tail */}
			{['#1F5A3A', '#2E7A4A', '#B0402A'].map((c, i) => (
				<path key={i} d={`M -40 -70 Q ${-110 - i * 10} ${-150 + i * 20} ${-70 - i * 20} ${-60 + i * 6}`} stroke={c} strokeWidth={18 - i * 3} fill="none" strokeLinecap="round" />
			))}
			<ellipse cx={0} cy={-64} rx={50} ry={36} fill="#C8522A" stroke={INK} strokeWidth={6} />
			<path d="M -20 -70 Q 0 -52 26 -64" stroke="#8E3218" strokeWidth={6} fill="none" />
			<path d="M 26 -86 Q 34 -128 46 -136 Q 60 -124 56 -90 Z" fill="#E87A2A" stroke={INK} strokeWidth={6} />
			<circle cx={52} cy={-136} r={24} fill="#E87A2A" stroke={INK} strokeWidth={6} />
			{/* comb */}
			<path d="M 34 -156 q 6 -18 14 -4 q 6 -18 14 -2 q 8 -14 12 4 Q 56 -146 34 -156 Z" fill="#E0242A" stroke={INK} strokeWidth={4} />
			<path d="M 72 -138 L 92 -132 L 72 -126 Z" fill="#F2C02A" stroke={INK} strokeWidth={4} />
			<path d="M 66 -122 q 4 14 -6 16 q -8 -4 -2 -14 Z" fill="#E0242A" stroke={INK} strokeWidth={3} />
			<circle cx={58} cy={-140} r={stare ? 8 : 5} fill="#fff" stroke={INK} strokeWidth={2} />
			<circle cx={stare ? 62 : 59} cy={-140} r={stare ? 4.5 : 3} fill={INK} />
		</g>
	);
};

// ---------------------------------------------------------------- people (never real ones)

/** A tiny crowd figure: head, body, arms; varied hats and colours. */
export const Mini: React.FC<{x: number; y: number; s?: number; seed: number; frame: number; cheer?: number; hatUp?: number}> = ({x, y, s = 1, seed, frame, cheer = 0, hatUp = 0}) => {
	const cols = ['#B0303A', '#2E5A9E', '#3E7A4A', '#7A4A9A', '#C9954E', '#3A3A48', '#D07A2A'];
	const c = cols[Math.floor(rand(seed) * cols.length)];
	const hop = cheer > 0 ? Math.max(0, Math.sin(frame * 0.4 + seed * 3)) * 10 * cheer : Math.sin(frame * 0.08 + seed) * 1.5;
	const arm = cheer > 0 ? -60 - Math.sin(frame * 0.4 + seed) * 20 : 20;
	const hat = rand(seed + 7);
	return (
		<g transform={`translate(${x} ${y - hop}) scale(${s})`}>
			<path d="M -9 0 L -4 -34 M 9 0 L 4 -34" stroke={INK} strokeWidth={6} strokeLinecap="round" />
			<path d="M -14 -30 L 0 -78 L 14 -30 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
			<path d={`M -6 -66 l ${Math.sin((arm * Math.PI) / 180) * -26} ${Math.cos((arm * Math.PI) / 180) * 26} M 6 -66 l ${Math.sin((arm * Math.PI) / 180) * 26} ${Math.cos((arm * Math.PI) / 180) * 26}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
			<circle cx={0} cy={-92} r={14} fill="#F4E6D6" stroke={INK} strokeWidth={4} />
			<g transform={`translate(0 ${-hatUp * 60})`}>
				{hat < 0.45 ? <path d="M -20 -100 Q 0 -122 20 -100 Q 0 -108 -20 -100 Z" fill="#2B2540" stroke={INK} strokeWidth={3} /> : hat < 0.7 ? <path d="M -14 -102 Q 0 -120 14 -102 Z" fill="#F2EEE4" stroke={INK} strokeWidth={3} /> : null}
			</g>
		</g>
	);
};

export const Crowd: React.FC<{x: number; y: number; w: number; rows?: number; per?: number; s?: number; frame: number; cheer?: number; hatUp?: number; seed?: number}> = ({x, y, w, rows = 3, per = 20, s = 1, frame, cheer = 0, hatUp = 0, seed = 1}) => (
	<g>
		{Array.from({length: rows}, (_, r) =>
			Array.from({length: per}, (_, i) => {
				const k = seed * 1000 + r * 100 + i;
				const xx = x - w / 2 + (i + 0.5 + (rand(k) - 0.5) * 0.6) * (w / per);
				const yy = y + r * 26 * s;
				return <Mini key={`${r}-${i}`} x={xx} y={yy} s={s * (0.85 + r * 0.08)} seed={k} frame={frame} cheer={cheer} hatUp={hatUp * (rand(k + 5) > 0.5 ? 1 : 0)} />;
			}),
		)}
	</g>
);

/** A villager with a pitchfork, stabbing at `strike` 0..1. */
export const Villager: React.FC<{x: number; y: number; s?: number; seed: number; frame: number; strike?: number; flip?: boolean; knife?: boolean}> = ({x, y, s = 1, seed, frame, strike = 0, flip = false, knife = false}) => {
	const jab = Math.max(0, Math.sin(frame * 0.5 + seed)) * strike;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
			<Mini x={0} y={0} s={1.6} seed={seed} frame={frame} />
			<g transform={`translate(${10 + jab * 40} ${-110 + jab * 10}) rotate(-28)`}>
				{knife ? (
					<g>
						<rect x={0} y={-4} width={30} height={8} fill="#6A4A2A" />
						<path d="M 30 -6 L 74 0 L 30 6 Z" fill="#C9CED8" stroke={INK} strokeWidth={3} />
					</g>
				) : (
					<g>
						<rect x={-40} y={-4} width={150} height={8} fill="#8E6430" stroke={INK} strokeWidth={2} />
						<path d="M 110 -16 L 110 16 M 110 -16 L 150 -16 M 110 0 L 150 0 M 110 16 L 150 16" stroke="#8A8F9A" strokeWidth={6} strokeLinecap="round" />
					</g>
				)}
			</g>
		</g>
	);
};

// ---------------------------------------------------------------- places

/** The paper mill by a river, with a turning water wheel. */
export const Mill: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<rect x={0} y={760} width={1920} height={320} fill="#7FB069" />
		<path d="M 0 860 Q 500 820 960 870 T 1920 850 L 1920 960 Q 1400 990 960 950 T 0 960 Z" fill="#5FA8D8" stroke={INK} strokeWidth={5} />
		{Array.from({length: 6}, (_, i) => (
			<path key={i} d={`M ${((i * 340 + frame * 2) % 2100) - 100} ${900 + (i % 2) * 24} q 30 -8 60 0`} stroke="#BFE4F7" strokeWidth={5} fill="none" strokeLinecap="round" />
		))}
		{/* town behind */}
		{Array.from({length: 7}, (_, i) => {
			const x = 80 + i * 150;
			const h = 120 + rand(i + 2) * 80;
			return (
				<g key={i}>
					<rect x={x} y={760 - h} width={130} height={h} fill={['#E8D9B8', '#E2C9A0', '#F0E2C4'][i % 3]} stroke={INK} strokeWidth={5} />
					<path d={`M ${x - 10} ${760 - h} L ${x + 65} ${700 - h} L ${x + 140} ${760 - h} Z`} fill="#B5533A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
					<rect x={x + 30} y={790 - h} width={26} height={34} fill="#3A4A6A" />
					<rect x={x + 76} y={790 - h} width={26} height={34} fill="#3A4A6A" />
				</g>
			);
		})}
		{/* the mill */}
		<rect x={1180} y={500} width={460} height={300} fill="#EADBB8" stroke={INK} strokeWidth={7} />
		<path d="M 1160 500 L 1410 380 L 1660 500 Z" fill="#8A4A32" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
		{[0, 1, 2].map((i) => (
			<rect key={i} x={1220 + i * 140} y={560} width={70} height={90} fill="#3A4A6A" stroke={INK} strokeWidth={5} />
		))}
		<rect x={1380} y={690} width={80} height={110} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
		<text x={1410} y={480} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill="#F6EED8">
			PAPER
		</text>
		{/* water wheel */}
		<g transform={`translate(1700 790) rotate(${frame * 1.5})`}>
			<circle r={120} fill="none" stroke="#6A4A2A" strokeWidth={16} />
			{Array.from({length: 8}, (_, i) => (
				<g key={i} transform={`rotate(${i * 45})`}>
					<rect x={-6} y={-120} width={12} height={120} fill="#6A4A2A" />
					<rect x={-30} y={-140} width={60} height={26} fill="#8E6430" stroke={INK} strokeWidth={4} />
				</g>
			))}
			<circle r={22} fill="#4A3020" />
		</g>
	</g>
);

/** The palace: a long cream front with a blue roof and gold trim, and a royal canopy. */
export const Palace: React.FC<{frame: number; y?: number; canopy?: boolean}> = ({frame, y = 640, canopy = true}) => (
	<g>
		<rect x={0} y={y} width={1920} height={1080 - y} fill="#D8CBB0" />
		{Array.from({length: 26}, (_, i) => (
			<path key={i} d={`M ${i * 80 - 400} 1080 L ${960 + (i * 80 - 1000) * 0.25} ${y}`} stroke="#C4B696" strokeWidth={3} />
		))}
		{/* wings */}
		{[
			[60, 620],
			[1240, 620],
		].map(([x, w], k) => (
			<g key={k}>
				<rect x={x} y={y - 260} width={w} height={260} fill="#F1E6CF" stroke={INK} strokeWidth={6} />
				<path d={`M ${x - 10} ${y - 260} L ${x + 30} ${y - 330} L ${x + w - 30} ${y - 330} L ${x + w + 10} ${y - 260} Z`} fill="#4E5E7E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
				{Array.from({length: 8}, (_, i) => (
					<g key={i}>
						<rect x={x + 30 + i * (w - 60) / 8} y={y - 220} width={38} height={80} rx={16} fill="#5A7A9A" stroke={INK} strokeWidth={4} />
						<rect x={x + 30 + i * (w - 60) / 8} y={y - 110} width={38} height={80} rx={16} fill="#5A7A9A" stroke={INK} strokeWidth={4} />
					</g>
				))}
				<rect x={x} y={y - 270} width={w} height={12} fill={GOLD} />
			</g>
		))}
		{/* centre */}
		<rect x={680} y={y - 340} width={560} height={340} fill="#F6ECD6" stroke={INK} strokeWidth={6} />
		<path d={`M 660 ${y - 340} L 960 ${y - 470} L 1260 ${y - 340} Z`} fill="#4E5E7E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
		<rect x={680} y={y - 350} width={560} height={14} fill={GOLD} />
		<circle cx={960} cy={y - 400} r={30} fill={GOLD} stroke={INK} strokeWidth={5} />
		{Array.from({length: 5}, (_, i) => (
			<rect key={i} x={720 + i * 104} y={y - 290} width={50} height={110} rx={22} fill="#5A7A9A" stroke={INK} strokeWidth={4} />
		))}
		{canopy ? (
			<g transform={`translate(960 ${y - 120})`}>
				<rect x={-150} y={-20} width={300} height={24} fill={GOLD} stroke={INK} strokeWidth={4} />
				<path d="M -170 -110 Q 0 -170 170 -110 L 150 -20 L -150 -20 Z" fill="#8A1E2E" stroke={INK} strokeWidth={5} />
				<path d="M -150 -100 L -150 -20 M 150 -100 L 150 -20" stroke={GOLD} strokeWidth={8} />
				<path d="M -150 -100 Q -60 -60 -20 -20 L -150 -20 Z M 150 -100 Q 60 -60 20 -20 L 150 -20 Z" fill="#B0303A" stroke={INK} strokeWidth={4} />
				<rect x={-20} y={-96} width={40} height={76} fill="#6A1420" />
				<path d="M -26 -150 L -16 -126 L 0 -150 L 16 -126 L 26 -150 L 26 -122 L -26 -122 Z" fill={GOLD} stroke={INK} strokeWidth={4} />
			</g>
		) : null}
		<rect x={0} y={y} width={1920} height={10} fill="#BFAE8C" />
	</g>
);

/** Rooftops of 1783 Paris with the river. No Eiffel Tower, it's a hundred years away. */
export const OldParis: React.FC<{frame: number; y?: number; s?: number}> = ({frame, y = 900, s = 1}) => (
	<g transform={`translate(0 ${y}) scale(1 ${s})`}>
		<rect x={0} y={0} width={1920} height={400} fill="#B9A98C" />
		{Array.from({length: 40}, (_, i) => {
			const x = (i * 53) % 1920;
			const h = 40 + rand(i + 11) * 90;
			const yy = -h + (i % 3) * 30;
			return (
				<g key={i}>
					<rect x={x} y={yy} width={60} height={h + 200} fill={['#E8DCC2', '#D9C8A6', '#EDE2CA'][i % 3]} stroke={INK} strokeWidth={3} />
					<path d={`M ${x - 4} ${yy} L ${x + 30} ${yy - 26} L ${x + 64} ${yy} Z`} fill="#5E6A80" stroke={INK} strokeWidth={3} />
				</g>
			);
		})}
		{/* a cathedral-like pair of towers */}
		<rect x={1260} y={-220} width={50} height={220} fill="#D6C7A6" stroke={INK} strokeWidth={4} />
		<rect x={1340} y={-220} width={50} height={220} fill="#D6C7A6" stroke={INK} strokeWidth={4} />
		<rect x={1250} y={-120} width={150} height={120} fill="#D6C7A6" stroke={INK} strokeWidth={4} />
		<path d="M 0 140 Q 500 90 960 150 T 1920 120 L 1920 210 Q 1400 240 960 200 T 0 220 Z" fill="#5FA8D8" stroke={INK} strokeWidth={4} />
	</g>
);

/** A windmill; blades turn with the frame. */
export const Windmill: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -50 0 L -36 -200 L 36 -200 L 50 0 Z" fill="#EADBB8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -46 -200 L 0 -250 L 46 -200 Z" fill="#8A4A32" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
		<rect x={-14} y={-50} width={28} height={50} fill="#6A4A2A" />
		<g transform={`translate(0 -200) rotate(${frame * 0.8})`}>
			{[0, 90, 180, 270].map((r) => (
				<g key={r} transform={`rotate(${r})`}>
					<rect x={-5} y={-180} width={10} height={180} fill="#6A4A2A" />
					<rect x={5} y={-170} width={40} height={130} fill="#F2EEE4" stroke={INK} strokeWidth={4} />
				</g>
			))}
			<circle r={12} fill="#4A3020" />
		</g>
	</g>
);

/** A paper card, like a letter or a decree. */
export const Paper: React.FC<{x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode; seal?: boolean}> = ({x, y, w, h, rot = 0, children, seal = false}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill="rgba(0,0,0,0.35)" />
		<rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#F4EAD2" stroke="#BCA77A" strokeWidth={4} />
		{children}
		{seal ? (
			<g transform={`translate(${w / 2 - 80} ${h / 2 - 70})`}>
				<circle r={44} fill="#A11A24" stroke="#6A0E16" strokeWidth={6} />
				<path d="M -18 -14 L -9 6 L 0 -14 L 9 6 L 18 -14 L 18 12 L -18 12 Z" fill="#E7B5B0" />
			</g>
		) : null}
	</g>
);
