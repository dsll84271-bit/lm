import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {lerp, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {PLATE} from './kit';

// Flat 2D panels for Episode 13: the bucket and the slide (run-up), the two
// bathtubs (tsunami vs megatsunami), the wave-factory checklist, the pyramids
// card, the shrinking glacier and the tremor screen.

const INK = '#0A0614';
const T = (size: number, color: string = UI.cream): React.CSSProperties => ({fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: size, color, textShadow: `0 4px 0 ${INK}`});

/** Studio background with a soft spotlight. */
export const Studio: React.FC<{children: React.ReactNode; tint?: string}> = ({children, tint = '#2A1E66'}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${tint} 0%, #120C30 100%)`}}>{children}</AbsoluteFill>
);

/** Water thrown from a bucket (or a falling mountain) runs up a playground slide. `k` 0..1 how far up; `mountain` swaps the bucket. */
export const SlidePanel: React.FC<{frame: number; k: number; mountain: number; label?: string}> = ({frame, k, mountain}) => {
	// slide: from (1150, 900) up to (1650, 330)
	const sx = (t: number) => lerp(1150, 1650, t);
	const sy = (t: number) => lerp(900, 330, t);
	const tip = k;
	const blob = Array.from({length: 22}, (_, i) => {
		const t = (i / 21) * tip;
		const wob = Math.sin(frame * 0.4 + i) * 6;
		return {x: sx(t) - 18 + wob, y: sy(t) - 26 - (1 - t / Math.max(tip, 0.01)) * 10, r: 26 + (1 - t / Math.max(tip, 0.01)) * 22};
	});
	const throwP = span(frame, 0, 20);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* ground */}
			<rect x={0} y={900} width={1920} height={180} fill="#3A6A4A" />
			{/* the slide */}
			<line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke="#FF8A3A" strokeWidth={34} strokeLinecap="round" />
			<line x1={sx(0)} y1={sy(0) - 18} x2={sx(1)} y2={sy(1) - 18} stroke="#FFB070" strokeWidth={8} strokeLinecap="round" />
			<line x1={1650} y1={330} x2={1650} y2={900} stroke="#8A8AA0" strokeWidth={16} />
			<line x1={1720} y1={330} x2={1720} y2={900} stroke="#8A8AA0" strokeWidth={16} />
			<line x1={1650} y1={330} x2={1720} y2={330} stroke="#8A8AA0" strokeWidth={16} />
			{/* the water climbing */}
			{k > 0.01 ? blob.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="#5AC8F0" stroke={INK} strokeWidth={4} opacity={0.92} />) : null}
			{k > 0.01 ? blob.map((b, i) => <circle key={`h${i}`} cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.3} r={b.r * 0.3} fill="#E8FAFF" />) : null}
			{/* the bucket, or the mountain */}
			<g opacity={1 - mountain} transform={`translate(${520 + throwP * 80}, 780) rotate(${-throwP * 70})`}>
				<path d="M -70 -90 L 70 -90 L 52 60 L -52 60 Z" fill="#C8C8D8" stroke={INK} strokeWidth={8} />
				<path d="M -76 -100 Q 0 -170 76 -100" fill="none" stroke={INK} strokeWidth={8} />
			</g>
			<g opacity={mountain} transform={`translate(${420 + mountain * 260}, ${900 - mountain * 40})`}>
				<path d="M -260 0 L -60 -560 L 40 -420 L 140 -620 L 330 0 Z" fill="#7A6A60" stroke={INK} strokeWidth={10} />
				<path d="M -60 -560 L -10 -420 L 40 -420 L 90 -530 L 140 -620" fill="#F4F7FF" stroke={INK} strokeWidth={8} />
			</g>
		</svg>
	);
};

/** Two bathtubs: tilting (a normal tsunami) and a cannonball (a megatsunami). */
export const Bathtubs: React.FC<{frame: number; left: number; right: number; ghost?: number}> = ({frame, left, right, ghost = 0}) => {
	const tilt = Math.sin(frame * 0.08) * 4 * left;
	const wave = (x0: number, w: number, amp: number, phase: number) => {
		let d = `M ${x0} 640`;
		for (let x = 0; x <= w; x += 10) d += ` L ${x0 + x} ${600 - Math.sin((x / w) * Math.PI * 2 + phase) * amp}`;
		return `${d} L ${x0 + w} 760 L ${x0} 760 Z`;
	};
	const drop = span(frame, 0, 18);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* left tub */}
			<g transform={`rotate(${tilt}, 520, 700)`} opacity={Math.max(left, ghost)}>
				<path d={wave(180, 680, 30 * left, frame * 0.15)} fill="#4AA8E0" />
				<path d="M 160 520 L 160 760 Q 160 820 220 820 L 820 820 Q 880 820 880 760 L 880 520" fill="none" stroke="#F4F4FF" strokeWidth={22} strokeLinecap="round" />
			</g>
			{/* right tub */}
			<g opacity={Math.max(right, ghost)}>
				<path d={wave(1100, 680, 8, 0)} fill="#4AA8E0" />
				<path d="M 1080 520 L 1080 760 Q 1080 820 1140 820 L 1740 820 Q 1800 820 1800 760 L 1800 520" fill="none" stroke="#F4F4FF" strokeWidth={22} strokeLinecap="round" />
				{/* the kid's cannonball, then the splash */}
				{right > 0.05 && drop < 1 ? <circle cx={1440} cy={lerp(200, 600, drop)} r={60} fill="#FFD23A" stroke={INK} strokeWidth={8} /> : null}
				{drop >= 1 && right > 0.05
					? Array.from({length: 16}, (_, i) => {
							const a = (i / 15) * Math.PI;
							const up = span(frame, 18, 40) * (1 - span(frame, 60, 100) * 0.6);
							return <circle key={i} cx={1440 + Math.cos(a) * 170 * up} cy={600 - Math.sin(a) * 300 * up} r={30 + (i % 3) * 10} fill="#8AD8F8" stroke={INK} strokeWidth={5} />;
						})
					: null}
			</g>
		</svg>
	);
};

