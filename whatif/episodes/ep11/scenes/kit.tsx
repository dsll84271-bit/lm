import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import * as THREE from 'three';
import {FONT} from '../../../brand/fonts';
import {YOU, type Look} from '../../../characters/Hero';
import {lerp, pop, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {Many, type Copy} from '../../../three/many';
import {CanvasPlane} from '../../../three/props3d2';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T} from '../../../three/toon';

// Shared pieces for Episode 11 (the 1925 serum run): you in a parka, the
// husky team and the sled, the snowfields, roadhouses, the sea ice that
// breaks up, Nome, the relay map and the trail clock.

export type V3 = [number, number, number];

export const PLATE = 'Oswald';
export const OLD = 'Playfair';
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});
loadFont({family: OLD, url: staticFile('fonts/Playfair-700.woff2'), weight: '700'});
loadFont({family: 'SpecialElite', url: staticFile('fonts/SpecialElite.woff2'), weight: '400'});

const rnd = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};

/** You, in a fur-trimmed parka (the hood's ring and the cuffs are the fur). */
export const PARKA: Look = {...YOU, hoodie: '#8A4A2A', hoodieLight: '#B06A40', hoodieDark: '#EDE2C8', sole: '#5A3020', legs: '#3A2E2A', legsLight: '#5A4A44'};
export {YOU};

// ---------------------------------------------------------------- light

const L = (sky: string, ground: string, ambient: number, sun: V3, sunColor: string, intensity: number, rimColor: string, rim: number, extra: Partial<Light3> = {}): Light3 => ({
	sky,
	ground,
	ambient,
	sun: {from: sun, color: sunColor, intensity},
	rim: {from: [-sun[0], sun[1] * 0.4, -sun[2]], color: rimColor, intensity: rim},
	...extra,
});

/** Lights that follow a point `at` (the team moves along x). */
export const LIGHT11 = {
	night: (at: V3 = [0, 0, 0], fog = 70): Light3 => L('#4A5A9A', '#1A2448', 0.8, [-8, 14, 10], '#BFD0FF', 1.25, '#7FE0FF', 1.5, {fog: {color: '#141C3A', near: 18, far: fog}, shadow: {size: 14, far: 60, at}}),
	dusk: (at: V3 = [0, 0, 0]): Light3 => L('#FFB89A', '#5A5A8A', 1.25, [-12, 8, 10], '#FFC89A', 2.0, '#9FB8FF', 1.2, {fog: {color: '#C8A8C8', near: 30, far: 160}, shadow: {size: 14, far: 60, at}}),
	day: (at: V3 = [0, 0, 0]): Light3 => L('#D8E8FF', '#9AA8C0', 1.35, [-10, 14, 12], '#FFFFFF', 2.2, '#FFE8C8', 1.1, {fog: {color: '#DCE8F6', near: 40, far: 220}, shadow: {size: 14, far: 60, at}}),
	storm: (at: V3 = [0, 0, 0]): Light3 => L('#8A96B0', '#4A5470', 1.25, [-6, 14, 8], '#E8F0FF', 1.3, '#BFD8FF', 1.0, {fog: {color: '#B8C4D8', near: 4, far: 34}, shadow: {size: 14, far: 60, at}}),
	town: (at: V3 = [0, 0, 0]): Light3 => L('#5A6AB0', '#2A3460', 1.1, [-8, 14, 10], '#CFDCFF', 1.4, '#FFC890', 1.4, {fog: {color: '#1A2246', near: 25, far: 110}, shadow: {size: 18, far: 70, at}, points: [{at: [at[0] + 3, 2.5, at[2] - 4], color: '#FFC870', intensity: 3, distance: 10}]}),
	room: L('#FFE0B0', '#6A4A30', 1.3, [4, 6, 5], '#FFD8A0', 2.0, '#FFB070', 1.0, {shadow: {size: 6, far: 30, at: [0, 0, 0]}}),
};

export const BG11 = {
	night: 'linear-gradient(#060A20 0%, #1A2456 55%, #3A4A80 100%)',
	dusk: 'linear-gradient(#3A3A80 0%, #C87A8A 55%, #FFC8A0 100%)',
	day: 'linear-gradient(#8AB8E8 0%, #E0EEFF 70%)',
	storm: 'linear-gradient(#6A7898 0%, #C8D2E2 70%)',
	room: '#2A1A10',
	studio: '#2A1E66',
};

// ---------------------------------------------------------------- huskies

export type Coat = {back: string; belly: string; mask: string; eye: string};
export const COATS: Coat[] = [
	{back: '#4A4E5E', belly: '#F2F0EA', mask: '#F2F0EA', eye: '#7FD0FF'},
	{back: '#8A6A4A', belly: '#F4EADA', mask: '#F4EADA', eye: '#6A3A1A'},
	{back: '#2A2A34', belly: '#EEECE6', mask: '#EEECE6', eye: '#7FD0FF'},
	{back: '#9A9EAA', belly: '#FAFAF6', mask: '#FAFAF6', eye: '#6A3A1A'},
	{back: '#B87A3A', belly: '#F8EEDC', mask: '#F8EEDC', eye: '#7FD0FF'},
	{back: '#5A5A62', belly: '#E8E4DA', mask: '#E8E4DA', eye: '#6A3A1A'},
];
/** The old lead dog: small, dark with a grey muzzle. */
export const LEAD: Coat = {back: '#2E2C30', belly: '#C8C2B8', mask: '#B8B2A8', eye: '#5A3A1A'};

/**
 * A sled dog, side-on, facing +x. `run` is the stride phase (any number; one
 * stride per unit), `speed` 0..1 how hard it runs (0 = standing). `look`
 * turns the head (radians). `grey` greys the muzzle (an old dog).
 */
