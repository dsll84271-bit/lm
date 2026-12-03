import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {lerp, pop, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {PLATE} from './kit';

// Flat 2D panels for Episode 15: the 32 runners, the course map, the dice and
// the thumb, the clock and the thermometer, the water sign, "purposeful
// dehydration", the warning card, the lap counter, and then-and-now.

const INK = '#0A0614';
export const TX = (size: number, color: string = UI.cream): React.CSSProperties => ({fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: size, color, textShadow: `0 4px 0 ${INK}`});

export const Studio: React.FC<{children: React.ReactNode; tint?: string}> = ({children, tint = '#5A3A1E'}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${tint} 0%, #1E120A 100%)`}}>{children}</AbsoluteFill>
);

/** A little flat runner: head, vest, legs mid-stride. */
const Fig: React.FC<{x: number; y: number; s?: number; vest?: string; skin?: string; dim?: number; stride?: number}> = ({x, y, s = 1, vest = '#F4F0E6', skin = '#E8B890', dim = 0, stride = 0}) => (
	<g transform={`translate(${x}, ${y}) scale(${s})`} opacity={1 - dim * 0.75}>
		<g style={{filter: dim > 0.5 ? 'grayscale(1)' : undefined}}>
			<rect x={-14} y={-8} width={11} height={44} rx={5} fill="#2C3550" stroke={INK} strokeWidth={4} transform={`rotate(${18 * Math.sin(stride)}, -8, -8)`} />
			<rect x={3} y={-8} width={11} height={44} rx={5} fill="#2C3550" stroke={INK} strokeWidth={4} transform={`rotate(${-18 * Math.sin(stride)}, 8, -8)`} />
			<rect x={-17} y={-62} width={34} height={58} rx={12} fill={vest} stroke={INK} strokeWidth={4} />
			<circle cx={0} cy={-80} r={20} fill={skin} stroke={INK} strokeWidth={4} />
		</g>
	</g>
);

/** The stakes card: 32 little runners; at `cut` the 18 who don't finish grey out. */
export const StakesPanel: React.FC<{frame: number; at: number; cut: number}> = ({frame, at, cut}) => {
	const skins = ['#E8B890', '#C88A5E', '#F0C8A8', '#6A4430', '#D8A07A', '#F4D4B4', '#5A3A28', '#E0B088'];
	const vests = ['#F4F0E6', '#2A4A8A', '#B8342A', '#F4F0E6', '#2A6A3A', '#E8C040', '#5A3A7A', '#F4F0E6'];
	// the 14 finishers, spread through the field
	const finishers = new Set([0, 3, 5, 8, 10, 13, 15, 18, 20, 23, 25, 27, 29, 31]);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: 32}, (_, i) => {
				const r = Math.floor(i / 16);
				const c = i % 16;
				const k = pop(frame, at + i * 1.2, 260);
				const dim = finishers.has(i) ? 0 : span(frame, cut + (i % 7) * 3, cut + (i % 7) * 3 + 10);
				return k > 0.01 ? (
					<g key={i} transform={`translate(${210 + c * 100}, ${560 + r * 190}) scale(${k})`}>
						<Fig x={0} y={0} s={1.25} vest={vests[i % 8]} skin={skins[(i * 3) % 8]} dim={dim} stride={frame * 0.3 + i} />
					</g>
				) : null;
			})}
		</svg>
	);
};

/**
 * The course: the stadium, five laps, out through the gate, a loop through
 * the hills and back. `draw` 0..1 how much of the road is drawn; `well` shows
 * the one well at mile 12; `you` 0..1 puts a dot along the route.
 */
