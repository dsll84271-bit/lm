import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {staticFile} from 'remotion';
import * as THREE from 'three';
import {person, YOU, type Look} from '../../../characters/Hero';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T, toonRamp} from '../../../three/toon';

// Shared pieces for Episode 13 (Lituya Bay, 9 July 1958): you and your son on
// a small fishing boat; the T-shaped bay seen from the air (terrain, glaciers,
// the rockfall, the run-up splash, the wave sweeping the bay and stripping the
// forest); and the boat-level set (sea, the wall of water, the shore).

export type V3 = [number, number, number];

export const PLATE = 'Oswald';
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});

export const rnd = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => {
	const t = clamp((x - a) / (b - a));
	return t * t * (3 - 2 * t);
};

// ---------------------------------------------------------------- people

/** You, in an orange fishing slicker. */
export const FISHER: Look = {...YOU, hoodie: '#E8742A', hoodieLight: '#FF9A50', hoodieDark: '#A84A16', legs: '#2C3550', legsLight: '#424E70'};
/** Your son, in a yellow raincoat (a hypothetical kid, not a real person). */
export const SON: Look = person('#C68A5E', '#FFD23A', 'short', '#2A1E1A', {legs: '#3A4A7A', legsLight: '#56689A'});
export const You: React.FC<Partial<React.ComponentProps<typeof Hero3D>>> = (p) => <Hero3D who={FISHER} {...p} />;
export const Son: React.FC<Partial<React.ComponentProps<typeof Hero3D>>> = (p) => <Hero3D who={SON} height={1.1} {...p} />;
/** Generic crews for the other boats. */
export const CREW13: Look[] = [person('#E0B090', '#3A6AA8', 'short', '#5A3A2A'), person('#F0C8A8', '#C84A4A', 'none', '#8A6A4A'), person('#A8704A', '#6A8A4A', 'short', '#1A1414'), person('#F0C8A8', '#8A5AA8', 'none', '#C8A060')];

// ---------------------------------------------------------------- light

const L = (sky: string, ground: string, ambient: number, sun: V3, sunColor: string, intensity: number, rimColor: string, rim: number, extra: Partial<Light3> = {}): Light3 => ({
	sky,
	ground,
	ambient,
	sun: {from: sun, color: sunColor, intensity},
	rim: {from: [-sun[0], sun[1] * 0.4, -sun[2]], color: rimColor, intensity: rim},
	...extra,
});

export const LIGHT13 = {
	/** A July evening in the far north: low gold sun, still bright. */
	evening: (at: V3 = [0, 0, 0], far = 900): Light3 => L('#FFE0C0', '#4A6A7A', 1.3, [-60, 22, 40], '#FFD8A0', 2.1, '#A8C8FF', 1.1, {fog: {color: '#F0D0B8', near: far * 0.25, far}, shadow: {size: 40, far: 240, at}}),
	/** Later: orange sky, the sun almost down. */
	dusk: (at: V3 = [0, 0, 0], far = 900): Light3 => L('#FFB89A', '#3A4A7A', 1.2, [-60, 10, 30], '#FFAA70', 1.9, '#9FA8FF', 1.2, {fog: {color: '#E8A890', near: far * 0.25, far}, shadow: {size: 40, far: 240, at}}),
	/** The next day, clear. */
	day: (at: V3 = [0, 0, 0], far = 900): Light3 => L('#D8E8FF', '#7A8A6A', 1.3, [40, 50, 30], '#FFF8E8', 2.1, '#FFE8C8', 1.0, {fog: {color: '#DCE8F4', near: far * 0.3, far}, shadow: {size: 40, far: 240, at}}),
	/** Indoors: the lab. */
	lab: (at: V3 = [0, 0, 0]): Light3 => L('#F0F4FF', '#5A6070', 1.35, [6, 14, 8], '#FFFFFF', 1.6, '#BFD8FF', 1.0, {shadow: {size: 12, far: 60, at}}),
	/** Early morning in another fjord (Tracy Arm, 2025). */
	dawn: (at: V3 = [0, 0, 0], far = 900): Light3 => L('#C8D0FF', '#4A5A7A', 1.2, [50, 14, -20], '#FFC8A0', 1.8, '#9FB8FF', 1.1, {fog: {color: '#C8C8E0', near: far * 0.25, far}, shadow: {size: 40, far: 240, at}}),
};

export const BG13 = {
	evening: 'linear-gradient(#6A9AD8 0%, #F8D8B8 60%, #FFE8C8 100%)',
	dusk: 'linear-gradient(#4A4A90 0%, #E89A8A 55%, #FFC890 100%)',
	day: 'linear-gradient(#7AB0E8 0%, #D8E8F8 70%)',
	dawn: 'linear-gradient(#5A6AB0 0%, #C8B8D8 60%, #F0C8B0 100%)',
	lab: '#20242E',
	studio: '#2A1E66',
};

