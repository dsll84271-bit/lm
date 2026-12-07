import React from 'react';
import {C, HEAD, VW, VH, rnd, off, cl} from './kit';

/** Huge pale face filling the frame; mouth opens with `open` 0..1. */
export const PaleFace: React.FC<{frame: number; open: number; shake?: number}> = ({frame, open, shake = 0}) => {
	const sx = Math.sin(frame * 2.1) * shake;
	const teeth = [];
	for (let i = 0; i < 28; i++) teeth.push(i);
	const mr = 30 + 120 * open;
	return (
		<g transform={`translate(${540 + sx} 0)`}>
			<defs>
				<radialGradient id="pfG" cx="0.5" cy="0.35" r="0.7">
					<stop offset="0" stopColor="#F4F6F2" />
					<stop offset="0.7" stopColor="#B9C0BB" />
					<stop offset="1" stopColor="#7E8682" />
				</radialGradient>
			</defs>
			<path d="M0 230 C230 230 300 520 290 820 C280 1080 180 1250 0 1260 C-180 1250 -280 1080 -290 820 C-300 520 -230 230 0 230 Z" fill="url(#pfG)" />
			{/* brow + closed eyes */}
			<path d="M-170 640 Q-110 600 -50 640 M50 640 Q110 600 170 640" stroke="#8D9590" strokeWidth={8} fill="none" strokeLinecap="round" />
			<path d="M-150 700 Q-110 690 -70 705 M70 705 Q110 690 150 700" stroke="#6E7672" strokeWidth={6} fill="none" strokeLinecap="round" />
			<path d="M-20 810 l-12 46 M20 810 l12 46" stroke="#3A403D" strokeWidth={9} strokeLinecap="round" />
			{/* mouth */}
			<g transform="translate(0 1010)">
				<circle r={mr + 10} fill="#C9CFCB" />
				<circle r={mr} fill="#0B0C0D" />
				{teeth.map((i) => {
					const a = (i / teeth.length) * Math.PI * 2;
					const x1 = Math.cos(a) * mr;
					const y1 = Math.sin(a) * mr;
					const x2 = Math.cos(a + 0.06) * mr * 0.3;
					const y2 = Math.sin(a + 0.06) * mr * 0.3;
					return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#E8ECE8" strokeWidth={Math.max(2, mr * 0.04)} strokeLinecap="round" />;
				})}
				<circle r={mr * 0.22} fill="#0B0C0D" />
			</g>
		</g>
	);
};

/** Pyramid of oil cans, bottom centre (540, y). */
export const CanPile: React.FC<{y: number; s?: number; show?: number}> = ({y, s = 1, show = 1}) => {
	const rows = [7, 6, 5, 4, 3];
	const out: React.ReactNode[] = [];
	let k = 0;
	const total = rows.reduce((a, b) => a + b, 0);
	rows.forEach((n, r) => {
		for (let i = 0; i < n; i++) {
			const vis = cl(show * total - k);
			k++;
			const x = (i - (n - 1) / 2) * 96;
			const yy = -r * 112;
			out.push(
				<g key={`${r}-${i}`} transform={`translate(${x} ${yy - (1 - vis) * 60})`} opacity={vis}>
					<rect x={-44} y={-108} width={88} height={108} rx={9} fill="#8E939B" />
					<rect x={-44} y={-108} width={20} height={108} rx={7} fill="#A8ADB4" />
					<rect x={-44} y={-70} width={88} height={22} fill={C.gold} />
					<rect x={-14} y={-120} width={28} height={14} rx={3} fill="#6B6F76" />
					<rect x={-44} y={-108} width={88} height={108} rx={9} fill="none" stroke="#565A61" strokeWidth={4} />
				</g>,
			);
		}
	});
	return <g transform={`translate(540 ${y}) scale(${s})`}>{out}</g>;
};

