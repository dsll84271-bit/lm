import React from 'react';
import {CAP, HEAD} from '../vkit/engine';
import {VH, VW, cl, lerp, rnd} from '../vkit/m';

// ---------- the hero object: the spiral bacterium ----------

/** One H. pylori: a curved spiral rod with a tuft of whipping flagella at one end. ~120·s long. */
export const Bug: React.FC<{x: number; y: number; s?: number; rot?: number; t?: number; glow?: number; color?: string; id?: string}> = ({x, y, s = 1, rot = 0, t = 0, glow = 1, color = '#5BF0B4'}) => {
	const pts: string[] = [];
	const N = 28;
	for (let i = 0; i <= N; i++) {
		const u = i / N;
		const px = -60 + u * 120;
		const py = Math.sin(u * Math.PI * 2 * 1.5 + t * 0.35) * 11;
		pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
	}
	const body = `M${pts.join(' L')}`;
	const tail = (k: number) => {
		const seg: string[] = [];
		for (let i = 0; i <= 10; i++) {
			const u = i / 10;
			const px = 60 + u * 46;
			const py = (k - 1.5) * 7 * u + Math.sin(u * 7 - t * 0.9 + k) * 6 * u;
			seg.push(`${px.toFixed(1)},${py.toFixed(1)}`);
		}
		return `M${seg.join(' L')}`;
	};
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			{glow > 0 ? <path d={body} stroke={color} strokeWidth={34} strokeLinecap="round" fill="none" opacity={0.16 * glow} /> : null}
			{[0, 1, 2, 3].map((k) => (
				<path key={k} d={tail(k)} stroke={color} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.85} />
			))}
			<path d={body} stroke="#0B3B2C" strokeWidth={17} strokeLinecap="round" fill="none" />
			<path d={body} stroke={color} strokeWidth={12} strokeLinecap="round" fill="none" />
			<path d={body} stroke="#D9FFF0" strokeWidth={3.5} strokeLinecap="round" fill="none" opacity={0.8} transform="translate(-1 -3)" />
		</g>
	);
};

/** A swarm of bugs inside a circle (r) centred at (cx, cy). */
export const Swarm: React.FC<{cx: number; cy: number; r: number; n: number; t: number; s?: number; seed?: number; show?: number; color?: string}> = ({cx, cy, r, n, t, s = 0.6, seed = 3, show = 1, color}) => {
	const R = rnd(seed);
	return (
		<g>
			{Array.from({length: n}).map((_, i) => {
				const a = R() * Math.PI * 2;
				const d = Math.sqrt(R()) * r * 0.85;
				const sp = 0.3 + R() * 0.5;
				const rot0 = R() * 360;
				const x = cx + Math.cos(a) * d + Math.sin(t * 0.02 * sp + i) * 14;
				const y = cy + Math.sin(a) * d + Math.cos(t * 0.017 * sp + i) * 12;
				const k = cl(show * n - i);
				return k > 0 ? <Bug key={i} x={x} y={y} s={s * (0.8 + R() * 0.4) * k} rot={rot0 + Math.sin(t * 0.03 + i) * 20} t={t + i * 7} color={color} /> : null;
			})}
		</g>
	);
};

// ---------- glassware ----------

/** Tumbler in local coords: bottom centre at (0,0), height 74. level 0..1, tilt in degrees. */
export const Glass: React.FC<{level?: number; t?: number; glow?: number}> = ({level = 0.8, t = 0, glow = 1}) => {
	const h = 74;
	const top = -h;
	const lv = -h * level * 0.92;
	return (
		<g>
			<ellipse cx={0} cy={top + 30} rx={70} ry={70} fill="#5BF0B4" opacity={0.18 * glow} />
			<path d={`M-24 ${top} L-19 0 L19 0 L24 ${top} Z`} fill="#A9E9D8" opacity={0.16} />
			<clipPath id="glassIn">
				<path d={`M-22 ${top + 2} L-18 -2 L18 -2 L22 ${top + 2} Z`} />
			</clipPath>
			<g clipPath="url(#glassIn)">
				<rect x={-30} y={lv} width={60} height={-lv + 2} fill="#2E8F63" />
				<rect x={-30} y={lv} width={60} height={-lv + 2} fill="url(#brothG)" />
				<defs>
					<linearGradient id="brothG" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#8DFFC9" stopOpacity={0.9} />
						<stop offset="1" stopColor="#0E5038" stopOpacity={0.9} />
					</linearGradient>
				</defs>
				{level > 0.05
					? [0, 1, 2, 3, 4].map((i) => <Bug key={i} x={-10 + ((i * 13 + t * 0.4) % 26) - 3} y={lv + 10 + ((i * 17) % Math.max(1, -lv - 14))} s={0.12} rot={i * 70 + t * 2} t={t + i * 5} glow={0} color="#E6FFF4" />)
					: null}
				<ellipse cx={0} cy={lv} rx={22} ry={3} fill="#D7FFEE" opacity={0.7} />
			</g>
			<path d={`M-24 ${top} L-19 0 L19 0 L24 ${top}`} fill="none" stroke="#E8FFF8" strokeWidth={2.2} opacity={0.9} />
			<ellipse cx={0} cy={top} rx={24} ry={3.5} fill="none" stroke="#E8FFF8" strokeWidth={2} opacity={0.9} />
			<line x1={-15} y1={top + 8} x2={-12} y2={-8} stroke="#fff" strokeWidth={3} opacity={0.45} />
		</g>
	);
};