// ---------------------------------------------------------------- the bay from the air
//
// Scale: 1 unit across is about 90 m; heights are stretched 2.5 times so the
// mountains read. The bay runs along z: the entrance at +z (about 64), the head
// (the top of the T) at about -52. Gilbert Inlet is the left arm (-x), Crillon
// Inlet the right arm (+x).

type Seg = {a: [number, number]; b: [number, number]; r: number};
const BAY: Seg[] = [
	{a: [0, 70], b: [0, 57], r: 2.6}, // the narrow entrance
	{a: [0, 57], b: [0, 44], r: 7},
	{a: [0, 44], b: [0, -46], r: 13},
	{a: [0, -46], b: [-34, -52], r: 7}, // left arm of the T
	{a: [-34, -52], b: [-38, -74], r: 6}, // Gilbert Inlet
	{a: [0, -46], b: [32, -50], r: 6.5}, // right arm
	{a: [32, -50], b: [36, -70], r: 5.5}, // Crillon Inlet
];
const GLACIERS: Seg[] = [
	{a: [-38, -74], b: [-44, -125], r: 8}, // Lituya Glacier, at the head of Gilbert Inlet
	{a: [36, -70], b: [44, -120], r: 7}, // North Crillon Glacier
];
export const VSCALE = 2.5;
/** The run-up height, 1,720 ft (524 m), in units. */
export const RUNUP = (524 / 90) * VSCALE * 0.95;
export const ISLAND: V3 = [2, 0, 4];
/** Where things are, for cameras and labels. */
export const SPOT = {
	rockfall: [-31.5, 0, -66] as V3,
	spur: [-44.5, 0, -64] as V3,
	edrie: [8.5, 0, 33] as V3,
	badger: [-3.2, 0, 56] as V3,
	sunmore: [3.4, 0, 54] as V3,
	entrance: [0, 0, 64] as V3,
	glacier: [-40, 0, -80] as V3,
};

const segDist = (x: number, z: number, s: Seg): [number, number] => {
	const [ax, az] = s.a;
	const [bx, bz] = s.b;
	const dx = bx - ax;
	const dz = bz - az;
	const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
	return [Math.hypot(x - ax - dx * t, z - az - dz * t) - s.r, t];
};
/** Signed distance to the bay's water: negative inside. */
export const bayDist = (x: number, z: number) => {
	let d = 1e9;
	for (const s of BAY) d = Math.min(d, segDist(x, z, s)[0]);
	// Cenotaph Island
	d = Math.max(d, 3.2 - Math.hypot(x - ISLAND[0], z - ISLAND[2]));
	return d;
};
const noise = (x: number, z: number) => Math.sin(x * 0.21 + Math.sin(z * 0.13) * 2) * 0.5 + Math.sin(z * 0.17 + x * 0.07) * 0.5 + Math.sin(x * 0.53 + z * 0.41) * 0.25;
const glacierAt = (x: number, z: number): number => {
	let g = 1e9;
	for (const s of GLACIERS) g = Math.min(g, segDist(x, z, s)[0]);
	return g;
};
/** Ground height (units) at x, z, before the water. */
export const groundH = (x: number, z: number) => {
	if (z > 76) return -4; // open ocean
	const d = bayDist(x, z);
	if (d < 0) return -1.5 - Math.min(-d, 6) * 0.8;
	// The coast is low forest; the mountains rise towards the head of the bay.
	const m = smooth(74, 30, z) * 0.85 + 0.15;
	let h = d < 2.5 ? d * 0.5 : 1.25 + (d - 2.5) * 1.25 * m;
	h += noise(x, z) * 2.2 * m * smooth(2, 10, d);
	h = Math.min(h, 30 * m + 16 * m * (0.5 + 0.5 * noise(x * 0.6, z * 0.6)));
	// The spit across the entrance: a low gravel bar.
	if (z > 58 && z < 66) h = Math.min(h, 0.35 + Math.abs(x) * 0.02);
	if (z >= 66 && z <= 76) h = Math.min(h, (76 - z) * 0.08) - 0.4;
	// The glaciers fill their valleys with a gentle slope of ice.
	const g = glacierAt(x, z);
	if (g < 0) h = Math.min(h, 1.2 + Math.max(0, -60 - z) * 0.25 - g * 0.15);
	// Cenotaph Island is a low wooded hump.
	const di = Math.hypot(x - ISLAND[0], z - ISLAND[2]);
	if (di < 3.2) h = (3.2 - di) * 0.9;
	return h;
};
/** How high the wave stripped the forest at a point, in units (0 = not reached). */
const stripTop = (x: number, z: number) => {
	// The spur opposite the rockfall: the 1,720-ft run-up.
	const spur = Math.exp(-((x - SPOT.spur[0]) ** 2) / 90 - ((z - SPOT.spur[2]) ** 2) / 60);
	if (z < -44 && x > 10) return 2.2; // Crillon Inlet: smaller
	const head = smooth(30, -46, z);
	return 2.0 + head * 3.6 + spur * RUNUP;
};

