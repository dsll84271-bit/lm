import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {staticFile} from 'remotion';
import * as THREE from 'three';
import {person, YOU, type Look} from '../../../characters/Hero';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T, toonRamp} from '../../../three/toon';

// Shared pieces for Episode 15 (the 1904 Olympic marathon, St. Louis): you, a
// runner; the other runners (generic people, not the real ones); the 1904
// motor cars and their dust; the country road through hot, hilly farmland;
// the stadium; the World's Fair; the well; the orchard.
//
// Scale: 1 unit = 1 m. The road runs along z: runners head toward -z.

export type V3 = [number, number, number];

export const PLATE = 'Oswald';
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});

export const rnd = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---------------------------------------------------------------- people

/** You, in a white running vest and dark shorts. */
export const VEST: Look = {...YOU, hoodie: '#F4F0E6', hoodieLight: '#FFFFFF', hoodieDark: '#C8C0B0', legs: '#2C3550', legsLight: '#424E70'};
export const You: React.FC<Partial<React.ComponentProps<typeof Hero3D>>> = (p) => <Hero3D who={VEST} {...p} />;
/** Other runners in 1904 kit (generic people). */
export const RUNNERS: Look[] = [
	person('#E8B890', '#F4F4F0', 'short', '#2A1E1A'),
	person('#D8A07A', '#2A4A8A', 'short', '#5A3A22'),
	person('#F0C8A8', '#B8342A', 'short', '#8A6A4A'),
	person('#C88A5E', '#F4F4F0', 'short', '#1A1414'),
	person('#F0D0B0', '#2A6A3A', 'none', '#C8A060'),
	person('#E0B088', '#E8C040', 'short', '#3A2A1E'),
	person('#F4D4B4', '#5A3A7A', 'short', '#6A4A2A'),
	person('#D09870', '#F4F4F0', 'short', '#2A1E1A'),
];
/** The runner from Cuba: long sleeves, everyday trousers cut short. */
export const CUBA: Look = person('#C89068', '#E8E0D0', 'short', '#1A1414', {legs: '#5A4A3A', legsLight: '#7A6A5A'});
/** The two runners from South Africa. */
export const SA: Look[] = [person('#6A4430', '#F4F4F0', 'short', '#140E0C'), person('#5A3A28', '#C83A2A', 'short', '#140E0C')];
/** The man who rides in the car: a smart vest, very clean. */
export const RIDER: Look = person('#F0C8A8', '#F4F4F0', 'short', '#5A3A22', {legs: '#1A2A4A', legsLight: '#2A3A6A'});
/** The man in the lead. */
export const LEADER: Look = person('#E8B890', '#2A4A8A', 'short', '#3A2A1E', {legs: '#F4F4F0', legsLight: '#FFFFFF'});
/** Officials, helpers and drivers, in 1904 suits and straw hats. */
export const SUITS: Look[] = [person('#E8B890', '#3A3A44', 'short', '#2A1E1A'), person('#F0C8A8', '#5A4A3A', 'short', '#8A6A4A'), person('#D8A07A', '#2A3A4A', 'short', '#1A1414')];

/** A runner on the move: `phase` advances the running cycle. */
export const Runner: React.FC<{who: Look; at: V3; frame: number; speed?: number; turn?: number; face?: string; tired?: number; seed?: number}> = ({who, at, frame, speed = 1, turn = Math.PI, face = 'determined', tired = 0, seed = 0}) => (
	<Hero3D who={who} position={at} turn={turn} face={face as never} walk={frame / (11 / speed) + seed * 0.37} run lean={8 + tired * 18} lite />
);

/** A straw boater hat (put it on a head at `at`). */
export const Boater: React.FC<{at: V3; s?: number}> = ({at, s = 1}) => (
	<group position={at} scale={s}>
		<T shape={{kind: 'cyl', r: 0.2, h: 0.02, seg: 20}} color="#E8D090" outline={0.008} />
		<T shape={{kind: 'cyl', r: 0.12, h: 0.09, seg: 20}} color="#E8D090" position={[0, 0.05, 0]} outline={0.008} />
		<T shape={{kind: 'cyl', r: 0.122, h: 0.025, seg: 20}} color="#2A2A3A" position={[0, 0.03, 0]} />
	</group>
);

// ---------------------------------------------------------------- light

const L = (sky: string, ground: string, ambient: number, sun: V3, sunColor: string, intensity: number, rimColor: string, rim: number, extra: Partial<Light3> = {}): Light3 => ({
	sky,
	ground,
	ambient,
	sun: {from: sun, color: sunColor, intensity},
	rim: {from: [-sun[0], sun[1] * 0.4, -sun[2]], color: rimColor, intensity: rim},
	...extra,
});