export const CourseMap: React.FC<{frame: number; draw: number; laps: number; well?: number; you?: number; hills?: number}> = ({frame, draw, laps, well = 0, you = -1, hills = 1}) => {
	const route = 'M 430 760 C 600 760 700 700 820 620 C 960 520 1060 360 1240 300 C 1440 240 1660 300 1700 460 C 1740 620 1560 760 1380 800 C 1180 840 1000 760 900 720 C 800 690 640 760 470 780';
	const len = 3000;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect x={0} y={0} width={1920} height={1080} fill="#E8D8A8" />
			{/* fields */}
			{Array.from({length: 40}, (_, i) => (
				<rect key={i} x={(i % 8) * 260 - 40} y={Math.floor(i / 8) * 240 - 20} width={250} height={230} fill={['#D8C080', '#C8C070', '#E0CC90', '#BCC078'][(i * 7) % 4]} opacity={0.7} />
			))}
			{/* hills */}
			{[[1180, 420, 160], [1520, 380, 130], [1420, 640, 150], [980, 520, 110]].map(([x, y, r], i) => (
				<g key={i} opacity={hills}>
					<ellipse cx={x} cy={y} rx={r} ry={r * 0.55} fill="#A8B068" stroke={INK} strokeWidth={4} opacity={0.6} />
					<ellipse cx={x} cy={y - 6} rx={r * 0.6} ry={r * 0.3} fill="#98A058" opacity={0.6} />
				</g>
			))}
			{/* the stadium */}
			<g transform="translate(300, 770)">
				<rect x={-150} y={-90} width={300} height={180} rx={90} fill="#7A9A50" stroke={INK} strokeWidth={8} />
				<rect x={-125} y={-68} width={250} height={136} rx={68} fill="none" stroke="#C8A070" strokeWidth={22} />
				{Array.from({length: 5}, (_, i) => {
					const k = span(laps, i, i + 1, (x) => x);
					return <rect key={i} x={-125} y={-68} width={250} height={136} rx={68} fill="none" stroke={UI.orange} strokeWidth={6} strokeDasharray={`${k * 680} 999`} opacity={k > 0 ? 0.9 : 0} transform={`scale(${1 - i * 0.06})`} />;
				})}
			</g>
			{/* the road */}
			<path d={route} fill="none" stroke="#8A6A40" strokeWidth={30} strokeLinecap="round" opacity={0.35} />
			<path d={route} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${draw * len} ${len}`} />
			<path d={route} fill="none" stroke="#F4E4C0" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${draw * len} ${len}`} />
			{/* the well, at mile 12 (halfway round) */}
			{well > 0.01 ? (
				<g transform={`translate(1700, 470) scale(${well})`}>
					<circle r={64} fill={UI.cyan} stroke={INK} strokeWidth={8} />
					<path d="M 0 -36 C 18 -10 26 4 26 16 C 26 32 14 42 0 42 C -14 42 -26 32 -26 16 C -26 4 -18 -10 0 -36 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} />
					<circle r={64 + 18 * Math.abs(Math.sin(frame * 0.12))} fill="none" stroke={UI.cyan} strokeWidth={6} opacity={0.6} />
				</g>
			) : null}
			{you >= 0 ? <YouDot frame={frame} k={you} /> : null}
		</svg>
	);
};

const YouDot: React.FC<{frame: number; k: number}> = ({frame, k}) => {
	// a rough walk along the same curve, sampled by eye
	const pts: Array<[number, number]> = [
		[430, 760], [700, 690], [900, 560], [1060, 400], [1240, 300], [1450, 270], [1650, 340], [1700, 460], [1640, 640], [1460, 780], [1200, 830], [960, 740], [700, 760], [470, 780],
	];
	const f = Math.min(0.999, Math.max(0, k)) * (pts.length - 1);
	const i = Math.floor(f);
	const t = f - i;
	const x = lerp(pts[i][0], pts[i + 1][0], t);
	const y = lerp(pts[i][1], pts[i + 1][1], t);
	return (
		<g transform={`translate(${x}, ${y})`}>
			<circle r={30 + Math.sin(frame * 0.2) * 3} fill={UI.orange} stroke={INK} strokeWidth={7} />
			<text y={12} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, fill: INK}}>?</text>
		</g>
	);
};