/** The terrain: forest, rock, snow and ice. `front` = where the wave front is (z; it starts at the head), `runup` 0..1 for the splash up the spur. */
export const BayTerrain: React.FC<{front?: number; runup?: number; scar?: number; grow?: number}> = ({front = -999, runup = 0, scar = 0, grow = 0}) => {
	const N = 330;
	const W = 200;
	const D = 230;
	const geom = useMemo(() => {
		const g0 = new THREE.PlaneGeometry(W, D, N, N);
		g0.rotateX(-Math.PI / 2);
		g0.translate(0, 0, -10);
		const p0 = g0.attributes.position as THREE.BufferAttribute;
		for (let i = 0; i < p0.count; i++) p0.setY(i, groundH(p0.getX(i), p0.getZ(i)) * VSCALE * 0.4);
		// faceted: every triangle gets its own corners, so colours and light change crisply
		const g = g0.toNonIndexed();
		const pos = g.attributes.position as THREE.BufferAttribute;
		g.computeVertexNormals();
		g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3));
		return g;
	}, []);
	useMemo(() => {
		const pos = geom.attributes.position as THREE.BufferAttribute;
		const col = geom.attributes.color as THREE.BufferAttribute;
		const c = new THREE.Color();
		const forest = new THREE.Color('#2E6A44');
		const forest2 = new THREE.Color('#3E7E4A');
		const young = new THREE.Color('#8ABF5A');
		const bare = new THREE.Color('#B8946A');
		const rock = new THREE.Color('#8A8C96');
		const snow = new THREE.Color('#F4F7FF');
		const ice = new THREE.Color('#BFE4F4');
		const gravel = new THREE.Color('#C8B898');
		for (let i = 0; i < pos.count; i += 3) {
			const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
			const z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
			const y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
			const h = y / (VSCALE * 0.4);
			const m = smooth(74, 30, z) * 0.85 + 0.15;
			if (glacierAt(x, z) < 0 && h > 0) c.copy(ice).lerp(snow, clamp(-glacierAt(x, z) / 8));
			else if (h < 0.6) c.copy(gravel);
			else if (h > 33 * m + 4 + noise(x, z) * 3) c.copy(snow);
			else if (h > 21 * m + 3 + noise(z, x) * 2) c.copy(rock);
			else c.copy(rnd(Math.floor(x * 2) * 7 + Math.floor(z * 2)) > 0.5 ? forest : forest2);
			// Stripped by the wave: bare soil up to the trimline. The spur goes first, then the bay as the front passes.
			const top = stripTop(x, z);
			const isSpur = z < -52 && x < -36;
			const reached = isSpur ? runup > 0.02 && h < top * Math.min(1, runup * 1.05) : z < front;
			if (h > 0 && h < top && reached && glacierAt(x, z) > 0 && h > 0.05) {
				c.copy(bare);
				if (grow > 0) c.lerp(young, grow);
			}
			if (scar > 0 && h > 0 && h < top && glacierAt(x, z) > 0) {
				c.copy(bare).lerp(young, 0.65);
			}
			for (let k = 0; k < 3; k++) col.setXYZ(i + k, c.r, c.g, c.b);
		}
		col.needsUpdate = true;
	}, [geom, front, runup, scar, grow]);
	return (
		<mesh geometry={geom} receiveShadow castShadow>
			<meshToonMaterial vertexColors {...({flatShading: true} as object)} gradientMap={toonRamp()} />
		</mesh>
	);
};

/** Water level for the aerial bay (y). */
export const WL = 0.0;

