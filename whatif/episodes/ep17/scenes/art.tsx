import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {HERO} from '../../../characters/Hero';
import {lerp, pop, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {Earth2D, Moon2D, rand, Stars} from '../../../flat/kit';

// Ep17 artwork, flat 2D: the Saturn V, the capsule inside and out, the
// Earth-Moon map, the broken lunar lander, a 1968 TV, the telegram, the
// re-entry fireball and the splashdown.

const INK = HERO.ink;

export const SvgBox: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
		{children}
	</svg>
);

// ---------------------------------------------------------------- Saturn V

/** The Saturn V, standing, base centre at (x, y), `h` pixels tall. `burn` 0-1 is the engine flame. */
export const SaturnV: React.FC<{x: number; y: number; h: number; burn?: number; frame?: number; stages?: 3 | 2 | 1}> = ({x, y, h, burn = 0, frame = 0, stages = 3}) => {
	const k = h / 363; // 1 unit = 1 foot
	const w = 33;
	const part = (y0: number, y1: number, w0: number, w1: number, fill: string, key: string) => (
		<path key={key} d={`M ${-w0 / 2} ${-y0} L ${-w1 / 2} ${-y1} L ${w1 / 2} ${-y1} L ${w0 / 2} ${-y0} Z`} fill={fill} stroke={INK} strokeWidth={1.1} />
	);
	const flick = 0.85 + 0.15 * Math.sin(frame * 1.7);
	const s1 = stages >= 3;
	const base = s1 ? 0 : stages === 2 ? 138 : 220;
	return (
		<g transform={`translate(${x} ${y}) scale(${k}) translate(0 ${base})`}>
			{burn > 0 ? (
				<g opacity={burn}>
					<ellipse cx={0} cy={(s1 ? 0 : -base) + 60 * burn * flick} rx={26} ry={70 * burn * flick} fill="#FFB347" />
					<ellipse cx={0} cy={(s1 ? 0 : -base) + 40 * burn * flick} rx={16} ry={46 * burn * flick} fill="#FFF1B0" />
				</g>
			) : null}
			{s1 ? (
				<>
					{/* fins and engines */}
					<path d="M -16.5 -8 L -24 6 L -16.5 -30 Z M 16.5 -8 L 24 6 L 16.5 -30 Z" fill="#E9ECF2" stroke={INK} strokeWidth={1.1} />
					{[-10, -3.5, 3.5, 10, 0].map((ex, i) => (
						<path key={i} d={`M ${ex - 3} 0 L ${ex - 4.5} 7 L ${ex + 4.5} 7 L ${ex + 3} 0 Z`} fill="#3B3A48" stroke={INK} strokeWidth={0.8} />
					))}
					{part(0, 138, w, w, '#F4F5F8', 's1')}
					{/* black roll pattern on the first stage */}
					<path d={`M ${-w / 2} -20 L 0 -20 L 0 -58 L ${-w / 2} -58 Z`} fill="#1D1C26" />
					<path d={`M 0 -58 L ${w / 2} -58 L ${w / 2} -96 L 0 -96 Z`} fill="#1D1C26" />
					<rect x={-w / 2} y={-138} width={w} height={6} fill="#1D1C26" />
					<text x={0} y={-108} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={4.2} fill="#1D1C26" transform="rotate(-90 0 -108)">
						USA
					</text>
				</>
			) : null}
			{stages >= 2 ? (
				<>
					{part(138, 220, w, w, '#F4F5F8', 's2')}
					<rect x={-w / 2} y={-220} width={w} height={5} fill="#1D1C26" />
					<rect x={-w / 2} y={-160} width={w / 2} height={18} fill="#1D1C26" />
				</>
			) : null}
			{part(220, 230, w, 21.7, '#E8EAF0', 'taper')}
			{part(230, 280, 21.7, 21.7, '#F4F5F8', 's3')}
			<rect x={-10.85} y={-262} width={10.85} height={14} fill="#1D1C26" />
			{part(280, 283, 21.7, 21.7, '#B8BDC8', 'iu')}
			{part(283, 311, 21.7, 13, '#F0F1F5', 'sla')}
			{part(311, 325, 13, 13, '#DADDE5', 'sm')}
			{part(325, 336, 13, 3, '#C9CED8', 'cm')}
			<rect x={-0.8} y={-361} width={1.6} height={25} fill="#C43B2C" />
			<path d="M -3 -336 L -1 -350 L 1 -350 L 3 -336 Z" fill="none" stroke="#C43B2C" strokeWidth={0.9} />
			<path d="M -1.2 -361 L 0 -366 L 1.2 -361 Z" fill="#C43B2C" />
		</g>
	);
};

