import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {lerp, pop, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {PLATE, rnd} from './kit';

// Flat panels for Episode 16: the dinosaur asteroid, sizes, the orbit clock,
// the twelve Earths, the scale and the paperclip, the nudge, the name cards,
// the next-time card and DART's camera frame.

const INK = '#0A0614';
export const TX = (size: number, color: string = UI.cream): React.CSSProperties => ({fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: size, color, textShadow: `0 4px 0 ${INK}`, lineHeight: 1, whiteSpace: 'nowrap'});

/** A dark studio with a few stars. */
export const Studio: React.FC<{children: React.ReactNode; tint?: string}> = ({children, tint = '#2A2070'}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${tint} 0%, #07051A 100%)`}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: 120}, (_, i) => (
				<circle key={i} cx={rnd(i * 1.3) * 1920} cy={rnd(i * 2.9) * 1080} r={1 + rnd(i * 4.1) * 2.2} fill="#FFFFFF" opacity={0.25 + rnd(i * 5.5) * 0.5} />
			))}
		</svg>
		{children}
	</AbsoluteFill>
);

/** A cartoon Earth in 2D. */
const Earth2D: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
	<g transform={`translate(${x}, ${y})`}>
		<circle r={r * 1.08} fill="#7AB8FF" opacity={0.2} />
		<circle r={r} fill="#2A6AC0" stroke={INK} strokeWidth={6} />
		<path d={`M ${-r * 0.6} ${-r * 0.4} q ${r * 0.3} ${-r * 0.3} ${r * 0.6} ${-r * 0.1} q ${r * 0.2} ${r * 0.3} ${-r * 0.1} ${r * 0.5} q ${-r * 0.4} ${r * 0.1} ${-r * 0.5} ${-r * 0.4} z`} fill="#4A9A4A" stroke={INK} strokeWidth={4} />
		<path d={`M ${r * 0.2} ${r * 0.1} q ${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3} q ${-r * 0.1} ${r * 0.4} ${-r * 0.4} ${r * 0.3} q ${-r * 0.2} ${-r * 0.3} ${-r * 0.1} ${-r * 0.6} z`} fill="#4A9A4A" stroke={INK} strokeWidth={4} />
		<ellipse cx={-r * 0.35} cy={-r * 0.5} rx={r * 0.18} ry={r * 0.08} fill="#FFFFFF" opacity={0.9} />
	</g>
);

/** A lumpy rock in 2D. */
const Rock2D: React.FC<{x: number; y: number; r: number; seed?: number; fill?: string}> = ({x, y, r, seed = 1, fill = '#8C867E'}) => {
	const pts = Array.from({length: 40}, (_, i) => {
		const a = (i / 40) * Math.PI * 2;
		const k = r * (0.9 + 0.07 * Math.sin(a * 3 + seed) + 0.04 * Math.sin(a * 7 + seed * 2) + rnd(i * 3.1 + seed) * 0.03);
		return `${x + Math.cos(a) * k},${y + Math.sin(a) * k * 0.86}`;
	});
	return (
		<g>
			<polygon points={pts.join(' ')} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			{[0, 1, 2].map((i) => (
				<circle key={i} cx={x + (rnd(i + seed) - 0.5) * r} cy={y + (rnd(i * 2 + seed) - 0.5) * r * 0.8} r={r * (0.1 + rnd(i * 5 + seed) * 0.08)} fill="#6E6862" />
			))}
		</g>
	);
};

/** A T. rex silhouette (about 360 wide, standing on y = 0). */
const Dino: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#1A1430'}) => (
	<g transform={`translate(${x}, ${y}) scale(${s})`}>
		<path
			d="M -170 -10 C -120 -40 -70 -70 -20 -110 C 10 -135 40 -150 80 -160 C 100 -190 140 -200 175 -190 C 195 -184 200 -168 185 -160 L 150 -152 C 160 -146 168 -140 160 -134 L 120 -130 C 105 -110 95 -95 80 -80 L 92 -70 L 78 -64 L 70 -72 C 60 -60 50 -50 40 -40 L 50 0 L 30 0 L 20 -30 C 0 -25 -10 -20 -20 -10 L -10 0 L -32 0 L -40 -14 C -90 -10 -130 -6 -170 -10 Z"
			fill={color}
		/>
	</g>
);