/** The flashback: two dice tumbling, an empty purse, a road and a thumb out for a ride. */
export const Flashback: React.FC<{frame: number; at: number; thumb: number}> = ({frame, at, thumb}) => {
	const k = span(frame, at, at + 12);
	if (k <= 0.01) return null;
	const roll = Math.max(0, 1 - (frame - at) / 30);
	const die = (x: number, y: number, pips: number[], rot: number) => (
		<g transform={`translate(${x}, ${y}) rotate(${rot})`}>
			<rect x={-60} y={-60} width={120} height={120} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
			{pips.map((p, i) => (
				<circle key={i} cx={((p % 3) - 1) * 32} cy={(Math.floor(p / 3) - 1) * 32} r={11} fill={INK} />
			))}
		</g>
	);
	return (
		<div style={{position: 'absolute', left: 1180, top: 170, width: 640, height: 520, transform: `scale(${0.8 + 0.2 * k})`, opacity: k, background: '#E8D8B0', border: `8px solid ${INK}`, borderRadius: 26, boxShadow: '0 16px 40px rgba(0,0,0,0.5)', overflow: 'hidden', filter: 'sepia(0.35)'}}>
			<svg width={640} height={520}>
				<g opacity={1 - thumb}>
					{die(220 + roll * 60, 220 - roll * 40, [0, 4, 8], frame * 6 * roll + 12)}
					{die(400 - roll * 60, 250 - roll * 20, [0, 2, 6, 8], -frame * 7 * roll - 8)}
					<text x={320} y={440} textAnchor="middle" style={TX(48, INK) as React.CSSProperties} fill={INK}>
						LOST ALL HIS MONEY
					</text>
				</g>
				<g opacity={thumb}>
					<rect x={0} y={330} width={640} height={190} fill="#C8A878" />
					<path d="M 0 330 L 640 330" stroke={INK} strokeWidth={6} />
					<rect x={280} y={110} width={80} height={130} rx={20} fill="#E8E0D0" stroke={INK} strokeWidth={6} />
					<circle cx={320} cy={80} r={40} fill="#C89068" stroke={INK} strokeWidth={6} />
					<rect x={290} y={240} width={24} height={90} fill="#5A4A3A" stroke={INK} strokeWidth={5} />
					<rect x={326} y={240} width={24} height={90} fill="#5A4A3A" stroke={INK} strokeWidth={5} />
					<g transform={`translate(360, 150) rotate(${-20 + Math.sin(frame * 0.2) * 6})`}>
						<rect x={0} y={-12} width={90} height={24} rx={12} fill="#E8E0D0" stroke={INK} strokeWidth={5} />
						<circle cx={100} cy={0} r={18} fill="#C89068" stroke={INK} strokeWidth={5} />
						<rect x={92} y={-44} width={14} height={34} rx={7} fill="#C89068" stroke={INK} strokeWidth={5} />
					</g>
					<text x={320} y={460} textAnchor="middle" style={TX(48, INK) as React.CSSProperties} fill={INK}>
						HITCHHIKED HERE
					</text>
				</g>
			</svg>
		</div>
	);
};

/** A round clock face at 3:00 and a thermometer reading 90°F. */
export const ClockHeat: React.FC<{frame: number; at: number; x?: number; y?: number; fill?: number}> = ({frame, at, x = 1600, y = 330, fill = 1}) => {
	const k = pop(frame, at, 220);
	if (k <= 0.01) return null;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<g transform={`translate(${x - 150}, ${y}) scale(${k})`}>
				<circle r={110} fill="#F4ECD8" stroke={INK} strokeWidth={10} />
				{Array.from({length: 12}, (_, i) => (
					<line key={i} x1={Math.sin((i * Math.PI) / 6) * 86} y1={-Math.cos((i * Math.PI) / 6) * 86} x2={Math.sin((i * Math.PI) / 6) * 98} y2={-Math.cos((i * Math.PI) / 6) * 98} stroke={INK} strokeWidth={6} />
				))}
				<line x1={0} y1={0} x2={0} y2={-80} stroke={INK} strokeWidth={8} strokeLinecap="round" />
				<line x1={0} y1={0} x2={58} y2={0} stroke={INK} strokeWidth={12} strokeLinecap="round" />
				<circle r={10} fill={UI.red} />
				<text y={160} textAnchor="middle" style={TX(52)} fill={UI.cream}>
					3 PM
				</text>
			</g>
			<g transform={`translate(${x + 120}, ${y - 20}) scale(${k})`}>
				<rect x={-26} y={-150} width={52} height={260} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
				<rect x={-12} y={lerp(90, -120, fill)} width={24} height={lerp(10, 220, fill)} rx={10} fill={UI.red} />
				<circle cy={120} r={42} fill={UI.red} stroke={INK} strokeWidth={8} />
				<text y={220} textAnchor="middle" style={TX(52)} fill={UI.cream}>
					90°F
				</text>
			</g>
		</svg>
	);
};

