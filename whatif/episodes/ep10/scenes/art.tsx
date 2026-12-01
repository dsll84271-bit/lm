import React from 'react';
import {FONT} from '../../../brand/fonts';
import {lerp, span} from '../../../components/stage';
import {UI} from '../../../components/ui';

// Flat 2D illustrations for the science beats in Episode 10. Each draws in
// its own SVG box and fills whatever it is put in.

const rand = (seed: number) => {
	let s = seed;
	return () => {
		s = (s * 16807) % 2147483647;
		return (s - 1) / 2147483646;
	};
};
const INK = '#140A28';
const txt = (size: number, color: string = UI.cream): React.CSSProperties => ({fontFamily: FONT, fontWeight: 700, fontSize: size, fill: color});

const Svg: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
	<svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
		{children}
	</svg>
);

// ---------------------------------------------------------------- the night sky

/**
 * The northern sky, full frame: the Little Dipper with Polaris, Cepheus with
 * Errai, and a ring for true north that slides from Polaris (shift 0) to
 * halfway towards Errai (shift 1).
 */
export const SkyChart: React.FC<{frame: number; shift: number; labels?: boolean}> = ({frame, shift, labels = true}) => {
	const r = rand(5);
	const stars = [...Array(260)].map((_, i) => {
		const x = r() * 1920;
		const y = r() * 1080;
		const s = 0.8 + r() * 2.2;
		const tw = 0.5 + 0.5 * Math.sin(frame * 0.1 + i);
		return <circle key={i} cx={x} cy={y} r={s} fill="#FFFFFF" opacity={0.25 + tw * 0.5} />;
	});
	const P = [840, 560];
	const E = [1340, 300];
	const dipper = [P, [760, 610], [700, 650], [640, 700], [560, 690], [540, 770], [640, 790], [640, 700]];
	const cep = [E, [1440, 380], [1420, 500], [1300, 520], [1250, 400], E, [1380, 190]];
	const N = [lerp(P[0], (P[0] + E[0]) / 2, shift), lerp(P[1], (P[1] + E[1]) / 2, shift)];
	const ring = (x: number, y: number, col: string, op = 1) => (
		<g opacity={op}>
			<circle cx={x} cy={y} r={44} fill="none" stroke={col} strokeWidth={5} />
			<line x1={x - 64} y1={y} x2={x + 64} y2={y} stroke={col} strokeWidth={3} />
			<line x1={x} y1={y - 64} x2={x} y2={y + 64} stroke={col} strokeWidth={3} />
		</g>
	);
	return (
		<Svg w={1920} h={1080}>
			<defs>
				<radialGradient id="skyg" cx="50%" cy="40%" r="75%">
					<stop offset="0%" stopColor="#1E2260" />
					<stop offset="100%" stopColor="#05030C" />
				</radialGradient>
			</defs>
			<rect width={1920} height={1080} fill="url(#skyg)" />
			{stars}
			<polyline points={dipper.map((p) => p.join(',')).join(' ')} fill="none" stroke="#7FA8FF" strokeWidth={2} opacity={0.5} />
			<polyline points={cep.map((p) => p.join(',')).join(' ')} fill="none" stroke="#7FA8FF" strokeWidth={2} opacity={0.5} />
			{[...dipper, ...cep].map((p, i) => (
				<circle key={i} cx={p[0]} cy={p[1]} r={6} fill="#FFFFFF" />
			))}
			<circle cx={P[0]} cy={P[1]} r={13} fill="#FFF8D8" />
			<circle cx={E[0]} cy={E[1]} r={11} fill="#FFE0B8" />
			{labels ? (
				<>
					<text x={P[0] - 30} y={P[1] + 60} textAnchor="end" style={txt(40, UI.yellow)}>POLARIS</text>
					<text x={E[0] + 30} y={E[1] - 20} style={txt(40, '#FFC890')}>ERRAI</text>
				</>
			) : null}
			{shift > 0.02 ? <line x1={P[0]} y1={P[1]} x2={N[0]} y2={N[1]} stroke={UI.cyan} strokeWidth={4} strokeDasharray="12 10" /> : null}
			{ring(N[0], N[1], UI.cyan)}
			{labels ? (
				<text x={N[0] + 70} y={N[1] + 90} style={txt(36, UI.cyan)}>
					TRUE NORTH {shift > 0.5 ? '· 3026' : '· 2026'}
				</text>
			) : null}
		</Svg>
	);
};

