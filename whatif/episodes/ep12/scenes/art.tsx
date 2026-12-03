import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {PLATE, rnd} from './kit';

// Flat diagrams for Episode 12: the salt dome cross-section, salt dissolving
// and the hole widening, why a whirlpool spins, and the "whose fault?" board.

const INK = '#140A28';
const txt = (size: number, color: string = UI.cream): React.SVGProps<SVGTextElement> => ({fontFamily: FONT, fontWeight: 700, fontSize: size, fill: color, stroke: INK, strokeWidth: size * 0.12, paintOrder: 'stroke', textAnchor: 'middle'} as React.SVGProps<SVGTextElement>);

/** Depth (ft) to y on the cross-section: ground at 330, 1,600 ft at 900. */
export const dy = (ft: number) => 300 + (ft / 1600) * 520;

/**
 * Cross-section under Jefferson Island. `rise` 0..1 pushes the salt up into a
 * column; `levels` draws the mine; `lake` the lake on top; `you` the tiny you
 * at 1,500 ft; `drill` 0..1 the drill line; `flood` 0..1 water pouring down.
 */
export const DomeSection: React.FC<{frame: number; rise?: number; levels?: number; lake?: number; you?: number; drill?: number; flood?: number; hill?: number}> = ({frame, rise = 1, levels = 0, lake = 0, you = 0, drill = 0, flood = 0, hill = 1}) => {
	const cx = 960;
	const colW = 330;
	const topY = 1100 - rise * (1100 - 330); // the top of the salt column
	const strata = ['#8A6A4A', '#9A7A54', '#7A5E42', '#A8885E', '#8A6E4C', '#6E5640'];
	const hillH = 26 * hill * rise;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<defs>
				<linearGradient id="sky12" x1="0" x2="0" y1="0" y2="1">
					<stop offset="0" stopColor="#7AB0E8" />
					<stop offset="1" stopColor="#D8ECFA" />
				</linearGradient>
				<pattern id="saltp" width="60" height="60" patternUnits="userSpaceOnUse">
					<rect width="60" height="60" fill="#F2EEE6" />
					<path d="M0 20 Q15 14 30 20 T60 20" stroke="#D8D0C8" strokeWidth="5" fill="none" />
					<path d="M0 46 Q15 40 30 46 T60 46" stroke="#E2D2CC" strokeWidth="4" fill="none" />
				</pattern>
			</defs>
			<rect x="0" y="0" width="1920" height="300" fill="url(#sky12)" />
			{strata.map((c, i) => (
				<path key={i} d={`M0 ${300 + i * 92} Q480 ${290 + i * 92} 960 ${304 + i * 92} T1920 ${296 + i * 92} V${420 + i * 92} H0 Z`} fill={c} />
			))}
			{/* deep salt layer */}
			<rect x="0" y="850" width="1920" height="230" fill="url(#saltp)" stroke={INK} strokeWidth={5} />
			<text {...txt(30, '#8A8A90')} x={300} y={905}>
				ANCIENT SALT LAYER
			</text>
			{/* the rising column, with a mushroom-ish top */}
			<path
				d={`M${cx - colW - 120} 1080 C${cx - colW - 40} 1000 ${cx - colW} ${topY + 120} ${cx - colW + 10} ${topY + 40} Q${cx - colW + 40} ${topY} ${cx} ${topY - 6} Q${cx + colW - 40} ${topY} ${cx + colW - 10} ${topY + 40} C${cx + colW} ${topY + 120} ${cx + colW + 40} 1000 ${cx + colW + 120} 1080 Z`}
				fill="url(#saltp)"
				stroke={INK}
				strokeWidth={5}
			/>
			{/* the hill the dome pushes up */}
			<path d={`M0 300 H1920`} stroke="#5A8A3A" strokeWidth={12} />
			<path d={`M${cx - 520} 302 Q${cx} ${300 - hillH * 2.4} ${cx + 520} 302 Z`} fill="#6AA24A" stroke={INK} strokeWidth={4} />
			{/* the lake on top, to the east of the hill */}
			{lake > 0.01 ? (
				<g opacity={lake}>
					<path d={`M${cx + 60} 299 Q${cx + 330} ${326 - flood * 22} ${cx + 600} 299 Z`} fill="#4A8AC8" stroke={INK} strokeWidth={3} />
					<text {...txt(28)} x={cx + 330} y={350}>
						LAKE · ABOUT 10 FT DEEP
					</text>
				</g>
			) : null}
			{/* mine levels */}
			{levels > 0.01
				? [800, 1000, 1300, 1500].map((ft, i) => {
						const y = dy(ft);
						const p = span(levels * 100, i * 18, i * 18 + 30);
						return (
							<g key={ft} opacity={p}>
								<rect x={cx - colW + 60} y={y - 14} width={(colW * 2 - 120) * p} height={28} rx={6} fill="#2A2630" />
								{[0, 1, 2, 3, 4].map((k) => (
									<rect key={k} x={cx - colW + 90 + k * 110} y={y - 14} width={26} height={28} fill="#F2EEE6" opacity={p > 0.9 ? 1 : 0} />
								))}
								<text {...txt(28, UI.yellow)} x={cx - colW - 110} y={y + 10}>
									{ft.toLocaleString('en-US')} FT
								</text>
							</g>
						);
					})
				: null}
			{levels > 0.01 ? <rect x={cx - 170} y={286} width={16} height={(dy(1500) - 286) * Math.min(1, levels * 1.4)} fill="#3A3640" stroke={INK} strokeWidth={3} /> : null}
			{/* drill line from the rig */}
			{drill > 0.01 ? (
				<g>
					<path d={`M${cx + 220} 220 L${cx + 200} 300 L${cx + 240} 300 Z`} fill="#D8D4C8" stroke={INK} strokeWidth={3} />
					<line x1={cx + 220} y1={300} x2={cx + 220} y2={300 + (dy(1300) - 14 - 300) * drill} stroke="#1A1A1E" strokeWidth={6} />
				</g>
			) : null}
			{flood > 0.01 ? (
				<g>
					<path d={`M${cx + 206} 300 L${cx + 234} 300 L${cx + 220 + 40 * flood} ${dy(1300)} L${cx + 220 - 40 * flood} ${dy(1300)} Z`} fill="#6A8AB0" opacity={0.9} />
					<rect x={cx - colW + 60} y={dy(1500) + 14 - 28 * flood} width={colW * 2 - 120} height={28 * flood} fill="#6A8AB0" opacity={0.85} />
				</g>
			) : null}
			{you > 0.01 ? (
				<g transform={`translate(${cx + 80} ${dy(1500) - 4}) scale(${you})`}>
					<circle cx={0} cy={-26} r={10} fill="#F0C8A0" stroke={INK} strokeWidth={3} />
					<path d="M-11 -32 Q0 -46 11 -32 Z" fill="#FFC21A" stroke={INK} strokeWidth={3} />
					<rect x={-8} y={-16} width={16} height={18} rx={4} fill="#3E6EA8" stroke={INK} strokeWidth={3} />
					<text {...txt(30, UI.yellow)} x={0} y={-60}>
						YOU
					</text>
				</g>
			) : null}
			<text {...txt(40, '#8A8A90')} x={cx} y={Math.min(830, topY + 80)} opacity={rise > 0.3 ? 1 : 0}>
				SALT
			</text>
			{/* pressure arrows while it rises */}
			{rise < 0.99
				? [-1, 1].map((s) => (
						<g key={s} transform={`translate(${cx + s * 140} ${topY + 140 + Math.sin(frame * 0.2) * 6})`}>
							<path d="M0 30 L0 -20 M-16 -4 L0 -22 L16 -4" stroke={UI.yellow} strokeWidth={9} fill="none" strokeLinecap="round" />
						</g>
					))
				: null}
		</svg>
	);
};