/** The checklist of what makes a "wave factory". */
export const Factory: React.FC<{frame: number; at: number[]}> = ({frame, at}) => {
	const items = ['STEEP CLIFFS, CARVED BY GLACIERS', 'EARTHQUAKES', 'A LONG, NARROW BAY THAT TRAPS THE WATER'];
	return (
		<AbsoluteFill>
			{items.map((t, i) => {
				const k = span(frame, at[i], at[i] + 10);
				return (
					<div key={t} style={{position: 'absolute', left: 300, top: 330 + i * 150, opacity: k, transform: `translateX(${(1 - k) * -60}px)`, display: 'flex', alignItems: 'center', gap: 30}}>
						<div style={{width: 90, height: 90, borderRadius: 20, background: UI.yellow, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...T(70, INK), textShadow: 'none'}}>✓</div>
						<div style={T(66)}>{t}</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/** Two more fjords on a strip of cards: Taan Fiord 2015 and Dickson Fjord 2023. */
export const OtherFjords: React.FC<{frame: number; at: number; at2: number}> = ({frame, at, at2}) => {
	const card = (k: number, x: number, title: string, line1: string, line2: string, color: string) => (
		<div style={{position: 'absolute', left: x, top: 300, width: 700, opacity: k, transform: `translateY(${(1 - k) * 50}px)`, padding: '36px 40px', background: 'rgba(10,10,24,0.9)', border: `5px solid ${color}`, borderRadius: 30, textAlign: 'center'}}>
			<div style={T(44, color)}>{title}</div>
			<div style={{...T(96), marginTop: 10}}>{line1}</div>
			<div style={{...T(40, UI.cream), marginTop: 12}}>{line2}</div>
		</div>
	);
	return (
		<AbsoluteFill>
			{card(span(frame, at, at + 12), 180, 'ALASKA · 2015', '633 FT', 'NOBODY SAW IT HAPPEN', UI.cyan)}
			{card(span(frame, at2, at2 + 12), 1040, 'GREENLAND · 2023', '9 DAYS', 'OF WATER SLOSHING BACK AND FORTH', UI.yellow)}
		</AbsoluteFill>
	);
};

/** A shrinking glacier (time-lapse) next to a tremor screen. */
export const GlacierScreen: React.FC<{frame: number; shrink: number; tremor: number}> = ({frame, shrink, tremor}) => {
	const ice = lerp(760, 300, shrink);
	let trace = 'M 1060 640';
	for (let x = 0; x <= 680; x += 6) {
		const blip = tremor > 0 && (x % 90) < 24 ? Math.sin(x * 1.3 + frame * 0.9) * 60 * tremor * ((x % 90) / 24) : Math.sin(x * 0.4 + frame) * 4;
		trace += ` L ${1060 + x} ${640 - blip}`;
	}
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* the valley and the glacier */}
			<path d="M 120 860 L 120 300 L 300 420 L 420 330 L 560 460 L 760 380 L 860 860 Z" fill="#6A6A78" stroke={INK} strokeWidth={8} />
			<path d={`M 140 860 L 160 520 L ${ice} 600 L ${ice + 40} 860 Z`} fill="#CFEAF6" stroke={INK} strokeWidth={8} />
			{/* bare, cracked rock left behind */}
			<path d={`M ${ice + 40} 860 L ${ice} 600 L 820 640 L 860 860 Z`} fill="#9A8A78" stroke={INK} strokeWidth={6} opacity={shrink} />
			{shrink > 0.5 ? <path d={`M ${ice + 120} 650 l 30 60 l -20 40 l 40 50`} stroke={INK} strokeWidth={6} fill="none" /> : null}
			<rect x={100} y={880} width={800} height={60} fill="#3A7EA8" />
			{/* the screen */}
			<rect x={1020} y={420} width={760} height={440} rx={30} fill="#0E1A20" stroke={UI.cyan} strokeWidth={8} />
			<path d={trace} fill="none" stroke="#5AF0A0" strokeWidth={6} />
		</svg>
	);
};