/** The water: the bay, the open ocean beyond the entrance. */
export const BayWater: React.FC<{frame: number; color?: string}> = ({frame, color = '#3E86B0'}) => (
	<group>
		<mesh position={[0, WL, -10]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
			<planeGeometry args={[220, 250]} />
			<meshToonMaterial color={color} gradientMap={toonRamp()} />
		</mesh>
		<mesh position={[0, WL - 0.01, 300]} rotation={[-Math.PI / 2, 0, 0]}>
			<planeGeometry args={[2000, 400]} />
			<meshToonMaterial color="#2E6E98" gradientMap={toonRamp()} />
		</mesh>
		{/* the surf line on the outer coast */}
		<Glow shape={{kind: 'box', w: 200, h: 0.05, d: 0.6}} color="#FFFFFF" position={[0, WL + 0.03, 76.5 + Math.sin(frame * 0.05) * 0.3]} opacity={0.5} />
	</group>
);

/** Half the bay's width at z, along the main channel (x = 0). */
const halfWidth = (z: number) => {
	let lo = 0;
	while (lo < 20 && bayDist(lo, z) < 0) lo += 0.25;
	let hi = 0;
	while (hi > -20 && bayDist(hi, z) < 0) hi -= 0.25;
	return [hi, lo];
};

/** The wave sweeping down the main bay: a white wall across the water at `z`. */
export const BayWave: React.FC<{z: number; frame: number; h?: number}> = ({z, frame, h = 1.0}) => {
	const [x0, x1] = useMemo(() => halfWidth(z), [Math.round(z * 2)]);
	const w = x1 - x0 + 1.5;
	const foam: Copy[] = [];
	for (let i = 0; i < 36; i++) {
		const x = x0 + (i / 35) * (x1 - x0);
		foam.push({p: [x, WL + h * (0.9 + 0.3 * Math.sin(frame * 0.5 + i)), z - 0.2 + rnd(i) * 0.4], s: 0.5 + rnd(i * 3.1) * 0.5});
	}
	return (
		<group>
			<T shape={{kind: 'capsule', r: h * 0.7, len: w}} color="#E8F6FF" position={[(x0 + x1) / 2, WL + h * 0.2, z]} rotation={[0, 0, Math.PI / 2]} outline={0.04} />
			{/* churned water behind the front */}
			<mesh position={[(x0 + x1) / 2, WL + 0.04, z - 5]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[w, 10]} />
				<meshBasicMaterial color="#D8EEF8" transparent opacity={0.55} />
			</mesh>
			<Many kind="bayfoam" geom={() => new THREE.IcosahedronGeometry(1, 0)} items={foam} color="#FFFFFF" outline={0} />
		</group>
	);
};

/** The splash climbing the spur opposite the rockfall: `k` 0..1 of the way up, `fade` 0..1 as it drains. */
export const Runup: React.FC<{k: number; frame: number; fade?: number}> = ({k, frame, fade = 0}) => {
	if (k <= 0.01 || fade >= 0.99) return null;
	const blobs: Copy[] = [];
	const top = RUNUP * k;
	for (let i = 0; i < 90; i++) {
		const z = SPOT.spur[2] - 9 + rnd(i * 1.3) * 18;
		const yy = Math.pow(rnd(i * 2.7), 0.7) * top;
		// walk west from the water until the ground is at this height
		let x = -40;
		while (x > -70 && groundH(x, z) < yy) x -= 0.4;
		const s = (1.4 - yy / (RUNUP + 1)) * (0.7 + rnd(i * 5.1) * 0.8) * (1 - fade);
		blobs.push({p: [x + 0.6, yy * VSCALE * 0.4 + 0.4, z], s: Math.max(0.05, s)});
	}
	return <Many kind="runup" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={blobs} color="#F4FBFF" outline={0.03} />;
};

/** The slab of mountain falling into Gilbert Inlet: `t` 0 = in place, 1 = in the water. */
export const Rockfall: React.FC<{t: number}> = ({t}) => {
	if (t >= 1) return null;
	const [x, , z] = SPOT.rockfall;
	const y0 = groundH(x + 3, z) * VSCALE * 0.4;
	const e = t * t;
	return (
		<group position={[x + 3 - e * 5, y0 * (1 - e) + 1 - e * 4, z]} rotation={[0, 0, 0.5 + e * 0.6]}>
			<T shape={{kind: 'box', w: 3, h: 7, d: 10, round: 0.4}} color="#7A6A60" outline={0.05} />
			{t > 0.05 ? <Glow shape={{kind: 'sphere', r: 4}} color="#D8D0C8" position={[1.5, 2, 0]} opacity={0.35 * t} /> : null}
		</group>
	);
};

/** Tiny boats on the aerial map. */
export const MapBoat: React.FC<{at: V3; color: string; yaw?: number; s?: number}> = ({at, color, yaw = 0, s = 1}) => (
	<group position={[at[0], WL + 0.1, at[2]]} rotation={[0, yaw, 0]} scale={s}>
		<T shape={{kind: 'box', w: 0.5, h: 0.22, d: 1.3, round: 0.08}} color={color} outline={0.03} />
		<T shape={{kind: 'box', w: 0.35, h: 0.3, d: 0.4}} color="#F4F0E8" position={[0, 0.25, -0.1]} outline={0.02} />
	</group>
);

/** Snowy peaks far behind, for the aerial shots. */
export const BigRange: React.FC<{seed?: number; z?: number; x0?: number; x1?: number}> = ({seed = 5, z = -170, x0 = -260, x1 = 260}) => {
	const peaks: React.ReactNode[] = [];
	for (let x = x0, i = 0; x < x1; i++) {
		const h = 50 + rnd(i * 3.3 + seed) * 60;
		const r = h * (0.8 + rnd(i * 1.1 + seed) * 0.5);
		peaks.push(
			<group key={i} position={[x, -4, z - rnd(i * 2.7 + seed) * 50]}>
				<mesh position={[0, h / 2, 0]}>
					<coneGeometry args={[r, h, 6]} />
					<meshToonMaterial color="#8A94AC" gradientMap={toonRamp()} />
				</mesh>
				<mesh position={[0, h * 0.78, 0]}>
					<coneGeometry args={[r * 0.45, h * 0.45, 6]} />
					<meshToonMaterial color="#F6F8FF" gradientMap={toonRamp()} />
				</mesh>
			</group>,
		);
		x += r * 1.05;
	}
	return <group>{peaks}</group>;
};

// ---------------------------------------------------------------- the boat-level set
//
// Scale: 1 unit is about 1 m. Your boat is about 11 m long. The wave in the
// main bay is about 30 m (100 ft) tall.

/** Sea surface, with gentle swell rings. `y` lets it heave. */
export const Sea13: React.FC<{frame: number; y?: number; color?: string}> = ({frame, y = 0, color = '#3A7EA8'}) => {
	const glints: Copy[] = [];
	for (let i = 0; i < 70; i++) {
		const x = (rnd(i * 1.9) - 0.5) * 260;
		const z = (rnd(i * 3.7) - 0.5) * 260;
		glints.push({p: [x + Math.sin(frame * 0.02 + i) * 1.5, y + 0.03, z], s: [1.6 + rnd(i) * 2.5, 0.02, 0.12]});
	}
	return (
		<group>
			<mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
				<planeGeometry args={[3000, 3000]} />
				<meshToonMaterial color={color} gradientMap={toonRamp()} />
			</mesh>
			<Many kind="seaglint" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={glints} color="#BFE6FF" outline={0} glow />
		</group>
	);
};

/** The wall of water, built along x, travelling towards +z. `H` height, `z` where its foot is, `lean` how far the crest curls. */
export const WaveWall: React.FC<{z: number; H?: number; width?: number; frame: number; lean?: number; x?: number}> = ({z, H = 30, width = 400, frame, lean = 0.35, x = 0}) => {
	const geom = useMemo(() => {
		const s = new THREE.Shape();
		// profile in (z, y): long back slope, crest, steep curling front
		s.moveTo(-H * 3.2, 0);
		s.bezierCurveTo(-H * 1.6, H * 0.15, -H * 0.9, H * 0.9, -H * 0.1, H);
		s.bezierCurveTo(H * lean * 0.6, H * 1.02, H * lean, H * 0.9, H * lean * 0.9, H * 0.72);
		s.bezierCurveTo(H * 0.18, H * 0.5, H * 0.32, H * 0.2, H * 0.42, 0);
		s.lineTo(-H * 3.2, 0);
		const g = new THREE.ExtrudeGeometry(s, {depth: width, bevelEnabled: false, curveSegments: 24, steps: 40});
		g.translate(0, 0, -width / 2);
		g.rotateY(-Math.PI / 2);
		// colour by height: deep blue-green at the foot, bright turquoise up the face, white near the crest
		const pos = g.attributes.position as THREE.BufferAttribute;
		const col = new Float32Array(pos.count * 3);
		const lo = new THREE.Color('#1E5A7A');
		const mid = new THREE.Color('#3FA8C8');
		const hi = new THREE.Color('#BFEFF8');
		const white = new THREE.Color('#E8FAFF');
		const c = new THREE.Color();
		for (let i = 0; i < pos.count; i++) {
			const k = pos.getY(i) / H;
			if (k < 0.6) c.copy(lo).lerp(mid, k / 0.6);
			else c.copy(mid).lerp(hi, (k - 0.6) / 0.4);
			const xx = pos.getX(i);
			if (k > 0.25 && Math.sin(xx * 0.9) * Math.sin(xx * 0.37 + 1) > 0.55) c.lerp(white, 0.5);
			col[i * 3] = c.r;
			col[i * 3 + 1] = c.g;
			col[i * 3 + 2] = c.b;
		}
		g.setAttribute('color', new THREE.BufferAttribute(col, 3));
		g.computeVertexNormals();
		return g;
	}, [H, width, lean]);
	const foam: Copy[] = [];
	for (let i = 0; i < 220; i++) {
		const xx = (rnd(i * 1.3) - 0.5) * width;
		const bob = Math.sin(frame * 0.4 + i) * 0.4;
		foam.push({p: [x + xx, H * (0.9 + rnd(i * 2.1) * 0.14) + bob, z + H * lean * (0.2 + rnd(i * 3.3) * 0.7) - H * 0.12], s: H * (0.04 + rnd(i * 4.7) * 0.05)});
		foam.push({p: [x + xx, 0.6 + rnd(i * 6.1) * 2.5, z + H * 0.42 + rnd(i * 5.3) * H * 0.3], s: H * (0.03 + rnd(i * 7.7) * 0.05)});
	}
	return (
		<group>
			<mesh geometry={geom} position={[x, 0, z]} castShadow>
				<meshToonMaterial vertexColors gradientMap={toonRamp()} />
			</mesh>
			<Many kind="wavefoam" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={foam} color="#F8FDFF" outline={0.02} />
		</group>
	);
};

/** A small fishing troller: green hull, white cabin, two trolling poles. Bow along -z. `pitch` tips the bow up. */
export const Troller3D: React.FC<{at: V3; yaw?: number; pitch?: number; roll?: number; hull?: string; cabin?: string; poles?: boolean; children?: React.ReactNode; name?: string}> = ({at, yaw = 0, pitch = 0, roll = 0, hull = '#2F6B4F', cabin = '#F4EEE0', poles = true, children}) => (
	<group position={at} rotation={[pitch, yaw, roll]}>
		{/* hull */}
		<T shape={{kind: 'box', w: 3.4, h: 1.6, d: 9, round: 0.5}} color={hull} position={[0, 0.3, 0.4]} outline={0.05} />
		<T shape={{kind: 'cone', r: 1.75, h: 3.0}} color={hull} position={[0, 0.3, -5.4]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1, 0.55]} outline={0.05} />
		<T shape={{kind: 'box', w: 3.5, h: 0.22, d: 9.2}} color="#F2E6C8" position={[0, 1.12, 0.4]} outline={0.03} />
		<T shape={{kind: 'box', w: 3.0, h: 0.1, d: 8.6}} color="#8A6A4A" position={[0, 1.02, 0.4]} />
		{/* waterline stripe */}
		<T shape={{kind: 'box', w: 3.45, h: 0.18, d: 9.05}} color="#B8342A" position={[0, -0.35, 0.4]} />
		{/* cabin, set aft of the middle, open at the back */}
		<group position={[0, 1.1, 1.6]}>
			<T shape={{kind: 'box', w: 2.6, h: 1.9, d: 0.12}} color={cabin} position={[0, 0.95, -1.3]} outline={0.03} />
			<T shape={{kind: 'box', w: 0.12, h: 1.9, d: 2.6}} color={cabin} position={[-1.25, 0.95, 0]} outline={0.03} />
			<T shape={{kind: 'box', w: 0.12, h: 1.9, d: 2.6}} color={cabin} position={[1.25, 0.95, 0]} outline={0.03} />
			<T shape={{kind: 'box', w: 2.9, h: 0.16, d: 3.0, round: 0.05}} color="#2A4A3A" position={[0, 1.95, 0]} outline={0.03} />
			{/* windows */}
			<T shape={{kind: 'box', w: 1.9, h: 0.6, d: 0.14}} color="#9AD0F0" position={[0, 1.3, -1.33]} />
			<T shape={{kind: 'box', w: 0.14, h: 0.55, d: 1.6}} color="#9AD0F0" position={[-1.27, 1.3, 0]} />
			<T shape={{kind: 'box', w: 0.14, h: 0.55, d: 1.6}} color="#9AD0F0" position={[1.27, 1.3, 0]} />
			{/* wheel */}
			<T shape={{kind: 'torus', r: 0.28, tube: 0.04}} color="#6A4A2A" position={[0.4, 1.0, -1.05]} />
		</group>
		{/* mast and trolling poles */}
		<T shape={{kind: 'cyl', r: 0.08, h: 6}} color="#E8E0D0" position={[0, 4.0, -1.0]} outline={0.02} />
		{poles ? (
			<>
				<T shape={{kind: 'cyl', r: 0.05, h: 8}} color="#C8B898" position={[-1.6, 3.6, -0.6]} rotation={[0, 0, 0.42]} outline={0.015} />
				<T shape={{kind: 'cyl', r: 0.05, h: 8}} color="#C8B898" position={[1.6, 3.6, -0.6]} rotation={[0, 0, -0.42]} outline={0.015} />
			</>
		) : null}
		{/* anchor winch and the life ring */}
		<T shape={{kind: 'cyl', r: 0.3, h: 0.9}} color="#5A5A66" position={[0, 1.4, -4.2]} rotation={[0, 0, Math.PI / 2]} outline={0.02} />
		<T shape={{kind: 'torus', r: 0.4, tube: 0.12}} color="#FF6A3A" position={[1.78, 1.6, 2.2]} rotation={[0, Math.PI / 2, 0]} />
		{children}
	</group>
);