export const Husky3D: React.FC<{at: V3; rot?: number; coat?: Coat; run?: number; speed?: number; harness?: string; look?: number; s?: number; breath?: number; frame?: number}> = ({
	at,
	rot = 0,
	coat = COATS[0],
	run = 0,
	speed = 1,
	harness = '#E8453C',
	look = 0,
	s = 1.15,
	breath = 0,
	frame = 0,
}) => {
	const ph = run * Math.PI * 2;
	const sw = Math.sin(ph) * 0.75 * speed;
	const sw2 = Math.sin(ph + 0.6) * 0.75 * speed;
	const bob = Math.abs(Math.cos(ph)) * 0.04 * speed;
	const pitch = Math.sin(ph) * 0.06 * speed;
	const leg = (x: number, z: number, a: number, front: boolean, i: number) => (
		<group key={i} position={[x, 0.44, z]} rotation={[0, 0, a]}>
			<T shape={{kind: 'capsule', r: 0.055, len: 0.2}} color={coat.back} position={[0, -0.1, 0]} outline={0.01} />
			<T shape={{kind: 'capsule', r: 0.044, len: 0.2}} color={coat.belly} position={[front ? 0.01 : -0.01, -0.29, 0]} outline={0.01} />
			<T shape={{kind: 'sphere', r: 0.055}} color={coat.belly} position={[front ? 0.03 : 0.0, -0.42, 0]} scale={[1.35, 0.7, 1]} outline={0.008} />
		</group>
	);
	return (
		<group position={at} rotation={[0, rot, 0]} scale={s}>
			<group position={[0, bob, 0]} rotation={[0, 0, pitch]}>
				{/* body: back colour on top, pale belly underneath */}
				<T shape={{kind: 'capsule', r: 0.15, len: 0.42}} color={coat.back} position={[0, 0.58, 0]} rotation={[0, 0, Math.PI / 2]} outline={0.016} />
				<T shape={{kind: 'capsule', r: 0.12, len: 0.36}} color={coat.belly} position={[0.02, 0.51, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.95]} outline={0} />
				<T shape={{kind: 'sphere', r: 0.16}} color={coat.belly} position={[0.27, 0.58, 0]} scale={[0.9, 1.05, 0.95]} outline={0.012} />
				{/* the harness: chest strap and back straps */}
				<T shape={{kind: 'torus', r: 0.17, tube: 0.022}} color={harness} position={[0.17, 0.6, 0]} rotation={[0, Math.PI / 2, 0]} outline={0} />
				<T shape={{kind: 'box', w: 0.42, h: 0.025, d: 0.06}} color={harness} position={[-0.02, 0.735, 0]} outline={0} />
				{/* head */}
				<group position={[0.44, 0.8, 0]} scale={1.25} rotation={[0, look, Math.sin(ph * 0.5) * 0.04 * speed - 0.08 * speed]}>
					<T shape={{kind: 'sphere', r: 0.13}} color={coat.back} outline={0.012} />
					<T shape={{kind: 'sphere', r: 0.115}} color={coat.mask} position={[0.035, -0.035, 0]} scale={[1, 0.85, 1.02]} outline={0} />
					{/* muzzle and nose */}
					<T shape={{kind: 'capsule', r: 0.055, len: 0.07}} color={coat.mask} position={[0.14, -0.05, 0]} rotation={[0, 0, Math.PI / 2 - 0.15]} outline={0.008} />
					<T shape={{kind: 'sphere', r: 0.028}} color="#141018" position={[0.205, -0.035, 0]} outline={0} />
					{/* eyes, with the dark 'eyebrow' mask over them */}
					{[-1, 1].map((z) => (
						<group key={z} position={[0.085, 0.03, z * 0.06]}>
							<T shape={{kind: 'sphere', r: 0.026}} color="#FFFFFF" outline={0.005} />
							<T shape={{kind: 'sphere', r: 0.017}} color={coat.eye} position={[0.012, 0, z * 0.006]} outline={0} />
							<T shape={{kind: 'sphere', r: 0.008}} color="#0A0A10" position={[0.022, 0, z * 0.008]} outline={0} />
							<T shape={{kind: 'box', w: 0.05, h: 0.014, d: 0.03}} color={coat.back} position={[0.0, 0.035, 0]} rotation={[0, 0, -0.2]} outline={0} />
						</group>
					))}
					{/* ears: upright triangles */}
					{[-1, 1].map((z) => (
						<group key={`e${z}`} position={[-0.02, 0.13, z * 0.07]} rotation={[z * 0.18, 0, -0.1]}>
							<T shape={{kind: 'cone', r: 0.06, h: 0.15}} color={coat.back} outline={0.008} scale={[1, 1, 0.55]} />
							<T shape={{kind: 'cone', r: 0.03, h: 0.08}} color="#E8B8B0" position={[0.012, -0.01, 0]} outline={0} scale={[1, 1, 0.4]} />
						</group>
					))}
				</group>
				{/* curled tail */}
				<group position={[-0.33, 0.76, 0]} rotation={[Math.sin(ph) * 0.15 * speed, 0, 0.4]}>
					<T shape={{kind: 'torus', r: 0.09, tube: 0.04}} color={coat.back} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1]} outline={0.01} />
					<T shape={{kind: 'sphere', r: 0.045}} color={coat.belly} position={[0.08, 0.03, 0]} outline={0} />
				</group>
				{/* legs */}
				{leg(0.25, 0.09, -sw, true, 0)}
				{leg(0.25, -0.09, -sw2, true, 1)}
				{leg(-0.22, 0.09, sw2 * 0.9, false, 2)}
				{leg(-0.22, -0.09, sw * 0.9, false, 3)}
				{/* breath in the cold */}
				{breath > 0
					? [0, 1, 2].map((k) => {
							const t = ((frame * 0.03 + k / 3) % 1);
							return <Glow key={k} shape={{kind: 'sphere', r: 0.035 + t * 0.07, seg: 10}} color="#FFFFFF" position={[0.76 + t * 0.3, 0.78 + t * 0.08, 0]} opacity={breath * (1 - t) * 0.3} />;
						})
					: null}
			</group>
		</group>
	);
};

/** Where each dog stands in a team of `pairs` pairs plus a lead, relative to the sled's front (+x). */
export const teamSpots = (pairs: number) => {
	const out: Array<{p: V3; lead: boolean; i: number}> = [];
	for (let i = 0; i < pairs; i++) {
		for (const z of [-0.3, 0.3]) {
			out.push({p: [1.9 + i * 1.5, 0, z * 1.25], lead: false, i: out.length});
		}
	}
	out.push({p: [1.9 + pairs * 1.5 + 0.3, 0, 0], lead: true, i: out.length});
	return out;
};