/** Conical flask with label, bottom centre at (x, y), ~170·s tall. */
export const Flask: React.FC<{x: number; y: number; s?: number; level?: number; tilt?: number; label?: string}> = ({x, y, s = 1, level = 0.6, tilt = 0, label = 'H. pylori'}) => (
	<g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
		<ellipse cx={0} cy={-60} rx={90} ry={90} fill="#5BF0B4" opacity={0.12} />
		<clipPath id="flaskIn">
			<path d="M-14 -168 L-14 -110 L-62 -6 Q-64 0 -58 0 L58 0 Q64 0 62 -6 L14 -110 L14 -168 Z" />
		</clipPath>
		<g clipPath="url(#flaskIn)">
			<rect x={-70} y={-110 * level} width={140} height={120} fill="#2E9C6C" opacity={0.92} />
			<rect x={-70} y={-110 * level} width={140} height={5} fill="#BFFFE4" opacity={0.7} />
		</g>
		<path d="M-14 -168 L-14 -110 L-62 -6 Q-64 0 -58 0 L58 0 Q64 0 62 -6 L14 -110 L14 -168" fill="#B5F2E3" fillOpacity={0.1} stroke="#E8FFF8" strokeWidth={3} />
		<rect x={-18} y={-176} width={36} height={10} rx={3} fill="#E8FFF8" opacity={0.85} />
		<rect x={-44} y={-62} width={88} height={34} rx={3} fill="#F4EFDC" />
		<text x={0} y={-39} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={15} fill="#1B2733" fontStyle="italic">
			{label}
		</text>
	</g>
);

/** Petri dish seen at a low angle, centre (x, y), radius r. colonies 0..1. */
export const Dish: React.FC<{x: number; y: number; r?: number; colonies?: number; seed?: number; empty?: boolean; glow?: number}> = ({x, y, r = 60, colonies = 0, seed = 1, glow = 0}) => {
	const R = rnd(seed);
	const dots = Array.from({length: 26}).map(() => [R() * 2 - 1, R() * 2 - 1, 0.4 + R() * 0.8]);
	return (
		<g transform={`translate(${x} ${y})`}>
			{glow > 0 ? <ellipse cx={0} cy={0} rx={r * 2.2} ry={r * 1.4} fill="#5BF0B4" opacity={0.2 * glow} /> : null}
			<ellipse cx={0} cy={6} rx={r} ry={r * 0.36} fill="#000" opacity={0.35} />
			<ellipse cx={0} cy={0} rx={r} ry={r * 0.36} fill="#C9B783" />
			<ellipse cx={0} cy={-2} rx={r * 0.92} ry={r * 0.31} fill="#E2CF98" />
			{dots.map(([a, b, k], i) =>
				a * a + b * b < 0.8 && colonies > 0 ? (
					<ellipse key={i} cx={a * r * 0.85} cy={b * r * 0.28 - 2} rx={k * 5 * colonies} ry={k * 2.2 * colonies} fill="#3FD99B" opacity={0.95} />
				) : null,
			)}
			<ellipse cx={0} cy={-6} rx={r} ry={r * 0.36} fill="none" stroke="#F4FBFF" strokeWidth={2.5} opacity={0.75} />
			<path d={`M${-r * 0.7} ${-r * 0.3} Q0 ${-r * 0.42} ${r * 0.6} ${-r * 0.3}`} stroke="#fff" strokeWidth={2} fill="none" opacity={0.5} />
		</g>
	);
};

// ---------- rooms ----------