/** The anchor chain from the bow down into the water; `snap` 0..1 breaks it. */
export const Chain: React.FC<{snap?: number; tight?: number}> = ({snap = 0, tight = 0.5}) => {
	if (snap >= 1) return null;
	const links: Copy[] = [];
	for (let i = 0; i < 16; i++) {
		const t = i / 15;
		links.push({p: [0, 1.3 - t * (3 + tight * 2), -5.6 - t * (3 - tight * 1.5) - Math.sin(t * Math.PI) * (1 - tight)], s: 0.13, r: [0, 0, i % 2 ? Math.PI / 2 : 0]});
	}
	return <Many kind="chain" geom={() => new THREE.TorusGeometry(1, 0.35, 6, 10)} items={links} color="#5A5A66" outline={0} />;
};

/** A shore at boat level: gravel, then a wall of dark spruce forest climbing a slope. `bare` 0..1 strips it to soil. */
export const LocalShore: React.FC<{z?: number; x0?: number; x1?: number; seed?: number; bare?: number; rise?: number; rotY?: number; at?: V3}> = ({x0 = -300, x1 = 300, seed = 1, bare = 0, rise = 0.55, rotY = 0, at = [0, 0, -120]}) => {
	const trees: Copy[] = [];
	const caps: Copy[] = [];
	const n = Math.round((x1 - x0) / 2.2);
	for (let i = 0; i < n * 3; i++) {
		const x = x0 + rnd(i * 1.7 + seed) * (x1 - x0);
		const d = 4 + Math.pow(rnd(i * 2.3 + seed), 1.2) * 70;
		const y = d * rise;
		if (bare > 0 && y < 12 + bare * 30) continue;
		const s = 3 + rnd(i * 3.1 + seed) * 3;
		trees.push({p: [x, y + s * 1.2, -d], s: [s * 0.8, s * 2.6, s * 0.8], r: [0, i, 0]});
		caps.push({p: [x, y + s * 2.0, -d], s: [s * 0.45, s * 1.4, s * 0.45], r: [0, i, 0]});
	}
	return (
		<group position={at} rotation={[0, rotY, 0]}>
			{/* the slope */}
			<mesh position={[(x0 + x1) / 2, 0, -50]} rotation={[-Math.atan(rise) - Math.PI / 2 + Math.PI, 0, 0]}>
				<planeGeometry args={[x1 - x0, 140]} />
				<meshToonMaterial color={bare > 0 ? '#9A7A58' : '#2A5A3A'} gradientMap={toonRamp()} side={THREE.DoubleSide} />
			</mesh>
			<mesh position={[(x0 + x1) / 2, 0.15, 1]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[x1 - x0, 8]} />
				<meshToonMaterial color="#C8B898" gradientMap={toonRamp()} />
			</mesh>
			<Many kind="shoretree" geom={() => new THREE.ConeGeometry(1, 1, 7)} items={trees} color="#1E4A34" outline={0.03} />
			<Many kind="shoretreetop" geom={() => new THREE.ConeGeometry(1, 1, 7)} items={caps} color="#2A6040" outline={0.02} />
		</group>
	);
};