/** The sled: wooden basket on two runners, a brush bow at the front, a handlebar at the back, and a fur-wrapped bundle (the medicine). Faces +x. */
export const Sled3D: React.FC<{at?: V3; cargo?: boolean; glow?: number}> = ({at = [0, 0, 0], cargo = true, glow = 0}) => {
	const wood = '#B8844E';
	const dark = '#6A4422';
	return (
		<group position={at}>
			{[-0.28, 0.28].map((z) => (
				<group key={z}>
					<T shape={{kind: 'box', w: 2.3, h: 0.04, d: 0.06}} color={dark} position={[0, 0.03, z]} outline={0.008} />
					<T shape={{kind: 'box', w: 0.35, h: 0.04, d: 0.06}} color={dark} position={[1.27, 0.11, z]} rotation={[0, 0, 0.55]} outline={0.008} />
					{[-0.9, -0.35, 0.2, 0.75].map((x) => (
						<T key={x} shape={{kind: 'box', w: 0.04, h: 0.36, d: 0.04}} color={wood} position={[x, 0.22, z]} outline={0.006} />
					))}
					<T shape={{kind: 'box', w: 1.8, h: 0.035, d: 0.04}} color={wood} position={[-0.05, 0.4, z]} outline={0.006} />
					{/* handlebar uprights */}
					<T shape={{kind: 'box', w: 0.05, h: 0.75, d: 0.05}} color={wood} position={[-1.0, 0.55, z]} rotation={[0, 0, 0.15]} outline={0.006} />
				</group>
			))}
			<T shape={{kind: 'box', w: 0.06, h: 0.05, d: 0.62}} color={wood} position={[-1.05, 0.92, 0]} outline={0.008} />
			{/* bed */}
			<T shape={{kind: 'box', w: 1.9, h: 0.04, d: 0.6}} color={wood} position={[-0.05, 0.38, 0]} outline={0.008} />
			{/* brush bow */}
			<T shape={{kind: 'torus', r: 0.3, tube: 0.03}} color={dark} position={[1.15, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.6, 1, 1]} outline={0.006} />
			{cargo ? (
				<group>
					<T shape={{kind: 'box', w: 1.3, h: 0.34, d: 0.52}} color="#C8B890" position={[0.05, 0.58, 0]} outline={0.012} />
					{[-0.3, 0.35].map((x) => (
						<T key={x} shape={{kind: 'box', w: 0.05, h: 0.36, d: 0.56}} color="#5A3A22" position={[x, 0.58, 0]} outline={0} />
					))}
					{/* the medicine: a fur-wrapped bundle on top */}
					<T shape={{kind: 'capsule', r: 0.13, len: 0.3}} color="#D8C8A8" position={[0.05, 0.86, 0]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
					<T shape={{kind: 'torus', r: 0.135, tube: 0.02}} color="#7A4A2A" position={[0.05, 0.86, 0.08]} outline={0} />
					<T shape={{kind: 'torus', r: 0.135, tube: 0.02}} color="#7A4A2A" position={[0.05, 0.86, -0.08]} outline={0} />
					{glow > 0 ? <Glow shape={{kind: 'sphere', r: 0.28, seg: 16}} color="#FFD84A" position={[0.05, 0.86, 0]} opacity={glow * 0.25} /> : null}
				</group>
			) : null}
		</group>
	);
};

/**
 * The whole team: sled at `at`, dogs ahead along +x, you on the runners at the
 * back. `run` drives the strides; `speed` how hard they pull. Everything faces +x;
 * rotate with `rot`. `children` ride along (e.g. you).
 */
export const Team3D: React.FC<{at: V3; rot?: number; run: number; speed?: number; pairs?: number; frame: number; breath?: number; children?: React.ReactNode; glow?: number; leadLook?: number; sledHidden?: boolean}> = ({
	at,
	rot = 0,
	run,
	speed = 1,
	pairs = 4,
	frame,
	breath = 0,
	children,
	glow = 0,
	leadLook = 0,
	sledHidden = false,
}) => {
	const spots = useMemo(() => teamSpots(pairs), [pairs]);
	const leadX = spots[spots.length - 1].p[0];
	return (
		<group position={at} rotation={[0, rot, 0]}>
			{sledHidden ? null : <Sled3D glow={glow} />}
			{/* the gangline from the sled to the lead dog */}
			<mesh position={[(1.3 + leadX) / 2, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
				<cylinderGeometry args={[0.012, 0.012, leadX - 1.3, 6]} />
				<meshBasicMaterial color="#2A1A10" />
			</mesh>
			{spots.map((d) =>
				d.lead ? null : (
					<mesh key={`tug${d.i}`} position={[d.p[0] - 0.4, 0.62, d.p[2] / 2]} rotation={[0, Math.atan2(d.p[2], 0.5), Math.PI / 2]}>
						<cylinderGeometry args={[0.008, 0.008, 0.62, 5]} />
						<meshBasicMaterial color="#2A1A10" />
					</mesh>
				),
			)}
			{spots.map((d) => (
				<Husky3D key={d.i} at={d.p} coat={d.lead ? LEAD : COATS[d.i % COATS.length]} run={run + rnd(d.i) * 0.5} speed={speed} harness={d.lead ? '#FFD84A' : d.i % 2 ? '#E8453C' : '#2E8AE8'} breath={breath} frame={frame + d.i * 7} look={d.lead ? leadLook : 0} s={d.lead ? 1.08 : 1.15} />
			))}
			{children}
		</group>
	);
};

/** Where your feet go on the runners, relative to the sled. */
export const MUSHER: V3 = [-1.2, 0.06, 0];

// ---------------------------------------------------------------- the land

/** Spruce trees: stacked cones with snow on the branches. */
export const Spruces: React.FC<{spots: Array<{p: V3; s: number}>; snowy?: number}> = ({spots, snowy = 1}) => {
	const tiers: Copy[] = [];
	const caps: Copy[] = [];
	const trunks: Copy[] = [];
	spots.forEach(({p, s}, i) => {
		trunks.push({p: [p[0], p[1] + 0.4 * s, p[2]], s: [0.12 * s, 0.8 * s, 0.12 * s]});
		for (let k = 0; k < 3; k++) {
			const y = p[1] + (0.9 + k * 1.0) * s;
			const r = (1.15 - k * 0.3) * s;
			tiers.push({p: [p[0], y, p[2]], s: [r, 1.5 * s, r], r: [0, i + k, 0]});
			caps.push({p: [p[0], y + 0.28 * s, p[2]], s: [r * 0.7, 0.6 * s, r * 0.7], r: [0, i + k, 0]});
		}
	});
	return (
		<group>
			<Many kind="sprucetrunk" geom={() => new THREE.CylinderGeometry(1, 1, 1, 6)} items={trunks} color="#4A3020" outline={0.02} />
			<Many kind="sprucetier" geom={() => new THREE.ConeGeometry(1, 1, 8)} items={tiers} color="#1E4A3A" outline={0.04} />
			{snowy > 0 ? <Many kind="sprucecap" geom={() => new THREE.ConeGeometry(1, 1, 8)} items={caps} color="#F2F6FF" outline={0} /> : null}
		</group>
	);
};

/** Tree spots along a trail that runs along x, keeping the trail itself clear. */
export const forestAlong = (x0: number, x1: number, seed = 1, clear = 6, depth = 60, density = 1): Array<{p: V3; s: number}> => {
	const out: Array<{p: V3; s: number}> = [];
	const n = Math.round(((x1 - x0) / 3) * density);
	for (let i = 0; i < n; i++) {
		const x = x0 + rnd(i * 3.1 + seed) * (x1 - x0);
		const side = rnd(i * 5.7 + seed) > 0.5 ? 1 : -1;
		const z = side * (clear + Math.pow(rnd(i * 7.3 + seed), 1.6) * depth);
		out.push({p: [x, 0, z], s: 0.8 + rnd(i * 2.2 + seed) * 1.1});
	}
	return out;
};

/** Snowy ground with soft drifts, a trail along x, and far hills. */
export const Snowfield: React.FC<{x0?: number; x1?: number; seed?: number; trail?: boolean; color?: string}> = ({x0 = -100, x1 = 500, seed = 1, trail = true, color = '#EEF3FF'}) => {
	const drifts: Copy[] = [];
	for (let i = 0; i < 90; i++) {
		const x = x0 + rnd(i * 1.7 + seed) * (x1 - x0);
		const side = rnd(i * 2.9 + seed) > 0.5 ? 1 : -1;
		const z = side * (3 + rnd(i * 4.1 + seed) * 50);
		const r = 2 + rnd(i * 6.3 + seed) * 6;
		drifts.push({p: [x, -r * 0.82, z], s: [r * 1.6, r, r]});
	}
	return (
		<group>
			<mesh position={[(x0 + x1) / 2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
				<planeGeometry args={[x1 - x0 + 200, 400]} />
				<meshToonMaterial color={color} />
			</mesh>
			<Many kind={`drift${seed}`} geom={() => new THREE.SphereGeometry(1, 16, 10)} items={drifts} color={color} outline={0} />
			{trail
				? [-0.28, 0.28].map((z) => (
						<mesh key={z} position={[(x0 + x1) / 2, 0.004, z]} rotation={[-Math.PI / 2, 0, 0]}>
							<planeGeometry args={[x1 - x0, 0.12]} />
							<meshBasicMaterial color="#C8D2E8" />
						</mesh>
					))
				: null}
		</group>
	);
};

/** Far white mountains along the back, for a skyline. */
export const FarRange: React.FC<{x0?: number; x1?: number; z?: number; seed?: number; color?: string; cap?: string}> = ({x0 = -150, x1 = 600, z = -160, seed = 3, color = '#9AA8C8', cap = '#F6F8FF'}) => {
	const peaks: React.ReactNode[] = [];
	for (let x = x0, i = 0; x < x1; i++) {
		const h = 28 + rnd(i * 3.3 + seed) * 50;
		const r = h * (0.9 + rnd(i * 1.1 + seed) * 0.6);
		peaks.push(
			<group key={i} position={[x, 0, z - rnd(i * 2.7 + seed) * 40]}>
				<mesh position={[0, h / 2, 0]}>
					<coneGeometry args={[r, h, 5]} />
					<meshToonMaterial color={color} />
				</mesh>
				<mesh position={[0, h * 0.82, 0]}>
					<coneGeometry args={[r * 0.36, h * 0.36, 5]} />
					<meshToonMaterial color={cap} />
				</mesh>
			</group>,
		);
		x += r * 1.1;
	}
	return <group>{peaks}</group>;
};

/** Stars and a moon, far away. */
export const Stars11: React.FC<{frame: number; at?: V3; moon?: boolean}> = ({frame, at = [0, 0, 0], moon = true}) => {
	const items: Copy[] = [];
	for (let i = 0; i < 300; i++) {
		const a = rnd(i * 1.7) * Math.PI * 2;
		const h = 15 + rnd(i * 2.3) * 140;
		items.push({p: [at[0] + Math.cos(a) * 220, h, Math.sin(a) * 220], s: 0.35 + rnd(i * 4.3) * 0.6 * (0.7 + 0.3 * Math.sin(frame * 0.1 + i))});
	}
	return (
		<group>
			<Many kind="stars11" geom={() => new THREE.SphereGeometry(1, 6, 4)} items={items} color="#FFF6D8" outline={0} glow shadow={false} />
			{moon ? <Glow shape={{kind: 'sphere', r: 9, seg: 32}} color="#FFF8E0" position={[at[0] + 60, 70, -190]} /> : null}
		</group>
	);
};

let auroraTex: THREE.CanvasTexture | null = null;
const getAurora = () => {
	if (auroraTex) {
		return auroraTex;
	}
	const c = document.createElement('canvas');
	c.width = 512;
	c.height = 256;
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 256, 0, 0);
	g.addColorStop(0, 'rgba(80,255,160,0)');
	g.addColorStop(0.25, 'rgba(80,255,160,0.85)');
	g.addColorStop(0.7, 'rgba(120,200,255,0.35)');
	g.addColorStop(1, 'rgba(200,120,255,0)');
	for (let x = 0; x < 512; x += 3) {
		const a = 0.35 + 0.65 * Math.abs(Math.sin(x * 0.05) * Math.sin(x * 0.013 + 1));
		ctx.globalAlpha = a;
		ctx.fillStyle = g;
		ctx.fillRect(x, 0, 3, 256);
	}
	auroraTex = new THREE.CanvasTexture(c);
	auroraTex.colorSpace = THREE.SRGBColorSpace;
	return auroraTex;
};

/** The northern lights: two wavy curtains high in the sky. */
export const Aurora: React.FC<{frame: number; at?: V3; amount?: number}> = ({frame, at = [0, 0, 0], amount = 1}) => {
	const tex = getAurora();
	return (
		<group position={[at[0], 0, 0]}>
			{[0, 1].map((k) => (
				<mesh key={k} position={[k * 50 - 20, 55 + k * 10, -150 - k * 20]} rotation={[0.15, k * 0.3 - 0.15, Math.sin(frame * 0.01 + k) * 0.05]}>
					<planeGeometry args={[220, 70, 1, 1]} />
					<meshBasicMaterial map={tex} transparent opacity={0.75 * amount} depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />
				</mesh>
			))}
		</group>
	);
};

/** A log roadhouse with a lit window, smoke from the chimney, and a sign. Front faces +z. */
export const Roadhouse3D: React.FC<{at: V3; rot?: number; frame: number; name?: string; lit?: boolean}> = ({at, rot = 0, frame, name = 'ROADHOUSE', lit = true}) => {
	const logs = [...Array(9)];
	return (
		<group position={at} rotation={[0, rot, 0]}>
			{logs.map((_, i) => (
				<group key={i}>
					<T shape={{kind: 'cyl', r: 0.16, h: 6.4, seg: 12}} color={i % 2 ? '#8A5A32' : '#7A4E2A'} position={[0, 0.16 + i * 0.3, 2.0]} rotation={[0, 0, Math.PI / 2]} outline={0.01} />
					<T shape={{kind: 'cyl', r: 0.16, h: 6.4, seg: 12}} color={i % 2 ? '#7A4E2A' : '#8A5A32'} position={[0, 0.16 + i * 0.3, -2.0]} rotation={[0, 0, Math.PI / 2]} outline={0.01} />
					<T shape={{kind: 'cyl', r: 0.16, h: 4.3, seg: 12}} color="#7A4E2A" position={[3.0, 0.31 + i * 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
					<T shape={{kind: 'cyl', r: 0.16, h: 4.3, seg: 12}} color="#7A4E2A" position={[-3.0, 0.31 + i * 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
				</group>
			))}
			{/* roof with snow */}
			{[-1, 1].map((s) => (
				<group key={s}>
					<T shape={{kind: 'box', w: 7.0, h: 0.2, d: 2.9}} color="#5A3A22" position={[0, 3.35, s * 1.15]} rotation={[s * 0.55, 0, 0]} outline={0.015} />
					<T shape={{kind: 'box', w: 7.1, h: 0.22, d: 2.95}} color="#F4F8FF" position={[0, 3.5, s * 1.13]} rotation={[s * 0.55, 0, 0]} outline={0.015} />
				</group>
			))}
			{/* door and window on the front */}
			<T shape={{kind: 'box', w: 1.0, h: 1.9, d: 0.1}} color="#4A2A14" position={[-1.4, 0.95, 2.2]} outline={0.01} />
			<T shape={{kind: 'box', w: 1.2, h: 0.9, d: 0.1}} color="#3A2414" position={[1.3, 1.6, 2.2]} outline={0.01} />
			<Glow shape={{kind: 'box', w: 1.0, h: 0.72, d: 0.02}} color={lit ? '#FFC870' : '#2A2A3A'} position={[1.3, 1.6, 2.27]} />
			{/* chimney + smoke */}
			<T shape={{kind: 'box', w: 0.5, h: 1.4, d: 0.5}} color="#6A6A72" position={[2.0, 4.0, -0.6]} outline={0.01} />
			{lit
				? [0, 1, 2, 3].map((k) => {
						const t = (frame * 0.01 + k / 4) % 1;
						return <T key={k} shape={{kind: 'sphere', r: 0.25 + t * 0.6, seg: 12}} color="#C8CCD8" position={[2.0 + t * 1.5, 4.9 + t * 3.5, -0.6]} opacity={0.6 * (1 - t)} outline={0} shadow={false} />;
					})
				: null}
			{/* sign */}
			<group position={[0, 3.0, 2.35]}>
				<T shape={{kind: 'box', w: 3.0, h: 0.5, d: 0.08}} color="#5A3A22" outline={0.01} />
				<CanvasPlane
					w={2.9}
					h={0.44}
					px={600}
					dep={name}
					position={[0, 0, 0.05]}
					lit
					draw={(ctx, W, H) => {
						ctx.fillStyle = '#E8D8B0';
						ctx.fillRect(0, 0, W, H);
						ctx.fillStyle = '#3A2414';
						ctx.font = `700 ${Math.round(H * 0.62)}px ${OLD}, serif`;
						ctx.textAlign = 'center';
						ctx.textBaseline = 'middle';
						ctx.fillText(name, W / 2, H * 0.55);
					}}
				/>
			</group>
		</group>
	);
};

/** Nome in 1925: wooden false-front buildings with snowy roofs and lit windows, along a street that runs along x. */
export const Nome3D: React.FC<{frame: number; lit?: boolean}> = ({frame, lit = true}) => {
	const fronts = useMemo(() => {
		const out: Array<{x: number; z: number; w: number; h: number; c: string; sign?: string}> = [];
		const cols = ['#8A5A3A', '#6A7A8A', '#A87A4A', '#7A4A3A', '#5A6A5A', '#9A8A6A'];
		const signs: Record<number, string> = {2: 'GENERAL STORE', 5: 'HOSPITAL', 8: 'TELEGRAPH'};
		for (let i = 0; i < 12; i++) {
			for (const side of [-1, 1]) {
				const k = i * 2 + (side > 0 ? 1 : 0);
				out.push({x: -30 + i * 6, z: side * 7, w: 4.6 + rnd(k) * 1.2, h: 3.5 + rnd(k * 2.3) * 2.5, c: cols[k % cols.length], sign: side < 0 ? signs[i] : undefined});
			}
		}
		return out;
	}, []);
	return (
		<group>
			{fronts.map((b, i) => (
				<group key={i} position={[b.x, 0, b.z]} rotation={[0, b.z > 0 ? Math.PI : 0, 0]}>
					<T shape={{kind: 'box', w: b.w, h: b.h, d: 4}} color={b.c} position={[0, b.h / 2, -2]} outline={0.02} />
					<T shape={{kind: 'box', w: b.w + 0.1, h: 0.25, d: 4.1}} color="#F4F8FF" position={[0, b.h + 0.12, -2]} outline={0.01} />
					{[-1, 1].map((s) => (
						<Glow key={s} shape={{kind: 'box', w: 0.8, h: 1.0, d: 0.02}} color={lit && rnd(i * 3 + s) > 0.3 ? '#FFC870' : '#1A1A28'} position={[s * b.w * 0.25, 1.6, 0.02]} />
					))}
					{b.sign ? (
						<group position={[0, b.h - 0.6, 0.06]}>
							<CanvasPlane
								w={b.w * 0.85}
								h={0.5}
								px={512}
								dep={b.sign}
								lit
								draw={(ctx, W, H) => {
									ctx.fillStyle = '#E8D8B0';
									ctx.fillRect(0, 0, W, H);
									ctx.fillStyle = '#3A2414';
									ctx.font = `700 ${Math.round(H * 0.6)}px ${OLD}, serif`;
									ctx.textAlign = 'center';
									ctx.textBaseline = 'middle';
									ctx.fillText(b.sign!, W / 2, H * 0.55);
								}}
							/>
						</group>
					) : null}
				</group>
			))}
			{/* a church steeple at the far end */}
			<group position={[44, 0, -2]}>
				<T shape={{kind: 'box', w: 5, h: 5, d: 6}} color="#E8E2D2" position={[0, 2.5, 0]} outline={0.02} />
				<T shape={{kind: 'box', w: 1.8, h: 4, d: 1.8}} color="#E8E2D2" position={[0, 7, 0]} outline={0.02} />
				<T shape={{kind: 'cone', r: 1.4, h: 3.5}} color="#5A3A2A" position={[0, 10.7, 0]} outline={0.02} />
				<Glow shape={{kind: 'box', w: 0.8, h: 1.2, d: 0.02}} color={lit ? '#FFD890' : '#1A1A28'} position={[0, 7, 0.92]} />
			</group>
			{/* chimney smoke from a few roofs */}
			{[0, 3, 6, 9].map((i) => {
				const t = (frame * 0.008 + i * 0.13) % 1;
				return <T key={i} shape={{kind: 'sphere', r: 0.4 + t * 0.8, seg: 10}} color="#AAB0C0" position={[-30 + i * 6 + t * 2, 6 + t * 5, -9]} opacity={0.5 * (1 - t)} outline={0} shadow={false} />;
			})}
		</group>
	);
};

/**
 * Frozen sea: a flat ice sheet broken into floes behind `breakX`; floes behind
 * that line drift apart by `apart` (0..1) over open black water. Pressure ridges
 * of piled blocks. The trail runs along x.
 */
export const SeaIce3D: React.FC<{breakX?: number; apart?: number; frame: number; x0?: number; x1?: number}> = ({breakX = -9999, apart = 0, frame, x0 = -120, x1 = 260}) => {
	const floes = useMemo(() => {
		const out: Array<{x: number; z: number; w: number; d: number; r: number; k: number}> = [];
		let k = 0;
		for (let x = x0; x < x1; x += 7) {
			for (let z = -70; z < 70; z += 7) {
				out.push({x: x + rnd(k) * 2, z: z + rnd(k * 1.3) * 2, w: 6.6 + rnd(k * 2.1) * 1.5, d: 6.6 + rnd(k * 3.7) * 1.5, r: (rnd(k * 4.1) - 0.5) * 0.4, k});
				k++;
			}
		}
		return out;
	}, [x0, x1]);
	const ridges: Copy[] = [];
	for (let i = 0; i < 160; i++) {
		const x = x0 + rnd(i * 2.3) * (x1 - x0);
		const z = (rnd(i * 3.1) > 0.5 ? 1 : -1) * (6 + rnd(i * 5.1) * 50);
		const s = 0.4 + rnd(i * 6.7) * 1.4;
		ridges.push({p: [x, s * 0.3, z], s: [s * 1.3, s, s * 0.9], r: [rnd(i) * 0.8, rnd(i * 1.9) * 3, rnd(i * 2.9) * 0.6]});
	}
	return (
		<group>
			{/* open water underneath */}
			<mesh position={[(x0 + x1) / 2, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[x1 - x0 + 200, 400]} />
				<meshBasicMaterial color="#050A16" />
			</mesh>
			{floes.map((f) => {
				const broken = f.x < breakX;
				const drift = broken ? apart : 0;
				const dx = drift * (rnd(f.k * 7.7) - 0.5) * 9;
				const dz = drift * (rnd(f.k * 8.3) - 0.5) * 12 + drift * 9 * Math.sign(f.z || 1);
				const sink = broken ? drift * 0.08 + Math.sin(frame * 0.05 + f.k) * 0.02 * drift : 0;
				return (
					<mesh key={f.k} position={[f.x + dx, -sink, f.z + dz]} rotation={[0, f.r * (broken ? 1 + drift : 0.15), 0]} receiveShadow>
						<boxGeometry args={[broken ? f.w - drift * 2.6 : f.w + 0.4, 0.2, broken ? f.d - drift * 2.6 : f.d + 0.4]} />
						<meshToonMaterial color={(f.k % 3 === 0 ? '#B8C8E0' : f.k % 3 === 1 ? '#C4D2E8' : '#ACC0DA')} />
					</mesh>
				);
			})}
			<Many kind="iceblocks" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={ridges} color="#A8C0E0" outline={0.03} />
		</group>
	);
};

/** Wind-blown snow over the picture: `amount` 0..1 (1 is a whiteout). */
export const Blizzard: React.FC<{frame: number; amount: number; wind?: number}> = ({frame, amount, wind = 1}) => {
	if (amount <= 0.01) {
		return null;
	}
	const flakes = [];
	const n = Math.round(60 + 240 * amount);
	for (let i = 0; i < n; i++) {
		const sp = 6 + rnd(i) * 10;
		const x = (((rnd(i * 1.3) * 2400 - frame * sp * 1.6 * wind) % 2400) + 2400) % 2400 - 240;
		const y = ((rnd(i * 2.1) * 1200 + frame * sp * 0.6) % 1200) - 60;
		const r = 1.5 + rnd(i * 3.3) * 3.5;
		flakes.push(<line key={i} x1={x} y1={y} x2={x + 14 * wind * (0.5 + amount)} y2={y - 5} stroke="#FFFFFF" strokeWidth={r} strokeLinecap="round" opacity={0.5 + rnd(i * 4.4) * 0.4} />);
	}
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill style={{background: '#E8F0FA', opacity: amount * 0.42}} />
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
				{flakes}
			</svg>
		</AbsoluteFill>
	);
};

/** Gentle falling snow. */
export const Snowfall: React.FC<{frame: number; amount?: number}> = ({frame, amount = 1}) => {
	const flakes = [];
	for (let i = 0; i < Math.round(90 * amount); i++) {
		const x = ((rnd(i * 1.7) * 1920 + Math.sin(frame * 0.03 + i) * 30) + 1920) % 1920;
		const y = ((rnd(i * 2.9) * 1150 + frame * (1.2 + rnd(i) * 1.8)) % 1150) - 40;
		flakes.push(<circle key={i} cx={x} cy={y} r={2 + rnd(i * 3.1) * 3} fill="#FFFFFF" opacity={0.75} />);
	}
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				{flakes}
			</svg>
		</AbsoluteFill>
	);
};

/** Frost round the edge of the picture. */
export const FrostRim: React.FC<{amount: number}> = ({amount}) =>
	amount > 0.01 ? <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse at center, transparent ${Math.round(68 - amount * 22)}%, rgba(225,240,255,${0.85 * Math.min(1, amount)}) 100%)`}} /> : null;

// ---------------------------------------------------------------- the trail clock

/** Top right: hours on the trail and miles left to Nome. */
export const TrailHud: React.FC<{frame: number; hours: number; miles: number; temp?: number; at?: number; until?: number; x?: number; y?: number}> = ({frame, hours, miles, temp, at = 0, until, x = 1630, y = 215}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 10));
	if (p <= 0.01) {
		return null;
	}
	const k = 1 - Math.max(0, Math.min(1, miles / 674));
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - p) * -50}px)`, opacity: p, width: 470, padding: '10px 18px 14px', background: 'rgba(8,12,26,0.88)', border: `3px solid ${UI.cyan}`, borderRadius: 18, fontFamily: FONT, fontWeight: 700, color: UI.cream}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
				<span style={{fontSize: 22, letterSpacing: 2, color: UI.cyan, whiteSpace: 'nowrap'}}>HOUR</span>
				<span style={{fontSize: 40, fontFamily: `${PLATE}, ${FONT}`, whiteSpace: 'nowrap'}}>{hours.toFixed(1)}</span>
				<span style={{fontSize: 22, letterSpacing: 2, color: UI.yellow, whiteSpace: 'nowrap'}}>MILES LEFT</span>
				<span style={{fontSize: 40, fontFamily: `${PLATE}, ${FONT}`, color: UI.yellow, whiteSpace: 'nowrap'}}>{Math.max(0, Math.round(miles))}</span>
			</div>
			<div style={{marginTop: 8, height: 16, borderRadius: 8, background: '#1E2236', overflow: 'hidden'}}>
				<div style={{width: `${k * 100}%`, height: '100%', background: UI.yellow, borderRadius: 8}} />
			</div>
			{temp !== undefined ? <div style={{marginTop: 8, fontSize: 26, color: UI.cyan, textAlign: 'right'}}>❄ {Math.round(temp)}°F</div> : null}
		</div>
	);
};

// ---------------------------------------------------------------- the relay map

/** Lon/lat (degrees) to map pixels in a 1600 × 900 box covering western Alaska. */
const LON0 = -169;
const LON1 = -146;
const LAT0 = 60.6;
const LAT1 = 67.2;
const mp = (lat: number, lon: number): [number, number] => [80 + ((lon - LON0) / (LON1 - LON0)) * 1440, 125 + ((LAT1 - lat) / (LAT1 - LAT0)) * 650];

/** Stops on the relay, Nenana to Nome (approximate coordinates). */
export const STOPS: Array<{name: string; lat: number; lon: number; mile: number}> = [
	{name: 'Nenana', lat: 64.56, lon: -149.09, mile: 0},
	{name: 'Tanana', lat: 65.17, lon: -152.08, mile: 165},
	{name: 'Ruby', lat: 64.74, lon: -155.49, mile: 300},
	{name: 'Nulato', lat: 64.72, lon: -158.1, mile: 410},
	{name: 'Kaltag', lat: 64.33, lon: -158.72, mile: 445},
	{name: 'Unalakleet', lat: 63.87, lon: -160.79, mile: 530},
	{name: 'Shaktoolik', lat: 64.36, lon: -161.2, mile: 570},
	{name: 'Golovin', lat: 64.54, lon: -163.03, mile: 620},
	{name: 'Nome', lat: 64.5, lon: -165.41, mile: 674},
];

// A simplified coastline of western Alaska (land is to the east of it), and Norton Sound.
const COAST: Array<[number, number]> = [
	[67.2, -163.6],
	[66.9, -162.6],
	[66.3, -164.0],
	[66.1, -165.8],
	[65.6, -168.1],
	[65.26, -166.36],
	[64.9, -166.2],
	[64.5, -165.41],
	[64.56, -164.4],
	[64.54, -163.03],
	[64.5, -162.7],
	[64.93, -161.6],
	[64.93, -161.16],
	[64.55, -161.0],
	[64.36, -161.2],
	[63.87, -160.79],
	[63.48, -162.04],
	[63.0, -163.6],
	[62.6, -164.5],
	[61.9, -165.6],
	[61.0, -165.0],
	[60.6, -164.6],
];

/** The relay map: the route drawn up to `p` (0..1 by miles), a dot at the front, the stops. */
export const RelayMap: React.FC<{frame: number; p: number; highlight?: [number, number]; showStops?: boolean}> = ({frame, p, highlight, showStops = true}) => {
	const pts = STOPS.map((s) => mp(s.lat, s.lon));
	const c0 = mp(COAST[0][0], COAST[0][1]);
	const c1 = mp(COAST[COAST.length - 1][0], COAST[COAST.length - 1][1]);
	const land = [[c0[0], 0], ...COAST.map(([la, lo]) => mp(la, lo)), [c1[0], 900], [1600, 900], [1600, 0]] as Array<[number, number]>;
	const mile = p * 674;
	// position along the polyline by miles
	let dot = pts[0];
	const drawn: Array<[number, number]> = [pts[0]];
	for (let i = 1; i < STOPS.length; i++) {
		const a = STOPS[i - 1].mile;
		const b = STOPS[i].mile;
		if (mile >= b) {
			drawn.push(pts[i]);
			dot = pts[i];
		} else if (mile > a) {
			const t = (mile - a) / (b - a);
			dot = [lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)];
			drawn.push(dot);
			break;
		} else {
			break;
		}
	}
	const anch = mp(61.22, -149.9);
	return (
		<svg viewBox="0 0 1600 900" width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
			<rect width={1600} height={900} fill="#1A3A5A" />
			<polygon points={land.map((q) => q.join(',')).join(' ')} fill="#E8EEF6" stroke="#140A28" strokeWidth={5} />
			{/* the Yukon river, roughly */}
			<polyline points={[mp(65.2, -150.5), mp(65.17, -152.08), mp(64.74, -155.49), mp(64.72, -158.1), mp(63.0, -160.8), mp(62.6, -164.5)].map((q) => q.join(',')).join(' ')} fill="none" stroke="#9AC0E8" strokeWidth={6} opacity={0.8} />
			{highlight ? (
				<polyline
					points={STOPS.filter((s) => s.mile >= highlight[0] && s.mile <= highlight[1])
						.map((s) => mp(s.lat, s.lon).join(','))
						.join(' ')}
					fill="none"
					stroke={UI.red}
					strokeWidth={22}
					strokeLinecap="round"
					opacity={0.45 + 0.25 * Math.sin(frame * 0.2)}
				/>
			) : null}
			{/* the train from Anchorage */}
			<line x1={anch[0]} y1={anch[1]} x2={pts[0][0]} y2={pts[0][1]} stroke="#5A4A3A" strokeWidth={5} strokeDasharray="14 10" />
			<circle cx={anch[0]} cy={anch[1]} r={11} fill="#5A4A3A" />
			<text x={anch[0] - 20} y={anch[1] + 8} textAnchor="end" style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, fill: '#2A1A10'}}>
				Anchorage
			</text>
			<polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke="#7A8AA8" strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" />
			<polyline points={drawn.map((q) => q.join(',')).join(' ')} fill="none" stroke="#E8453C" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			{showStops
				? STOPS.map((s, i) => (
						<g key={s.name}>
							<circle cx={pts[i][0]} cy={pts[i][1]} r={i === 0 || i === STOPS.length - 1 ? 14 : 9} fill={mile >= s.mile ? '#E8453C' : '#FFFFFF'} stroke="#140A28" strokeWidth={4} />
							<text x={pts[i][0] + (s.name === 'Kaltag' ? -40 : s.name === 'Nulato' ? 30 : s.name === 'Golovin' ? -10 : 0)} y={pts[i][1] + (s.name === 'Kaltag' ? 46 : s.name === 'Nulato' || s.name === 'Golovin' ? -24 : i % 2 ? 46 : -24)} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: i === 0 || i === STOPS.length - 1 ? 38 : 26, fill: '#140A28', paintOrder: 'stroke', stroke: '#FFFFFF', strokeWidth: 6}}>
								{s.name}
							</text>
						</g>
					))
				: null}
			<circle cx={dot[0]} cy={dot[1]} r={18 + 4 * Math.sin(frame * 0.3)} fill={UI.yellow} stroke="#140A28" strokeWidth={5} />
			<text x={40} y={870} style={{fontFamily: FONT, fontWeight: 700, fontSize: 24, fill: '#C8D8F0'}}>
				Map simplified
			</text>
			<text x={mp(62.6, -167.5)[0]} y={mp(62.6, -167.5)[1]} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, fill: '#9AC0E8', fontStyle: 'italic'}}>
				Bering Sea
			</text>
			<text x={mp(63.7, -163.3)[0]} y={mp(63.7, -163.3)[1]} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, fill: '#9AC0E8', fontStyle: 'italic'}}>
				Norton Sound
			</text>
		</svg>
	);
};