/** Gold concentric arches behind the can pile. */
export const GoldRings: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<rect width={VW} height={VH} fill="#1A1206" />
		<g fill="none" stroke="#D9A232" strokeWidth={5}>
			{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
				const r = 120 + i * 85 + ((frame * 1.2) % 85);
				return <path key={i} d={`M${540 - r} 1300 L${540 - r} 760 A${r} ${r} 0 0 1 ${540 + r} 760 L${540 + r} 1300`} opacity={0.55 - i * 0.05} />;
			})}
		</g>
		<path d="M440 0 L640 0 L760 1300 L320 1300 Z" fill="#F2C35A" opacity={0.12} />
		<rect y={1280} width={VW} height={640} fill="#6E4A14" />
		<rect y={1280} width={VW} height={8} fill="#B8862A" />
	</g>
);

export const Gong: React.FC<{frame: number; hit: number}> = ({frame, hit}) => {
	const since = frame - hit;
	const sw = since >= 0 ? Math.sin(since * 0.35) * 4 * Math.exp(-since / 40) : 0;
	const bx = since < 0 ? 900 + Math.max(0, -since) * 2 : 860 + Math.min(1, since / 6) * 40;
	const rings = since >= 0 ? [0, 1, 2] : [];
	return (
		<g>
			<rect width={VW} height={VH} fill="#1E0D08" />
			<rect width={VW} height={VH} fill="#3A160C" opacity={0.5} />
			{rings.map((i) => {
				const r = 330 + ((since * 9 + i * 120) % 360);
				return <circle key={i} cx={540} cy={820} r={r} fill="none" stroke="#C98A3A" strokeWidth={3} opacity={cl(1 - (r - 330) / 360) * 0.6} />;
			})}
			<line x1={180} y1={470} x2={900} y2={470} stroke="#C99A3A" strokeWidth={8} />
			<g transform={`rotate(${sw} 540 470)`}>
				<line x1={460} y1={470} x2={480} y2={560} stroke="#5A3C1A" strokeWidth={4} />
				<line x1={620} y1={470} x2={600} y2={560} stroke="#5A3C1A" strokeWidth={4} />
				<defs>
					<radialGradient id="gongG" cx="0.45" cy="0.4" r="0.6">
						<stop offset="0" stopColor="#FFE08A" />
						<stop offset="0.6" stopColor="#D9A030" />
						<stop offset="1" stopColor="#8A5A14" />
					</radialGradient>
				</defs>
				<circle cx={540} cy={820} r={260} fill="url(#gongG)" />
				<circle cx={540} cy={820} r={200} fill="none" stroke="#B07A20" strokeWidth={4} />
				<circle cx={540} cy={820} r={120} fill="none" stroke="#B07A20" strokeWidth={4} />
				<circle cx={540} cy={820} r={40} fill="#C48C28" />
				<circle cx={520} cy={800} r={18} fill="#FFF0B8" opacity={0.6} />
			</g>
			<line x1={bx + 40} y1={820} x2={bx + 260} y2={900} stroke="#5A3C1A" strokeWidth={12} strokeLinecap="round" />
			<circle cx={bx} cy={820} r={46} fill="#D8D2C4" />
		</g>
	);
};