/** A launch pad tower and a flat Florida dawn. */
export const PadScene: React.FC<{frame: number; burn: number; lift: number; shakeX?: number}> = ({frame, burn, lift, shakeX = 0}) => (
	<AbsoluteFill style={{background: 'linear-gradient(180deg,#1E2C6B 0%,#C86A7A 55%,#FFC07A 78%,#FFD9A0 100%)'}}>
		<SvgBox>
			<g transform={`translate(${shakeX} 0)`}>
				<rect x={0} y={900} width={1920} height={180} fill="#2B3B2E" />
				<rect x={0} y={890} width={1920} height={14} fill="#3D5240" />
				{/* tower */}
				<g transform="translate(1110 900)">
					<rect x={0} y={-760} width={70} height={760} fill="none" stroke="#B4413A" strokeWidth={8} />
					{Array.from({length: 19}, (_, i) => (
						<path key={i} d={`M 0 ${-i * 40} L 70 ${-(i + 1) * 40} M 70 ${-i * 40} L 0 ${-(i + 1) * 40}`} stroke="#B4413A" strokeWidth={4} />
					))}
					<rect x={-30} y={-780} width={130} height={20} fill="#B4413A" />
				</g>
				<rect x={760} y={880} width={400} height={30} fill="#5B5B66" />
				<SaturnV x={960} y={880 - lift} h={760} burn={burn} frame={frame} />
				{/* smoke */}
				{burn > 0
					? Array.from({length: 26}, (_, i) => {
							const side = i % 2 ? 1 : -1;
							const t = Math.min(1, burn * 1.2) * (0.4 + rand(i) * 0.6);
							const cx = 960 + side * (60 + rand(i + 5) * 520 * t);
							const cy = 880 - rand(i + 9) * 120 * t;
							return <circle key={i} cx={cx} cy={cy} r={50 + rand(i + 2) * 90 * t} fill="#F2E9E0" opacity={0.85} stroke="#D8CFC6" strokeWidth={4} />;
						})
					: null}
			</g>
		</SvgBox>
	</AbsoluteFill>
);

// ---------------------------------------------------------------- the capsule

/** The command and service module, side view, nose to the right. Centre at (x, y), `len` pixels long. */
export const Csm: React.FC<{x: number; y: number; len: number; rot?: number; fire?: number; frame?: number}> = ({x, y, len, rot = 0, fire = 0, frame = 0}) => {
	const k = len / 100;
	const flick = 0.85 + 0.15 * Math.sin(frame * 1.9);
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
			{fire > 0 ? (
				<g opacity={fire}>
					<path d={`M -50 -6 L ${-50 - 40 * flick} 0 L -50 6 Z`} fill="#9FD8FF" />
					<path d={`M -50 -3 L ${-50 - 22 * flick} 0 L -50 3 Z`} fill="#fff" />
				</g>
			) : null}
			<path d="M -50 -6 L -44 -10 L -44 10 L -50 6 Z" fill="#4A4A55" stroke={INK} strokeWidth={0.9} />
			<rect x={-44} y={-14} width={50} height={28} rx={1.5} fill="#D9DDE6" stroke={INK} strokeWidth={1.1} />
			{[-34, -22, -10].map((px) => (
				<rect key={px} x={px} y={-14} width={4} height={28} fill="#B6BCC9" />
			))}
			<rect x={-6} y={-6} width={8} height={12} fill="#2F2F3A" opacity={0.6} />
			<path d="M 6 -14 L 34 -4 Q 37 0 34 4 L 6 14 Z" fill="#E6E2D6" stroke={INK} strokeWidth={1.1} />
			<path d="M 12 -11 L 16 -10 L 16 -6 L 12 -7 Z" fill="#253458" />
			<path d="M 34 -4 Q 37 0 34 4" fill="none" stroke="#9A8F7A" strokeWidth={1.5} />
		</g>
	);
};

