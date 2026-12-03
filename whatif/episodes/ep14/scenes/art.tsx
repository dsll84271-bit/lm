import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {lerp, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {PLATE} from './kit';

// Flat 2D panels for Episode 14: the storm map and the funnel, how the clicks
// measure wind, how hard wind pushes, the speed race, the logbook, the world
// record map, wind across America in a day, and Hurricane Melissa from space.

const INK = '#0A0614';
export const TX = (size: number, color: string = UI.cream): React.CSSProperties => ({fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: size, color, textShadow: `0 4px 0 ${INK}`});

export const Studio: React.FC<{children: React.ReactNode; tint?: string}> = ({children, tint = '#2A1E66'}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${tint} 0%, #120C30 100%)`}}>{children}</AbsoluteFill>
);

const arrow = (x1: number, y1: number, x2: number, y2: number, k: number, color: string, w = 26) => {
	const x = lerp(x1, x2, k);
	const y = lerp(y1, y2, k);
	const a = Math.atan2(y - y1, x - x1);
	return (
		<g opacity={k > 0.01 ? 1 : 0}>
			<line x1={x1} y1={y1} x2={x} y2={y} stroke={color} strokeWidth={w} strokeLinecap="round" />
			<path d={`M ${x + Math.cos(a) * 30} ${y + Math.sin(a) * 30} L ${x + Math.cos(a + 2.4) * 40} ${y + Math.sin(a + 2.4) * 40} L ${x + Math.cos(a - 2.4) * 40} ${y + Math.sin(a - 2.4) * 40} Z`} fill={color} stroke={INK} strokeWidth={5} />
		</g>
	);
};

/** New England, storm tracks meeting over the mountain, then the funnel. */
export const StormMap: React.FC<{frame: number; tracks: number; funnel: number}> = ({frame, tracks, funnel}) => {
	const mx = 1130;
	const my = 430;
	const k = (i: number) => span(frame, tracks + i * 8, tracks + i * 8 + 26);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect x={0} y={0} width={1920} height={1080} fill="#2E5A8A" />
			{/* land */}
			<path d="M 0 0 L 1460 0 L 1480 140 L 1420 260 L 1500 330 L 1440 420 L 1520 520 L 1380 600 L 1300 700 L 1180 760 L 1060 840 L 900 900 L 760 1000 L 600 1080 L 0 1080 Z" fill="#5A8A5A" stroke={INK} strokeWidth={8} />
			<path d="M 900 120 L 1260 180 L 1220 520 L 1000 640 L 880 520 Z" fill="#6A9A62" stroke="#3A6A42" strokeWidth={4} opacity={0.8} />
			{/* the mountains, a north-south line */}
			{[0, 1, 2, 3, 4].map((i) => (
				<path key={i} d={`M ${mx - 40 + (i - 2) * 6} ${my + (i - 2) * 46 + 30} l 40 -70 l 40 70 Z`} fill={i === 2 ? '#F4F7FF' : '#8A8A96'} stroke={INK} strokeWidth={5} />
			))}
			<text x={mx + 70} y={my + 20} style={TX(40)} fill={UI.cream}>MT WASHINGTON</text>
			{/* storm tracks */}
			{arrow(120, 300, mx - 70, my, k(0), '#F4F8FF')}
			{arrow(300, 1000, mx - 60, my + 30, k(1), '#F4F8FF')}
			{arrow(1800, 900, mx + 40, my + 30, k(2), '#F4F8FF')}
			{/* the funnel: mountains to the west squeezing the wind */}
			<g opacity={span(frame, funnel, funnel + 14)}>
				<path d={`M ${mx - 620} ${my - 260} L ${mx - 40} ${my - 30} L ${mx - 40} ${my + 30} L ${mx - 620} ${my + 260} Z`} fill="#FFD23A" opacity={0.35} stroke={UI.yellow} strokeWidth={8} strokeDasharray="30 18" />
				{Array.from({length: 6}, (_, i) => {
					const t = ((frame * 0.03 + i / 6) % 1);
					const w = lerp(240, 20, t);
					return <line key={i} x1={lerp(mx - 600, mx - 60, t)} y1={my - w * 0.6} x2={lerp(mx - 600, mx - 60, t)} y2={my + w * 0.6} stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />;
				})}
			</g>
		</svg>
	);
};