export const LIGHT15 = {
	/** Blazing afternoon, dusty haze. */
	hot: (at: V3 = [0, 0, 0], far = 260): Light3 => L('#FFF0D0', '#8A6A40', 1.3, [40, 60, 20], '#FFF2D0', 2.1, '#FFD8A0', 1.0, {fog: {color: '#F0DCB0', near: far * 0.3, far}, shadow: {size: 40, far: 160, at}}),
	/** Inside a dust cloud: brown, close. */
	dust: (at: V3 = [0, 0, 0], far = 40): Light3 => L('#F0D8A8', '#7A5A38', 1.4, [30, 50, 10], '#FFE8C0', 1.6, '#E8C890', 0.8, {fog: {color: '#D8BC8A', near: 2, far}, shadow: {size: 30, far: 120, at}}),
	/** The stadium in the afternoon. */
	stadium: (at: V3 = [0, 0, 0], far = 500): Light3 => L('#F8F0E0', '#7A8A5A', 1.3, [50, 70, -30], '#FFF4DC', 2.0, '#FFE0B0', 1.0, {fog: {color: '#F0E4C8', near: far * 0.35, far}, shadow: {size: 120, far: 300, at}}),
	/** Sunset (end). */
	sunset: (at: V3 = [0, 0, 0], far = 500): Light3 => L('#FFD0A8', '#4A4A6A', 1.3, [-60, 16, 30], '#FFB878', 2.0, '#A8B8FF', 1.1, {fog: {color: '#F0C0A0', near: far * 0.3, far}, shadow: {size: 120, far: 300, at}}),
};

export const BG15 = {
	hot: 'linear-gradient(#8AB8E8 0%, #F0E4C0 75%)',
	dust: 'linear-gradient(#D8C49A 0%, #E8D4A8 70%)',
	stadium: 'linear-gradient(#7AB0E8 0%, #E8E8DC 70%)',
	sunset: 'linear-gradient(#5A5AA0 0%, #F0A890 55%, #FFD8A0 100%)',
	sepia: 'linear-gradient(#C8B490 0%, #E8D8B8 70%)',
	studio: '#2A1E66',
};

// ---------------------------------------------------------------- the country road

/** Height of the land: rolling hills, and the road dips with them. */
export const landH = (x: number, z: number) => 3.2 * Math.sin(z / 37) + 1.6 * Math.sin(z / 13 + 1) * 0.4 + 0.004 * x * x * 0.0 + 2.2 * Math.sin(x / 29 + z / 51) * Math.min(1, Math.abs(x) / 12);
/** The road's height at z (the road runs along x = 0). */
export const roadY = (z: number) => landH(0, z);

const ROAD_W = 4.5;

