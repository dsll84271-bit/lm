import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {FONT} from '../brand/fonts';
import {type Look, HERO} from '../characters/Hero';
import {lerp, pop, span} from '../components/stage';
import {UI} from '../components/ui';

// The faster 2D format: flat, reusable pieces drawn in SVG (space, Earth,
// Moon, a capsule, real photos with slow camera moves, maps, HUD text).
// Everything here renders in plain Chromium with no WebGL, so an episode
// renders in a fraction of the time of the 3D ones.

export const rand = (seed: number) => {
	const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};

// ---------------------------------------------------------------- the spacesuit

export const SUIT: Look = {
	...HERO,
	hoodie: '#E8ECF3',
	hoodieLight: '#FFFFFF',
	hoodieDark: '#A9B2C4',
	legs: '#D9DEE8',
	legsLight: '#F2F4F8',
	shoe: '#F7F8FB',
	sole: '#7F889C',
	emblem: true,
	hair: 'none',
};

/** A clear bubble helmet over the hero's head. Same x, y, size as the <Hero>. */
export const Helmet: React.FC<{x: number; y: number; size: number; fog?: number; glint?: number; sit?: boolean; flip?: boolean; visor?: boolean}> = ({x, y, size, fog = 0, glint = 0, sit = false, visor = false}) => {
	const k = size / 1000;
	const cx = x;
	const cy = y - (sit ? 550 : 780) * k;
	const r = 238 * k;
	return (
		<g>
			<defs>
				<radialGradient id={`hg${Math.round(x)}`} cx="35%" cy="30%" r="75%">
					<stop offset="0%" stopColor="#ffffff" stopOpacity={0.28} />
					<stop offset="60%" stopColor="#bfe6ff" stopOpacity={0.08 + fog * 0.3} />
					<stop offset="100%" stopColor="#9fd0ff" stopOpacity={0.28 + fog * 0.3} />
				</radialGradient>
			</defs>
			<circle cx={cx} cy={cy} r={r} fill={`url(#hg${Math.round(x)})`} stroke={HERO.ink} strokeWidth={9 * k} />
			{visor ? <circle cx={cx} cy={cy + r * 0.05} r={r * 0.86} fill="#D9A43A" stroke={HERO.ink} strokeWidth={7 * k} /> : null}
			{visor ? <path d={`M ${cx - r * 0.6} ${cy - r * 0.3} Q ${cx} ${cy - r * 0.75} ${cx + r * 0.5} ${cy - r * 0.45}`} stroke="#FFE7A8" strokeWidth={26 * k} fill="none" strokeLinecap="round" opacity={0.7} /> : null}
			<circle cx={cx} cy={cy} r={r - 10 * k} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={6 * k} />
			<path d={`M ${cx - r * 0.72} ${cy - r * 0.18} A ${r * 0.78} ${r * 0.78} 0 0 1 ${cx - r * 0.12} ${cy - r * 0.76}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={22 * k} fill="none" strokeLinecap="round" />
			<circle cx={cx + r * 0.52} cy={cy + r * 0.42} r={12 * k} fill="#fff" opacity={0.5 + glint * 0.5} />
			{/* neck ring */}
			<rect x={cx - r * 0.78} y={cy + r * 0.88} width={r * 1.56} height={46 * k} rx={18 * k} fill="#C9D0DC" stroke={HERO.ink} strokeWidth={8 * k} />
			<rect x={cx - r * 0.7} y={cy + r * 0.88 + 12 * k} width={r * 1.4} height={10 * k} rx={5 * k} fill="#fff" opacity={0.6} />
		</g>
	);
};

// ---------------------------------------------------------------- space

export const Stars: React.FC<{frame: number; seed?: number; n?: number; drift?: [number, number]; w?: number; h?: number; twinkle?: boolean}> = ({frame, seed = 1, n = 220, drift = [0, 0], w = 1920, h = 1080, twinkle = true}) => (
	<g>
		{Array.from({length: n}, (_, i) => {
			const r0 = rand(seed * 1000 + i);
			const r1 = rand(seed * 2000 + i * 3);
			const r2 = rand(seed * 3000 + i * 7);
			const x = (((r0 * (w + 200) + drift[0] * frame * (0.3 + r2)) % (w + 200)) + w + 200) % (w + 200) - 100;
			const y = (((r1 * (h + 200) + drift[1] * frame * (0.3 + r2)) % (h + 200)) + h + 200) % (h + 200) - 100;
			const tw = twinkle ? 0.65 + 0.35 * Math.sin(frame * 0.08 + i) : 1;
			return <circle key={i} cx={x} cy={y} r={0.8 + r2 * r2 * 2.6} fill="#fff" opacity={(0.35 + r2 * 0.65) * tw} />;
		})}
	</g>
);

export const SpaceBg: React.FC<{frame: number; seed?: number; drift?: [number, number]; tint?: string}> = ({frame, seed, drift, tint = '#0B0A22'}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 90% 80% at 40% 40%, ${tint} 0%, #03020A 75%)`}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<Stars frame={frame} seed={seed} drift={drift} />
		</svg>
	</AbsoluteFill>
);

/** A flat, friendly Earth: ocean, a few continents, cloud swirls, a soft night side. `light` is the sun's angle in degrees. */
export const Earth2D: React.FC<{x: number; y: number; r: number; frame: number; light?: number; spin?: number; glow?: number; id?: string}> = ({x, y, r, frame, light = -35, spin = 0.15, glow = 1, id = 'e'}) => {
	const s = (frame * spin) % 360;
	const land = [
		'M -0.55 -0.35 C -0.35 -0.6 -0.05 -0.5 0.02 -0.3 C 0.1 -0.1 -0.1 0.05 -0.2 0.25 C -0.28 0.45 -0.45 0.4 -0.5 0.2 C -0.58 0.0 -0.7 -0.15 -0.55 -0.35 Z',
		'M 0.25 -0.15 C 0.45 -0.3 0.7 -0.2 0.72 0.05 C 0.74 0.3 0.55 0.55 0.35 0.5 C 0.2 0.45 0.3 0.25 0.22 0.1 C 0.15 -0.02 0.12 -0.08 0.25 -0.15 Z',
		'M -0.1 0.55 C 0.05 0.5 0.2 0.62 0.12 0.75 C 0.02 0.85 -0.15 0.78 -0.1 0.55 Z',
		'M 0.1 -0.75 C 0.3 -0.85 0.5 -0.7 0.4 -0.6 C 0.25 -0.55 0.05 -0.6 0.1 -0.75 Z',
	];
	const lx = Math.cos((light * Math.PI) / 180);
	const ly = Math.sin((light * Math.PI) / 180);
	return (
		<g transform={`translate(${x} ${y})`}>
			<defs>
				<radialGradient id={`eo${id}`} cx="40%" cy="35%" r="75%">
					<stop offset="0%" stopColor="#5FC3FF" />
					<stop offset="70%" stopColor="#1E6FD9" />
					<stop offset="100%" stopColor="#0E3A8C" />
				</radialGradient>
				<radialGradient id={`eg${id}`}>
					<stop offset="70%" stopColor="#6FD0FF" stopOpacity={0.5 * glow} />
					<stop offset="100%" stopColor="#6FD0FF" stopOpacity={0} />
				</radialGradient>
				<clipPath id={`ec${id}`}>
					<circle r={r} />
				</clipPath>
				<linearGradient id={`en${id}`} x1={0.5 - lx * 0.5} y1={0.5 - ly * 0.5} x2={0.5 + lx * 0.5} y2={0.5 + ly * 0.5}>
					<stop offset="0%" stopColor="#020414" stopOpacity={0} />
					<stop offset="58%" stopColor="#020414" stopOpacity={0} />
					<stop offset="82%" stopColor="#020414" stopOpacity={0.55} />
					<stop offset="100%" stopColor="#020414" stopOpacity={0.8} />
				</linearGradient>
			</defs>
			<circle r={r * 1.22} fill={`url(#eg${id})`} />
			<circle r={r} fill={`url(#eo${id})`} />
			<g clipPath={`url(#ec${id})`}>
				{[-2, 0, 2].map((k) => (
					<g key={k} transform={`translate(${(((s / 360) * 2 + k) * r)} 0) scale(${r})`}>
						{land.map((d, i) => (
							<path key={i} d={d} fill={i === 3 ? '#F4F8FF' : '#4FB36A'} stroke="#2E7D4A" strokeWidth={0.012} />
						))}
						{[0, 1, 2, 3, 4].map((i) => (
							<path
								key={`c${i}`}
								d={`M ${-0.8 + i * 0.38} ${-0.5 + rand(i) * 0.9} q 0.12 -0.08 0.24 0 t 0.24 0`}
								stroke="#fff"
								strokeOpacity={0.85}
								strokeWidth={0.05}
								fill="none"
								strokeLinecap="round"
							/>
						))}
					</g>
				))}
				<circle r={r} fill={`url(#en${id})`} />
			</g>
			<circle r={r} fill="none" stroke="#B9E6FF" strokeOpacity={0.55} strokeWidth={Math.max(2, r * 0.03)} />
		</g>
	);
};

/** A flat grey Moon with craters. */
export const Moon2D: React.FC<{x: number; y: number; r: number; light?: number; id?: string; dark?: number}> = ({x, y, r, light = -35, id = 'm', dark = 0.8}) => {
	const lx = Math.cos((light * Math.PI) / 180);
	const ly = Math.sin((light * Math.PI) / 180);
	return (
		<g transform={`translate(${x} ${y})`}>
			<defs>
				<radialGradient id={`mo${id}`} cx="40%" cy="35%" r="75%">
					<stop offset="0%" stopColor="#E9E6E0" />
					<stop offset="75%" stopColor="#A8A49C" />
					<stop offset="100%" stopColor="#77736C" />
				</radialGradient>
				<clipPath id={`mc${id}`}>
					<circle r={r} />
				</clipPath>
				<linearGradient id={`mn${id}`} x1={0.5 - lx * 0.5} y1={0.5 - ly * 0.5} x2={0.5 + lx * 0.5} y2={0.5 + ly * 0.5}>
					<stop offset="0%" stopColor="#05040A" stopOpacity={0} />
					<stop offset="50%" stopColor="#05040A" stopOpacity={0} />
					<stop offset="80%" stopColor="#05040A" stopOpacity={dark * 0.85} />
					<stop offset="100%" stopColor="#05040A" stopOpacity={dark} />
				</linearGradient>
			</defs>
			<circle r={r} fill={`url(#mo${id})`} />
			<g clipPath={`url(#mc${id})`}>
				{Array.from({length: 26}, (_, i) => {
					const a = rand(i + 3) * Math.PI * 2;
					const d = Math.sqrt(rand(i + 40)) * r * 0.95;
					const cr = r * (0.03 + rand(i + 80) ** 2 * 0.16);
					return (
						<g key={i} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d})`}>
							<circle r={cr} fill="#8E8A82" />
							<circle r={cr * 0.8} cx={cr * 0.12} cy={cr * 0.12} fill="#9D998F" />
						</g>
					);
				})}
				{[0, 1, 2].map((i) => (
					<ellipse key={`m${i}`} cx={(rand(i + 7) - 0.5) * r} cy={(rand(i + 9) - 0.5) * r} rx={r * (0.22 + rand(i) * 0.15)} ry={r * 0.16} fill="#7D7970" opacity={0.45} />
				))}
				<circle r={r} fill={`url(#mn${id})`} />
			</g>
		</g>
	);
};

/** A grey lunar horizon seen from low orbit: a big curved limb filling the bottom of the frame. */
export const MoonHorizon: React.FC<{frame: number; y?: number; speed?: number; seed?: number}> = ({frame, y = 760, speed = 2.2, seed = 4}) => {
	const R = 5200;
	const cx = 960;
	const cy = y + R;
	return (
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<defs>
				<linearGradient id="mhz" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor="#C9C5BC" />
					<stop offset="18%" stopColor="#9A968D" />
					<stop offset="100%" stopColor="#4D4A45" />
				</linearGradient>
				<clipPath id="mhc">
					<circle cx={cx} cy={cy} r={R} />
				</clipPath>
			</defs>
			<circle cx={cx} cy={cy} r={R} fill="url(#mhz)" />
			<g clipPath="url(#mhc)">
				{Array.from({length: 60}, (_, i) => {
					const span0 = 2600;
					const x = ((rand(seed * 100 + i) * span0 - frame * speed * (0.6 + rand(i) * 0.8)) % span0 + span0) % span0 - 340;
					const yy = y + 30 + rand(seed * 200 + i) ** 1.6 * 360;
					const depth = (yy - y) / 360;
					const w = (20 + rand(i + 9) * 90) * (0.4 + depth);
					return (
						<g key={i}>
							<ellipse cx={x} cy={yy} rx={w} ry={w * (0.18 + depth * 0.22)} fill="#5E5A53" opacity={0.85} />
							<ellipse cx={x + w * 0.1} cy={yy + w * 0.05} rx={w * 0.8} ry={w * (0.12 + depth * 0.16)} fill="#77736B" />
						</g>
					);
				})}
			</g>
			<circle cx={cx} cy={cy} r={R} fill="none" stroke="#E8E4DA" strokeOpacity={0.6} strokeWidth={3} />
		</svg>
	);
};

// ---------------------------------------------------------------- real photos

/** A real photo with a slow camera move. `from`/`to` are [x, y, zoom]: the point of the photo (0-1) at the centre, and zoom (1 = fill). */
export const Photo: React.FC<{src: string; frame: number; dur: number; from?: [number, number, number]; to?: [number, number, number]; aspect: number; grade?: string; bw?: boolean}> = ({
	src,
	frame,
	dur,
	from = [0.5, 0.5, 1.05],
	to = [0.5, 0.5, 1.15],
	aspect,
	grade,
	bw = false,
}) => {
	const t = interpolate(frame, [0, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const cx = lerp(from[0], to[0], t);
	const cy = lerp(from[1], to[1], t);
	const z = lerp(from[2], to[2], t);
	// size that covers 1920x1080 at zoom 1
	const cover = Math.max(1920 / aspect, 1080);
	const h = cover * z;
	const w = h * aspect;
	const left = 960 - cx * w;
	const top = 540 - cy * h;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<Img src={staticFile(src)} style={{position: 'absolute', left, top, width: w, height: h, filter: `${bw ? 'grayscale(1) ' : ''}${grade ?? 'contrast(1.05) saturate(1.08)'}`}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
		</AbsoluteFill>
	);
};

/** "NASA photo" credit in the corner. */
export const Credit: React.FC<{text?: string}> = ({text = 'PHOTO: NASA'}) => (
	<div style={{position: 'absolute', right: 40, bottom: 150, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: 'rgba(255,255,255,0.7)', letterSpacing: 2, textShadow: '0 2px 6px #000'}}>{text}</div>
);

// ---------------------------------------------------------------- HUD and cards

/** Typewriter HUD text, like an old computer readout. */
export const Hud: React.FC<{text: string; x: number; y: number; frame: number; at: number; size?: number; color?: string; until?: number; blink?: boolean; align?: 'left' | 'center'}> = ({
	text,
	x,
	y,
	frame,
	at,
	size = 44,
	color = '#7CF2A0',
	until,
	blink = false,
	align = 'left',
}) => {
	if (frame < at) {
		return null;
	}
	const out = until === undefined ? 0 : span(frame, until, until + 6);
	if (out >= 1) {
		return null;
	}
	const n = Math.min(text.length, Math.floor((frame - at) * 1.6));
	const on = !blink || Math.floor(frame / 12) % 2 === 0;
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: align === 'center' ? 'translate(-50%, -50%)' : 'translateY(-50%)',
				fontFamily: '"DejaVu Sans Mono", "Courier New", monospace',
				fontWeight: 700,
				fontSize: size,
				letterSpacing: size * 0.08,
				color,
				opacity: (on ? 1 : 0.25) * (1 - out),
				textShadow: `0 0 16px ${color}, 0 0 4px ${color}`,
				whiteSpace: 'pre',
				padding: `${size * 0.25}px ${size * 0.45}px`,
				background: 'rgba(2,10,6,0.72)',
				border: `2px solid ${color}55`,
				borderRadius: 10,
			}}
		>
			{text.slice(0, n)}
			{n < text.length || Math.floor(frame / 15) % 2 === 0 ? '▌' : ' '}
		</div>
	);
};

/** A title card: stacked lines that pop in one after another. */
export const Card: React.FC<{lines: Array<{text: string; size?: number; color?: string}>; frame: number; at: number; gap?: number; y?: number; step?: number}> = ({lines, frame, at, gap = 18, y = 540, step = 8}) => (
	<div style={{position: 'absolute', left: 0, right: 0, top: y, transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap}}>
		{lines.map((l, i) => {
			const p = pop(frame, at + i * step, 230);
			const size = l.size ?? 80;
			return (
				<div
					key={i}
					style={{
						transform: `scale(${p})`,
						opacity: p > 0.01 ? 1 : 0,
						fontFamily: FONT,
						fontWeight: 700,
						fontSize: size,
						lineHeight: 1.05,
						color: l.color ?? UI.cream,
						WebkitTextStroke: `${size * 0.09}px ${UI.ink}`,
						paintOrder: 'stroke fill',
						textShadow: `0 ${size * 0.07}px 0 ${UI.ink}, 0 0 36px ${(l.color ?? UI.cream) + '66'}`,
						whiteSpace: 'nowrap',
					}}
				>
					{l.text}
				</div>
			);
		})}
	</div>
);

/** A round speedometer that sweeps to `value` of `max`. */
export const Dial: React.FC<{x: number; y: number; r: number; frac: number; label: string; value: string; frame: number; at: number; color?: string}> = ({x, y, r, frac, label, value, frame, at, color = UI.yellow}) => {
	const p = pop(frame, at, 220);
	if (p <= 0.01) {
		return null;
	}
	const a0 = 135;
	const a1 = 405;
	const ang = ((a0 + (a1 - a0) * Math.max(0, Math.min(1, frac))) * Math.PI) / 180;
	const arc = (from: number, to: number, rr: number) => {
		const f = (from * Math.PI) / 180;
		const t = (to * Math.PI) / 180;
		return `M ${Math.cos(f) * rr} ${Math.sin(f) * rr} A ${rr} ${rr} 0 ${to - from > 180 ? 1 : 0} 1 ${Math.cos(t) * rr} ${Math.sin(t) * rr}`;
	};
	return (
		<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			<g transform={`translate(${x} ${y}) scale(${p})`}>
				<circle r={r * 1.08} fill="rgba(14,8,34,0.92)" stroke="rgba(255,255,255,0.2)" strokeWidth={4} />
				<path d={arc(a0, a1, r * 0.86)} stroke="#2B2550" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" />
				<path d={arc(a0, a0 + (a1 - a0) * Math.max(0.001, Math.min(1, frac)), r * 0.86)} stroke={color} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" />
				{Array.from({length: 11}, (_, i) => {
					const a = ((a0 + ((a1 - a0) * i) / 10) * Math.PI) / 180;
					return <line key={i} x1={Math.cos(a) * r * 0.66} y1={Math.sin(a) * r * 0.66} x2={Math.cos(a) * r * 0.74} y2={Math.sin(a) * r * 0.74} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} />;
				})}
				<line x1={0} y1={0} x2={Math.cos(ang) * r * 0.7} y2={Math.sin(ang) * r * 0.7} stroke={UI.red} strokeWidth={r * 0.05} strokeLinecap="round" />
				<circle r={r * 0.08} fill={UI.cream} />
				<text y={r * 0.42} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={r * 0.26} fill={UI.cream}>
					{value}
				</text>
				<text y={r * 0.66} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={r * 0.13} fill={color} letterSpacing={3}>
					{label}
				</text>
			</g>
		</svg>
	);
};

/** The two choice cards for the outro. */
export const Choice: React.FC<{frame: number; at: number; a: string; b: string}> = ({frame, at, a, b}) => (
	<>
		{[a, b].map((t, i) => {
			const p = pop(frame, at + i * 8, 230);
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: i === 0 ? 300 : 1080,
						top: 300,
						width: 540,
						height: 300,
						transform: `scale(${p})`,
						opacity: p > 0.01 ? 1 : 0,
						background: i === 0 ? 'linear-gradient(160deg,#2E7BFF,#1A3FA8)' : 'linear-gradient(160deg,#FF8A3D,#C24A12)',
						border: '6px solid #FFF3D6',
						borderRadius: 34,
						boxShadow: '0 18px 50px rgba(0,0,0,0.55)',
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: FONT,
						fontWeight: 700,
						color: '#FFF3D6',
						textAlign: 'center',
					}}
				>
					<div style={{fontSize: 120, lineHeight: 1}}>{i === 0 ? 'A' : 'B'}</div>
					<div style={{fontSize: 44, lineHeight: 1.1, padding: '0 30px'}}>{t}</div>
				</div>
			);
		})}
	</>
);

/** Fade from black at the start of a shot and to black at the end. */
export const Dip: React.FC<{frame: number; dur: number; inn?: number; out?: number}> = ({frame, dur, inn = 0, out = 0}) => {
	const a = inn > 0 ? 1 - span(frame, 0, inn) : 0;
	const b = out > 0 ? span(frame, dur - out, dur) : 0;
	const o = Math.max(a, b);
	return o > 0.001 ? <AbsoluteFill style={{background: '#000', opacity: o}} /> : null;
};