/** A glass of water with a heap of salt dissolving into it. `p` 0..1. */
export const SaltGlass: React.FC<{frame: number; p: number; x?: number; y?: number}> = ({frame, p, x = 520, y = 560}) => {
	const heap = 1 - p;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<g transform={`translate(${x} ${y})`}>
				<path d="M-150 -220 L-120 230 Q0 250 120 230 L150 -220" fill="rgba(170,215,240,0.35)" stroke={INK} strokeWidth={7} />
				<path d="M-143 -150 L-120 228 Q0 248 120 228 L143 -150 Z" fill="rgba(90,160,220,0.55)" />
				{/* dissolving grains */}
				{Array.from({length: 60}, (_, i) => {
					const gx = -100 + rnd(i * 1.7) * 200;
					const gy = -150 + ((frame * 2 + rnd(i * 3.1) * 380) % 380);
					return <rect key={i} x={gx} y={gy} width={6} height={6} fill="#FFFFFF" opacity={0.9 * heap} transform={`rotate(${i * 17} ${gx} ${gy})`} />;
				})}
				{/* heap at the bottom */}
				<path d={`M${-110 * heap} 226 Q0 ${226 - 120 * heap} ${110 * heap} 226 Z`} fill="#F8F6F0" stroke={INK} strokeWidth={heap > 0.05 ? 5 : 0} />
			</g>
			<text {...txt(44, UI.cyan)} x={x} y={y + 320}>
				1 LITRE OF WATER
			</text>
		</svg>
	);
};

/**
 * The drill hole in the mine roof, widening into a funnel as the water eats the
 * salt. `p` 0..1.
 */