/** Mountains and a glacier far behind the boat-level set. */
export const Backdrop: React.FC<{z?: number; seed?: number; glacier?: boolean; rotY?: number}> = ({z = -900, seed = 2, glacier = true, rotY = 0}) => {
	const peaks: React.ReactNode[] = [];
	for (let x = -1400, i = 0; x < 1400; i++) {
		const h = 380 + rnd(i * 3.3 + seed) * 420;
		const r = h * (0.7 + rnd(i * 1.1 + seed) * 0.5);
		peaks.push(
			<group key={i} position={[x, -20, z - rnd(i * 2.7 + seed) * 300]}>
				<mesh position={[0, h / 2, 0]}>
					<coneGeometry args={[r, h, 6]} />
					<meshToonMaterial color="#56688A" gradientMap={toonRamp()} />
				</mesh>
				<mesh position={[0, h * 0.74, 0]}>
					<coneGeometry args={[r * 0.52, h * 0.52, 6]} />
					<meshToonMaterial color="#F6F8FF" gradientMap={toonRamp()} />
				</mesh>
			</group>,
		);
		x += r * 1.0;
	}
	return (
		<group rotation={[0, rotY, 0]}>
			{peaks}
			{glacier ? (
				<mesh position={[120, 8, z + 220]} rotation={[-Math.PI / 2 + 0.12, 0, 0.2]}>
					<planeGeometry args={[260, 520]} />
					<meshToonMaterial color="#CFEAF6" gradientMap={toonRamp()} />
				</mesh>
			) : null}
		</group>
	);
};

