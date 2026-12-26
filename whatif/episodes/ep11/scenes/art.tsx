import React from 'react';
import {FONT} from '../../../brand/fonts';
import {lerp} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {OLD} from './kit';

// Flat 2D illustrations for Episode 11. Each draws in its own SVG box.

const INK = '#140A28';
const txt = (size: number, color: string = UI.cream): React.CSSProperties => ({fontFamily: FONT, fontWeight: 700, fontSize: size, fill: color});
const Svg: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
	<svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
		{children}
	</svg>
);

/** A Fahrenheit thermometer from +40 °F down to −70 °F, filled to `temp`. */
export const ThermoF: React.FC<{temp: number; w?: number; h?: number}> = ({temp, w = 560, h = 640}) => {
	const y = (t: number) => lerp(70, h - 120, (40 - t) / 110);
	const cold = temp < 0;
	const col = cold ? UI.cyan : UI.red;
	const marks: Array<[number, string]> = [
		[32, '32°F  water freezes'],
		[0, '0°F'],
		[-50, '−50°F  (−46°C)'],
		[-62, '−62°F'],
	];
	return (
		<Svg w={w} h={h}>
			<rect x={92} y={50} width={56} height={h - 140} rx={28} fill="#1E2236" stroke="#C9D2DC" strokeWidth={6} />
			<circle cx={120} cy={h - 80} r={50} fill={col} stroke="#C9D2DC" strokeWidth={6} />
			<rect x={104} y={y(temp)} width={32} height={h - 80 - y(temp)} fill={col} />
			{marks.map(([t, l]) => (
				<g key={l}>
					<line x1={152} y1={y(t)} x2={180} y2={y(t)} stroke="#C9D2DC" strokeWidth={4} />
					<text x={192} y={y(t) + 12} style={txt(32, t <= -50 ? UI.cyan : UI.cream)}>
						{l}
					</text>
				</g>
			))}
		</Svg>
	);
};

/** A cutaway of a husky's double coat: soft undercoat under long guard hairs, skin at the bottom. `p` 0..1 reveals the labels. */
export const CoatDiagram: React.FC<{frame: number; p: number}> = ({frame, p}) => (
	<Svg w={1000} h={620}>
		<rect width={1000} height={620} fill="#1A2448" />
		<rect x={80} y={470} width={840} height={70} rx={10} fill="#E8A8A0" stroke={INK} strokeWidth={6} />
		<text x={500} y={518} textAnchor="middle" style={txt(34, INK)}>
			SKIN
		</text>
		{[...Array(60)].map((_, i) => {
			const x = 95 + i * 14;
			const sway = Math.sin(frame * 0.05 + i) * 4;
			return <path key={`u${i}`} d={`M ${x} 470 q ${6 + sway} -60 ${-4 + sway} -120`} stroke="#E8E2D8" strokeWidth={9} fill="none" strokeLinecap="round" />;
		})}
		{[...Array(26)].map((_, i) => {
			const x = 100 + i * 32;
			const sway = Math.sin(frame * 0.04 + i * 2) * 8;
			return <path key={`g${i}`} d={`M ${x} 470 q ${20 + sway} -160 ${-10 + sway} -330`} stroke="#5A5E6E" strokeWidth={8} fill="none" strokeLinecap="round" />;
		})}
		<g opacity={Math.min(1, p * 2)}>
			<rect x={600} y={70} width={340} height={70} rx={14} fill="rgba(8,10,22,0.9)" />
			<text x={770} y={117} textAnchor="middle" style={txt(32, UI.yellow)}>
				LONG GUARD HAIRS
			</text>
		</g>
		<g opacity={Math.min(1, Math.max(0, p * 2 - 1))}>
			<rect x={600} y={300} width={340} height={70} rx={14} fill="rgba(8,10,22,0.9)" />
			<text x={770} y={347} textAnchor="middle" style={txt(32, UI.cyan)}>
				SOFT UNDERCOAT
			</text>
		</g>
	</Svg>
);