export const Wall: React.FC<{top: string; bottom: string; floorY?: number; floor?: string; tiles?: boolean; panel?: string}> = ({top, bottom, floorY = 1300, floor = '#14100C', tiles = true, panel}) => (
	<g>
		<defs>
			<linearGradient id={`wall${top}${bottom}`} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={top} />
				<stop offset="1" stopColor={bottom} />
			</linearGradient>
		</defs>
		<rect x={-2000} y={-2000} width={VW + 4000} height={floorY + 2000} fill={`url(#wall${top}${bottom})`} />
		{panel ? (
			<g stroke={panel} strokeWidth={2} opacity={0.5}>
				{Array.from({length: 9}).map((_, i) => (
					<line key={i} x1={-120 + i * 170} y1={floorY - 260} x2={-120 + i * 170} y2={floorY} />
				))}
				<line x1={-2000} y1={floorY - 260} x2={VW + 2000} y2={floorY - 260} />
			</g>
		) : null}
		<rect x={-2000} y={floorY} width={VW + 4000} height={VH + 2000} fill={floor} />
		<rect x={-2000} y={floorY - 14} width={VW + 4000} height={14} fill="#000" opacity={0.35} />
		{tiles ? (
			<g stroke="#fff" strokeOpacity={0.06} strokeWidth={2}>
				{Array.from({length: 7}).map((_, i) => (
					<line key={`h${i}`} x1={-2000} y1={floorY + 30 + i * i * 22} x2={VW + 2000} y2={floorY + 30 + i * i * 22} />
				))}
				{Array.from({length: 15}).map((_, i) => (
					<line key={`v${i}`} x1={540 + (i - 7) * 70} y1={floorY} x2={540 + (i - 7) * 420} y2={floorY + 900} />
				))}
			</g>
		) : null}
	</g>
);

export const WindowFrame: React.FC<{x: number; y: number; w: number; h: number; sky: [string, string]; children?: React.ReactNode; frame?: string; id: string}> = ({x, y, w, h, sky, children, frame = '#0B0806', id}) => (
	<g>
		<defs>
			<linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={sky[0]} />
				<stop offset="1" stopColor={sky[1]} />
			</linearGradient>
			<clipPath id={`win${id}`}>
				<rect x={x} y={y} width={w} height={h} />
			</clipPath>
		</defs>
		<rect x={x} y={y} width={w} height={h} fill={`url(#sky${id})`} />
		<g clipPath={`url(#win${id})`}>{children}</g>
		<rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={18} />
		<line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={frame} strokeWidth={10} />
		<line x1={x} y1={y + h * 0.45} x2={x + w} y2={y + h * 0.45} stroke={frame} strokeWidth={10} />
		<rect x={x - 20} y={y + h} width={w + 40} height={16} fill={frame} />
	</g>
);

/** Low city skyline for Perth windows. */
export const Skyline: React.FC<{x: number; y: number; w: number; color: string; lit?: number; seed?: number}> = ({x, y, w, color, lit = 0, seed = 5}) => {
	const R = rnd(seed);
	const b: React.ReactNode[] = [];
	let cx = x;
	let i = 0;
	while (cx < x + w) {
		const bw = 30 + R() * 50;
		const bh = 40 + R() * (R() > 0.8 ? 190 : 90);
		b.push(<rect key={i} x={cx} y={y - bh} width={bw} height={bh + 300} fill={color} />);
		if (lit > 0)
			for (let k = 0; k < 6; k++) {
				const wx = cx + 6 + R() * (bw - 12);
				const wy = y - bh + 10 + R() * (bh - 14);
				if (R() > 0.45) b.push(<rect key={`${i}w${k}`} x={wx} y={wy} width={4} height={6} fill="#FFD98A" opacity={lit} />);
			}
		cx += bw + 4;
		i++;
	}
	return <g>{b}</g>;
};

export const Bench: React.FC<{x0: number; x1: number; y: number; color?: string; top?: string}> = ({x0, x1, y, color = '#0C0E12', top = '#2A3240'}) => (
	<g>
		<rect x={x0} y={y} width={x1 - x0} height={1300 - y} fill={color} />
		<rect x={x0 - 10} y={y - 14} width={x1 - x0 + 20} height={18} fill={top} />
		<rect x={x0 - 10} y={y - 14} width={x1 - x0 + 20} height={4} fill="#fff" opacity={0.12} />
		{Array.from({length: Math.floor((x1 - x0) / 130)}).map((_, i) => (
			<g key={i}>
				<rect x={x0 + 14 + i * 130} y={y + 22} width={110} height={1300 - y - 40} fill="none" stroke="#fff" strokeOpacity={0.06} strokeWidth={3} />
				<rect x={x0 + 60 + i * 130} y={y + 50} width={20} height={6} rx={3} fill="#fff" opacity={0.12} />
			</g>
		))}
	</g>
);