/** How the clicks measure the wind: a ribbon of air slides past, a click marks each stretch, a stopwatch times the gaps. */
export const ClicksPanel: React.FC<{frame: number; fast: number}> = ({frame, fast}) => {
	const speed = lerp(4, 16, fast);
	const off = (frame * speed) % 220;
	const clickOn = off < 26;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* the anemometer */}
			<g transform="translate(330, 560) scale(1.7)">
				<rect x={-10} y={0} width={20} height={300} fill="#6A6A72" stroke={INK} strokeWidth={5} />
				<g transform={`rotate(${frame * speed * 3}, 0, -20)`}>
					{[0, 60, 120, 180, 240, 300].map((a) => (
						<rect key={a} x={-8} y={-110} width={16} height={90} fill="#D88A4A" stroke={INK} strokeWidth={4} transform={`rotate(${a}, 0, -20)`} />
					))}
				</g>
				<circle cx={0} cy={-20} r={38} fill="#C87A3A" stroke={INK} strokeWidth={6} />
				<circle cx={0} cy={-20} r={16} fill="#FF9A40" />
			</g>
			{/* the ribbon of wind, marked every stretch */}
			<rect x={560} y={440} width={1200} height={90} fill="#BFE6FF" stroke={INK} strokeWidth={6} rx={20} />
			{Array.from({length: 8}, (_, i) => {
				const x = 560 + ((i * 220 + off) % 1320) - 60;
				return x > 560 && x < 1760 ? <line key={i} x1={x} y1={440} x2={x} y2={530} stroke="#2A6AA8" strokeWidth={8} /> : null;
			})}
			<path d="M 1720 400 l 40 85 l -40 85" fill="none" stroke={UI.cream} strokeWidth={10} />
			{/* the click light and the stopwatch */}
			<circle cx={760} cy={720} r={60} fill={clickOn ? '#FFE070' : '#4A3A2A'} stroke={INK} strokeWidth={8} />
			<text x={760} y={830} textAnchor="middle" style={TX(46)} fill={UI.cream}>CLICK</text>
			<g transform="translate(1260, 760)">
				<circle cx={0} cy={0} r={130} fill="#F4ECD8" stroke={INK} strokeWidth={10} />
				<rect x={-18} y={-170} width={36} height={40} fill="#B8B8C0" stroke={INK} strokeWidth={6} />
				<line x1={0} y1={0} x2={Math.sin(frame * 0.2 * speed * 0.25) * 100} y2={-Math.cos(frame * 0.2 * speed * 0.25) * 100} stroke="#C8342A" strokeWidth={10} strokeLinecap="round" />
				<circle cx={0} cy={0} r={12} fill={INK} />
			</g>
		</svg>
	);
};

/** Wind pushes with the square of its speed: two arrows and a little figure. */
export const PushPanel: React.FC<{frame: number; big: number}> = ({frame, big}) => {
	const fall = span(frame, 0, 1) * big;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect x={0} y={860} width={1920} height={220} fill="#5A6A7A" />
			{/* left: 73 mph */}
			<g transform="translate(260, 0)">
				{arrow(0, 600, 340, 600, 1, '#BFE6FF', 18)}
				<g transform="translate(470, 860) rotate(-12)">
					<circle cx={0} cy={-250} r={36} fill="#E8B890" stroke={INK} strokeWidth={6} />
					<rect x={-34} y={-215} width={68} height={130} rx={24} fill="#D8443A" stroke={INK} strokeWidth={6} />
					<rect x={-30} y={-90} width={22} height={90} fill="#2C3550" stroke={INK} strokeWidth={5} />
					<rect x={8} y={-90} width={22} height={90} fill="#2C3550" stroke={INK} strokeWidth={5} />
				</g>
			</g>
			{/* right: 231 mph, ten times the push */}
			<g transform="translate(1000, 0)" opacity={big}>
				{arrow(0, 600, 420, 600, big, '#FFD23A', 18 * 10 ** 0.5 * 1.6)}
				<g transform={`translate(${560 + fall * 120}, 860) rotate(${-12 + fall * 80})`}>
					<circle cx={0} cy={-250} r={36} fill="#E8B890" stroke={INK} strokeWidth={6} />
					<rect x={-34} y={-215} width={68} height={130} rx={24} fill="#D8443A" stroke={INK} strokeWidth={6} />
					<rect x={-30} y={-90} width={22} height={90} fill="#2C3550" stroke={INK} strokeWidth={5} />
					<rect x={8} y={-90} width={22} height={90} fill="#2C3550" stroke={INK} strokeWidth={5} />
				</g>
			</g>
		</svg>
	);
};