/** The inside of the capsule: grey walls, the instrument panel and a window showing `view`. */
export const Cabin: React.FC<{frame: number; view: React.ReactNode; shake?: {x: number; y: number}; red?: number}> = ({frame, view, shake = {x: 0, y: 0}, red = 0}) => (
	<AbsoluteFill style={{transform: `translate(${shake.x}px, ${shake.y}px) scale(1.03)`}}>
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#5D6676 0%,#434B59 60%,#2E343F 100%)'}} />
		<SvgBox>
			<defs>
				<clipPath id="win1">
					<path d="M 1270 190 L 1640 190 Q 1680 190 1676 230 L 1650 520 Q 1646 556 1610 556 L 1300 556 Q 1264 556 1262 520 L 1240 230 Q 1236 190 1270 190 Z" />
				</clipPath>
			</defs>
			{/* wall ribs */}
			{[200, 520, 840].map((rx) => (
				<rect key={rx} x={rx} y={140} width={26} height={800} fill="#3A414E" />
			))}
			{/* the instrument panel */}
			<rect x={120} y={150} width={1060} height={330} rx={20} fill="#2A2F3A" stroke={INK} strokeWidth={8} />
			{Array.from({length: 6}, (_, r) =>
				Array.from({length: 22}, (_, c) => {
					const on = rand(r * 40 + c) > 0.55;
					const blink = rand(r * 90 + c) > 0.9 ? Math.floor(frame / (10 + c)) % 2 : 1;
					return (
						<g key={`${r}-${c}`}>
							<rect x={160 + c * 46} y={182 + r * 46} width={30} height={30} rx={6} fill="#434957" />
							{on ? <circle cx={175 + c * 46} cy={197 + r * 46} r={7} fill={rand(r + c * 3) > 0.7 ? (red > 0.5 && rand(c) > 0.6 ? UI.red : UI.yellow) : UI.green} opacity={0.4 + 0.6 * blink} /> : <rect x={171 + c * 46} y={186 + r * 46} width={8} height={18} rx={3} fill="#D8DCE4" />}
						</g>
					);
				}),
			)}
			{/* the window */}
			<g clipPath="url(#win1)">
				<rect x={1230} y={180} width={460} height={390} fill="#03020A" />
				{view}
			</g>
			<path d="M 1270 190 L 1640 190 Q 1680 190 1676 230 L 1650 520 Q 1646 556 1610 556 L 1300 556 Q 1264 556 1262 520 L 1240 230 Q 1236 190 1270 190 Z" fill="none" stroke="#1E222B" strokeWidth={30} />
			<path d="M 1270 190 L 1640 190 Q 1680 190 1676 230 L 1650 520 Q 1646 556 1610 556 L 1300 556 Q 1264 556 1262 520 L 1240 230 Q 1236 190 1270 190 Z" fill="none" stroke="#8C95A6" strokeWidth={8} />
			{[
				[1262, 210],
				[1656, 210],
				[1280, 540],
				[1632, 540],
			].map(([bx, by]) => (
				<circle key={`${bx}${by}`} cx={bx} cy={by} r={9} fill="#9AA3B4" stroke={INK} strokeWidth={3} />
			))}
			<path d="M 1280 210 L 1400 210 L 1290 330 Z" fill="#fff" opacity={0.07} />
			{/* couch frames at the bottom */}
			<rect x={80} y={820} width={1760} height={40} rx={14} fill="#2B303A" />
			{[300, 760, 1220].map((cx) => (
				<path key={cx} d={`M ${cx - 170} 860 L ${cx - 140} 700 L ${cx + 140} 700 L ${cx + 170} 860 Z`} fill="#4E5563" stroke={INK} strokeWidth={8} />
			))}
		</SvgBox>
		{red > 0 ? <AbsoluteFill style={{background: `rgba(255,40,40,${0.12 * red})`}} /> : null}
	</AbsoluteFill>
);