/** A wooden roadside sign. */
export const Sign: React.FC<{frame: number; at: number; text: string; sub?: string; x?: number; y?: number}> = ({frame, at, text, sub, x = 960, y = 500}) => {
	const k = pop(frame, at, 200);
	if (k <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(-3deg) scale(${k})`, textAlign: 'center'}}>
			<div style={{background: '#B8885A', border: `8px solid ${INK}`, borderRadius: 14, padding: '20px 54px 26px', boxShadow: 'inset 0 -10px 0 rgba(0,0,0,0.2)'}}>
				<div style={TX(96)}>{text}</div>
				{sub ? <div style={{...TX(44, UI.yellow), marginTop: 6}}>{sub}</div> : null}
			</div>
			<div style={{width: 34, height: 260, margin: '0 auto', background: '#8A6A48', border: `6px solid ${INK}`, borderTop: 'none'}} />
		</div>
	);
};

/** "Purposeful dehydration": a clipboard, a huge sun and a tiny drop of water. */
export const WhyPanel: React.FC<{frame: number; at: number; quote: number}> = ({frame, at, quote}) => {
	const k = span(frame, at, at + 14);
	const q = pop(frame, quote, 200);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<g opacity={k}>
				{/* the sun */}
				<g transform={`translate(560, 460) scale(${0.8 + 0.2 * k})`}>
					{Array.from({length: 14}, (_, i) => (
						<line key={i} x1={0} y1={0} x2={Math.cos((i / 14) * Math.PI * 2 + frame * 0.01) * 300} y2={Math.sin((i / 14) * Math.PI * 2 + frame * 0.01) * 300} stroke={UI.yellow} strokeWidth={22} strokeLinecap="round" opacity={0.7} />
					))}
					<circle r={190} fill="#FFC83A" stroke={INK} strokeWidth={10} />
				</g>
				{/* the tiny drop */}
				<g transform="translate(1000, 640) scale(0.6)">
					<path d="M 0 -60 C 30 -20 44 6 44 26 C 44 52 24 68 0 68 C -24 68 -44 52 -44 26 C -44 6 -30 -20 0 -60 Z" fill={UI.cyan} stroke={INK} strokeWidth={8} />
				</g>
				{/* the clipboard */}
				<g transform="translate(1430, 470) rotate(5)">
					<rect x={-190} y={-260} width={380} height={520} rx={24} fill="#B8885A" stroke={INK} strokeWidth={10} />
					<rect x={-160} y={-220} width={320} height={460} fill="#FFFDF4" stroke={INK} strokeWidth={6} />
					<rect x={-70} y={-280} width={140} height={60} rx={12} fill="#B8B8C0" stroke={INK} strokeWidth={8} />
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<line key={i} x1={-120} y1={-140 + i * 60} x2={lerp(-120, 120, span(frame, at + 10 + i * 5, at + 20 + i * 5))} y2={-140 + i * 60} stroke="#4A4A6A" strokeWidth={10} strokeLinecap="round" />
					))}
				</g>
			</g>
			{q > 0.01 ? (
				<g transform={`translate(960, 900) scale(${q})`}>
					<rect x={-640} y={-80} width={1280} height={150} rx={30} fill="rgba(10,10,24,0.92)" stroke={UI.yellow} strokeWidth={6} />
					<text y={28} textAnchor="middle" style={TX(84, UI.yellow)} fill={UI.yellow}>
						“PURPOSEFUL DEHYDRATION”
					</text>
				</g>
			) : null}
		</svg>
	);
};

/** A warning card: what the leader was given, and BANNED TODAY. */
export const Warning: React.FC<{frame: number; at: number; banned: number}> = ({frame, at, banned}) => {
	const k = pop(frame, at, 200);
	if (k <= 0.01) return null;
	const b = pop(frame, banned, 240);
	return (
		<div style={{position: 'absolute', left: 1420, top: 470, transform: `translate(-50%, -50%) scale(${k})`, width: 700, textAlign: 'center'}}>
			<div style={{background: '#FFD84A', border: `10px solid ${INK}`, borderRadius: 30, padding: '26px 30px 34px'}}>
				<svg width={140} height={120} viewBox="-70 -64 140 120">
					<path d="M 0 -58 L 64 52 L -64 52 Z" fill="#FFD84A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
					<rect x={-7} y={-26} width={14} height={46} rx={6} fill={INK} />
					<circle cy={36} r={8} fill={INK} />
				</svg>
				<div style={{...TX(60, INK), textShadow: 'none'}}>STRYCHNINE</div>
				<div style={{...TX(40, '#5A3A1E'), textShadow: 'none'}}>A POISON, IN TINY DOSES</div>
				<div style={{...TX(40, '#5A3A1E'), textShadow: 'none', marginTop: 6}}>+ EGG WHITES + BRANDY</div>
			</div>
			{b > 0.01 ? (
				<div style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, -50%) rotate(-12deg) scale(${b * 1.0})`, border: `12px solid ${UI.red}`, borderRadius: 20, padding: '6px 34px', background: 'rgba(255,255,255,0.85)', ...TX(96, UI.red), textShadow: 'none', whiteSpace: 'nowrap'}}>
					BANNED TODAY
				</div>
			) : null}
		</div>
	);
};