/** A 1925 telegram on yellowed paper. */
export const Telegram: React.FC<{frame: number; at: number; until?: number; lines: string[]; x?: number; y?: number}> = ({frame, at, until, lines, x = 960, y = 540}) => {
	const p = pop(frame, at, 200) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p <= 0.01) {
		return null;
	}
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(-2deg) scale(${p})`, width: 900, padding: '34px 46px', background: 'linear-gradient(170deg, #F2E6C2, #E2D2A2)', border: '4px solid #6A5030', borderRadius: 8, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', fontFamily: 'SpecialElite, monospace', color: '#2A2016'}}>
			<div style={{fontFamily: `${OLD}, serif`, fontWeight: 700, fontSize: 40, letterSpacing: 4, borderBottom: '3px solid #6A5030', paddingBottom: 8, marginBottom: 18}}>TELEGRAM · NOME, ALASKA · 1925</div>
			{lines.map((l, i) => (
				<div key={i} style={{fontSize: 40, lineHeight: 1.35, opacity: span(frame, at + 8 + i * 10, at + 14 + i * 10)}}>
					{l}
				</div>
			))}
		</div>
	);
};

// ---------------------------------------------------------------- more props

/** A sled dog lying curled in the snow, tail over its nose. Faces +x. */
export const SleepingHusky: React.FC<{at: V3; rot?: number; coat?: Coat; s?: number; frame?: number}> = ({at, rot = 0, coat = COATS[0], s = 1.15, frame = 0}) => {
	const breathe = 1 + Math.sin(frame * 0.08 + at[0]) * 0.03;
	return (
		<group position={at} rotation={[0, rot, 0]} scale={s}>
			<T shape={{kind: 'sphere', r: 0.34}} color={coat.back} position={[-0.05, 0.2, 0]} scale={[1.15, 0.62 * breathe, 1.0]} outline={0.012} />
			<T shape={{kind: 'sphere', r: 0.24}} color={coat.belly} position={[0.12, 0.14, 0.12]} scale={[1.0, 0.5, 0.9]} outline={0} />
			<group position={[0.24, 0.3, 0.12]} rotation={[0, 0.8, 0]}>
				<T shape={{kind: 'sphere', r: 0.12}} color={coat.back} outline={0.01} />
				<T shape={{kind: 'sphere', r: 0.1}} color={coat.mask} position={[0.04, -0.03, 0]} outline={0} />
				{[-1, 1].map((z) => (
					<T key={z} shape={{kind: 'cone', r: 0.045, h: 0.1}} color={coat.back} position={[-0.03, 0.1, z * 0.06]} outline={0.006} scale={[1, 1, 0.5]} />
				))}
				{[-1, 1].map((z) => (
					<T key={`e${z}`} shape={{kind: 'box', w: 0.04, h: 0.008, d: 0.03}} color="#141018" position={[0.1, 0.02, z * 0.05]} outline={0} />
				))}
			</group>
			{/* the tail across the nose */}
			<T shape={{kind: 'capsule', r: 0.08, len: 0.34}} color={coat.back} position={[0.34, 0.2, -0.06]} rotation={[0, 0.5, Math.PI / 2]} outline={0.01} />
			<T shape={{kind: 'sphere', r: 0.07}} color={coat.belly} position={[0.5, 0.2, -0.16]} outline={0} />
			{/* snow dusting on the back */}
			<T shape={{kind: 'sphere', r: 0.14}} color="#FFFFFF" position={[-0.08, 0.27, -0.06]} scale={[1.3, 0.3, 1]} outline={0} opacity={0.9} />
		</group>
	);
};

/** A 1920s biplane, nose to +x. `apart` takes the wings off and leans them on a wall behind (z −). */
export const Biplane3D: React.FC<{at: V3; rot?: number; apart?: boolean; frost?: number; spin?: number}> = ({at, rot = 0, apart = true, frost = 0, spin = 0}) => {
	const skin = '#C8A868';
	const trim = '#8A3A2A';
	const wing = (y: number) => (
		<group position={[0.5, y, 0]}>
			<T shape={{kind: 'box', w: 1.5, h: 0.1, d: 8.6, round: 0}} color={skin} outline={0.02} />
			{[-3.6, -2.4, -1.2, 1.2, 2.4, 3.6].map((z) => (
				<T key={z} shape={{kind: 'box', w: 1.52, h: 0.11, d: 0.05}} color="#A88848" position={[0, 0, z]} outline={0} />
			))}
			<T shape={{kind: 'box', w: 1.52, h: 0.11, d: 0.5}} color={trim} position={[0, 0, 4.1]} outline={0} />
			<T shape={{kind: 'box', w: 1.52, h: 0.11, d: 0.5}} color={trim} position={[0, 0, -4.1]} outline={0} />
		</group>
	);
	return (
		<group position={at} rotation={[0, rot, 0]}>
			{/* fuselage: a box tapering to the tail */}
			<T shape={{kind: 'box', w: 2.6, h: 0.95, d: 0.9}} color={skin} position={[0.9, 1.45, 0]} outline={0.02} />
			<T shape={{kind: 'cyl', r: 0.48, r2: 0.12, h: 3.6, seg: 4}} color={skin} position={[-2.2, 1.5, 0]} rotation={[Math.PI / 4, 0, Math.PI / 2]} outline={0.02} />
			<T shape={{kind: 'box', w: 0.6, h: 0.97, d: 0.92}} color={trim} position={[0.2, 1.45, 0]} outline={0.01} />
			{/* engine cowl and propeller */}
			<T shape={{kind: 'cyl', r: 0.5, h: 0.55, seg: 18}} color="#6A6A72" position={[2.45, 1.45, 0]} rotation={[0, 0, Math.PI / 2]} outline={0.015} />
			<group position={[2.78, 1.45, 0]} rotation={[spin, 0, 0]}>
				<T shape={{kind: 'box', w: 0.1, h: 2.5, d: 0.2}} color="#6A4422" outline={0.01} />
				<T shape={{kind: 'sphere', r: 0.14}} color="#4A4A52" outline={0.01} />
			</group>
			{/* open cockpit and windscreen */}
			<T shape={{kind: 'cyl', r: 0.32, h: 0.06, seg: 16}} color="#1A100A" position={[0.5, 1.93, 0]} outline={0.01} />
			<T shape={{kind: 'box', w: 0.06, h: 0.3, d: 0.55}} color="#CFEFFF" position={[0.95, 2.05, 0]} rotation={[0, 0, -0.4]} outline={0.006} opacity={0.6} />
			{/* tail */}
			<T shape={{kind: 'box', w: 0.9, h: 0.06, d: 2.4}} color={skin} position={[-3.6, 1.55, 0]} outline={0.015} />
			<T shape={{kind: 'box', w: 0.9, h: 1.0, d: 0.06}} color={trim} position={[-3.7, 2.0, 0]} rotation={[0, 0, 0.2]} outline={0.015} />
			{/* undercarriage */}
			{[-0.6, 0.6].map((z) => (
				<group key={z}>
					<T shape={{kind: 'cyl', r: 0.04, h: 1.0, seg: 8}} color="#3A3A42" position={[1.2, 0.85, z * 0.7]} rotation={[z * 0.5, 0, 0]} outline={0.006} />
					<T shape={{kind: 'cyl', r: 0.42, h: 0.14, seg: 18}} color="#2A2A30" position={[1.2, 0.42, z]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
				</group>
			))}
			{apart ? (
				<group position={[0, 0, -4.2]}>
					{[0, 1].map((i) => (
						<group key={i} position={[-1 + i * 2.2, 2.0, 0]} rotation={[-1.35, 0, Math.PI / 2]}>
							{wing(0)}
						</group>
					))}
				</group>
			) : (
				<group>
					{wing(0.95)}
					{wing(2.55)}
					{[-2.6, 2.6].map((z) => (
						<T key={z} shape={{kind: 'box', w: 0.07, h: 1.6, d: 0.07}} color="#5A3A22" position={[0.5, 1.75, z]} outline={0.008} />
					))}
				</group>
			)}
			{frost > 0 ? <T shape={{kind: 'box', w: 2.6, h: 0.06, d: 0.92}} color="#F4F8FF" position={[0.9, 1.94, 0]} outline={0} opacity={frost} /> : null}
		</group>
	);
};

/** A small 1920s steam locomotive and one car, on a track along x, with steam. Faces +x. */
export const Train3D: React.FC<{at: V3; frame: number}> = ({at, frame}) => (
	<group position={at}>
		{[-0.7, 0.7].map((z) => (
			<T key={z} shape={{kind: 'box', w: 40, h: 0.1, d: 0.1}} color="#4A4A52" position={[-10, 0.05, z]} outline={0} />
		))}
		<T shape={{kind: 'cyl', r: 0.9, h: 4.2, seg: 20}} color="#2A2A30" position={[1.0, 1.7, 0]} rotation={[0, 0, Math.PI / 2]} outline={0.02} />
		<T shape={{kind: 'box', w: 2.2, h: 2.8, d: 2.2}} color="#3A3A42" position={[-1.9, 2.0, 0]} outline={0.02} />
		<T shape={{kind: 'cyl', r: 0.3, r2: 0.45, h: 1.1, seg: 14}} color="#2A2A30" position={[2.4, 3.1, 0]} outline={0.015} />
		<T shape={{kind: 'box', w: 2.6, h: 0.18, d: 2.3}} color="#7A2A22" position={[-1.9, 3.5, 0]} outline={0.015} />
		<Glow shape={{kind: 'sphere', r: 0.28}} color="#FFE6A0" position={[3.15, 2.0, 0]} />
		{[-2, -0.6, 0.8, 2.2].map((x) => (
			<T key={x} shape={{kind: 'cyl', r: 0.45, h: 0.18, seg: 16}} color="#7A2A22" position={[x, 0.55, 1.0]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
		))}
		{/* the car behind */}
		<T shape={{kind: 'box', w: 7, h: 2.6, d: 2.4}} color="#6A4A2A" position={[-7.6, 1.9, 0]} outline={0.02} />
		{[-9.6, -7.6, -5.6].map((x) => (
			<Glow key={x} shape={{kind: 'box', w: 1.0, h: 0.8, d: 0.02}} color="#FFC870" position={[x, 2.3, 1.22]} />
		))}
		{[0, 1, 2, 3, 4].map((k) => {
			const t = (frame * 0.015 + k / 5) % 1;
			return <T key={k} shape={{kind: 'sphere', r: 0.5 + t * 1.4, seg: 12}} color="#E8ECF4" position={[2.4 - t * 4, 3.8 + t * 3, 0]} opacity={0.75 * (1 - t)} outline={0} shadow={false} />;
		})}
	</group>
);

/** A small cabin with no sign (villages, Golovin), front faces +z. */
export const Cabin3D: React.FC<{at: V3; rot?: number; s?: number; lit?: boolean; color?: string}> = ({at, rot = 0, s = 1, lit = true, color = '#7A4E2A'}) => (
	<group position={at} rotation={[0, rot, 0]} scale={s}>
		<T shape={{kind: 'box', w: 4, h: 2.4, d: 3.4}} color={color} position={[0, 1.2, 0]} outline={0.02} />
		{[-1, 1].map((k) => (
			<T key={k} shape={{kind: 'box', w: 4.4, h: 0.2, d: 2.2}} color="#F4F8FF" position={[0, 2.85, k * 0.9]} rotation={[k * 0.55, 0, 0]} outline={0.015} />
		))}
		<Glow shape={{kind: 'box', w: 0.8, h: 0.6, d: 0.02}} color={lit ? '#FFC870' : '#1A1A28'} position={[0.9, 1.4, 1.71]} />
		<T shape={{kind: 'box', w: 0.8, h: 1.6, d: 0.06}} color="#3A2414" position={[-0.9, 0.8, 1.71]} outline={0.008} />
	</group>
);

/** A cast-iron stove with a fire glowing inside. */
export const Stove3D: React.FC<{at: V3; frame: number}> = ({at, frame}) => (
	<group position={at}>
		<T shape={{kind: 'box', w: 0.9, h: 0.8, d: 0.7}} color="#2A2A30" position={[0, 0.6, 0]} outline={0.015} />
		{[-0.35, 0.35].map((x) => [-0.25, 0.25].map((z) => <T key={`${x}${z}`} shape={{kind: 'cyl', r: 0.04, h: 0.2, seg: 8}} color="#2A2A30" position={[x, 0.1, z]} outline={0} />))}
		<T shape={{kind: 'cyl', r: 0.1, h: 2.2, seg: 12}} color="#3A3A42" position={[0.25, 2.1, -0.15]} outline={0.01} />
		<Glow shape={{kind: 'box', w: 0.5, h: 0.3, d: 0.02}} color="#FF8A3D" position={[0, 0.55, 0.36]} opacity={0.75 + 0.25 * Math.sin(frame * 0.5)} />
	</group>
);

/** A bronze statue of a sled dog on a stone base. Faces +x. */
export const Statue3D: React.FC<{at: V3; rot?: number; snow?: boolean}> = ({at, rot = 0, snow = true}) => (
	<group position={at} rotation={[0, rot, 0]}>
		<T shape={{kind: 'box', w: 1.8, h: 1.2, d: 1.0}} color="#8A8A92" position={[0, 0.6, 0]} outline={0.02} />
		<Husky3D at={[0, 1.2, 0]} coat={{back: '#7A5A2E', belly: '#9A7A3E', mask: '#9A7A3E', eye: '#5A3A1A'}} speed={0} s={1.5} harness="#6A4A22" />
		{snow ? <T shape={{kind: 'box', w: 1.85, h: 0.1, d: 1.05}} color="#F4F8FF" position={[0, 1.22, 0]} outline={0} /> : null}
	</group>
);

/** A museum glass case with a spotlight and a small plaque. Front faces +z. */
export const MuseumCase3D: React.FC<{at: V3; frame: number; label?: string}> = ({at, frame, label = 'HOME · SEPTEMBER 2026'}) => (
	<group position={at}>
		<T shape={{kind: 'box', w: 2.4, h: 0.9, d: 1.2}} color="#2A2A36" position={[0, 0.45, 0]} outline={0.02} />
		<mesh position={[0, 1.5, 0]}>
			<boxGeometry args={[2.3, 1.2, 1.1]} />
			<meshStandardMaterial color="#CFEFFF" transparent opacity={0.18} roughness={0.1} depthWrite={false} />
		</mesh>
		<Glow shape={{kind: 'cone', r: 1.2, h: 3.0}} color="#FFF4D8" position={[0, 2.6, 0]} opacity={0.12} />
		<Husky3D at={[-0.35, 0.92, 0]} rot={0.2} coat={{back: '#EDE4D0', belly: '#F6F0E0', mask: '#F6F0E0', eye: '#C8BCA0'}} speed={0} harness="#EDE4D0" s={0.95} frame={frame} />
		<group position={[0, 0.55, 0.62]}>
			<T shape={{kind: 'box', w: 1.6, h: 0.3, d: 0.04}} color="#C8A050" outline={0.008} />
			<CanvasPlane
				w={1.5}
				h={0.26}
				px={500}
				dep={label}
				position={[0, 0, 0.03]}
				draw={(ctx, W, H) => {
					ctx.fillStyle = '#E8D090';
					ctx.fillRect(0, 0, W, H);
					ctx.fillStyle = '#2A1A10';
					ctx.font = `700 ${Math.round(H * 0.5)}px ${OLD}, serif`;
					ctx.textAlign = 'center';
					ctx.textBaseline = 'middle';
					ctx.fillText(label, W / 2, H * 0.55);
				}}
			/>
		</group>
	</group>
);

/** Snowy land that ends at x = `edge` (the sea ice begins beyond it), with a few drifts and trees. */
export const Shore: React.FC<{edge: number; seed?: number; trees?: boolean}> = ({edge, seed = 1, trees = true}) => (
	<group>
		<mesh position={[edge - 150, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
			<planeGeometry args={[300, 400]} />
			<meshToonMaterial color="#EEF3FF" />
		</mesh>
		<mesh position={[edge - 0.5, -0.2, 0]}>
			<boxGeometry args={[1.2, 0.5, 400]} />
			<meshToonMaterial color="#DCE6F4" />
		</mesh>
		{trees ? <Spruces spots={forestAlong(edge - 120, edge - 12, seed, 10, 50, 0.6)} /> : null}
	</group>
);