/** A big close-up window frame (looking out). Children are the view, drawn in screen space. */
export const BigWindow: React.FC<{children: React.ReactNode; frost?: number}> = ({children, frost = 0}) => (
	<AbsoluteFill style={{background: '#2E343F'}}>
		<SvgBox>
			<defs>
				<clipPath id="bigwin">
					<path d="M 360 170 L 1560 170 Q 1660 170 1650 270 L 1600 840 Q 1590 930 1500 930 L 420 930 Q 330 930 320 840 L 270 270 Q 260 170 360 170 Z" />
				</clipPath>
			</defs>
			<rect x={0} y={0} width={1920} height={1080} fill="#3B4250" />
			<g clipPath="url(#bigwin)">
				<rect x={0} y={0} width={1920} height={1080} fill="#02020A" />
				{children}
				<path d="M 380 190 L 760 190 L 400 600 Z" fill="#fff" opacity={0.06 + frost * 0.1} />
			</g>
			<path d="M 360 170 L 1560 170 Q 1660 170 1650 270 L 1600 840 Q 1590 930 1500 930 L 420 930 Q 330 930 320 840 L 270 270 Q 260 170 360 170 Z" fill="none" stroke="#1C2028" strokeWidth={70} />
			<path d="M 360 170 L 1560 170 Q 1660 170 1650 270 L 1600 840 Q 1590 930 1500 930 L 420 930 Q 330 930 320 840 L 270 270 Q 260 170 360 170 Z" fill="none" stroke="#9AA3B4" strokeWidth={10} />
			{[
				[300, 230],
				[1620, 230],
				[350, 880],
				[1570, 880],
				[960, 150],
				[960, 952],
			].map(([bx, by]) => (
				<circle key={`${bx}${by}`} cx={bx} cy={by} r={14} fill="#A7AFBF" stroke={INK} strokeWidth={4} />
			))}
		</SvgBox>
	</AbsoluteFill>
);

// ---------------------------------------------------------------- the map

/**
 * The Earth-Moon map. The path goes out round the back of the Moon and home
 * (a figure of eight). `t` 0-1 is where the dot is: 0 = Earth, 0.42 = arriving,
 * 0.42-0.58 = in orbit round the Moon, 1 = home. `orbitTurns` adds laps.
 */
const E = {x: 380, y: 560};
const M = {x: 1520, y: 520};
const MR = 110;
export const pathPoint = (t: number, laps = 1): {x: number; y: number; behind: boolean} => {
	if (t < 0.42) {
		const u = t / 0.42;
		const x = lerp(E.x + 70, M.x - 10, u);
		const y = lerp(E.y - 40, M.y - MR - 26, u) - Math.sin(u * Math.PI) * 130;
		return {x, y, behind: false};
	}
	if (t < 0.58) {
		const u = (t - 0.42) / 0.16;
		const a = -Math.PI / 2 + u * Math.PI * 2 * laps;
		const x = M.x + Math.cos(a) * (MR + 26);
		const y = M.y + Math.sin(a) * (MR + 26);
		const behind = Math.cos(a) > 0.35;
		return {x, y, behind};
	}
	const u = (t - 0.58) / 0.42;
	const x = lerp(M.x - 10, E.x + 70, u);
	const y = lerp(M.y - MR - 26, E.y + 60, u) + Math.sin(u * Math.PI) * 150;
	return {x, y, behind: false};
};