export const HoleWiden: React.FC<{frame: number; p: number; x?: number; y?: number}> = ({frame, p, x = 1380, y = 540}) => {
	const top = 10 + p * 230;
	const bot = 7 + p * 110;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<g transform={`translate(${x} ${y})`}>
				<rect x={-380} y={-290} width={760} height={110} fill="#4A8AC8" stroke={INK} strokeWidth={6} />
				<text {...txt(34)} x={0} y={-225}>
					LAKE
				</text>
				<rect x={-380} y={-180} width={760} height={260} fill="#F2EEE6" stroke={INK} strokeWidth={6} />
				<text {...txt(34, '#8A8A90')} x={-240} y={-40}>
					SALT
				</text>
				{/* the funnel */}
				<path d={`M${-top / 2} -180 Q${-bot / 2 - 10} -50 ${-bot / 2} 80 L${bot / 2} 80 Q${bot / 2 + 10} -50 ${top / 2} -180 Z`} fill="#4A8AC8" stroke={INK} strokeWidth={5} />
				<rect x={-380} y={80} width={760} height={210} fill="#2A2630" stroke={INK} strokeWidth={6} />
				<text {...txt(30, UI.yellow)} x={-220} y={270}>
					MINE ROOM · 1,300 FT
				</text>
				{/* water pouring into the room */}
				{Array.from({length: 18}, (_, i) => {
					const xx = -bot / 2 + rnd(i * 2.3) * bot;
					const yy = 80 + ((frame * 9 + rnd(i * 5) * 200) % 200);
					return <rect key={i} x={xx} y={yy} width={5 + p * 6} height={30} fill="#9FD0F0" opacity={0.85} />;
				})}
				<path d={`M-380 290 H380 V${290 - p * 60} H-380 Z`} fill="#4A8AC8" opacity={0.8} />
			</g>
			<text {...txt(44, UI.yellow)} x={x} y={y + 360}>
				{p < 0.5 ? '14-INCH HOLE' : 'A GIANT DRAIN'}
			</text>
		</svg>
	);
};

/** Water heading for a drain, top view: rings that spin faster the smaller they are. */
export const SpinDrain: React.FC<{frame: number; x?: number; y?: number; r?: number}> = ({frame, x = 620, y = 540, r = 300}) => (
	<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
		<circle cx={x} cy={y} r={r} fill="#4A8AC8" stroke={INK} strokeWidth={7} />
		{[1, 0.75, 0.5, 0.28].map((k, i) => {
			const a = (frame * (1.2 / k)) % 360;
			return (
				<g key={k} transform={`rotate(${a} ${x} ${y})`}>
					<circle cx={x} cy={y} r={r * k * 0.92} fill="none" stroke="#CFE8F8" strokeWidth={5} strokeDasharray={`${40 * k} ${30 * k}`} opacity={0.8} />
					<path d={`M${x + r * k * 0.92} ${y} l-18 -22 M${x + r * k * 0.92} ${y} l18 -22`} stroke={i === 3 ? UI.yellow : '#FFFFFF'} strokeWidth={7} strokeLinecap="round" fill="none" transform={`rotate(-90 ${x + r * k * 0.92} ${y})`} />
				</g>
			);
		})}
		<circle cx={x} cy={y} r={26} fill="#0A1420" stroke={INK} strokeWidth={5} />
		<text {...txt(38, UI.cream)} x={x} y={y + r + 70}>
			A DRAIN, SEEN FROM ABOVE
		</text>
	</svg>
);

/** A figure skater spinning: arms out (`k`=0) to arms in (`k`=1), spinning faster. */
export const Skater: React.FC<{frame: number; k: number; x?: number; y?: number}> = ({frame, k, x = 1380, y = 560}) => {
	const rate = 0.12 + k * 0.5;
	const ph = frame * rate;
	const face = Math.cos(ph);
	const arm = 150 - k * 110;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<ellipse cx={x} cy={y + 260} rx={190} ry={34} fill="#CFE8F8" stroke={INK} strokeWidth={5} />
			<g transform={`translate(${x} ${y})`}>
				{/* motion streaks, more when faster */}
				{Array.from({length: Math.round(2 + k * 6)}, (_, i) => (
					<path key={i} d={`M${-150 - i * 6} ${-40 + i * 22} q150 -30 300 0`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.5} />
				))}
				<line x1={-arm * face} y1={-60} x2={arm * face} y2={-60} stroke="#E8668A" strokeWidth={22} strokeLinecap="round" />
				<path d="M-34 -110 L34 -110 L60 60 L-60 60 Z" fill="#E8668A" stroke={INK} strokeWidth={6} />
				<circle cx={0} cy={-150} r={40} fill="#F0C8A0" stroke={INK} strokeWidth={6} />
				<path d="M-40 -160 Q0 -210 40 -160 Q30 -190 0 -192 Q-30 -190 -40 -160" fill="#5A3A2A" />
				<line x1={-16} y1={60} x2={-10} y2={240} stroke="#F0C8A0" strokeWidth={18} strokeLinecap="round" />
				<line x1={16} y1={60} x2={12} y2={240} stroke="#F0C8A0" strokeWidth={18} strokeLinecap="round" />
				<rect x={-36} y={234} width={40} height={16} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
				<rect x={0} y={234} width={40} height={16} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
			</g>
			<text {...txt(38, k > 0.5 ? UI.yellow : UI.cream)} x={x} y={y + 340}>
				{k > 0.5 ? 'ARMS IN = FASTER' : 'ARMS OUT = SLOWER'}
			</text>
		</svg>
	);
};