/** The countryside along the road: hills with fields, fences, trees and farmhouses. `z0..z1` the stretch shown. */
export const Country: React.FC<{z0?: number; z1?: number; orchard?: V3 | null; well?: number | null; seed?: number}> = ({z0 = -260, z1 = 60, orchard = null, well = null, seed = 1}) => {
	const geom = useMemo(() => {
		const W = 300;
		const D = z1 - z0;
		const g0 = new THREE.PlaneGeometry(W, D, 150, Math.round(D / 2));
		g0.rotateX(-Math.PI / 2);
		g0.translate(0, 0, (z0 + z1) / 2);
		const p = g0.attributes.position as THREE.BufferAttribute;
		for (let i = 0; i < p.count; i++) p.setY(i, landH(p.getX(i), p.getZ(i)) - (Math.abs(p.getX(i)) < ROAD_W / 2 + 0.5 ? 0.02 : 0));
		const g = g0.toNonIndexed();
		g.computeVertexNormals();
		const pos = g.attributes.position as THREE.BufferAttribute;
		const col = new Float32Array(pos.count * 3);
		const c = new THREE.Color();
		const road = new THREE.Color('#C8A878');
		const fieldsC = ['#C8B060', '#9AA850', '#B89A50', '#7A9A48', '#D8C078'].map((h) => new THREE.Color(h));
		for (let i = 0; i < pos.count; i += 3) {
			const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
			const z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
			if (Math.abs(x) < ROAD_W / 2) c.copy(road);
			else if (Math.abs(x) < ROAD_W / 2 + 1.2) c.set('#A8A060');
			else c.copy(fieldsC[Math.floor(rnd(Math.floor(x / 34) * 13 + Math.floor(z / 28) * 7 + seed) * fieldsC.length)]);
			for (let j = 0; j < 3; j++) col.set([c.r, c.g, c.b], (i + j) * 3);
		}
		g.setAttribute('color', new THREE.BufferAttribute(col, 3));
		return g;
	}, [z0, z1, seed]);
	const trees: Copy[] = [];
	const trunks: Copy[] = [];
	const posts: Copy[] = [];
	for (let i = 0; i < 90; i++) {
		const side = rnd(i * 3.1 + seed) > 0.5 ? 1 : -1;
		const x = side * (8 + rnd(i * 5.7 + seed) * 90);
		const z = z0 + rnd(i * 2.3 + seed) * (z1 - z0);
		const s = 2 + rnd(i * 7.7) * 2.5;
		const y = landH(x, z);
		trunks.push({p: [x, y + s * 0.4, z], s: [0.25 * s * 0.3, s * 0.8, 0.25 * s * 0.3]});
		trees.push({p: [x, y + s * 1.2, z], s: [s, s * 0.85, s]});
	}
	for (let z = z0; z < z1; z += 3) {
		for (const side of [-1, 1]) posts.push({p: [side * (ROAD_W / 2 + 1.6), roadY(z) + 0.5, z], s: [0.1, 1, 0.1]});
	}
	const rails: Copy[] = [];
	for (let z = z0; z < z1 - 3; z += 3) {
		for (const side of [-1, 1]) {
			const y0 = roadY(z);
			const y1 = roadY(z + 3);
			const a = Math.atan2(y1 - y0, 3);
			rails.push({p: [side * (ROAD_W / 2 + 1.6), (y0 + y1) / 2 + 0.75, z + 1.5], s: [0.06, 0.08, 3.05], r: [-a, 0, 0]});
			rails.push({p: [side * (ROAD_W / 2 + 1.6), (y0 + y1) / 2 + 0.4, z + 1.5], s: [0.06, 0.08, 3.05], r: [-a, 0, 0]});
		}
	}
	return (
		<group>
			<mesh geometry={geom} receiveShadow>
				<meshToonMaterial vertexColors gradientMap={toonRamp()} />
			</mesh>
			<Many kind={`trunk${seed}`} geom={() => new THREE.CylinderGeometry(1, 1, 1, 6)} items={trunks} color="#6A4A2E" outline={0.01} />
			<Many kind={`crown${seed}`} geom={() => new THREE.IcosahedronGeometry(1, 1)} items={trees} color="#4A7A38" outline={0.02} />
			<Many kind={`post${seed}`} geom={() => new THREE.BoxGeometry(1, 1, 1)} items={posts} color="#8A6A48" outline={0.006} />
			<Many kind={`rail${seed}`} geom={() => new THREE.BoxGeometry(1, 1, 1)} items={rails} color="#9A7A54" outline={0.006} />
			<Farmhouse at={[-26, landH(-26, z0 * 0.35), z0 * 0.35]} yaw={0.4} />
			<Farmhouse at={[34, landH(34, z0 * 0.7), z0 * 0.7]} yaw={-0.6} color="#B8342A" />
			{orchard ? <Orchard at={orchard} /> : null}
			{well !== null && well !== undefined ? <Well at={[ROAD_W / 2 + 3.2, roadY(well), well]} /> : null}
		</group>
	);
};

/** A plain farmhouse or a red barn. */
export const Farmhouse: React.FC<{at: V3; yaw?: number; color?: string}> = ({at, yaw = 0, color = '#F2E6D2'}) => (
	<group position={at} rotation={[0, yaw, 0]}>
		<T shape={{kind: 'box', w: 7, h: 4, d: 5}} color={color} position={[0, 2, 0]} outline={0.04} />
		<T shape={{kind: 'box', w: 7.6, h: 0.25, d: 3.4}} color="#5A4A44" position={[0, 5.0, 1.2]} rotation={[0.72, 0, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 7.6, h: 0.25, d: 3.4}} color="#5A4A44" position={[0, 5.0, -1.2]} rotation={[-0.72, 0, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 6.9, h: 1.9, d: 2.4}} color={color} position={[0, 4.5, 0]} />
		<T shape={{kind: 'box', w: 1, h: 2, d: 0.1}} color="#5A3A22" position={[0, 1, 2.52]} />
	</group>
);