export const MapShot: React.FC<{frame: number; t: number; laps?: number; signal?: number; lost?: boolean; trail?: boolean; labels?: boolean; ring?: boolean}> = ({frame, t, laps = 1, signal = 0, lost = false, trail = true, labels = true, ring = false}) => {
	const p = pathPoint(t, laps);
	const pts = Array.from({length: 120}, (_, i) => pathPoint((i / 119) * 1, 1));
	const d = pts.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
	const done = Array.from({length: 80}, (_, i) => pathPoint((i / 79) * t, laps));
	const dd = done.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 80% at 50% 45%, #0E0D2C 0%, #03020A 80%)'}}>
			<SvgBox>
				<Stars frame={frame} seed={7} n={160} />
				<path d={d} fill="none" stroke="#FFF3D6" strokeOpacity={0.28} strokeWidth={5} strokeDasharray="14 16" />
				{trail ? <path d={dd} fill="none" stroke={UI.yellow} strokeWidth={7} strokeLinecap="round" /> : null}
				{ring ? <circle cx={M.x} cy={M.y} r={MR + 26} fill="none" stroke={UI.yellow} strokeWidth={4} strokeOpacity={0.8} /> : null}
				<Earth2D x={E.x} y={E.y} r={120} frame={frame} id="map" />
				<Moon2D x={M.x} y={M.y} r={MR} id="map" dark={0.6} />
				{signal > 0 ? (
					<line
						x1={E.x + 90}
						y1={E.y - 60}
						x2={lerp(E.x + 90, p.x, signal)}
						y2={lerp(E.y - 60, p.y, signal)}
						stroke={lost ? UI.red : '#7FE0FF'}
						strokeWidth={5}
						strokeDasharray={lost ? '6 22' : '18 10'}
						strokeDashoffset={-frame * 4}
						opacity={lost ? 0.5 : 0.9}
					/>
				) : null}
				<g transform={`translate(${p.x} ${p.y})`} opacity={p.behind ? 0.35 : 1}>
					<circle r={26 + 6 * Math.sin(frame * 0.3)} fill={UI.yellow} opacity={0.25} />
					<circle r={14} fill={UI.yellow} stroke={INK} strokeWidth={5} />
				</g>
				{labels ? (<>
				<text x={E.x} y={E.y + 190} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={UI.cream}>
					EARTH
				</text>
				<text x={M.x} y={M.y + 180} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={UI.cream}>
					MOON
				</text>
				</>) : null}
			</SvgBox>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- props

/** The spidery lunar module, with red problem tags popping on. */
export const BrokenLander: React.FC<{frame: number; at: number; x?: number; y?: number; s?: number}> = ({frame, at, x = 760, y = 640, s = 1}) => {
	const tags = Array.from({length: 14}, (_, i) => ({x: (rand(i + 1) - 0.5) * 420, y: (rand(i + 21) - 0.7) * 380, at: at + i * 5}));
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			{/* legs */}
			{[-1, 1].map((sd) => (
				<g key={sd}>
					<path d={`M ${sd * 110} 40 L ${sd * 230} 220 L ${sd * 190} 220`} stroke="#C9A646" strokeWidth={14} fill="none" strokeLinejoin="round" />
					<ellipse cx={sd * 230} cy={226} rx={40} ry={10} fill="#C9A646" stroke={INK} strokeWidth={5} />
				</g>
			))}
			<path d="M -150 40 L -120 -60 L 120 -60 L 150 40 Z" fill="#D9B44A" stroke={INK} strokeWidth={8} />
			<path d="M -110 -60 L -130 -200 L -40 -250 L 80 -240 L 130 -170 L 110 -60 Z" fill="#B9BEC9" stroke={INK} strokeWidth={8} />
			<path d="M -60 -170 L -20 -200 L 20 -170 Z" fill="#253458" stroke={INK} strokeWidth={5} />
			<rect x={-14} y={-290} width={28} height={50} fill="#9AA1AE" stroke={INK} strokeWidth={5} />
			<path d="M 30 -250 L 80 -310" stroke={INK} strokeWidth={6} />
			<circle cx={84} cy={-316} r={18} fill="#E6E9EF" stroke={INK} strokeWidth={5} />
			{tags.map((tg, i) => {
				const p = pop(frame, tg.at, 300);
				return p > 0.01 ? (
					<g key={i} transform={`translate(${tg.x} ${tg.y}) scale(${p}) rotate(${(rand(i + 50) - 0.5) * 30})`}>
						<rect x={-34} y={-22} width={68} height={44} rx={8} fill={UI.red} stroke={INK} strokeWidth={5} />
						<text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill="#fff">
							!
						</text>
					</g>
				) : null;
			})}
		</g>
	);
};

