import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Line} from '../../../components/stage';
import {Cloud3D} from '../../../three/sky3d';
import {Hero3D} from '../../../three/Hero3D';
import {Dog3D} from '../../../three/props3d';
import {Shot3, type Angle3} from '../../../three/shot3';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T} from '../../../three/toon';
import {BG15, Country, Dust, HotSun, LIGHT15, Runner, RUNNERS, SUITS, VEST, landH, roadY, type V3} from './kit';
import type {Look} from '../../../characters/Hero';

// Shared sets for Episode 15: the road through the country, the sky, a
// stretch of a shot played as its own little shot, and the small scenes the
// roadmap previews and the story plays out later (the dog, the nap, the
// leader held up by his helpers).

/** You, covered in dust: the vest goes tan. */
export const DUSTY: Look = {...VEST, hoodie: '#DCC8A2', hoodieLight: '#EEDCB8', hoodieDark: '#B09A74', legs: '#4A4A50', legsLight: '#5E5E66'};
/** Doctors in white coats. */
export const DOCS: Look[] = SUITS.map((s) => ({...s, hoodie: '#F4F4F0', hoodieLight: '#FFFFFF', hoodieDark: '#C8C8C4', collar: true}));

/** The sky over the country: a blazing sun and a few clouds, placed relative to the camera's stretch of road. */
export const Sky: React.FC<{z: number; sun?: boolean}> = ({z, sun = true}) => (
	<group>
		{sun ? <HotSun at={[90, 140, z - 320]} /> : null}
		<Cloud3D at={[-120, 70, z - 260]} s={16} seed={1} shade="#F0E4D0" />
		<Cloud3D at={[140, 80, z - 300]} s={20} seed={2} shade="#F0E4D0" />
		<Cloud3D at={[30, 95, z - 380]} s={14} seed={3} shade="#F0E4D0" />
	</group>
);

/** The countryside around road point z (a 320 m stretch either side). */
export const RoadWorld: React.FC<{z: number; well?: number | null; orchard?: V3 | null; seed?: number; sun?: boolean}> = ({z, well = null, orchard = null, seed = 1, sun = true}) => (
	<group>
		<Country z0={Math.floor(z / 20) * 20 - 260} z1={Math.floor(z / 20) * 20 + 60} well={well} orchard={orchard} seed={seed} />
		<Sky z={z} sun={sun} />
	</group>
);

/** Play part of a shot (frames a..b) as its own shot with its own camera move. */
export const part = (frame: number, a: number, b: number) => ({f: frame - a, d: Math.max(1, b - a)});

/** A road shot: camera angles, the countryside around z, the people in `near`. */
export const RoadShot: React.FC<{
	frame: number;
	dur: number;
	lines: Line[];
	z: number;
	angles: Angle3[];
	cuts?: number[];
	near: React.ReactNode;
	overlay?: () => React.ReactNode;
	light?: Light3;
	bg?: string;
	well?: number | null;
	orchard?: V3 | null;
	seed?: number;
	grade?: string;
}> = ({frame, dur, lines, z, angles, cuts = [0], near, overlay, light, bg = BG15.hot, well = null, orchard = null, seed = 1, grade}) => (
	<Shot3
		frame={frame}
		dur={dur}
		lines={lines}
		cuts={cuts}
		angles={angles}
		light={light ?? LIGHT15.hot([0, roadY(z), z])}
		bg={bg}
		blur={0}
		grade={grade}
		far={<RoadWorld z={z} well={well} orchard={orchard} seed={seed} />}
		near={near}
		overlay={overlay ? () => <AbsoluteFill>{overlay()}</AbsoluteFill> : undefined}
	/>
);

/** A runner on the road at z, x across. */
export const onRoad = (x: number, z: number): V3 => [x, roadY(z), z];
/** A point in the fields (follows the land). */
export const onLand = (x: number, z: number): V3 => [x, landH(x, z), z];

// ---------------------------------------------------------------- small scenes

/** The dog chasing a runner across the field, off to the right of the road at z0. `t` frames into the chase. */
export const DogChase: React.FC<{frame: number; z0: number; t: number; who: Look}> = ({frame, z0, t, who}) => {
	const x = 6 + t * 0.11;
	const z = z0 - t * 0.035;
	const dx = x - 2.6 + Math.sin(frame * 0.3) * 0.15;
	return (
		<group>
			<Hero3D who={who} position={onLand(x, z)} turn={Math.PI / 2 - 0.3} face="scared" walk={frame / 7} run lean={12} look={[-0.6, 0]} lite />
			<group position={onLand(dx, z + 0.4)}>
				<Dog3D at={[0, 0, 0]} rot={Math.PI / 2 - 0.3} frame={frame} walk={frame / 5} />
			</group>
			<Dust frame={frame} at={[x - 0.5, 0, z]} len={3} k={0.25} seed={7} width={1} />
		</group>
	);
};