/** Tunnel network map (draws in a 0..w × 0..h space). lights: [angle deg, distance 0..1, on 0..1] */
export const TunnelMap: React.FC<{w: number; h: number; lights: [number, number, number][]; frame: number; center?: number}> = ({w, h, lights, frame, center = 1}) => {
	const cx = w / 2;
	const cy = h / 2;
	const R = Math.min(w, h) * 0.62;
	const br = [-80, -30, 15, 60, 110, 160, 210, 255];
	const r = rnd(9);
	const paths = br.map((a) => {
		const pts: [number, number][] = [];
		for (let k = 0; k <= 6; k++) {
			const d = 90 + (k / 6) * R;
			const aa = a + Math.sin(k * 1.3 + a) * 7;
			pts.push([cx + Math.cos((aa * Math.PI) / 180) * d, cy + Math.sin((aa * Math.PI) / 180) * d]);
		}
		const subs = [2, 4].map((k) => {
			const [x, y] = pts[k];
			const sa = a + (r() > 0.5 ? 40 : -40);
			const e = [x + Math.cos((sa * Math.PI) / 180) * 120, y + Math.sin((sa * Math.PI) / 180) * 120];
			const e2 = [e[0] + Math.cos(((sa + 30) * Math.PI) / 180) * 50, e[1] + Math.sin(((sa + 30) * Math.PI) / 180) * 50];
			return `M${x} ${y} L${e[0]} ${e[1]} L${e2[0]} ${e2[1]}`;
		});
		return {a, d: 'M' + pts.map((p) => p.join(' ')).join(' L'), subs};
	});
	return (
		<g>
			<rect width={w} height={h} fill="#0D0F14" />
			<g stroke="#2C3340" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round">
				{paths.map((p, i) => (
					<g key={i}>
						<path d={p.d} />
						{p.subs.map((s, k) => (
							<path key={k} d={s} strokeWidth={22} />
						))}
					</g>
				))}
			</g>
			<g stroke="#3D4656" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round">
				{paths.map((p, i) => (
					<g key={i}>
						<path d={p.d} />
						{p.subs.map((s, k) => (
							<path key={k} d={s} strokeWidth={8} />
						))}
					</g>
				))}
			</g>
			<defs>
				<radialGradient id="tmC">
					<stop offset="0" stopColor="#C8D2E6" stopOpacity={0.9 * center} />
					<stop offset="0.6" stopColor="#7C889E" stopOpacity={0.5 * center} />
					<stop offset="1" stopColor="#3A4252" stopOpacity={0.2} />
				</radialGradient>
				<radialGradient id="tmL">
					<stop offset="0" stopColor="#FFE2A0" stopOpacity={1} />
					<stop offset="0.3" stopColor="#F2A33A" stopOpacity={0.6} />
					<stop offset="1" stopColor="#F2A33A" stopOpacity={0} />
				</radialGradient>
			</defs>
			<circle cx={cx} cy={cy} r={120} fill="url(#tmC)" />
			<circle cx={cx} cy={cy} r={120} fill="none" stroke="#4A5468" strokeWidth={6} />
			<g transform={`translate(${cx} ${cy - 10}) scale(0.16)`}>
				<path d="M-10 -122 C-160 -118 -330 -100 -460 -84 C-520 -78 -560 -96 -560 -130 C-530 -60 -470 -40 -440 -36 C-300 -10 -150 60 -10 122 Z" fill={C.gold} transform="translate(250 0)" />
				<ellipse cx={250} cy={0} rx={60} ry={120} fill="#2A1E0E" stroke={C.gold} strokeWidth={14} />
			</g>
			{lights.map(([a, d, on], i) => {
				const dd = 60 + d * R;
				const aa = a + Math.sin(d * 6 + a) * 6;
				const x = cx + Math.cos((aa * Math.PI) / 180) * dd;
				const y = cy + Math.sin((aa * Math.PI) / 180) * dd;
				const fl = 1 + Math.sin(frame * 0.5 + i) * 0.08;
				return on > 0.01 ? <circle key={i} cx={x} cy={y} r={46 * fl * on} fill="url(#tmL)" /> : <circle key={i} cx={x} cy={y} r={9} fill="none" stroke="#5A6272" strokeWidth={3} />;
			})}
		</g>
	);
};