/** Broken trees floating after the wave. */
export const Logs: React.FC<{frame: number; n?: number; spread?: number; at?: V3}> = ({frame, n = 40, spread = 60, at = [0, 0, 0]}) => {
	const items: Copy[] = [];
	for (let i = 0; i < n; i++) {
		items.push({p: [at[0] + (rnd(i * 1.3) - 0.5) * spread, at[1] + 0.2 + Math.sin(frame * 0.2 + i) * 0.15, at[2] + (rnd(i * 2.9) - 0.5) * spread], s: [0.35, 6 + rnd(i * 4.4) * 8, 0.35], r: [Math.PI / 2, rnd(i * 5.5) * 6, 0.1]});
	}
	return <Many kind="logs" geom={() => new THREE.CylinderGeometry(1, 1, 1, 6)} items={items} color="#7A5A3A" outline={0.02} />;
};

/** Spray and foam bursts around a boat. */
export const Spray: React.FC<{frame: number; at: V3; k: number; r?: number}> = ({frame, at, k, r = 6}) => {
	if (k <= 0.01) return null;
	const items: Copy[] = [];
	for (let i = 0; i < 40; i++) {
		const a = rnd(i * 1.1) * Math.PI * 2;
		const up = Math.abs(Math.sin(frame * 0.25 + i * 1.7));
		items.push({p: [at[0] + Math.cos(a) * r * rnd(i * 2.2), at[1] + up * 4 * k, at[2] + Math.sin(a) * r * rnd(i * 3.3)], s: (0.3 + rnd(i * 4.4) * 0.6) * k});
	}
	return <Many kind="spray" geom={() => new THREE.IcosahedronGeometry(1, 0)} items={items} color="#F4FBFF" outline={0} />;
};