/**
 * Inside a paw: an artery bringing warm blood down (red), wrapped by veins
 * bringing cold blood back up (blue), passing heat across. `p` 0..1 runs the
 * flow; the heat arrows show from p > 0.4.
 */
export const PawDiagram: React.FC<{frame: number; p: number}> = ({frame, p}) => {
	const dash = -frame * 4;
	return (
		<Svg w={1000} h={620}>
			<rect width={1000} height={620} fill="#1A2448" />
			{/* the leg and pad */}
			<path d="M 380 0 L 620 0 L 640 430 Q 640 560 500 560 Q 360 560 360 430 Z" fill="#5A5E6E" stroke={INK} strokeWidth={8} />
			<ellipse cx={500} cy={545} rx={150} ry={40} fill="#3A2A2A" stroke={INK} strokeWidth={6} />
			{/* snow under the paw */}
			<rect x={0} y={575} width={1000} height={45} fill="#EEF3FF" />
			{/* artery: warm, flowing down */}
			<path d="M 470 0 L 470 520" stroke="#E8303A" strokeWidth={26} fill="none" strokeLinecap="round" />
			<path d="M 470 0 L 470 520" stroke="#FF9A8A" strokeWidth={8} fill="none" strokeDasharray="18 26" strokeDashoffset={dash} opacity={p} />
			{/* veins: cold, flowing up, wrapped round */}
			{[-1, 1].map((s) => (
				<g key={s}>
					<path d={`M ${470 + s * 60} 520 C ${470 + s * 60} 400, ${470 - s * 40} 360, ${470 + s * 50} 260 S ${470 - s * 40} 100, ${470 + s * 50} 0`} stroke="#2E6AE8" strokeWidth={18} fill="none" strokeLinecap="round" />
					<path d={`M ${470 + s * 60} 520 C ${470 + s * 60} 400, ${470 - s * 40} 360, ${470 + s * 50} 260 S ${470 - s * 40} 100, ${470 + s * 50} 0`} stroke="#9AC8FF" strokeWidth={6} fill="none" strokeDasharray="18 26" strokeDashoffset={-dash} opacity={p} />
				</g>
			))}
			{/* heat passing across */}
			{p > 0.4
				? [120, 220, 320, 420].map((y, i) => (
						<g key={y} opacity={Math.min(1, (p - 0.4) * 3)}>
							{[-1, 1].map((s) => (
								<path key={s} d={`M ${470 + s * 14} ${y} l ${s * 34} ${-8}`} stroke={UI.yellow} strokeWidth={6} markerEnd="" opacity={0.6 + 0.4 * Math.sin(frame * 0.3 + i)} />
							))}
						</g>
					))
				: null}
			<g>
				<rect x={30} y={60} width={300} height={110} rx={14} fill="rgba(8,10,22,0.9)" />
				<text x={180} y={105} textAnchor="middle" style={txt(32, '#FF8A8A')}>
					WARM BLOOD ↓
				</text>
				<text x={180} y={150} textAnchor="middle" style={txt(32, '#8AB8FF')}>
					COLD BLOOD ↑
				</text>
			</g>
			<g opacity={Math.min(1, Math.max(0, (p - 0.4) * 3))}>
				<rect x={680} y={250} width={290} height={110} rx={14} fill="rgba(8,10,22,0.9)" />
				<text x={825} y={297} textAnchor="middle" style={txt(30, UI.yellow)}>
					HEAT PASSES
				</text>
				<text x={825} y={340} textAnchor="middle" style={txt(30, UI.yellow)}>
					ACROSS
				</text>
			</g>
		</Svg>
	);
};

