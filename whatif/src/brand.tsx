import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Figure, Glow, CAP, HEAD} from '../episodes/vkit/engine';
import {figGeom, type Fig} from '../episodes/vkit/m';

// Channel branding for the vertical story channel: profile picture and banner.
// Name-free on purpose (YouTube prints the channel name under the banner and
// beside the avatar), so the same art works whatever the channel is called.

const TEAL = '#5BF0B4';
const GOLD = '#FFC861';

/** A held lantern, drawn in the figure's local coordinates at the hand. */
const Lantern: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<line x1={0} y1={0} x2={0} y2={18} stroke="#0A0D14" strokeWidth={4} />
		<rect x={-20} y={18} width={40} height={8} rx={3} fill="#0A0D14" />
		<rect x={-16} y={26} width={32} height={46} rx={6} fill={GOLD} />
		<rect x={-10} y={32} width={20} height={34} rx={4} fill="#FFF4CF" />
		<rect x={-20} y={72} width={40} height={8} rx={3} fill="#0A0D14" />
	</g>
);

const Stars: React.FC<{w: number; h: number; n: number; seed: number}> = ({w, h, n, seed}) => {
	let r = seed;
	const rnd = () => {
		r = (r * 16807) % 2147483647;
		return r / 2147483647;
	};
	return (
		<g>
			{Array.from({length: n}).map((_, i) => (
				<circle key={i} cx={rnd() * w} cy={rnd() * h} r={0.8 + rnd() * 1.8} fill="#DCE8FF" opacity={0.25 + rnd() * 0.5} />
			))}
		</g>
	);
};

const Avatar: React.FC = () => {
	const f: Fig = {id: 'hero', x: 300, y: 1150, s: 2.6, pose: 'stand', flip: false, armL: [118, 150], armR: [8, 10], hair: 'side', coat: true, rim: TEAL, color: '#06080D'};
	const hd = figGeom(f).hands[0];
	return (
		<AbsoluteFill>
			<svg viewBox="0 0 800 800" style={{width: '100%', height: '100%'}}>
				<defs>
					<radialGradient id="abg" cx="0.62" cy="0.38" r="0.8">
						<stop offset="0" stopColor="#1C3A6E" />
						<stop offset="0.55" stopColor="#0B1630" />
						<stop offset="1" stopColor="#04060C" />
					</radialGradient>
				</defs>
				<rect width={800} height={800} fill="url(#abg)" />
				<Stars w={800} h={420} n={40} seed={11} />
				<Glow x={hd[0] + 10} y={hd[1] + 90} r={420} color={GOLD} a={0.55} id="ag1" />
				<Glow x={hd[0] + 10} y={hd[1] + 90} r={160} color="#FFF1C4" a={0.7} id="ag2" />
				<Figure f={f} front={(L) => <g transform={`translate(${L.hdL[0]} ${L.hdL[1]})`}><Lantern s={1.0} /></g>} />
			</svg>
		</AbsoluteFill>
	);
};

const Banner: React.FC = () => {
	const W = 2560;
	const H = 1440;
	const ground = 930;
	// a row of story people at night, each with their own light
	const people: (Fig & {light: string; prop: 'lantern' | 'glass' | 'none'})[] = [
		{id: 'a', x: 330, y: ground, s: 0.95, pose: 'stand', flip: false, armL: [118, 150], armR: [6, 8], hair: 'side', coat: true, rim: TEAL, light: TEAL, prop: 'glass'},
		{id: 'b', x: 2230, y: ground, s: 0.95, pose: 'stand', flip: true, armL: [110, 140], armR: [6, 10], hair: 'bun', rim: GOLD, light: GOLD, prop: 'lantern'},
		{id: 'c', x: 2390, y: ground, s: 0.75, pose: 'stand', flip: true, armL: [10, 10], armR: [-20, -10], hair: 'short', rim: GOLD, light: GOLD, prop: 'none'},
		{id: 'd', x: 175, y: ground, s: 0.75, pose: 'stand', flip: false, armL: [20, 30], armR: [-10, -10], hair: 'long', rim: TEAL, light: TEAL, prop: 'none'},
	];
	return (
		<AbsoluteFill>
			<svg viewBox={`0 0 ${W} ${H}`} style={{width: '100%', height: '100%'}}>
				<defs>
					<linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#04060C" />
						<stop offset="0.6" stopColor="#0E1F42" />
						<stop offset="1" stopColor="#1A2F5C" />
					</linearGradient>
				</defs>
				<rect width={W} height={H} fill="url(#bsky)" />
				<Stars w={W} h={900} n={140} seed={7} />
				<circle cx={1960} cy={300} r={60} fill="#EAF1FF" opacity={0.9} />
				{/* skyline */}
				{Array.from({length: 26}).map((_, i) => {
					const w = 70 + ((i * 37) % 60);
					const h = 120 + ((i * 53) % 220);
					return <rect key={i} x={i * 100 - 20} y={ground - h} width={w} height={h} fill="#0A1430" />;
				})}
				<rect y={ground} width={W} height={H - ground} fill="#05070D" />
				{people.map((p) => {
					const hd = figGeom(p).hands[0];
					return p.prop === 'none' ? null : <Glow key={`g${p.id}`} x={hd[0]} y={hd[1] + 50} r={300} color={p.light} a={0.5} id={`bg${p.id}`} />;
				})}
				{people.map((p) => (
					<Figure
						key={p.id}
						f={p}
						front={
							p.prop === 'lantern'
								? (L) => <g transform={`translate(${L.hdL[0]} ${L.hdL[1]})`}><Lantern /></g>
								: p.prop === 'glass'
									? (L) => (
											<g transform={`translate(${L.hdL[0]} ${L.hdL[1] - 20})`}>
												<rect x={-18} y={-30} width={36} height={56} rx={4} fill="#BFFBE6" opacity={0.35} stroke="#E9FFF7" strokeWidth={3} />
												<rect x={-15} y={-8} width={30} height={32} fill={TEAL} opacity={0.8} />
											</g>
										)
									: undefined
						}
					/>
				))}
				{/* text sits inside YouTube's always-visible safe area (1546 x 423, centred) */}
				<text x={W / 2} y={700} textAnchor="middle" fontFamily={HEAD} fontSize={104} fill="#FFFFFF" letterSpacing={6}>
					TRUE STORIES &amp; STRANGE WORLDS
				</text>
				<text x={W / 2} y={790} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={46} fill={GOLD} letterSpacing={4}>
					A NEW STORY EVERY DAY
				</text>
			</svg>
		</AbsoluteFill>
	);
};

const Brand: React.FC = () => (
	<>
		<Composition id="Avatar" component={Avatar} width={800} height={800} fps={30} durationInFrames={1} />
		<Composition id="Banner" component={Banner} width={2560} height={1440} fps={30} durationInFrames={1} />
	</>
);
registerRoot(Brand);