/** A 1960s TV set in a living room showing a grey Moon. */
export const Tv1968: React.FC<{frame: number; x?: number; y?: number; s?: number; glow?: number}> = ({frame, x = 960, y = 600, s = 1, glow = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-300} y={-230} width={600} height={430} rx={40} fill="#7A4A2A" stroke={INK} strokeWidth={10} />
		<rect x={-300} y={-230} width={600} height={40} rx={20} fill="#946039" />
		<rect x={-250} y={-180} width={420} height={320} rx={50} fill="#1C2024" stroke={INK} strokeWidth={8} />
		<g>
			<rect x={-238} y={-168} width={396} height={296} rx={44} fill="#3A3F45" />
			<circle cx={-40} cy={-20} r={120} fill="#8A8F94" opacity={0.95} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<circle key={i} cx={-40 + (rand(i + 3) - 0.5) * 160} cy={-20 + (rand(i + 9) - 0.5) * 160} r={8 + rand(i) * 20} fill="#6E7378" />
			))}
			{Array.from({length: 26}, (_, i) => (
				<rect key={`s${i}`} x={-238} y={-168 + i * 11.4} width={396} height={3} fill="#fff" opacity={0.04 + 0.05 * Math.abs(Math.sin(frame * 0.4 + i))} />
			))}
			<rect x={-238} y={-168} width={396} height={296} rx={44} fill="#BFE6FF" opacity={0.06 * glow} />
		</g>
		{[0, 1].map((i) => (
			<circle key={i} cx={230} cy={-110 + i * 90} r={26} fill="#C9A06B" stroke={INK} strokeWidth={6} />
		))}
		<rect x={200} y={60} width={60} height={90} rx={8} fill="#5A3820" />
		{[-200, 200].map((lx) => (
			<path key={lx} d={`M ${lx} 200 L ${lx * 1.15} 330`} stroke="#5A3820" strokeWidth={18} strokeLinecap="round" />
		))}
		<path d="M -40 -230 L -150 -420 M 40 -230 L 160 -410" stroke="#9AA1AE" strokeWidth={8} strokeLinecap="round" />
	</g>
);

/** The telegram. */
export const Telegram: React.FC<{frame: number; at: number; lines: string[]}> = ({frame, at, lines}) => {
	const p = pop(frame, at, 180);
	return (
		<div
			style={{
				position: 'absolute',
				left: 960,
				top: 540,
				width: 1120,
				transform: `translate(-50%, -50%) rotate(${-3 + (1 - p) * 10}deg) scale(${0.6 + p * 0.4})`,
				opacity: Math.min(1, p * 1.5),
				background: 'linear-gradient(180deg,#F6E7C4,#EBD6A8)',
				border: '4px solid #8A6A3A',
				borderRadius: 10,
				boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
				padding: '40px 60px 54px',
				fontFamily: '"DejaVu Sans Mono", "Courier New", monospace',
				fontWeight: 700,
				color: '#2A1E10',
			}}
		>
			<div style={{fontFamily: FONT, fontSize: 64, letterSpacing: 10, textAlign: 'center', color: '#7A2A1A'}}>TELEGRAM</div>
			<div style={{height: 4, background: '#8A6A3A', margin: '16px 0 26px'}} />
			{lines.map((l, i) => {
				const show = span(frame, at + 14 + i * 16, at + 30 + i * 16);
				const n = Math.floor(l.length * show);
				return (
					<div key={i} style={{fontSize: 62, lineHeight: 1.3, minHeight: 80}}>
						{l.slice(0, n)}
					</div>
				);
			})}
		</div>
	);
};