/** A bare cartoon hand with frost creeping over it as `frost` goes 0 to 1. */
export const FrostHand: React.FC<{frost: number}> = ({frost}) => (
	<Svg w={800} h={620}>
		<rect width={800} height={620} fill="#1A2448" />
		<g transform="translate(400 360)">
			<path d="M -130 200 L -140 -20 Q -150 -60 -120 -70 Q -95 -75 -90 -40 L -85 -150 Q -85 -190 -55 -190 Q -25 -190 -25 -150 L -20 -190 Q -20 -230 10 -230 Q 40 -230 40 -190 L 45 -160 Q 50 -195 80 -195 Q 110 -195 108 -155 L 105 -60 Q 125 -90 150 -80 Q 175 -65 150 -20 L 100 120 L 90 200 Z" fill={frost > 0.6 ? '#D8E4F0' : '#F2C49A'} stroke={INK} strokeWidth={8} />
			{[...Array(Math.round(frost * 26))].map((_, i) => {
				const a = i * 2.39;
				const r = 40 + (i % 7) * 22;
				const x = Math.cos(a) * r * 0.6;
				const y = Math.sin(a) * r * 0.9 - 40;
				return (
					<g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`} opacity={0.85}>
						<line x1={-14} y1={0} x2={14} y2={0} stroke="#FFFFFF" strokeWidth={4} />
						<line x1={0} y1={-14} x2={0} y2={14} stroke="#FFFFFF" strokeWidth={4} />
						<line x1={-10} y1={-10} x2={10} y2={10} stroke="#FFFFFF" strokeWidth={3} />
						<line x1={-10} y1={10} x2={10} y2={-10} stroke="#FFFFFF" strokeWidth={3} />
					</g>
				);
			})}
		</g>
	</Svg>
);

/** A 1925 newspaper front page with a sled dog drawn on it (no real photo). */
export const Newspaper: React.FC<{w?: number; h?: number}> = ({w = 900, h = 640}) => (
	<Svg w={w} h={h}>
		<rect width={w} height={h} fill="#EDE6D2" stroke="#3A2A1A" strokeWidth={8} />
		<text x={w / 2} y={78} textAnchor="middle" style={{fontFamily: `${OLD}, serif`, fontWeight: 700, fontSize: 64, fill: '#1A1410'}}>
			NEWS · FEBRUARY 1925
		</text>
		<line x1={30} y1={100} x2={w - 30} y2={100} stroke="#1A1410" strokeWidth={4} />
		<text x={w / 2} y={150} textAnchor="middle" style={{fontFamily: `${OLD}, serif`, fontWeight: 700, fontSize: 46, fill: '#1A1410'}}>
			DOG TEAMS BEAT THE BLIZZARD
		</text>
		<text x={w / 2} y={192} textAnchor="middle" style={{fontFamily: `${OLD}, serif`, fontWeight: 700, fontSize: 28, fill: '#3A2A1A'}}>
			Medicine reaches Nome after 674 miles
		</text>
		{/* a drawn dog in a frame */}
		<rect x={60} y={230} width={360} height={360} fill="#D8D0B8" stroke="#3A2A1A" strokeWidth={5} />
		<g transform="translate(240 470)" fill="#5A4A3A">
			<ellipse cx={0} cy={0} rx={110} ry={50} />
			<circle cx={110} cy={-50} r={45} />
			<polygon points="95,-90 110,-130 125,-88" />
			<polygon points="120,-90 140,-125 145,-80" />
			<rect x={-90} y={30} width={22} height={70} />
			<rect x={60} y={30} width={22} height={70} />
			<path d="M -110 -10 q -40 -60 0 -80" stroke="#5A4A3A" strokeWidth={20} fill="none" />
		</g>
		{[...Array(14)].map((_, i) => (
			<rect key={i} x={450} y={240 + i * 25} width={i % 4 === 3 ? 260 : 390} height={10} fill="#8A8070" />
		))}
	</Svg>
);

const N_LAT0 = 63.7;
const N_LAT1 = 65.1;
const N_LON0 = -164.0;
const N_LON1 = -160.4;
const nm = (lat: number, lon: number): [number, number] => [((lon - N_LON0) / (N_LON1 - N_LON0)) * 1600, ((N_LAT1 - lat) / (N_LAT1 - N_LAT0)) * 900];
const N_COAST: Array<[number, number]> = [
	[65.1, -164.0],
	[64.56, -164.0],
	[64.54, -163.03],
	[64.5, -162.7],
	[64.62, -162.26],
	[64.75, -161.9],
	[64.93, -161.6],
	[64.93, -161.16],
	[64.7, -160.95],
	[64.55, -161.0],
	[64.36, -161.2],
	[64.1, -161.0],
	[63.87, -160.79],
	[63.7, -160.9],
];

/**
 * Norton Sound close up: the long way round the shore (`round` 0..1 drawn) and
 * the straight line across the sea ice (`across` 0..1 drawn), with the stops.
 */
export const NortonMap: React.FC<{frame: number; round: number; across: number; pick?: 'round' | 'across'}> = ({frame, round, across, pick}) => {
	const land = [...N_COAST.map(([a, b]) => nm(a, b)), [1600, 900], [1600, 0]] as Array<[number, number]>;
	const S = nm(64.36, -161.2);
	const I = nm(64.62, -162.26);
	const G = nm(64.54, -163.03);
	const roundPts = [S, nm(64.55, -161.0), nm(64.75, -160.95), nm(64.93, -161.16), nm(64.93, -161.6), nm(64.75, -161.9), I];
	const draw = (pts: Array<[number, number]>, p: number) => {
		const n = pts.length - 1;
		const k = p * n;
		const out = pts.slice(0, Math.floor(k) + 1);
		const i = Math.floor(k);
		if (i < n) {
			const t = k - i;
			out.push([lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]);
		}
		return out.map((q) => q.join(',')).join(' ');
	};
	const glowR = pick === 'round' ? 0.5 + 0.5 * Math.sin(frame * 0.3) : 0;
	const glowA = pick === 'across' ? 0.5 + 0.5 * Math.sin(frame * 0.3) : 0;
	return (
		<Svg w={1600} h={900}>
			<rect width={1600} height={900} fill="#1A3A5A" />
			{/* sea ice texture over the water */}
			{[...Array(40)].map((_, i) => (
				<path key={i} d={`M ${(i * 137) % 1600} ${(i * 211) % 900} l ${60 + (i % 5) * 20} ${(i % 3) * 14 - 14}`} stroke="#6A8AB0" strokeWidth={3} opacity={0.5} />
			))}
			<polygon points={land.map((q) => q.join(',')).join(' ')} fill="#E8EEF6" stroke={INK} strokeWidth={5} />
			<text x={nm(64.2, -162.4)[0]} y={nm(64.2, -162.4)[1]} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, fill: '#9AC0E8', fontStyle: 'italic'}}>
				Norton Sound (frozen)
			</text>
			<polyline points={draw(roundPts, round)} fill="none" stroke={UI.cyan} strokeWidth={14 + glowR * 10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 22" />
			<polyline points={draw([S, I], across)} fill="none" stroke={UI.orange} strokeWidth={14 + glowA * 10} strokeLinecap="round" />
			<line x1={I[0]} y1={I[1]} x2={G[0]} y2={G[1]} stroke="#7A8AA8" strokeWidth={6} strokeDasharray="4 12" />
			{[
				[S, 'Shaktoolik', 40],
				[I, "Isaac's Point", -26],
				[G, 'Golovin', -26],
			].map(([p, name, dy]) => (
				<g key={String(name)}>
					<circle cx={(p as [number, number])[0]} cy={(p as [number, number])[1]} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
					<text x={(p as [number, number])[0]} y={(p as [number, number])[1] + (dy as number)} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, fill: INK, paintOrder: 'stroke', stroke: '#FFFFFF', strokeWidth: 7}}>
						{String(name)}
					</text>
				</g>
			))}
			<text x={40} y={870} style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, fill: '#C8D8F0'}}>
				Map simplified
			</text>
		</Svg>
	);
};