/** Two side-by-side questions, then a NOT PROVEN stamp. */
export const WhyBoard: React.FC<{frame: number; at: number; stampAt: number}> = ({frame, at, stampAt}) => {
	const a = span(frame, at, at + 12);
	const b = span(frame, at + 10, at + 22);
	const s = span(frame, stampAt, stampAt + 6);
	const card = (x: number, title: string, p: number, kind: 'rig' | 'map') => (
		<g opacity={p} transform={`translate(${x} ${560 + (1 - p) * 60})`}>
			<rect x={-360} y={-300} width={720} height={560} rx={24} fill="#F4EEDC" stroke={INK} strokeWidth={8} />
			<text {...txt(40, '#1A1A2A')} x={0} y={-235} stroke="none">
				{title}
			</text>
			{/* a little map: mine tunnels and a rig dot */}
			{[0, 1, 2, 3].map((i) => (
				<rect key={i} x={-250} y={-150 + i * 80} width={500} height={34} fill="#C8C0B0" />
			))}
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={-250 + i * 118} y={-150} width={34} height={274} fill="#C8C0B0" />
			))}
			{kind === 'rig' ? (
				<g>
					<circle cx={40} cy={-40} r={22} fill="none" stroke="#2A8A3A" strokeWidth={6} strokeDasharray="8 6" />
					<circle cx={120} cy={10} r={20} fill="#C83A2A" stroke={INK} strokeWidth={5} />
					<path d="M44 -36 L112 4" stroke="#C83A2A" strokeWidth={6} strokeDasharray="10 8" />
					<text {...txt(30, '#1A1A2A')} x={0} y={200} stroke="none">
						Planned spot vs. drilled spot?
					</text>
				</g>
			) : (
				<g>
					<rect x={-250} y={-150} width={500} height={274} fill="none" stroke="#2A6AC8" strokeWidth={6} strokeDasharray="14 10" transform="translate(40 30)" />
					<circle cx={80} cy={-20} r={20} fill="#C83A2A" stroke={INK} strokeWidth={5} />
					<text {...txt(30, '#1A1A2A')} x={0} y={200} stroke="none">
						Map of the mine vs. the real mine?
					</text>
				</g>
			)}
			<text {...txt(150, '#C83A2A')} x={250} y={-60} opacity={0.35} stroke="none">
				?
			</text>
		</g>
	);
	return (
		<AbsoluteFill>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				{card(560, 'WAS THE RIG IN THE WRONG PLACE?', a, 'rig')}
				{card(1360, 'WAS THE MINE MAP WRONG?', b, 'map')}
				{s > 0.01 ? (
					<g transform={`translate(960 560) rotate(-12) scale(${2.2 - s * 1.2})`} opacity={s}>
						<rect x={-330} y={-80} width={660} height={160} rx={18} fill="rgba(255,255,255,0.15)" stroke="#D83A2A" strokeWidth={14} />
						<text fontFamily={`${PLATE}, ${FONT}`} fontWeight={700} fontSize={120} fill="#D83A2A" textAnchor="middle" x={0} y={42}>
							NOT PROVEN
						</text>
					</g>
				) : null}
			</svg>
		</AbsoluteFill>
	);
};

/** An Olympic pool seen from above, filling half way and flashing each second. */
export const PoolFill: React.FC<{frame: number; x?: number; y?: number}> = ({frame, x = 960, y = 560}) => {
	const t = (frame % 30) / 30;
	const fill = Math.min(1, t * 1.6) * 0.5;
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<g transform={`translate(${x} ${y})`}>
				<rect x={-420} y={-170} width={840} height={340} rx={14} fill="#E8E8F0" stroke={INK} strokeWidth={8} />
				<rect x={-400} y={-150} width={800 * fill} height={300} fill="#4AA8E8" />
				{[1, 2, 3, 4, 5, 6, 7].map((i) => (
					<line key={i} x1={-400} x2={400} y1={-150 + i * 37.5} y2={-150 + i * 37.5} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="20 14" opacity={0.7} />
				))}
				<text {...txt(44, UI.yellow)} x={0} y={240}>
					HALF AN OLYMPIC POOL · EVERY SECOND
				</text>
			</g>
		</svg>
	);
};