/** The capsule coming in through the air: a glowing cone with a long fiery trail. */
export const Fireball: React.FC<{frame: number; x: number; y: number; s?: number; heat?: number}> = ({frame, x, y, s = 1, heat = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(-28) scale(${s})`}>
		{Array.from({length: 18}, (_, i) => {
			const l = 120 + i * 60;
			const wob = Math.sin(frame * 0.6 + i) * 10;
			return <ellipse key={i} cx={-l} cy={wob} rx={90 + i * 6} ry={40 + i * 5} fill={i < 4 ? '#FFF4C2' : i < 9 ? '#FFB347' : '#FF6A2A'} opacity={heat * (0.75 - i * 0.04)} />;
		})}
		<circle cx={20} cy={0} r={95} fill="#FFE08A" opacity={0.6 * heat} />
		<path d="M 60 -70 Q 80 0 60 70 L -40 30 L -40 -30 Z" fill="#5A4A3A" stroke={INK} strokeWidth={8} />
		<path d="M 60 -70 Q 80 0 60 70" stroke="#FFF1B0" strokeWidth={18 * heat} fill="none" />
	</g>
);

/** The splashdown: sea, the capsule (upside down then upright), three orange balloons, a ship far away. */
export const Splash: React.FC<{frame: number; hit: number; flip: number; bags: number; right: number; ship: number}> = ({frame, hit, flip, bags, right, ship}) => {
	const drop = 1 - span(frame, hit - 40, hit);
	const bob = Math.sin(frame * 0.12) * 8;
	const capY = 640 - drop * 700 + (frame > hit ? bob : 0);
	const rot = flip * 180 * (1 - right);
	const t = frame - hit;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#7FC6F2 0%,#BFE4F7 45%,#1F6FA8 46%,#0E3F6E 100%)'}}>
			<SvgBox>
				{/* ship */}
				<g transform={`translate(${lerp(2100, 1560, ship)} 492)`} opacity={ship > 0 ? 1 : 0}>
					<path d="M -180 0 L 170 0 L 150 26 L -160 26 Z" fill="#59606E" />
					<rect x={-120} y={-12} width={240} height={12} fill="#6B7383" />
					<rect x={10} y={-44} width={34} height={32} fill="#6B7383" />
					<rect x={22} y={-70} width={8} height={26} fill="#6B7383" />
				</g>
				{/* swell lines */}
				{Array.from({length: 14}, (_, i) => (
					<path key={i} d={`M ${-100 + ((i * 160 + frame * 2) % 2100)} ${560 + (i % 5) * 90} q 40 -14 80 0`} stroke="#9FD3F5" strokeOpacity={0.45} strokeWidth={6} fill="none" />
				))}
				{/* parachutes coming down */}
				{drop > 0.02 ? (
					<g transform={`translate(960 ${capY - 360})`}>
						{[-170, 0, 170].map((px) => (
							<g key={px}>
								<path d={`M ${px - 120} 0 Q ${px} -130 ${px + 120} 0 Z`} fill={px === 0 ? '#fff' : '#E8523A'} stroke={INK} strokeWidth={6} />
								<path d={`M ${px - 120} 0 L 0 300 M ${px + 120} 0 L 0 300`} stroke="#ddd" strokeWidth={2} />
							</g>
						))}
					</g>
				) : null}
				<g transform={`translate(960 ${capY}) rotate(${rot})`}>
					<path d="M -110 60 L -60 -80 L 60 -80 L 110 60 Q 0 90 -110 60 Z" fill="#C9CED8" stroke={INK} strokeWidth={8} />
					<path d="M -110 60 Q 0 90 110 60 L 100 80 Q 0 108 -100 80 Z" fill="#8F6A3A" stroke={INK} strokeWidth={6} />
					<rect x={-40} y={-60} width={30} height={30} rx={6} fill="#253458" />
					{bags > 0
						? [-45, 0, 45].map((bx, i) => {
								const b = pop(frame, hit + 40 + i * 6, 160) * bags;
								return <circle key={bx} cx={bx} cy={-80 - 40 * b} r={38 * b} fill="#FF8A2A" stroke={INK} strokeWidth={6} />;
							})
						: null}
				</g>
				{/* the splash */}
				{t >= 0 && t < 40
					? Array.from({length: 22}, (_, i) => {
							const a = Math.PI + (i / 21) * Math.PI;
							const r0 = (t / 40) * (180 + rand(i) * 200);
							return <circle key={i} cx={960 + Math.cos(a) * r0} cy={650 + Math.sin(a) * r0 * 0.9 + (t / 40) ** 2 * 220} r={18 + rand(i + 4) * 22} fill="#E8F6FF" opacity={1 - t / 40} />;
						})
					: null}
				<rect x={0} y={680} width={1920} height={400} fill="#0E3F6E" opacity={0.35} />
			</SvgBox>
		</AbsoluteFill>
	);
};

/** The guidance computer keypad and display. `wipe` 0-1 makes the numbers vanish. */
export const Dsky: React.FC<{frame: number; wipe: number; x?: number; y?: number; s?: number}> = ({frame, wipe, x = 700, y = 560, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-330} y={-330} width={660} height={660} rx={26} fill="#4A505C" stroke={INK} strokeWidth={10} />
		<rect x={-290} y={-290} width={580} height={250} rx={12} fill="#0D1410" />
		{[0, 1, 2].map((r) => {
			const digits = ['+12045', '-00317', '+31662'][r];
			return (
				<text
					key={r}
					x={250}
					y={-210 + r * 74}
					textAnchor="end"
					fontFamily='"DejaVu Sans Mono", monospace'
					fontWeight={700}
					fontSize={68}
					fill="#7CF2A0"
					opacity={Math.max(0, 1 - wipe * 1.6 + r * 0.25) * (0.85 + 0.15 * Math.sin(frame * 0.5 + r))}
				>
					{digits.split('').map((ch, i) => (rand(r * 10 + i) < wipe ? ' ' : ch)).join('')}
				</text>
			);
		})}
		{Array.from({length: 3}, (_, r) =>
			Array.from({length: 6}, (_, c) => (
				<g key={`${r}${c}`}>
					<rect x={-280 + c * 94} y={10 + r * 98} width={78} height={78} rx={10} fill="#D8DCE4" stroke={INK} strokeWidth={4} />
					<text x={-241 + c * 94} y={62 + r * 98} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#2A2F3A">
						{['VERB', 'NOUN', '+', '-', '7', '8', 'CLR', 'PRO', '4', '5', '6', 'KEY', 'ENTR', 'RSET', '1', '2', '3', '0'][r * 6 + c]}
					</text>
				</g>
			)),
		)}
	</g>
);

/** A calendar page that flips through months. */
export const Calendar: React.FC<{frame: number; at: number; months: string[]; x?: number; y?: number; every?: number}> = ({frame, at, months, x = 1420, y = 560, every = 10}) => {
	const i = Math.max(0, Math.min(months.length - 1, Math.floor((frame - at) / every)));
	const p = pop(frame, at - 10, 220);
	return (
		<g transform={`translate(${x} ${y}) scale(${p})`}>
			<rect x={-200} y={-220} width={400} height={440} rx={26} fill="#FFF3D6" stroke={INK} strokeWidth={10} />
			<rect x={-200} y={-220} width={400} height={120} rx={26} fill={UI.red} stroke={INK} strokeWidth={10} />
			<text x={0} y={-140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill="#fff">
				{months[i]}
			</text>
			<text x={0} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={190} fill={INK}>
				1968
			</text>
			<text x={0} y={90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={190} fill="none">
				{''}
			</text>
		</g>
	);
};