/** A race: cheetah, roller coaster, race car and the 231 mph wind. `k` 0..1 how far along. */
export const RacePanel: React.FC<{frame: number; k: number; show: number}> = ({frame, k, show}) => {
	const lanes = [
		{name: 'CHEETAH · 65 MPH', v: 65, color: '#E8A030'},
		{name: 'FASTEST ROLLER COASTER · 149 MPH', v: 149, color: '#4AA8E0'},
		{name: 'INDY 500 RECORD LAP · 237 MPH', v: 237, color: '#C8342A'},
		{name: 'THE BIG WIND · 231 MPH', v: 231, color: '#F4F8FF'},
	];
	return (
		<AbsoluteFill>
			{lanes.map((l, i) => {
				const vis = span(frame, show + i * 8, show + i * 8 + 10);
				const x = 160 + (l.v / 240) * 1400 * k;
				return (
					<div key={l.name} style={{position: 'absolute', left: 0, top: 260 + i * 170, width: 1920, height: 150, opacity: vis}}>
						<div style={{position: 'absolute', left: 120, right: 120, top: 120, height: 6, background: '#4A3A8A'}} />
						<div style={{position: 'absolute', left: x - 60, top: 30, width: 120, height: 80, borderRadius: 24, background: l.color, border: `6px solid ${INK}`}} />
						<div style={{position: 'absolute', left: 140, top: -16, ...TX(40, l.color)}}>{l.name}</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/** The logbook page with a line being written. */
export const Logbook: React.FC<{frame: number; at: number; text: string}> = ({frame, at, text}) => {
	const n = Math.floor(span(frame, at, at + 40) * text.length);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<div style={{width: 1300, height: 760, background: '#EFE4C8', border: `10px solid ${INK}`, borderRadius: 18, transform: 'rotate(-2deg)', padding: '70px 90px', boxShadow: '0 30px 0 #0006'}}>
				{Array.from({length: 7}, (_, i) => (
					<div key={i} style={{height: 2, background: '#9AB0D0', marginTop: i === 0 ? 0 : 88}} />
				))}
				<div style={{position: 'absolute', left: 140, top: 90, fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 52, color: '#2A2A5A', lineHeight: '90px'}}>
					<div>April 12, 1934 · 1:21 p.m.</div>
					<div>Gust timed twice: 231 mi./hr.</div>
					<div style={{fontSize: 78, color: '#8A1A1A', marginTop: 40}}>{text.slice(0, n)}</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** World map with two pins: Mount Washington 1934 and Barrow Island 1996. */
export const WorldPins: React.FC<{frame: number; second: number}> = ({frame, second}) => {
	const pin = (x: number, y: number, k: number, color: string) => (
		<g opacity={k} transform={`translate(${x}, ${y - (1 - k) * 60})`}>
			<path d="M 0 0 L -28 -60 A 32 32 0 1 1 28 -60 Z" fill={color} stroke={INK} strokeWidth={6} />
			<circle cx={0} cy={-74} r={12} fill={INK} />
		</g>
	);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect width={1920} height={1080} fill="#2E5A8A" />
			{/* simplified continents */}
			<path d="M 180 260 L 620 220 L 700 330 L 560 470 L 520 560 L 430 590 L 340 470 L 220 420 Z" fill="#5A8A5A" stroke={INK} strokeWidth={6} />
			<path d="M 520 600 L 640 640 L 660 800 L 580 960 L 530 860 L 500 700 Z" fill="#5A8A5A" stroke={INK} strokeWidth={6} />
			<path d="M 860 240 L 1060 220 L 1100 330 L 980 380 L 900 340 Z" fill="#5A8A5A" stroke={INK} strokeWidth={6} />
			<path d="M 900 420 L 1080 400 L 1130 560 L 1040 760 L 960 700 L 910 540 Z" fill="#5A8A5A" stroke={INK} strokeWidth={6} />
			<path d="M 1080 220 L 1620 210 L 1720 340 L 1560 470 L 1420 520 L 1260 470 L 1120 360 Z" fill="#5A8A5A" stroke={INK} strokeWidth={6} />
			<path d="M 1460 700 L 1660 680 L 1720 790 L 1600 860 L 1480 830 Z" fill="#5A8A5A" stroke={INK} strokeWidth={6} />
			{pin(600, 330, span(frame, 4, 16), UI.yellow)}
			<text x={640} y={290} style={TX(44)} fill={UI.yellow}>231 MPH · 1934</text>
			{pin(1475, 715, span(frame, second, second + 12), '#FF7A5A')}
			<text x={1320} y={640} style={TX(44)} fill="#FF9A7A" opacity={span(frame, second, second + 12)}>253 MPH · 1996</text>
		</svg>
	);
};

/** Wind across the United States in one day. */
export const USDay: React.FC<{frame: number; k: number}> = ({frame, k}) => (
	<svg width={1920} height={1080} style={{position: 'absolute'}}>
		<rect width={1920} height={1080} fill="#2E5A8A" />
		<path d="M 260 300 L 700 260 L 1200 280 L 1560 230 L 1640 300 L 1600 420 L 1520 520 L 1480 660 L 1380 720 L 1300 860 L 1220 760 L 1000 780 L 860 880 L 720 760 L 520 720 L 360 640 L 280 520 Z" fill="#6A9A62" stroke={INK} strokeWidth={8} />
		<circle cx={1580} cy={320} r={14} fill={UI.yellow} stroke={INK} strokeWidth={5} />
		<text x={1600} y={300} style={TX(40)} fill={UI.cream}>BOSTON</text>
		<circle cx={330} cy={620} r={14} fill={UI.yellow} stroke={INK} strokeWidth={5} />
		<text x={180} y={690} style={TX(40)} fill={UI.cream}>LOS ANGELES</text>
		{arrow(1560, 330, 350, 610, k, '#F4F8FF', 30)}
		{Array.from({length: 10}, (_, i) => {
			const t = ((frame * 0.02 + i / 10) % 1) * k;
			return <circle key={i} cx={lerp(1560, 350, t)} cy={lerp(330, 610, t) - 40 + (i % 3) * 30} r={8} fill="#FFFFFF" opacity={0.8} />;
		})}
	</svg>
);

/** A hurricane seen from space, with a probe falling into it. */
export const Hurricane: React.FC<{frame: number; drop: number}> = ({frame, drop}) => {
	const spin = frame * 0.6;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect width={1920} height={1080} fill="#1A3A6A" />
			<g transform={`translate(960, 560) rotate(${spin})`}>
				{Array.from({length: 7}, (_, i) => (
					<path key={i} d={`M 0 0 C ${120 + i * 30} ${-60 - i * 40}, ${260 + i * 40} ${40 + i * 10}, ${200 + i * 50} ${220 + i * 30}`} stroke="#F4F8FF" strokeWidth={60 - i * 5} fill="none" opacity={0.7} transform={`rotate(${i * 51})`} strokeLinecap="round" />
				))}
				<circle cx={0} cy={0} r={150} fill="#E8F0FA" opacity={0.85} />
				<circle cx={0} cy={0} r={40} fill="#2A4A7A" />
			</g>
			{drop > 0 ? (
				<g transform={`translate(${1060 - drop * 40}, ${lerp(120, 520, drop)})`}>
					<rect x={-14} y={-40} width={28} height={70} rx={10} fill="#E8E8F0" stroke={INK} strokeWidth={5} />
					<path d="M -40 -40 Q 0 -110 40 -40" fill="#FF7A3A" stroke={INK} strokeWidth={5} />
				</g>
			) : null}
		</svg>
	);
};