/** A stone well with a little roof, a rope and a bucket. */
export const Well: React.FC<{at: V3; bucket?: number}> = ({at, bucket = 0}) => (
	<group position={at}>
		<T shape={{kind: 'cyl', r: 0.8, h: 0.9, seg: 16}} color="#9A9488" position={[0, 0.45, 0]} outline={0.02} />
		<T shape={{kind: 'cyl', r: 0.62, h: 0.92, seg: 16}} color="#2A3A4A" position={[0, 0.46, 0]} />
		{[-0.7, 0.7].map((x) => (
			<T key={x} shape={{kind: 'box', w: 0.1, h: 1.9, d: 0.1}} color="#6A4A2E" position={[x, 1.4, 0]} />
		))}
		<T shape={{kind: 'box', w: 1.8, h: 0.08, d: 1.3}} color="#7A3A2A" position={[0, 2.45, 0.32]} rotation={[0.5, 0, 0]} outline={0.015} />
		<T shape={{kind: 'box', w: 1.8, h: 0.08, d: 1.3}} color="#7A3A2A" position={[0, 2.45, -0.32]} rotation={[-0.5, 0, 0]} outline={0.015} />
		<T shape={{kind: 'cyl', r: 0.06, h: 1.4}} color="#8A6A48" position={[0, 1.9, 0]} rotation={[0, 0, Math.PI / 2]} />
		<T shape={{kind: 'cyl', r: 0.012, h: 0.8 - bucket * 0.5}} color="#C8B890" position={[0, 1.5 + bucket * 0.25, 0]} />
		<T shape={{kind: 'cyl', r: 0.16, r2: 0.12, h: 0.24}} color="#8A6A48" position={[0, 1.0 + bucket * 0.5, 0]} outline={0.01} />
	</group>
);

/** An apple orchard: rows of round trees with red apples. */
export const Orchard: React.FC<{at: V3}> = ({at}) => {
	const crowns: Copy[] = [];
	const trunks: Copy[] = [];
	const apples: Copy[] = [];
	for (let r = 0; r < 3; r++) {
		for (let c = 0; c < 5; c++) {
			const x = at[0] + c * 5;
			const z = at[2] - r * 5;
			const y = landH(x, z);
			trunks.push({p: [x, y + 0.7, z], s: [0.14, 1.4, 0.14]});
			crowns.push({p: [x, y + 2.2, z], s: [1.8, 1.4, 1.8]});
			for (let a = 0; a < 7; a++) {
				const t = rnd(r * 31 + c * 7 + a) * Math.PI * 2;
				apples.push({p: [x + Math.cos(t) * 1.7, y + 1.8 + rnd(a * 3 + c) * 1.0, z + Math.sin(t) * 1.7], s: 0.1});
			}
			for (let a = 0; a < 4; a++) apples.push({p: [x + (rnd(a * 5 + c * 3 + r) - 0.5) * 3, y + 0.08, z + (rnd(a * 7 + c + r * 9) - 0.5) * 3], s: 0.1});
		}
	}
	return (
		<group>
			<Many kind="orchtrunk" geom={() => new THREE.CylinderGeometry(1, 1, 1, 6)} items={trunks} color="#6A4A2E" outline={0.01} />
			<Many kind="orchcrown" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={crowns} color="#5A8A3A" outline={0.02} />
			<Many kind="apples" geom={() => new THREE.SphereGeometry(1, 10, 8)} items={apples} color="#C8342A" outline={0.006} />
		</group>
	);
};

// ---------------------------------------------------------------- the cars