/** A spinning top that wobbles, for Earth's slow wobble. */
export const Wobble: React.FC<{frame: number}> = ({frame}) => {
	const a = frame * 0.04;
	const tilt = 23;
	const tx = Math.cos(a) * 60;
	return (
		<Svg w={500} h={500}>
			<ellipse cx={250} cy={120} rx={70} ry={18} fill="none" stroke={UI.cyan} strokeWidth={3} strokeDasharray="8 8" />
			<g transform={`translate(250 300) rotate(${tilt * Math.cos(a)})`}>
				<line x1={0} y1={-200} x2={0} y2={170} stroke={UI.yellow} strokeWidth={5} />
				<circle cx={0} cy={0} r={120} fill="#2E8AE8" stroke={INK} strokeWidth={6} />
				<path d={`M ${-60 + tx * 0.3} -60 q 40 -30 80 0 q 20 40 -20 60 q -50 10 -60 -60 z`} fill="#3AB87A" />
				<path d={`M ${10 + tx * 0.3} 30 q 50 -10 70 30 q -10 40 -60 30 z`} fill="#3AB87A" />
			</g>
			<circle cx={250 + tx} cy={120} r={9} fill={UI.cyan} />
		</Svg>
	);
};

// ---------------------------------------------------------------- strawberry and ice

/** A strawberry: `frozen` frosts it, `mush` slumps it into a puddle. */
export const Strawberry: React.FC<{frozen: number; mush: number; x?: number; y?: number; s?: number}> = ({frozen, mush, x = 250, y = 260, s = 1}) => {
	const sq = 1 - mush * 0.45;
	return (
		<g transform={`translate(${x} ${y}) scale(${s * (1 + mush * 0.25)} ${s * sq})`}>
			{mush > 0.05 ? <ellipse cx={0} cy={150} rx={150 * mush} ry={22 * mush} fill="#C8203A" opacity={0.7} /> : null}
			<path d="M 0 150 C -140 90 -150 -40 -90 -90 C -40 -120 40 -120 90 -90 C 150 -40 140 90 0 150 Z" fill={frozen > 0.5 ? '#E8607A' : '#E8303A'} stroke={INK} strokeWidth={8} />
			{[...Array(16)].map((_, i) => (
				<ellipse key={i} cx={-70 + (i % 4) * 46 + (Math.floor(i / 4) % 2) * 20} cy={-50 + Math.floor(i / 4) * 45} rx={6} ry={9} fill="#FFE07A" />
			))}
			<path d="M -70 -95 L -30 -120 L 0 -100 L 30 -125 L 70 -95 L 30 -100 L 0 -140 L -30 -100 Z" fill="#3AB87A" stroke={INK} strokeWidth={6} />
			{frozen > 0.05 ? <path d="M 0 150 C -140 90 -150 -40 -90 -90 C -40 -120 40 -120 90 -90 C 150 -40 140 90 0 150 Z" fill="#E8F6FF" opacity={frozen * 0.55} /> : null}
		</g>
	);
};

