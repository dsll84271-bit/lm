import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Line} from '../../../components/stage';
import {Shot3, type Angle3} from '../../../three/shot3';
import type {Cam3, Light3} from '../../../three/Stage3D';
import {Glow} from '../../../three/toon';
import {BG, Didymos, SPACE, Stars, Surface, type V3} from './kit';

// Shared sets for Episode 16: a shot in space, a shot on the surface of
// Dimorphos with Didymos in the sky, and playing part of a shot as its own.

/** Play part of a shot (frames a..b) as its own shot with its own camera move. */
export const part = (frame: number, a: number, b: number) => ({f: frame - a, d: Math.max(1, b - a)});

/** A shot in space: stars, the Sun, hard light. */
export const SpaceShot: React.FC<{
	frame: number;
	dur: number;
	lines: Line[];
	angles: Angle3[];
	cuts?: number[];
	near: React.ReactNode;
	overlay?: (cam: Cam3) => React.ReactNode;
	light?: Light3;
	at?: V3;
	size?: number;
	stars?: boolean;
}> = ({frame, dur, lines, angles, cuts = [0], near, overlay, light, at = [0, 0, 0], size = 20, stars = true}) => (
	<Shot3
		frame={frame}
		dur={dur}
		lines={lines}
		cuts={cuts}
		angles={angles}
		light={light ?? SPACE(at, size)}
		bg={BG.space}
		blur={0}
		far={stars ? <Stars /> : <group />}
		near={near}
		overlay={overlay ? (cam) => <AbsoluteFill>{overlay(cam)}</AbsoluteFill> : undefined}
	/>
);

/** Where Didymos hangs in the sky over the landing site (about 1.2 km away, 36° wide). */
export const DSKY: V3 = [-620, 520, -840];

/** A shot on Dimorphos: the ground round the landing site, Didymos overhead. `sky` moves Didymos (radians of drift). */
export const SurfShot: React.FC<{
	frame: number;
	dur: number;
	lines: Line[];
	angles: Angle3[];
	cuts?: number[];
	near: React.ReactNode;
	overlay?: (cam: Cam3) => React.ReactNode;
	sky?: number;
	big?: Array<[number, number, number]>;
	seed?: number;
}> = ({frame, dur, lines, angles, cuts, near, overlay, sky = 0, big = [], seed = 1}) => {
	const c = Math.cos(sky);
	const s = Math.sin(sky);
	const d: V3 = [DSKY[0] * c - DSKY[2] * s, DSKY[1] - sky * 120, DSKY[0] * s + DSKY[2] * c];
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={angles}
			cuts={cuts}
			size={18}
			near={
				<>
					<Surface big={big} seed={seed} />
					<Didymos at={d} spin={frame * 0.0025} boulders={500} />
					{near}
				</>
			}
			overlay={overlay}
		/>
	);
};

/** A little bright dot (a far-off spacecraft or asteroid). */
export const Dot: React.FC<{at: V3; r: number; color?: string}> = ({at, r, color = '#FFFFFF'}) => (
	<group position={at}>
		<Glow shape={{kind: 'sphere', r, seg: 12}} color={color} />
		<Glow shape={{kind: 'sphere', r: r * 3, seg: 12}} color={color} opacity={0.18} />
	</group>
);