/** A 1904 open motor car: high seats, spoked wheels, brass lamps. Faces -z. `spin` turns the wheels; `steam` for a breakdown. */
export const OldCar: React.FC<{at: V3; frame: number; yaw?: number; color?: string; spin?: number; steam?: number; bounce?: number; children?: React.ReactNode}> = ({at, frame, yaw = 0, color = '#2A4A3A', spin = 1, steam = 0, bounce = 1, children}) => {
	const wheel = (x: number, z: number, r: number) => (
		<group position={[x, r, z]} rotation={[frame * 0.25 * spin, 0, 0]}>
			<group rotation={[0, 0, Math.PI / 2]}>
				<T shape={{kind: 'torus', r: r - 0.04, tube: 0.05}} color="#1A1A1E" rotation={[Math.PI / 2, 0, 0]} />
				{Array.from({length: 6}, (_, i) => (
					<T key={i} shape={{kind: 'box', w: 0.03, h: r * 1.8, d: 0.03}} color="#E8C860" rotation={[0, (i * Math.PI) / 6, 0]} />
				))}
			</group>
		</group>
	);
	const b = Math.sin(frame * 0.7) * 0.02 * bounce;
	return (
		<group position={at} rotation={[0, yaw, 0]}>
			{wheel(-0.75, -1.1, 0.42)}
			{wheel(0.75, -1.1, 0.42)}
			{wheel(-0.75, 1.0, 0.45)}
			{wheel(0.75, 1.0, 0.45)}
			<group position={[0, b, 0]}>
				{/* chassis and bonnet */}
				<T shape={{kind: 'box', w: 1.3, h: 0.18, d: 3.0}} color="#1A1A1E" position={[0, 0.55, 0]} />
				<T shape={{kind: 'box', w: 1.0, h: 0.5, d: 0.9, round: 0.08}} color={color} position={[0, 0.88, -1.15]} outline={0.02} />
				<T shape={{kind: 'box', w: 0.9, h: 0.55, d: 0.08}} color="#C8A040" position={[0, 0.88, -1.62]} outline={0.01} />
				{/* body and two bench seats */}
				<T shape={{kind: 'box', w: 1.4, h: 0.5, d: 2.0, round: 0.06}} color={color} position={[0, 0.88, 0.45]} outline={0.02} />
				<T shape={{kind: 'box', w: 1.3, h: 0.5, d: 0.25, round: 0.06}} color="#5A2A1E" position={[0, 1.35, -0.05]} outline={0.015} />
				<T shape={{kind: 'box', w: 1.3, h: 0.55, d: 0.25, round: 0.06}} color="#5A2A1E" position={[0, 1.38, 1.3]} outline={0.015} />
				{/* steering column and wheel */}
				<T shape={{kind: 'cyl', r: 0.025, h: 0.7}} color="#2A2A2E" position={[-0.35, 1.3, -0.55]} rotation={[0.6, 0, 0]} />
				<T shape={{kind: 'torus', r: 0.17, tube: 0.025}} color="#3A2A1E" position={[-0.35, 1.6, -0.75]} rotation={[0.95, 0, 0]} />
				{/* brass lamps */}
				{[-0.5, 0.5].map((x) => (
					<T key={x} shape={{kind: 'cyl', r: 0.09, h: 0.18, seg: 12}} color="#E8C050" position={[x, 1.05, -1.65]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
				))}
				{/* mudguards */}
				{[-0.75, 0.75].map((x) => (
					<group key={x}>
						<T shape={{kind: 'box', w: 0.2, h: 0.04, d: 0.9}} color="#1A1A1E" position={[x, 0.9, -1.1]} />
						<T shape={{kind: 'box', w: 0.2, h: 0.04, d: 0.9}} color="#1A1A1E" position={[x, 0.95, 1.0]} />
					</group>
				))}
				{children}
			</group>
			{steam > 0 ? <Steam frame={frame} at={[0, 1.3, -1.3]} k={steam} /> : null}
		</group>
	);
};

const Steam: React.FC<{frame: number; at: V3; k: number}> = ({frame, at, k}) => {
	const items: Copy[] = [];
	for (let i = 0; i < 12; i++) {
		const t = (frame * 0.03 + i / 12) % 1;
		items.push({p: [at[0] + Math.sin(i * 2.1) * 0.3 * t, at[1] + t * 2.2, at[2] + Math.cos(i * 1.7) * 0.3 * t], s: (0.15 + t * 0.5) * k});
	}
	return <Many kind="steam15" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={items} color="#F4F4F4" outline={0} opacity={0.75} />;
};

/** The dust thrown up behind a car or a runner: a trail of tan puffs from `at` back along +z. */
export const Dust: React.FC<{frame: number; at: V3; len?: number; k?: number; seed?: number; width?: number}> = ({frame, at, len = 22, k = 1, seed = 1, width = 2.2}) => {
	if (k <= 0.01) return null;
	const items: Copy[] = [];
	const n = Math.round(len * 3);
	for (let i = 0; i < n; i++) {
		const u = ((i / n + frame * 0.012 + rnd(i + seed) * 0.05) % 1);
		const z = at[2] + u * len;
		const s = (0.35 + u * 1.5) * k * (0.7 + rnd(i * 2.3 + seed) * 0.6);
		items.push({p: [at[0] + (rnd(i * 3.7 + seed) - 0.5) * width * (0.5 + u), roadY(z) + 0.3 + u * 1.6 + rnd(i * 5.1) * 0.6, z], s});
	}
	return <Many kind={`dust${seed}`} geom={() => new THREE.IcosahedronGeometry(1, 3)} items={items} color="#E0C89A" outline={0} opacity={0.42} shadow={false} glow />;
};

/** A heat shimmer of bright sun. */
export const HotSun: React.FC<{at: V3}> = ({at}) => (
	<group position={at}>
		<Glow shape={{kind: 'sphere', r: 14, seg: 32}} color="#FFF4C0" />
		<Glow shape={{kind: 'sphere', r: 26, seg: 32}} color="#FFE080" opacity={0.25} />
	</group>
);

// ---------------------------------------------------------------- the stadium

/** The stadium: a dirt oval track, a green infield, a wooden grandstand with a crowd along one side. Track centre at the origin, long axis along x. */
export const Stadium: React.FC<{frame: number; cheer?: number; finish?: boolean}> = ({frame, cheer = 0.5, finish = true}) => {
	const track = useMemo(() => {
		const s = new THREE.Shape();
		const R = 40;
		const S = 50;
		const pts = (r: number) => {
			const a: THREE.Vector2[] = [];
			for (let i = 0; i <= 64; i++) {
				const t = (i / 64) * Math.PI * 2;
				const cx = Math.cos(t) > 0 ? S : -S;
				a.push(new THREE.Vector2(cx + Math.cos(t) * r, Math.sin(t) * r));
			}
			return a;
		};
		s.setFromPoints(pts(R + 5));
		s.holes.push(new THREE.Path(pts(R).reverse()));
		const g = new THREE.ShapeGeometry(s, 4);
		g.rotateX(-Math.PI / 2);
		return g;
	}, []);
	const heads: Copy[] = [];
	const bodies: Copy[] = [];
	const hats: Copy[] = [];
	const cols = ['#3A3A44', '#5A4A3A', '#F4F0E6', '#2A3A5A', '#8A3A3A', '#E8D8B0'];
	for (let r = 0; r < 9; r++) {
		for (let c = 0; c < 70; c++) {
			const x = -70 + c * 2 + (r % 2) * 1;
			const z = -50 - r * 1.3;
			const y = 1 + r * 0.8 + Math.max(0, Math.sin(frame * 0.3 + c * 1.3 + r)) * 0.15 * cheer;
			const i = r * 70 + c;
			bodies.push({p: [x, y + 0.45, z], s: [0.5, 0.7, 0.35], c: cols[Math.floor(rnd(i * 2.9) * cols.length)]});
			heads.push({p: [x, y + 1.05, z], s: 0.22});
			if (rnd(i * 1.7) > 0.35) hats.push({p: [x, y + 1.22, z], s: [0.3, 0.08, 0.3]});
		}
	}
	return (
		<group>
			<T shape={{kind: 'box', w: 400, h: 0.1, d: 300}} color="#7A9A50" position={[0, -0.06, 0]} />
			<mesh geometry={track} position={[0, 0.01, 0]} receiveShadow>
				<meshToonMaterial color="#C8A070" gradientMap={toonRamp()} />
			</mesh>
			{/* lane line and the finish line */}
			{finish ? <T shape={{kind: 'box', w: 0.5, h: 0.02, d: 5}} color="#FFFFFF" position={[0, 0.04, -42.5]} /> : null}
			{/* the grandstand */}
			<group>
				{Array.from({length: 9}, (_, r) => (
					<T key={r} shape={{kind: 'box', w: 144, h: 0.8, d: 1.3}} color={r % 2 ? '#9A7A54' : '#8A6A48'} position={[0, 0.6 + r * 0.8, -50 - r * 1.3]} />
				))}
				<T shape={{kind: 'box', w: 146, h: 0.3, d: 14}} color="#6A4A3A" position={[0, 10.5, -55]} rotation={[-0.12, 0, 0]} outline={0.04} />
				{Array.from({length: 12}, (_, i) => (
					<T key={i} shape={{kind: 'box', w: 0.3, h: 10, d: 0.3}} color="#E8E0D0" position={[-66 + i * 12, 5, -48.2]} />
				))}
				{Array.from({length: 10}, (_, i) => (
					<group key={i} position={[-60 + i * 13.3, 11.5, -49]}>
						<T shape={{kind: 'cyl', r: 0.05, h: 3}} color="#E8E0D0" position={[0, 1.5, 0]} />
						<T shape={{kind: 'box', w: 1.4, h: 0.8, d: 0.02}} color={i % 3 === 0 ? '#C8342A' : i % 3 === 1 ? '#F4F4F0' : '#2A4A8A'} position={[0.7 + Math.sin(frame * 0.15 + i) * 0.05, 2.6, 0]} rotation={[0, Math.sin(frame * 0.12 + i) * 0.3, 0]} />
					</group>
				))}
				<Many kind="crowdbody" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={bodies} color={cols[0]} outline={0.01} />
				<Many kind="crowdhead" geom={() => new THREE.SphereGeometry(1, 10, 8)} items={heads} color="#E8B890" outline={0.01} />
				<Many kind="crowdhat" geom={() => new THREE.CylinderGeometry(1, 1, 1, 10)} items={hats} color="#E8D090" outline={0.008} />
			</group>
			{/* the gate out to the roads, at the far end */}
			<group position={[100, 0, 0]}>
				{[-4, 4].map((z) => (
					<T key={z} shape={{kind: 'box', w: 1.2, h: 6, d: 1.2}} color="#E8E0D0" position={[0, 3, z]} outline={0.03} />
				))}
				<T shape={{kind: 'box', w: 1.2, h: 1, d: 9.2}} color="#E8E0D0" position={[0, 6.4, 0]} outline={0.03} />
			</group>
		</group>
	);
};

/** A point on the track at `t` (0..1 around the oval), runners going anticlockwise seen from above; returns position and the heading (turn) to face along the track. */
export const trackAt = (t: number, lane = 0): {p: V3; turn: number} => {
	const R = 42.5 + lane;
	const S = 50;
	const L = 2 * S * 2 + 2 * Math.PI * R;
	let d = (((t % 1) + 1) % 1) * L;
	// start on the straight in front of the stand (z = -R), heading +x
	if (d < 2 * S) return {p: [-S + d, 0, -R], turn: Math.PI / 2};
	d -= 2 * S;
	if (d < Math.PI * R) {
		const a = -Math.PI / 2 + d / R;
		return {p: [S + Math.cos(a) * R, 0, Math.sin(a) * R], turn: Math.PI / 2 - (a + Math.PI / 2)};
	}
	d -= Math.PI * R;
	if (d < 2 * S) return {p: [S - d, 0, R], turn: -Math.PI / 2};
	d -= 2 * S;
	const a = Math.PI / 2 + d / R;
	return {p: [-S + Math.cos(a) * R, 0, Math.sin(a) * R], turn: -Math.PI / 2 - (a - Math.PI / 2)};
};

// ---------------------------------------------------------------- the World's Fair

/** One white exhibition palace: a plinth, a colonnade, a cornice, corner towers and a dome. Front faces +z. */
const Palace: React.FC<{w: number; dome?: number}> = ({w, dome = 6}) => (
	<group>
		<T shape={{kind: 'box', w: w + 2, h: 1.4, d: 20}} color="#E4DCCB" position={[0, 0.7, 0]} outline={0.04} />
		<T shape={{kind: 'box', w, h: 11, d: 18}} color="#F6F1E6" position={[0, 6.9, -0.5]} outline={0.05} />
		{Array.from({length: Math.floor(w / 3.2)}, (_, c) => (
			<T key={c} shape={{kind: 'cyl', r: 0.45, h: 9.4, seg: 12}} color="#FFFFFF" position={[-w / 2 + 1.6 + c * 3.2, 6.1, 9.1]} outline={0.015} />
		))}
		<T shape={{kind: 'box', w: w + 0.8, h: 1.3, d: 19.2}} color="#EAE2D2" position={[0, 12.9, -0.3]} outline={0.04} />
		<T shape={{kind: 'box', w: 8, h: 7, d: 0.6}} color="#C8BCA6" position={[0, 4.9, 9.4]} />
		<T shape={{kind: 'cyl', r: 4, h: 0.6, seg: 24}} color="#C8BCA6" position={[0, 8.4, 9.4]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1]} />
		{[-1, 1].map((sx) => (
			<group key={sx} position={[sx * (w / 2 - 1.5), 0, 8]}>
				<T shape={{kind: 'box', w: 4, h: 18, d: 4}} color="#F2ECDF" position={[0, 9, 0]} outline={0.04} />
				<T shape={{kind: 'sphere', r: 2.2, seg: 20}} color="#E8E0CE" position={[0, 18.6, 0]} outline={0.03} />
				<T shape={{kind: 'cyl', r: 0.08, h: 3}} color="#D8D0C0" position={[0, 21.6, 0]} />
				<T shape={{kind: 'box', w: 1.6, h: 1, d: 0.03}} color={sx < 0 ? '#C8342A' : '#2A4A8A'} position={[0.8, 22.5, 0]} />
			</group>
		))}
		{dome > 0 ? (
			<group position={[0, 13.5, -1]}>
				<T shape={{kind: 'cyl', r: dome * 0.85, h: 3, seg: 28}} color="#F0EADC" position={[0, 1.5, 0]} outline={0.04} />
				<T shape={{kind: 'sphere', r: dome, seg: 28}} color="#D8E0D8" position={[0, 3, 0]} scale={[1, 0.85, 1]} outline={0.04} />
				<T shape={{kind: 'cyl', r: 0.9, h: 2, seg: 12}} color="#F0EADC" position={[0, 3 + dome * 0.85 + 0.8, 0]} outline={0.02} />
			</group>
		) : null}
	</group>
);