/** One spiky ice crystal. */
const Ice: React.FC<{x: number; y: number; r: number; rot?: number}> = ({x, y, r, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		{[0, 60, 120].map((a) => (
			<g key={a} transform={`rotate(${a})`}>
				<line x1={-r} y1={0} x2={r} y2={0} stroke="#E8FAFF" strokeWidth={Math.max(2, r * 0.14)} strokeLinecap="round" />
				<line x1={r * 0.5} y1={0} x2={r * 0.75} y2={-r * 0.22} stroke="#E8FAFF" strokeWidth={Math.max(1.5, r * 0.08)} />
				<line x1={r * 0.5} y1={0} x2={r * 0.75} y2={r * 0.22} stroke="#E8FAFF" strokeWidth={Math.max(1.5, r * 0.08)} />
				<line x1={-r * 0.5} y1={0} x2={-r * 0.75} y2={-r * 0.22} stroke="#E8FAFF" strokeWidth={Math.max(1.5, r * 0.08)} />
				<line x1={-r * 0.5} y1={0} x2={-r * 0.75} y2={r * 0.22} stroke="#E8FAFF" strokeWidth={Math.max(1.5, r * 0.08)} />
			</g>
		))}
	</g>
);

/**
 * Cells under the microscope like water balloons. `ice` grows crystals inside
 * them; `tear` rips the walls open. `glass` instead turns them clear and
 * shiny (no crystals).
 */
export const Cells: React.FC<{frame: number; ice: number; tear: number; glass?: number; w?: number; h?: number}> = ({frame, ice, tear, glass = 0, w = 1000, h = 640}) => {
	const cells = [];
	const cols = 5;
	const rows = 3;
	const cw = w / cols;
	const ch = h / rows;
	for (let j = 0; j < rows; j++) {
		for (let i = 0; i < cols; i++) {
			const cx = cw * (i + 0.5) + (j % 2) * 30;
			const cy = ch * (j + 0.5);
			const k = j * cols + i;
			const wob = Math.sin(frame * 0.08 + k) * 4;
			const fill = glass > 0 ? `rgba(200,240,255,${0.35 + glass * 0.4})` : tear > 0.3 ? '#C8506A' : '#F07A90';
			const gap = tear * 60;
			cells.push(
				<g key={k}>
					<ellipse cx={cx} cy={cy} rx={cw * 0.42 + wob} ry={ch * 0.4 - wob} fill={fill} stroke={INK} strokeWidth={7} strokeDasharray={tear > 0.02 ? `${400 - gap * 3} ${gap}` : undefined} />
					<circle cx={cx + 10} cy={cy - 6} r={cw * 0.08} fill={glass > 0 ? '#9FD8F0' : '#8A2A4A'} />
					{glass > 0.3 ? <path d={`M ${cx - cw * 0.25} ${cy - ch * 0.18} q 20 -18 50 -14`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={glass} strokeLinecap="round" /> : null}
					{ice > 0.02 ? <Ice x={cx - 18} y={cy + 8} r={ice * cw * 0.36} rot={k * 23} /> : null}
					{ice > 0.4 ? <Ice x={cx + 30} y={cy - 20} r={(ice - 0.4) * cw * 0.3} rot={k * 41} /> : null}
					{tear > 0.3
						? [...Array(5)].map((_, d) => (
								<circle key={d} cx={cx + Math.cos(d * 1.3 + k) * cw * (0.45 + tear * 0.15)} cy={cy + Math.sin(d * 1.3 + k) * ch * (0.42 + tear * 0.15)} r={8} fill="#C8203A" opacity={tear} />
							))
						: null}
				</g>,
			);
		}
	}
	return (
		<Svg w={w} h={h}>
			<rect width={w} height={h} fill={glass > 0 ? '#1A3048' : '#3A1A2A'} />
			{cells}
		</Svg>
	);
};

// ---------------------------------------------------------------- a body outline

/**
 * A simple body outline. `water` fills it blue; `flow` (0..1) runs gold
 * antifreeze down from the top; `glass` turns it clear and shiny; `warm` (0..1)
 * turns glass back to warm pink, either all at once (`even`) or from the
 * outside in, which cracks it.
 */
export const Body: React.FC<{frame: number; flow?: number; glass?: number; warm?: number; even?: boolean; crack?: number; w?: number; h?: number}> = ({frame, flow = 0, glass = 0, warm = 0, even = true, crack = 0, w = 400, h = 640}) => {
	const shape = 'M 200 40 a 60 60 0 1 1 -0.1 0 Z M 120 170 q 80 -20 160 0 l 30 200 l -40 0 l -10 -120 l 0 330 l -45 0 l -15 -200 l -15 200 l -45 0 l 0 -330 l -10 120 l -40 0 Z';
	const top = 30 + flow * 600;
	const base = glass > 0.5 ? '#BFEFFF' : '#4A9AF0';
	const warmCol = '#FFA8A0';
	return (
		<Svg w={w} h={h}>
			<defs>
				<clipPath id="bodyclip">
					<path d={shape} />
				</clipPath>
				<radialGradient id="warmIn" cx="50%" cy="50%" r="60%">
					<stop offset="0%" stopColor={warmCol} />
					<stop offset={`${warm * 100}%`} stopColor={warmCol} />
					<stop offset={`${Math.min(100, warm * 100 + 2)}%`} stopColor="rgba(0,0,0,0)" />
				</radialGradient>
			</defs>
			<g clipPath="url(#bodyclip)">
				<rect width={w} height={h} fill={base} />
				{flow > 0 && glass < 0.5 ? <rect x={0} y={0} width={w} height={top} fill="#FFD84A" opacity={0.85} /> : null}
				{flow > 0 && flow < 1 && glass < 0.5 ? (
					<path d={`M 0 ${top} ${[...Array(9)].map((_, i) => `Q ${i * 50 + 25} ${top + Math.sin(frame * 0.3 + i) * 14} ${i * 50 + 50} ${top}`).join(' ')} L ${w} 0 L 0 0 Z`} fill="#FFD84A" opacity={0.85} />
				) : null}
				{glass > 0 ? <rect width={w} height={h} fill="#E8FAFF" opacity={glass * 0.5} /> : null}
				{glass > 0.3
					? [...Array(6)].map((_, i) => <line key={i} x1={60 + i * 60} y1={-20} x2={i * 60 - 80} y2={h} stroke="#FFFFFF" strokeWidth={10} opacity={0.35 * glass} />)
					: null}
				{warm > 0 ? (even ? <rect width={w} height={h} fill={warmCol} opacity={warm} /> : <rect width={w} height={h} fill={warmCol} opacity={0.9} mask="url(#none)" style={{opacity: 0}} />) : null}
				{warm > 0 && !even ? <path d={shape} fill="none" stroke={warmCol} strokeWidth={warm * 70} /> : null}
			</g>
			<path d={shape} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
			{crack > 0 ? (
				<polyline points={`200,90 185,170 215,230 180,320 210,400 190,${400 + crack * 200}`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray={`${crack * 700} 700`} />
			) : null}
			{glass > 0.5
				? [...Array(8)].map((_, i) => {
						const tw = Math.max(0, Math.sin(frame * 0.2 + i * 1.7));
						return <circle key={i} cx={130 + ((i * 53) % 140)} cy={100 + ((i * 97) % 460)} r={4 + tw * 5} fill="#FFFFFF" opacity={tw} />;
					})
				: null}
		</Svg>
	);
};

// ---------------------------------------------------------------- thermometer

export const Thermo: React.FC<{temp: number; w?: number; h?: number; marks?: Array<[number, string]>}> = ({temp, w = 260, h = 640, marks = [[37, 'YOU 37°'], [0, 'ICE 0°'], [-89, 'ANTARCTICA −89°'], [-196, 'LIQUID NITROGEN −196°']]}) => {
	const y = (t: number) => lerp(70, h - 110, (40 - t) / 240);
	return (
		<Svg w={w + 300} h={h}>
			<rect x={w / 2 - 28} y={50} width={56} height={h - 130} rx={28} fill="#1E2236" stroke="#C9D2DC" strokeWidth={6} />
			<circle cx={w / 2} cy={h - 70} r={50} fill={temp < -50 ? UI.cyan : UI.red} stroke="#C9D2DC" strokeWidth={6} />
			<rect x={w / 2 - 16} y={y(temp)} width={32} height={h - 70 - y(temp)} fill={temp < -50 ? UI.cyan : UI.red} />
			{marks.map(([t, l]) => (
				<g key={l}>
					<line x1={w / 2 + 32} y1={y(t)} x2={w / 2 + 60} y2={y(t)} stroke="#C9D2DC" strokeWidth={4} />
					<text x={w / 2 + 72} y={y(t) + 12} style={txt(32, t === -196 ? UI.cyan : UI.cream)}>
						{l}
					</text>
				</g>
			))}
		</Svg>
	);
};

// ---------------------------------------------------------------- germs

const Germ: React.FC<{x: number; y: number; r: number; color: string; spikes: number; kind: number; rot: number}> = ({x, y, r, color, spikes, kind, rot}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		{[...Array(spikes)].map((_, i) => {
			const a = (i / spikes) * Math.PI * 2;
			return (
				<g key={i}>
					<line x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * r * 1.4} y2={Math.sin(a) * r * 1.4} stroke={INK} strokeWidth={4} />
					<circle cx={Math.cos(a) * r * 1.45} cy={Math.sin(a) * r * 1.45} r={kind === 1 ? 7 : 5} fill={kind === 2 ? '#FFD84A' : color} stroke={INK} strokeWidth={3} />
				</g>
			);
		})}
		{kind === 2 ? <rect x={-r} y={-r * 0.7} width={r * 2} height={r * 1.4} rx={r * 0.5} fill={color} stroke={INK} strokeWidth={5} /> : <circle r={r} fill={color} stroke={INK} strokeWidth={5} />}
		<circle cx={-r * 0.3} cy={-r * 0.2} r={r * 0.18} fill="#FFFFFF" opacity={0.5} />
	</g>
);

/** The microscope view: germs from 2026 (`future` 0) or 3026 (`future` 1), and your body's defenders. */
export const Germs: React.FC<{frame: number; future: number; confused: number; w?: number; h?: number}> = ({frame, future, confused, w = 1000, h = 640}) => {
	const r = rand(3);
	const items = [...Array(9)].map((_, i) => ({x: 120 + r() * (w - 240), y: 100 + r() * (h - 200), s: r()}));
	const old = ['#7CF2A0', '#B88AFF', '#7CF2A0'];
	const neu = ['#FF5AD8', '#FF8A3D', '#3AE8E8'];
	return (
		<Svg w={w} h={h}>
			<rect width={w} height={h} fill="#1A2A1E" />
			<circle cx={w / 2} cy={h / 2} r={h * 0.48} fill="#E8F4D8" stroke="#2A2A2A" strokeWidth={14} />
			<g>
				{items.map((it, i) => {
					const dx = Math.sin(frame * 0.05 + i) * 12;
					const dy = Math.cos(frame * 0.04 + i * 2) * 10;
					const f = future > 0.5;
					return (
						<Germ key={i} x={w / 2 + (it.x - w / 2) * 0.8 + dx} y={h / 2 + (it.y - h / 2) * 0.8 + dy} r={f ? 26 + it.s * 14 : 22 + it.s * 8} color={f ? neu[i % 3] : old[i % 3]} spikes={f ? 5 + (i % 4) * 2 : 8} kind={f ? i % 3 : 0} rot={frame * (f ? 1.2 : 0.4) + i * 30} />
					);
				})}
			</g>
			{/* your defenders: white cells with eyes */}
			{[0, 1].map((i) => {
				const x = w / 2 + (i ? 150 : -170);
				const y = h / 2 + (i ? 120 : -110);
				return (
					<g key={i} transform={`translate(${x} ${y})`}>
						<path d="M -50 0 q 0 -55 50 -55 q 55 0 55 50 q 5 50 -50 55 q -60 0 -55 -50 z" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
						<circle cx={-14} cy={-6} r={9} fill={INK} />
						<circle cx={16} cy={-6} r={9} fill={INK} />
						<path d={confused > 0.5 ? 'M -14 24 q 14 -10 28 0' : 'M -14 18 q 14 12 28 0'} stroke={INK} strokeWidth={5} fill="none" />
						{confused > 0.05 ? (
							<text x={0} y={-74} textAnchor="middle" style={txt(64 * confused, UI.yellow)}>
								?
							</text>
						) : null}
					</g>
				);
			})}
		</Svg>
	);
};

// ---------------------------------------------------------------- money

/** A worn silver coin from ancient Rome (a plain one: a laurel wreath and lettering), and its museum label. */
export const RomanCoin: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={120} fill="#B8B8C8" stroke={INK} strokeWidth={8} />
		<circle r={100} fill="none" stroke="#8A8A9A" strokeWidth={6} strokeDasharray="4 8" />
		{[...Array(14)].map((_, i) => {
			const a = (i / 14) * Math.PI * 1.6 + Math.PI * 0.7;
			return <ellipse key={i} cx={Math.cos(a) * 62} cy={Math.sin(a) * 62} rx={16} ry={7} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * 62} ${Math.sin(a) * 62})`} fill="#8A8A9A" />;
		})}
		<text y={18} textAnchor="middle" style={{fontFamily: 'Playfair', fontWeight: 700, fontSize: 44, fill: '#6A6A7A'}}>
			S·P·Q·R
		</text>
		<circle cx={-50} cy={-60} r={30} fill="#FFFFFF" opacity={0.25} />
	</g>
);

export const BankCard: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-170} y={-105} width={340} height={210} rx={20} fill="#2E8AE8" stroke={INK} strokeWidth={7} />
		<rect x={-130} y={-50} width={60} height={46} rx={8} fill="#FFD84A" stroke={INK} strokeWidth={4} />
		<text x={-130} y={50} style={{fontFamily: 'Oswald', fontWeight: 700, fontSize: 30, fill: '#E8F4FF', letterSpacing: 4}}>
			•••• 2026
		</text>
		<text x={130} y={-60} textAnchor="end" style={txt(30, '#E8F4FF')}>
			BANK
		</text>
	</g>
);

// ---------------------------------------------------------------- the day

/** Earth spinning with the Moon pulling a bulge of ocean; a clock for the length of a day. */
export const EarthDay: React.FC<{frame: number; extra: number; w?: number; h?: number}> = ({frame, extra, w = 1000, h = 640}) => {
	const a = frame * 0.02;
	const mx = 520 + Math.cos(a) * 330;
	const my = 280 + Math.sin(a) * 120;
	const ang = (Math.atan2(my - 280, mx - 320) * 180) / Math.PI;
	return (
		<Svg w={w} h={h}>
			<rect width={w} height={h} fill="#0A0A24" />
			{[...Array(60)].map((_, i) => (
				<circle key={i} cx={(i * 197) % w} cy={(i * 131) % h} r={1.5} fill="#FFFFFF" opacity={0.5} />
			))}
			<ellipse cx={320} cy={280} rx={175} ry={150} transform={`rotate(${ang} 320 280)`} fill="#7FD8FF" opacity={0.45} />
			<defs>
				<clipPath id="earthc">
					<circle cx={320} cy={280} r={150} />
				</clipPath>
			</defs>
			<circle cx={320} cy={280} r={150} fill="#2E8AE8" stroke={INK} strokeWidth={7} />
			<g clipPath="url(#earthc)">
				{[0, 1].map((k) => (
					<g key={k} transform={`translate(${((frame * 3) % 600) - 600 * k} 0)`}>
						<path d="M 200 180 q 60 -40 120 0 q 30 60 -20 100 q -70 20 -100 -100 z" fill="#3AB87A" />
						<path d="M 380 300 q 70 -20 100 40 q -20 60 -80 40 z" fill="#3AB87A" />
						<path d="M 120 330 q 40 -20 60 20 q -10 30 -50 20 z" fill="#3AB87A" />
					</g>
				))}
			</g>
			<circle cx={mx} cy={my} r={42} fill="#C9C9D8" stroke={INK} strokeWidth={6} />
			<circle cx={mx - 10} cy={my - 8} r={9} fill="#9A9AB0" />
			<g transform="translate(500 520)">
				<rect x={-10} y={-62} width={480} height={110} rx={20} fill="rgba(8,10,22,0.9)" stroke={UI.cyan} strokeWidth={4} />
				<text x={20} y={30} style={{fontFamily: 'Oswald', fontWeight: 700, fontSize: 56, fill: UI.cream}}>
					24:00:00.<tspan fill={extra > 0.5 ? UI.yellow : UI.cream}>{String(Math.round(extra * 2)).padStart(2, '0')}</tspan>
				</text>
				<text x={20} y={-28} style={txt(24, UI.cyan)}>ONE DAY LASTS</text>
			</g>
		</Svg>
	);
};

// ---------------------------------------------------------------- Halley's comet

export const Halley: React.FC<{frame: number; passes: number; w?: number; h?: number}> = ({frame, passes, w = 1920, h = 1080}) => {
	const per = 22;
	const t = ((frame + 9) % per) / per;
	const cx = lerp(-200, w + 200, t);
	const cy = lerp(h * 0.25, h * 0.45, t);
	return (
		<Svg w={w} h={h}>
			<defs>
				<linearGradient id="tail" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0%" stopColor="#7FE0FF" stopOpacity={0} />
					<stop offset="100%" stopColor="#E8FAFF" stopOpacity={0.9} />
				</linearGradient>
				<linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stopColor="#05030C" />
					<stop offset="100%" stopColor="#1E2260" />
				</linearGradient>
			</defs>
			<rect width={w} height={h} fill="url(#night)" />
			{[...Array(160)].map((_, i) => (
				<circle key={i} cx={(i * 197) % w} cy={(i * 131) % (h * 0.75)} r={1 + (i % 3)} fill="#FFFFFF" opacity={0.3 + (i % 5) * 0.12} />
			))}
			{passes > 0 ? (
				<g>
					<path d={`M ${cx - 820} ${cy - 150} L ${cx} ${cy - 30} L ${cx} ${cy + 30} Z`} fill="url(#tail)" />
					<circle cx={cx} cy={cy} r={60} fill="#BFF0FF" opacity={0.35} />
					<circle cx={cx} cy={cy} r={30} fill="#FFFFFF" />
				</g>
			) : null}
			{/* the roof of the clinic, at the bottom */}
			<path d={`M 0 ${h} L 0 ${h - 170} L 600 ${h - 170} L 600 ${h - 230} L 1100 ${h - 230} L 1100 ${h - 150} L ${w} ${h - 150} L ${w} ${h} Z`} fill="#0E1022" />
			{[...Array(14)].map((_, i) => (
				<rect key={i} x={640 + (i % 7) * 62} y={h - 200 + Math.floor(i / 7) * 40} width={28} height={18} fill="#FFD98A" opacity={i % 3 ? 0.8 : 0.2} />
			))}
		</Svg>
	);
};