/** Shelf of lab glassware silhouettes. */
export const Shelf: React.FC<{x: number; y: number; w: number; color?: string; seed?: number; tint?: string}> = ({x, y, w, color = '#090B0F', seed = 2, tint = '#8CC9FF'}) => {
	const R = rnd(seed);
	const items: React.ReactNode[] = [];
	let cx = x + 20;
	let i = 0;
	while (cx < x + w - 40) {
		const k = R();
		const h = 40 + R() * 50;
		if (k < 0.35) items.push(<rect key={i} x={cx} y={y - h} width={22} height={h} rx={4} fill={color} stroke={tint} strokeOpacity={0.25} strokeWidth={2} />);
		else if (k < 0.7) items.push(<path key={i} d={`M${cx + 8} ${y - h} l0 ${h * 0.4} l-16 ${h * 0.6} l44 0 l-16 ${-h * 0.6} l0 ${-h * 0.4} Z`} fill={color} stroke={tint} strokeOpacity={0.25} strokeWidth={2} />);
		else items.push(<circle key={i} cx={cx + 16} cy={y - 22} r={22} fill={color} stroke={tint} strokeOpacity={0.25} strokeWidth={2} />);
		cx += 46 + R() * 30;
		i++;
	}
	return (
		<g>
			<rect x={x} y={y} width={w} height={12} fill={color} />
			<rect x={x} y={y} width={w} height={3} fill={tint} opacity={0.2} />
			{items}
		</g>
	);
};

export const Lamp: React.FC<{x: number; y: number; color: string; on?: number; len?: number; id: string; cone?: number}> = ({x, y, color, on = 1, len = 700, id, cone = 260}) => (
	<g>
		<defs>
			<linearGradient id={`cone${id}`} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={color} stopOpacity={0.45 * on} />
				<stop offset="1" stopColor={color} stopOpacity={0} />
			</linearGradient>
		</defs>
		<path d={`M${x - 30} ${y + 30} L${x - cone} ${y + len} L${x + cone} ${y + len} L${x + 30} ${y + 30} Z`} fill={`url(#cone${id})`} />
		<line x1={x} y1={y - 400} x2={x} y2={y} stroke="#05060A" strokeWidth={5} />
		<path d={`M${x - 46} ${y + 34} Q${x} ${y - 20} ${x + 46} ${y + 34} Z`} fill="#05060A" />
		<ellipse cx={x} cy={y + 32} rx={30} ry={7} fill={color} opacity={on} />
	</g>
);

export const Txt: React.FC<{x: number; y: number; size: number; children: React.ReactNode; color?: string; anchor?: 'start' | 'middle' | 'end'; font?: string; weight?: number; opacity?: number; rot?: number; spacing?: number; stroke?: string}> = ({
	x,
	y,
	size,
	children,
	color = '#fff',
	anchor = 'middle',
	font = HEAD,
	weight = 400,
	opacity = 1,
	rot = 0,
	spacing = 0,
	stroke,
}) => (
	<text
		x={x}
		y={y}
		fontSize={size}
		fontFamily={font}
		fontWeight={weight}
		fill={color}
		textAnchor={anchor}
		opacity={opacity}
		letterSpacing={spacing}
		transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
		stroke={stroke}
		strokeWidth={stroke ? size * 0.08 : undefined}
		paintOrder="stroke"
	>
		{children}
	</text>
);

export const Clock: React.FC<{x: number; y: number; r?: number; h?: number; m?: number; face?: string}> = ({x, y, r = 60, h = 3, m = 0, face = '#E9E4D6'}) => {
	const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
	const ma = (m / 60) * 360;
	return (
		<g transform={`translate(${x} ${y})`}>
			<circle r={r + 8} fill="#0A0A0A" />
			<circle r={r} fill={face} />
			{Array.from({length: 12}).map((_, i) => (
				<line key={i} x1={0} y1={-r + 6} x2={0} y2={-r + (i % 3 ? 12 : 18)} stroke="#222" strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30})`} />
			))}
			<line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#111" strokeWidth={6} strokeLinecap="round" transform={`rotate(${ha})`} />
			<line x1={0} y1={0} x2={0} y2={-r * 0.8} stroke="#111" strokeWidth={4} strokeLinecap="round" transform={`rotate(${ma})`} />
			<circle r={5} fill="#C33" />
		</g>
	);
};

export const Dust: React.FC<{frame: number; color?: string; n?: number; seed?: number; a?: number}> = ({frame, color = '#FFE2B0', n = 40, seed = 9, a = 0.5}) => {
	const R = rnd(seed);
	return (
		<g>
			{Array.from({length: n}).map((_, i) => {
				const x = R() * VW;
				const y = R() * 1300;
				const sp = 0.2 + R() * 0.6;
				return <circle key={i} cx={(x + Math.sin(frame * 0.02 * sp + i) * 30 + 2000) % VW} cy={(y - frame * sp + 2000) % 1400} r={1 + R() * 2.2} fill={color} opacity={a * (0.3 + R() * 0.7)} />;
			})}
		</g>
	);
};

export const mix = (a: string, b: string, t: number) => {
	const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
	const A = p(a);
	const B = p(b);
	const k = cl(t);
	return `#${A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join('')}`;
};