/** Why crash into an asteroid: Earth with rocks going by, then the dinosaur asteroid, then a nudge. */
export const WhyPanel: React.FC<{frame: number; hit: number; push: number}> = ({frame, hit, push}) => {
	const fall = span(frame, hit, hit + 50);
	const nudge = span(frame, push, push + 40);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{frame < hit ? (
				<g>
					<Earth2D x={960} y={560} r={170} />
					{[0, 1, 2, 3, 4].map((i) => {
						const t = ((frame * 0.004 + i * 0.2) % 1);
						const a = i * 1.3;
						return <Rock2D key={i} x={960 + Math.cos(a) * (520 - t * 120) + (t - 0.5) * 700} y={560 + Math.sin(a) * 300} r={14 + i * 4} seed={i} />;
					})}
				</g>
			) : (
				<g>
					<rect x={0} y={700} width={1920} height={380} fill="#3A2A20" />
					<rect x={0} y={680} width={1920} height={30} fill="#5A4030" />
					{[200, 520, 1500, 1760].map((x, i) => (
						<g key={x}>
							<rect x={x - 8} y={540} width={16} height={150} fill="#2A1E16" />
							<ellipse cx={x} cy={520} rx={70 + i * 6} ry={50} fill="#2A4A2A" stroke={INK} strokeWidth={4} />
						</g>
					))}
					<Dino x={1180} y={690} s={1.25} />
					<Dino x={640} y={690} s={0.7} color="#241C3A" />
					{/* the rock coming in, with its glowing trail */}
					<g opacity={1 - span(frame, hit + 46, hit + 54)}>
						<line x1={lerp(1900, 1250, fall) + 300} y1={lerp(60, 520, fall) - 220} x2={lerp(1900, 1250, fall)} y2={lerp(60, 520, fall)} stroke="#FFB050" strokeWidth={40} strokeLinecap="round" opacity={0.6} />
						<Rock2D x={lerp(1900, 1250, fall)} y={lerp(60, 520, fall)} r={70} seed={3} fill="#7A6A5A" />
					</g>
					{frame > hit + 50 ? <circle cx={1250} cy={560} r={span(frame, hit + 50, hit + 70) * 1400} fill="#FFF4D0" opacity={1 - span(frame, hit + 58, hit + 90)} /> : null}
					{frame >= push ? (
						<g opacity={nudge}>
							<rect x={0} y={0} width={1920} height={1080} fill="#07051A" opacity={0.85} />
							<Earth2D x={560} y={600} r={140} />
							<path d={`M 1700 300 Q 1200 ${lerp(500, 260, nudge)} 760 ${lerp(580, 240, nudge)}`} fill="none" stroke={UI.yellow} strokeWidth={8} strokeDasharray="22 18" />
							<Rock2D x={1700} y={300} r={50} seed={5} />
							<path d="M 1560 470 L 1660 360" stroke={UI.cyan} strokeWidth={14} markerEnd="" />
							<polygon points="1660,360 1628,372 1650,394" fill={UI.cyan} />
						</g>
					) : null}
				</g>
			)}
		</svg>
	);
};

/** How big: Dimorphos next to football pitches, then Didymos five times wider. */
export const SizePanel: React.FC<{frame: number; at: number; big: number; day: number}> = ({frame, at, big, day}) => {
	const z = lerp(1, 0.3, span(frame, big, big + 40));
	const k = pop(frame, at, 200);
	const spin = (frame - day) * 0.08;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<g transform={`translate(960, 600) scale(${z}) translate(-960, -600)`}>
				{/* one and a half football pitches (100 m = 360 px) */}
				<g opacity={k}>
					<rect x={600} y={760} width={360} height={170} fill="#4A9A4A" stroke={INK} strokeWidth={6} />
					<line x1={780} y1={760} x2={780} y2={930} stroke="#FFFFFF" strokeWidth={4} />
					<circle cx={780} cy={845} r={30} fill="none" stroke="#FFFFFF" strokeWidth={4} />
					<rect x={960} y={760} width={180} height={170} fill="#4A9A4A" stroke={INK} strokeWidth={6} />
					<line x1={1140} y1={760} x2={1140} y2={930} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="10 8" />
				</g>
				<g transform={`translate(870, 560) scale(${k})`}>
					<Rock2D x={0} y={0} r={270} seed={2} />
				</g>
				{/* the 150 m bar */}
				<g opacity={k}>
					<line x1={600} y1={980} x2={1140} y2={980} stroke={UI.yellow} strokeWidth={8} />
					<line x1={600} y1={960} x2={600} y2={1000} stroke={UI.yellow} strokeWidth={8} />
					<line x1={1140} y1={960} x2={1140} y2={1000} stroke={UI.yellow} strokeWidth={8} />
				</g>
				{frame >= big ? (
					<g transform={`translate(${870 + 270 + 1460}, 560) scale(${pop(frame, big + 10, 160)}) rotate(${frame >= day ? (spin * 180) / Math.PI : 0})`}>
						<Rock2D x={0} y={0} r={1400} seed={7} fill="#8A7E72" />
					</g>
				) : null}
			</g>
		</svg>
	);
};