/** Mining district at dusk with lights in the tunnels below. */
export const MineTown: React.FC<{frame: number}> = ({frame}) => {
	const lamps: [number, number][] = [
		[170, 1080],
		[260, 1080],
		[350, 1080],
		[660, 1070],
		[160, 1330],
		[250, 1330],
		[340, 1330],
		[430, 1330],
		[740, 1240],
	];
	return (
		<g>
			<defs>
				<linearGradient id="mtS" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#1C1A2C" />
					<stop offset="1" stopColor="#5A4A66" />
				</linearGradient>
			</defs>
			<rect width={VW} height={900} fill="url(#mtS)" />
			<path d="M0 820 Q200 700 420 790 Q620 690 820 780 Q960 730 1080 770 L1080 900 L0 900 Z" fill="#2E2838" />
			<g fill="#15131C">
				{[60, 120, 175, 230, 300, 350, 410].map((x, i) => (
					<path key={i} d={`M${x} 900 L${x} ${862 - (i % 2) * 10} L${x + 22} ${846 - (i % 2) * 10} L${x + 44} ${862 - (i % 2) * 10} L${x + 44} 900 Z`} />
				))}
			</g>
			{/* headframe */}
			<g stroke="#15131C" strokeWidth={8} fill="none">
				<path d="M700 900 L760 560 L820 900 M716 820 L806 820 M726 740 L794 740 M738 660 L782 660 M716 820 L794 740 M726 740 L782 660 M760 560 L880 900" />
				<circle cx={760} cy={540} r={34} />
				<line x1={760} y1={540} x2={760} y2={1300} strokeWidth={6} />
			</g>
			<rect y={900} width={VW} height={1020} fill="#0F1014" />
			<g stroke="#1E2129" strokeWidth={70} strokeLinecap="round">
				<line x1={120} y1={1080} x2={700} y2={1080} />
				<line x1={110} y1={1330} x2={820} y2={1330} />
				<line x1={760} y1={960} x2={760} y2={1330} />
			</g>
			<rect x={735} y={1000 + ((frame * 3) % 260)} width={50} height={60} fill="#2A2E38" stroke="#4A5060" strokeWidth={3} />
			{lamps.map(([x, y], i) => {
				const dx = Math.sin(frame * 0.03 + i) * 16;
				return (
					<g key={i}>
						<circle cx={x + dx} cy={y} r={34} fill="#F2A33A" opacity={0.25} />
						<circle cx={x + dx} cy={y} r={11} fill="#FFD78A" />
					</g>
				);
			})}
		</g>
	);
};

/** Profile silhouette (head + shoulders) facing right, braid, teal sash. */
export const Profile: React.FC<{x: number; y: number; s?: number; crownY?: number | null}> = ({x, y, s = 1, crownY = null}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path
			d="M-40 -470 C40 -480 110 -430 120 -350 C124 -320 130 -300 150 -270 C160 -255 150 -245 136 -244 C140 -226 132 -214 126 -206 C132 -196 128 -186 118 -182 C118 -150 104 -130 70 -132 C52 -133 40 -120 40 -96 L40 -40 C140 -20 260 20 330 110 L-330 110 C-300 20 -200 -20 -120 -40 C-110 -70 -100 -100 -110 -130 C-170 -180 -190 -280 -160 -360 C-140 -420 -100 -464 -40 -470 Z"
			fill={C.ink}
		/>
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<ellipse key={i} cx={-160 - i * 6} cy={-260 + i * 44} rx={30 - i * 2} ry={30} fill={C.ink} />
		))}
		<path d="M-30 110 L260 60 L300 110 L60 150 Z" fill={C.teal} transform="translate(-160 -40) rotate(-28)" />
		{crownY !== null ? (
			<g transform={`translate(-20 ${-470 + crownY})`}>
				<path d="M-120 0 L-120 -60 L-80 -20 L-50 -80 L-20 -24 L10 -90 L40 -24 L70 -80 L100 -20 L130 -60 L130 0 Z" fill={C.gold} stroke="#FFE7A0" strokeWidth={5} />
				<rect x={-122} y={-6} width={254} height={22} rx={6} fill="#C99A2E" />
				{[-80, -20, 40, 100].map((cx) => (
					<circle key={cx} cx={cx} cy={5} r={7} fill="#FFF3C8" />
				))}
			</g>
		) : null}
	</g>
);

export const Rays: React.FC<{frame: number; color?: string; bg?: string; cx?: number; cy?: number}> = ({frame, color = '#E7A63A', bg = '#24170A', cx = 540, cy = 700}) => {
	const n = 36;
	return (
		<g>
			<rect width={VW} height={VH} fill={bg} />
			<g transform={`translate(${cx} ${cy}) rotate(${frame * 0.1})`}>
				{Array.from({length: n}).map((_, i) => {
					const a = (i / n) * Math.PI * 2;
					const b = a + Math.PI / n;
					return <path key={i} d={`M0 0 L${Math.cos(a) * 1600} ${Math.sin(a) * 1600} L${Math.cos(b) * 1600} ${Math.sin(b) * 1600} Z`} fill={color} opacity={0.16} />;
				})}
			</g>
			<defs>
				<radialGradient id="raysG">
					<stop offset="0" stopColor={color} stopOpacity={0.7} />
					<stop offset="1" stopColor={color} stopOpacity={0} />
				</radialGradient>
			</defs>
			<circle cx={cx} cy={cy} r={700} fill="url(#raysG)" />
		</g>
	);
};