/** The fair: white palaces round a long lagoon with fountains, a grand domed hall at the end, a giant wheel, and crowds on the paths. */
export const Fair: React.FC<{frame: number; crowd?: boolean}> = ({frame, crowd = true}) => {
	const palaces: Array<[number, number, number, number]> = [
		[-52, -10, 46, Math.PI / 2],
		[52, -10, 46, -Math.PI / 2],
		[-52, 50, 46, Math.PI / 2],
		[52, 50, 46, -Math.PI / 2],
	];
	const people: Copy[] = [];
	const heads: Copy[] = [];
	const cols = ['#3A3A44', '#F4F0E6', '#5A4A3A', '#2A3A5A', '#E8D8B0', '#8A3A3A', '#F0E0C8'];
	if (crowd) {
		for (let i = 0; i < 260; i++) {
			const side = i % 2 ? 1 : -1;
			const x = side * (20 + rnd(i * 1.3) * 14);
			const z = -60 + rnd(i * 2.7) * 140 + ((frame * 0.02 * (rnd(i) > 0.5 ? 1 : -1)) % 3);
			people.push({p: [x, 0.75, z], s: [0.5, 1.5, 0.4], c: cols[i % cols.length]});
			heads.push({p: [x, 1.7, z], s: 0.24});
		}
	}
	const jets: Copy[] = [];
	for (let f = 0; f < 6; f++) {
		for (let j = 0; j < 6; j++) {
			const t = (frame * 0.04 + j / 6) % 1;
			jets.push({p: [Math.sin(j * 2.3) * t * 1.6, 0.5 + Math.sin(t * Math.PI) * 6, -40 + f * 22 + Math.cos(j * 1.9) * t * 1.6], s: 0.5 + t * 0.4});
		}
	}
	return (
		<group>
			<T shape={{kind: 'box', w: 700, h: 0.1, d: 700}} color="#8AB060" position={[0, -0.06, 0]} />
			<T shape={{kind: 'box', w: 44, h: 0.08, d: 170}} color="#E8E0CC" position={[0, -0.02, 10]} />
			<T shape={{kind: 'box', w: 26, h: 0.4, d: 150}} color="#F0EADC" position={[0, 0.1, 10]} outline={0.03} />
			<T shape={{kind: 'box', w: 24, h: 0.42, d: 148}} color="#4A90C8" position={[0, 0.12, 10]} />
			<Many kind="fairjets" geom={() => new THREE.IcosahedronGeometry(1, 2)} items={jets} color="#E8F4FF" outline={0} opacity={0.7} glow />
			{palaces.map(([x, z, w, yaw], i) => (
				<group key={i} position={[x, 0, z]} rotation={[0, yaw, 0]}>
					<Palace w={w} dome={i < 2 ? 7 : 0} />
				</group>
			))}
			{/* the grand hall at the end of the lagoon, up on a hill with cascades */}
			<group position={[0, 0, -105]}>
				<T shape={{kind: 'box', w: 120, h: 8, d: 40}} color="#7AA058" position={[0, 4, -10]} />
				{Array.from({length: 6}, (_, k) => (
					<T key={k} shape={{kind: 'box', w: 14 - k, h: 0.6, d: 3}} color={k % 2 ? '#BFE0FF' : '#E8F4FF'} position={[0, 0.6 + k * 1.3, 12 - k * 2.6]} />
				))}
				<group position={[0, 8, -14]}>
					<Palace w={56} dome={14} />
				</group>
			</group>
			<Many kind="fairpeople" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={people} color="#3A3A44" outline={0.012} />
			<Many kind="fairheads" geom={() => new THREE.SphereGeometry(1, 10, 8)} items={heads} color="#E8B890" outline={0.012} />
			{/* the giant wheel */}
			<group position={[120, 45, -70]} rotation={[0, -0.5, 0]}>
				<group rotation={[0, 0, frame * 0.004]}>
					<T shape={{kind: 'torus', r: 40, tube: 0.6}} color="#E8E0D0" />
					<T shape={{kind: 'torus', r: 32, tube: 0.4}} color="#E8E0D0" />
					{Array.from({length: 18}, (_, i) => (
						<T key={i} shape={{kind: 'box', w: 0.4, h: 80, d: 0.4}} color="#D8D0C0" rotation={[0, 0, (i * Math.PI) / 18]} />
					))}
					{Array.from({length: 24}, (_, i) => {
						const a = (i / 24) * Math.PI * 2;
						return (
							<group key={i} position={[Math.cos(a) * 40, Math.sin(a) * 40, 0]} rotation={[0, 0, -frame * 0.004]}>
								<T shape={{kind: 'box', w: 3.4, h: 2.4, d: 2.6}} color={i % 2 ? '#C8342A' : '#E8C050'} position={[0, -1.8, 0]} outline={0.02} />
							</group>
						);
					})}
				</group>
				{[-1, 1].map((s) => (
					<T key={s} shape={{kind: 'box', w: 1.4, h: 50, d: 1.4}} color="#B8B0A0" position={[s * 11, -22, 0]} rotation={[0, 0, s * 0.24]} />
				))}
			</group>
		</group>
	);
};