/** A small float plane (the geologist's flight the next day). */
export const FloatPlane3D: React.FC<{at: V3; yaw?: number; bank?: number; frame: number}> = ({at, yaw = 0, bank = 0, frame}) => (
	<group position={at} rotation={[0, yaw, bank]}>
		<T shape={{kind: 'capsule', r: 0.7, len: 5}} color="#F2E8D0" rotation={[Math.PI / 2, 0, 0]} outline={0.04} />
		<T shape={{kind: 'box', w: 11, h: 0.14, d: 1.6, round: 0.05}} color="#C8342A" position={[0, 0.75, -0.4]} outline={0.03} />
		<T shape={{kind: 'box', w: 3.6, h: 0.1, d: 0.9}} color="#C8342A" position={[0, 0.25, 3.0]} outline={0.02} />
		<T shape={{kind: 'box', w: 0.1, h: 1.3, d: 0.9}} color="#C8342A" position={[0, 0.85, 3.0]} outline={0.02} />
		<T shape={{kind: 'box', w: 0.6, h: 0.4, d: 0.8}} color="#9AD0F0" position={[0, 0.55, -1.0]} />
		{/* floats */}
		{[-1.2, 1.2].map((x) => (
			<group key={x}>
				<T shape={{kind: 'capsule', r: 0.28, len: 4.6}} color="#E8E8F0" position={[x, -1.5, -0.3]} rotation={[Math.PI / 2, 0, 0]} outline={0.03} />
				<T shape={{kind: 'box', w: 0.08, h: 1.0, d: 0.08}} color="#5A5A66" position={[x * 0.7, -0.95, -1.0]} />
				<T shape={{kind: 'box', w: 0.08, h: 1.0, d: 0.08}} color="#5A5A66" position={[x * 0.7, -0.95, 1.0]} />
			</group>
		))}
		{/* spinning propeller */}
		<group position={[0, 0, -3.25]} rotation={[0, 0, frame * 1.7]}>
			<T shape={{kind: 'box', w: 2.2, h: 0.18, d: 0.06}} color="#3A3A44" />
		</group>
	</group>
);