/** The orbit clock: one lap's time on a clock face. */
export const ClockCard: React.FC<{frame: number; at: number; x: number; y: number; label: string; time: string; color?: string; until?: number}> = ({frame, at, x, y, label, time, color = UI.cream, until}) => {
	const p = pop(frame, at, 240) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p < 0.01) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${p})`, background: 'rgba(10,6,24,0.88)', border: `4px solid ${color}`, borderRadius: 26, padding: '18px 34px', textAlign: 'center'}}>
			<div style={TX(34, UI.cream)}>{label}</div>
			<div style={{...TX(86, color), marginTop: 8}}>{time}</div>
		</div>
	);
};

/** Twelve Earths in a row, popping in one by one (the tail's length). */
export const TwelveEarths: React.FC<{frame: number; at: number; y?: number}> = ({frame, at, y = 820}) => (
	<svg width={1920} height={1080} style={{position: 'absolute'}}>
		{Array.from({length: 12}, (_, i) => {
			const k = pop(frame, at + i * 3, 260);
			return k > 0.01 ? (
				<g key={i} transform={`translate(${300 + i * 120}, ${y}) scale(${k})`}>
					<Earth2D x={0} y={0} r={52} />
				</g>
			) : null;
		})}
	</svg>
);

/** A bathroom scale with a display. */
const Scale2D: React.FC<{x: number; y: number; text: string; color: string}> = ({x, y, text, color}) => (
	<g transform={`translate(${x}, ${y})`}>
		<rect x={-200} y={-50} width={400} height={100} rx={30} fill="#E8ECF2" stroke={INK} strokeWidth={6} />
		<rect x={-120} y={-30} width={240} height={60} rx={10} fill="#1A2A1A" stroke={INK} strokeWidth={4} />
		<text x={0} y={16} textAnchor="middle" style={{fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: 40}} fill={color}>
			{text}
		</text>
	</g>
);

/** You on a scale on Dimorphos, next to a paperclip on a scale on Earth. */
export const ScalePanel: React.FC<{frame: number; at: number; clip: number}> = ({frame, at, clip}) => {
	const a = pop(frame, at, 220);
	const b = pop(frame, clip, 220);
	const jitter = Math.sin(frame * 0.7) > 0.6 ? '0.0' : '0.1';
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<g transform={`translate(560, 760) scale(${a})`}>
				<Scale2D x={0} y={0} text={`${jitter} g`} color="#7CFF8A" />
				{/* you in your suit, standing on it */}
				<g transform="translate(0, -60)">
					<rect x={-40} y={-90} width={30} height={90} rx={12} fill="#E6EAF0" stroke={INK} strokeWidth={5} />
					<rect x={10} y={-90} width={30} height={90} rx={12} fill="#E6EAF0" stroke={INK} strokeWidth={5} />
					<rect x={-70} y={-250} width={140} height={170} rx={40} fill="#F2F4F8" stroke={INK} strokeWidth={6} />
					<rect x={-70} y={-150} width={140} height={20} fill="#FF8A2A" />
					<circle cx={0} cy={-320} r={64} fill="#F4A65A" stroke={INK} strokeWidth={6} />
					<circle cx={-22} cy={-326} r={9} fill={INK} />
					<circle cx={22} cy={-326} r={9} fill={INK} />
					<ellipse cx={0} cy={-298} rx={14} ry={10} fill={INK} />
					<circle cx={0} cy={-320} r={92} fill="#CFE8FF" opacity={0.18} stroke={INK} strokeWidth={5} />
				</g>
			</g>
			<g transform={`translate(1360, 760) scale(${b})`}>
				<Scale2D x={0} y={0} text="1 g" color="#7CFF8A" />
				<path d="M -60 -70 L 60 -70 Q 80 -70 80 -90 Q 80 -110 60 -110 L -40 -110 Q -55 -110 -55 -96 Q -55 -84 -40 -84 L 40 -84" fill="none" stroke="#B8C0CC" strokeWidth={10} strokeLinecap="round" />
			</g>
		</svg>
	);
};

/** The nudge: a far-off asteroid heading for Earth, a little spacecraft hits it years early, its path bends away. */
export const NudgePanel: React.FC<{frame: number; at: number; hit: number}> = ({frame, at, hit}) => {
	const go = span(frame, at, at + 60);
	const ship = span(frame, at + 20, hit);
	const bend = span(frame, hit, hit + 70);
	const path = (b: number) => `M 1780 260 Q 1200 ${lerp(470, 280, b)} 640 ${lerp(560, 240, b)}`;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<Earth2D x={560} y={580} r={130} />
			<path d={path(0)} fill="none" stroke={UI.red} strokeWidth={7} strokeDasharray="20 16" opacity={(1 - bend) * go} />
			<path d={path(1)} fill="none" stroke={UI.green ?? '#5AE08A'} strokeWidth={7} strokeDasharray="20 16" opacity={bend} />
			<Rock2D x={1780} y={260} r={46} seed={4} />
			<g transform={`translate(${lerp(620, 1740, ship)}, ${lerp(820, 300, ship)}) rotate(-40)`} opacity={frame > hit + 4 ? 0 : 1}>
				<rect x={-18} y={-14} width={36} height={28} fill="#D8A840" stroke={INK} strokeWidth={4} />
				<rect x={-70} y={-6} width={50} height={12} fill="#1C2A70" stroke={INK} strokeWidth={3} />
				<rect x={20} y={-6} width={50} height={12} fill="#1C2A70" stroke={INK} strokeWidth={3} />
			</g>
			{frame > hit && frame < hit + 14 ? <circle cx={1760} cy={280} r={(frame - hit) * 8} fill="#FFF4D0" opacity={1 - (frame - hit) / 14} /> : null}
		</svg>
	);
};

/** A name card for the real people and teams. */
export const NameCard: React.FC<{frame: number; at: number; until?: number; role: string; name: string; note: string}> = ({frame, at, until, role, name, note}) => {
	const p = pop(frame, at, 230) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p < 0.01) return null;
	return (
		<div style={{position: 'absolute', left: 960, top: 760, transform: `translate(-50%, -50%) scale(${p})`, background: 'rgba(10,6,24,0.9)', border: `4px solid ${UI.yellow}`, borderRadius: 26, padding: '22px 48px', textAlign: 'center', minWidth: 900}}>
			<div style={TX(36, UI.cyan)}>{role}</div>
			<div style={{...TX(78, UI.cream), marginTop: 10}}>{name}</div>
			<div style={{...TX(34, UI.yellow), marginTop: 12}}>{note}</div>
		</div>
	);
};

/** DART's camera: corner brackets, a cross, a range readout. */
export const Viewfinder: React.FC<{frame: number; range: string}> = ({frame, range}) => (
	<AbsoluteFill style={{pointerEvents: 'none'}}>
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{[
				[260, 210, 1, 1],
				[1660, 210, -1, 1],
				[260, 870, 1, -1],
				[1660, 870, -1, -1],
			].map(([x, y, sx, sy], i) => (
				<path key={i} d={`M ${x} ${y + sy * 70} L ${x} ${y} L ${x + sx * 70} ${y}`} fill="none" stroke="#9FE8FF" strokeWidth={5} opacity={0.85} />
			))}
			<line x1={930} y1={540} x2={990} y2={540} stroke="#9FE8FF" strokeWidth={3} opacity={0.7} />
			<line x1={960} y1={510} x2={960} y2={570} stroke="#9FE8FF" strokeWidth={3} opacity={0.7} />
			<circle cx={1610} cy={250} r={10} fill="#FF4A3A" opacity={Math.floor(frame / 15) % 2 ? 1 : 0.2} />
		</svg>
		<div style={{position: 'absolute', left: 290, top: 820, ...TX(34, '#9FE8FF')}}>{range}</div>
	</AbsoluteFill>
);