/** The lap counter: five boxes ticking over. */
export const LapCounter: React.FC<{frame: number; at: number; laps: number}> = ({frame, at, laps}) => {
	const k = span(frame, at, at + 10);
	if (k <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: 960, top: 170, transform: 'translateX(-50%)', opacity: k, display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(10,10,24,0.85)', borderRadius: 24, padding: '14px 30px', border: '4px solid rgba(255,255,255,0.2)'}}>
			<div style={TX(48)}>LAP</div>
			{[1, 2, 3, 4, 5].map((n) => {
				const on = laps >= n;
				return (
					<div key={n} style={{width: 78, height: 78, borderRadius: 16, background: on ? UI.yellow : 'rgba(255,255,255,0.12)', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${on && laps < n + 0.3 ? 1 + (n + 0.3 - laps) * 0.6 : 1})`, ...TX(52, on ? INK : UI.cream), textShadow: 'none'}}>
						{n}
					</div>
				);
			})}
		</div>
	);
};

/** Then and now: one well vs water every few miles; a medal; 26.2. */
export const AfterPanel: React.FC<{frame: number; at: number; banned: number; dist: number; boston: number}> = ({frame, at, banned, dist, boston}) => {
	const k = span(frame, at, at + 12);
	const drop = (x: number, y: number, s = 1) => (
		<path transform={`translate(${x}, ${y}) scale(${s})`} d="M 0 -40 C 20 -12 30 4 30 18 C 30 36 16 46 0 46 C -16 46 -30 36 -30 18 C -30 4 -20 -12 0 -40 Z" fill={UI.cyan} stroke={INK} strokeWidth={6} />
	);
	const card = (p: number, x: number, title: string, sub: string, color: string) =>
		p > 0.01 ? (
			<g transform={`translate(${x}, 830) scale(${p})`}>
				<rect x={-280} y={-70} width={560} height={150} rx={26} fill="rgba(10,10,24,0.9)" stroke={color} strokeWidth={6} />
				<text y={-2} textAnchor="middle" style={TX(56, color)} fill={color}>
					{title}
				</text>
				<text y={52} textAnchor="middle" style={TX(34)} fill={UI.cream}>
					{sub}
				</text>
			</g>
		) : null;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<g opacity={k}>
				<text x={500} y={250} textAnchor="middle" style={TX(64, UI.orange)} fill={UI.orange}>
					1904
				</text>
				<text x={1420} y={250} textAnchor="middle" style={TX(64, UI.green)} fill={UI.green}>
					TODAY
				</text>
				<line x1={960} y1={210} x2={960} y2={700} stroke="rgba(255,255,255,0.25)" strokeWidth={6} />
				{/* 1904: one road, one drop */}
				<path d="M 160 520 L 840 520" stroke="#C8A070" strokeWidth={40} strokeLinecap="round" />
				{drop(500, 420, 1.2)}
				<text x={500} y={640} textAnchor="middle" style={TX(44)} fill={UI.cream}>
					ONE WELL
				</text>
				{/* today: drops all along */}
				<path d="M 1080 520 L 1760 520" stroke="#5A6A7A" strokeWidth={40} strokeLinecap="round" />
				{Array.from({length: 7}, (_, i) => drop(1110 + i * 105, 430, pop(frame, at + 10 + i * 4, 240) * 0.9))}
				<text x={1420} y={640} textAnchor="middle" style={TX(44)} fill={UI.cream}>
					WATER EVERY FEW MILES
				</text>
			</g>
			{card(pop(frame, banned, 220), 340, 'BANNED', 'POISON TO KEEP GOING', UI.red)}
			{card(pop(frame, dist, 220), 960, '26.2 MILES', 'THE SAME IN EVERY MARATHON', UI.yellow)}
			{card(pop(frame, boston, 220), 1580, 'BOSTON 1905', 'THE CAR RIDER WON IT', UI.green)}
		</svg>
	);
};