/** District 1: warm skyline, a hall with teal banners, steps. */
export const DistrictOne: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<defs>
			<linearGradient id="d1S" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor="#F8E6C0" />
				<stop offset="1" stopColor="#E8B880" />
			</linearGradient>
		</defs>
		<rect width={VW} height={VH} fill="url(#d1S)" />
		<circle cx={540} cy={420} r={160} fill="#FFF6DC" opacity={0.8} />
		<g fill="#E2A46C">
			{[0, 90, 170, 260, 700, 790, 880, 980].map((x, i) => (
				<g key={i}>
					<rect x={x} y={560 + (i % 3) * 60} width={80} height={700} />
					<path d={`M${x} ${560 + (i % 3) * 60} L${x + 40} ${480 + (i % 3) * 60} L${x + 80} ${560 + (i % 3) * 60} Z`} />
				</g>
			))}
		</g>
		<g fill="#C9835A">
			{[40, 140, 820, 940].map((x, i) => (
				<g key={i}>
					<rect x={x} y={700 + (i % 2) * 40} width={90} height={600} />
					<circle cx={x + 45} cy={700 + (i % 2) * 40} r={45} />
				</g>
			))}
		</g>
		{/* hall */}
		<path d="M240 760 L540 620 L840 760 Z" fill="#7A4A34" />
		<rect x={250} y={760} width={580} height={36} fill="#6A3E2C" />
		<rect x={270} y={796} width={540} height={360} fill="#8A5A40" />
		{[300, 400, 500, 600, 700].map((x, i) => (
			<rect key={x} x={x + 20} y={810} width={i % 2 ? 40 : 30} height={330} fill={i % 2 ? C.teal : '#6A3E2C'} opacity={i % 2 ? 0.95 : 1} />
		))}
		{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
			<rect key={i} x={200 - i * 30} y={1156 + i * 28} width={680 + i * 60} height={28} fill={i % 2 ? '#6A3E2C' : '#7A4A34'} />
		))}
		<rect y={1380} width={VW} height={540} fill="#4A2A1E" />
	</g>
);

/** Training hall: arched windows, light shafts, targets. */
export const Hall: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<rect width={VW} height={VH} fill="#3C2414" />
		{[180, 400, 620].map((x) => (
			<g key={x}>
				<path d={`M${x} 1000 L${x} 560 Q${x + 70} 440 ${x + 140} 560 L${x + 140} 1000 Z`} fill="#F6D9A0" />
				<line x1={x + 70} y1={480} x2={x + 70} y2={1000} stroke="#3C2414" strokeWidth={8} />
				<line x1={x} y1={760} x2={x + 140} y2={760} stroke="#3C2414" strokeWidth={8} />
				<path d={`M${x} 1000 L${x + 140} 1000 L${x + 360} 1340 L${x + 160} 1340 Z`} fill="#F6D9A0" opacity={0.18} />
			</g>
		))}
		<rect y={1340} width={VW} height={580} fill="#2A180C" />
		<g transform={`translate(960 1080)`}>
			<line x1={-40} y1={40} x2={-70} y2={260} stroke="#1A0E06" strokeWidth={8} />
			<line x1={40} y1={40} x2={70} y2={260} stroke="#1A0E06" strokeWidth={8} />
			{[90, 70, 50, 30, 12].map((r, i) => (
				<circle key={r} r={r} fill={i % 2 ? '#F4EDE0' : '#D8433A'} />
			))}
			<line x1={-40} y1={-6} x2={20} y2={0} stroke="#1A0E06" strokeWidth={4} opacity={frame > 40 ? 1 : 0} />
		</g>
	</g>
);