/** A man asleep on his back under a tree, with Zs floating up. */
export const Asleep: React.FC<{frame: number; at: V3; who: Look; zs?: boolean}> = ({frame, at, who, zs = true}) => (
	<group position={at}>
		<group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.32, 0]}>
			<Hero3D who={who} position={[0, -0.9, 0]} face="happy" armL={[150, 10]} armR={[150, 10]} still lite />
		</group>
		{zs
			? [0, 1, 2].map((i) => {
					const t = (frame * 0.012 + i / 3) % 1;
					return (
						<group key={i} position={[0.3 + t * 0.6, 0.9 + t * 1.6, -1.1]} scale={0.18 + t * 0.2}>
							<Glow shape={{kind: 'box', w: 1, h: 0.18, d: 0.1}} color="#FFFFFF" position={[0, 0.45, 0]} opacity={1 - t} />
							<Glow shape={{kind: 'box', w: 1.25, h: 0.18, d: 0.1}} color="#FFFFFF" rotation={[0, 0, 0.62]} opacity={1 - t} />
							<Glow shape={{kind: 'box', w: 1, h: 0.18, d: 0.1}} color="#FFFFFF" position={[0, -0.45, 0]} opacity={1 - t} />
						</group>
					);
				})
			: null}
	</group>
);

/** The leader held up by two helpers, staggering along heading `turn`. */
export const HeldUp: React.FC<{frame: number; at: V3; turn: number; who: Look; walk?: boolean}> = ({frame, at, turn, who, walk = true}) => {
	const sway = Math.sin(frame * 0.09) * 0.12;
	const w = walk ? frame / 16 : undefined;
	const side = (s: number): V3 => [at[0] + Math.cos(turn) * s * 1.0, at[1], at[2] - Math.sin(turn) * s * 1.0];
	return (
		<group>
			<group position={at} rotation={[0, turn, sway]}>
				<Hero3D who={who} position={[0, 0, 0]} turn={0} face="sad" walk={w} lean={22} armL={[95, 20]} armR={[95, 20]} headUp={-0.3} lite />
			</group>
			<Hero3D who={SUITS[0]} boater position={side(-1)} turn={turn} face="scared" walk={w} armR={[110, 30]} reachR={10} lite />
			<Hero3D who={SUITS[1]} boater position={side(1)} turn={turn} face="determined" walk={w} armL={[110, 30]} reachL={10} lite />
		</group>
	);
};

/** A pack of the generic runners on the road around z, heading -z. */
export const Pack: React.FC<{frame: number; z: number; n?: number; spread?: number; tired?: number; skip?: number[]; speed?: number}> = ({frame, z, n = 6, spread = 14, tired = 0.3, skip = [], speed = 1}) => (
	<group>
		{Array.from({length: n}, (_, i) => {
			if (skip.includes(i)) return null;
			const zz = z - 3 - (i * spread) / n - (i % 2) * 1.1;
			const x = ((i * 0.37) % 1) * 3 - 1.5;
			return <Runner key={i} who={RUNNERS[i % RUNNERS.length]} at={onRoad(x, zz)} frame={frame} seed={i} tired={tired} speed={speed} face={i % 3 ? 'sad' : 'determined'} />;
		})}
	</group>
);

/** A thermometer by the road: a post and a big red dial. */
export const RoadThermo: React.FC<{at: V3}> = ({at}) => (
	<group position={at}>
		<T shape={{kind: 'box', w: 0.12, h: 1.8, d: 0.12}} color="#8A6A48" position={[0, 0.9, 0]} />
		<T shape={{kind: 'box', w: 0.34, h: 1.1, d: 0.08, round: 0.05}} color="#FFFFFF" position={[0, 1.95, 0]} outline={0.015} />
		<T shape={{kind: 'cyl', r: 0.05, h: 0.8}} color="#E83A2A" position={[0, 2.0, 0.05]} />
		<T shape={{kind: 'sphere', r: 0.09}} color="#E83A2A" position={[0, 1.55, 0.05]} />
	</group>
);
