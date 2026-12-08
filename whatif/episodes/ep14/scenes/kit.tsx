import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {staticFile} from 'remotion';
import * as THREE from 'three';
import {person, YOU, type Look} from '../../../characters/Hero';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T, toonRamp} from '../../../three/toon';

// Shared pieces for Episode 14 (Mount Washington, 11-12 April 1934): you, the
// newest helper at a tiny weather observatory; the mountain from the air; the
// summit with the little wooden building chained to the rocks; the heated
// anemometer on its roof; rime ice; the storm; and the cosy, shaking room inside.
//
// Summit scale: 1 unit = 1 m. The wind comes from the east-southeast: in the
// summit set that is +x, so wind and snow travel toward -x and rime grows toward +x.

export type V3 = [number, number, number];

export const PLATE = 'Oswald';
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});

export const rnd = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => {
	const t = clamp((x - a) / (b - a));
	return t * t * (3 - 2 * t);
};

// ---------------------------------------------------------------- people

/** You, in a red winter parka (the hood can go up). */
export const PARKA: Look = {...YOU, hoodie: '#D8443A', hoodieLight: '#F0766A', hoodieDark: '#9A2A24', legs: '#2C3550', legsLight: '#424E70'};
export const You: React.FC<Partial<React.ComponentProps<typeof Hero3D>>> = (p) => <Hero3D who={PARKA} {...p} />;
/** The crew: three observers and two visiting friends, in 1930s wool (generic people, not the real ones). */
export const CREW14: Look[] = [
	person('#E8B890', '#5A6A3A', 'short', '#2A1E1A'),
	person('#D8A07A', '#3A4A7A', 'short', '#5A3A22'),
	person('#F0C8A8', '#7A3A2A', 'short', '#8A6A4A'),
	person('#C88A5E', '#4A4A52', 'short', '#1A1414'),
	person('#F0D0B0', '#2A5A6A', 'none', '#C8A060'),
];

// ---------------------------------------------------------------- light

const L = (sky: string, ground: string, ambient: number, sun: V3, sunColor: string, intensity: number, rimColor: string, rim: number, extra: Partial<Light3> = {}): Light3 => ({
	sky,
	ground,
	ambient,
	sun: {from: sun, color: sunColor, intensity},
	rim: {from: [-sun[0], sun[1] * 0.4, -sun[2]], color: rimColor, intensity: rim},
	...extra,
});

export const LIGHT14 = {
	/** Inside a cloud in a storm: flat, cold, close fog. */
	storm: (at: V3 = [0, 0, 0], far = 90): Light3 => L('#C8D4E4', '#6A7484', 1.55, [30, 20, 20], '#E8F0FF', 1.1, '#B8C8E8', 0.9, {fog: {color: '#B8C4D4', near: far * 0.15, far}, shadow: {size: 30, far: 120, at}}),
	/** The night storm: dark blue, close fog. */
	night: (at: V3 = [0, 0, 0], far = 60): Light3 => L('#3A4A7A', '#1A2030', 0.9, [20, 30, 10], '#9AB0E8', 0.8, '#6A80C8', 0.8, {fog: {color: '#2A3452', near: far * 0.15, far}, shadow: {size: 30, far: 120, at}}),
	/** Inside the building: warm stove light. */
	room: (at: V3 = [0, 0, 0]): Light3 => L('#FFE2C0', '#5A4030', 1.25, [-3, 6, 4], '#FFC890', 1.5, '#9AB8FF', 0.7, {shadow: {size: 10, far: 30, at}}),
	/** Inside at night: dimmer, an oil lamp. */
	roomNight: (at: V3 = [0, 0, 0]): Light3 => L('#E8B890', '#2A2030', 0.95, [-2, 6, 3], '#FFB070', 1.4, '#6A80D8', 0.8, {shadow: {size: 10, far: 30, at}}),
	/** A clear day (the flyover). */
	day: (at: V3 = [0, 0, 0], far = 2400): Light3 => L('#D8E8FF', '#6A7A5A', 1.3, [60, 70, 40], '#FFF8E8', 2.0, '#FFE8C8', 1.0, {fog: {color: '#DCE8F4', near: far * 0.35, far}, shadow: {size: 300, far: 1200, at}}),
	/** Sunset on the summit (end). */
	sunset: (at: V3 = [0, 0, 0], far = 400): Light3 => L('#FFD0A8', '#4A4A6A', 1.3, [-60, 16, 30], '#FFB878', 2.0, '#A8B8FF', 1.1, {fog: {color: '#F0C0A0', near: far * 0.3, far}, shadow: {size: 40, far: 160, at}}),
	/** A lab. */
	lab: (at: V3 = [0, 0, 0]): Light3 => L('#F0F4FF', '#5A6070', 1.35, [6, 14, 8], '#FFFFFF', 1.6, '#BFD8FF', 1.0, {shadow: {size: 14, far: 60, at}}),
	/** Sepia flashback. */
	sepia: (at: V3 = [0, 0, 0], far = 120): Light3 => L('#F0DCB8', '#6A5A40', 1.45, [30, 30, 20], '#FFE8C0', 1.2, '#E8D0A0', 0.8, {fog: {color: '#D8C4A0', near: far * 0.2, far}, shadow: {size: 30, far: 120, at}}),
};

export const BG14 = {
	storm: 'linear-gradient(#A8B4C8 0%, #C8D2E0 60%, #D8E0EA 100%)',
	night: 'linear-gradient(#141A30 0%, #2A3452 70%)',
	room: '#2A1E18',
	day: 'linear-gradient(#6AA0E0 0%, #D0E4F8 70%)',
	sunset: 'linear-gradient(#5A5AA0 0%, #F0A890 55%, #FFD8A0 100%)',
	lab: '#20242E',
	sepia: 'linear-gradient(#C8B490 0%, #E8D8B8 70%)',
	studio: '#2A1E66',
};

// ---------------------------------------------------------------- the mountain from the air
// Scale: 1 unit = about 15 m across; heights stretched 1.6 times. The range runs
// along z (north-south); Mount Washington's summit is at the origin.

const noise = (x: number, z: number) => Math.sin(x * 0.11 + Math.sin(z * 0.07) * 2) * 0.5 + Math.sin(z * 0.13 + x * 0.05) * 0.3 + Math.sin((x + z) * 0.31) * 0.2;
export const MTN_TOP = 1917 / 15 * 1.6 * 0.42; // summit height in units (heights above the valleys)
/** Height of the range at (x, z), in units. */
export const mtnH = (x: number, z: number) => {
	const ridge = Math.exp(-(x * x) / (2 * 26 * 26)) * (0.62 + 0.18 * Math.cos(z / 22) + 0.08 * Math.sin(z / 9));
	const peak = Math.exp(-(x * x + z * z) / (2 * 30 * 30));
	const falloff = smooth(260, 120, Math.abs(z));
	const h = (ridge * 0.72 * falloff + peak * 0.5) * MTN_TOP;
	const hills = (0.12 + 0.05 * noise(x * 0.6, z * 0.6)) * MTN_TOP * smooth(30, 120, Math.abs(x));
	return Math.max(h, hills) + noise(x, z) * 2.2;
};

export const MountainTerrain: React.FC<{snow?: number; building?: boolean}> = ({snow = 1, building = true}) => {
	const N = 260;
	const W = 520;
	const geom = useMemo(() => {
		const g0 = new THREE.PlaneGeometry(W, W, N, N);
		g0.rotateX(-Math.PI / 2);
		const p0 = g0.attributes.position as THREE.BufferAttribute;
		for (let i = 0; i < p0.count; i++) p0.setY(i, mtnH(p0.getX(i), p0.getZ(i)));
		const g = g0.toNonIndexed();
		g.computeVertexNormals();
		g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((g.attributes.position as THREE.BufferAttribute).count * 3), 3));
		return g;
	}, []);
	useMemo(() => {
		const pos = geom.attributes.position as THREE.BufferAttribute;
		const col = geom.attributes.color as THREE.BufferAttribute;
		const c = new THREE.Color();
		const forest = new THREE.Color('#2E5A3E');
		const forest2 = new THREE.Color('#3A6A44');
		const scrub = new THREE.Color('#6A7A4A');
		const rock = new THREE.Color('#8A8A92');
		const snowC = new THREE.Color('#F2F6FF');
		for (let i = 0; i < pos.count; i += 3) {
			const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
			const z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
			const y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
			const k = y / MTN_TOP;
			const n = noise(z * 1.7, x * 1.7) * 0.05;
			if (k > 0.62 + n && snow > 0) c.copy(rock).lerp(snowC, snow * (rnd(Math.floor(x) * 13 + Math.floor(z) * 7) > 0.25 ? 1 : 0.4));
			else if (k > 0.5 + n) c.copy(rock);
			else if (k > 0.42 + n) c.copy(scrub);
			else c.copy(rnd(Math.floor(x * 0.7) * 7 + Math.floor(z * 0.7) * 3) > 0.5 ? forest : forest2);
			for (let j = 0; j < 3; j++) col.setXYZ(i + j, c.r, c.g, c.b);
		}
		col.needsUpdate = true;
	}, [geom, snow]);
	return (
		<group>
			<mesh geometry={geom} receiveShadow castShadow>
				<meshToonMaterial vertexColors gradientMap={toonRamp()} />
			</mesh>
			{building ? <T shape={{kind: 'box', w: 0.6, h: 0.4, d: 0.5}} color="#7A5A3A" position={[0, mtnH(0, 0) + 0.2, 0]} /> : null}
		</group>
	);
};

// ---------------------------------------------------------------- the summit (1 unit = 1 m)

/** The rocky summit: a mound of grey boulders under snow and rime. */
export const Summit: React.FC<{rime?: number; snow?: number}> = ({rime = 1, snow = 0.6}) => {
	const rocks: Copy[] = [];
	const caps: Copy[] = [];
	for (let i = 0; i < 260; i++) {
		const a = rnd(i * 1.7) * Math.PI * 2;
		const r = 4 + Math.sqrt(rnd(i * 2.3)) * 46;
		const x = Math.cos(a) * r;
		const z = Math.sin(a) * r;
		const s = 0.5 + rnd(i * 3.1) * 1.4;
		const y = -r * 0.12;
		rocks.push({p: [x, y + s * 0.3, z], s: [s * 1.3, s * 0.8, s], r: [rnd(i) * 3, rnd(i * 5) * 3, 0]});
		if (rnd(i * 7.3) < snow) caps.push({p: [x, y + s * 0.75, z], s: [s * 1.1, s * 0.25, s * 0.85], r: [0, rnd(i * 5) * 3, 0]});
	}
	return (
		<group>
			{/* the mound */}
			<mesh position={[0, -3.6, 0]} receiveShadow>
				<cylinderGeometry args={[4, 60, 7.2, 48]} />
				<meshToonMaterial color={snow > 0.4 ? '#DCE2EC' : '#8A8C94'} gradientMap={toonRamp()} />
			</mesh>
			<mesh position={[0, -40, 0]} receiveShadow>
				<cylinderGeometry args={[46, 160, 70, 48]} />
				<meshToonMaterial color="#7A7C86" gradientMap={toonRamp()} />
			</mesh>
			<Many kind="sumrocks" geom={() => new THREE.IcosahedronGeometry(1, 0)} items={rocks} color="#80828C" outline={0.02} />
			{caps.length ? <Many kind="sumcaps" geom={() => new THREE.IcosahedronGeometry(1, 0)} items={caps} color="#F2F6FF" outline={0.015} /> : null}
			{rime > 0 ? <RimeField k={rime} /> : null}
		</group>
	);
};

/** Rime feathers on the rocks around the building, all pointing into the wind (+x). */
export const RimeField: React.FC<{k: number; seed?: number; n?: number; r0?: number; r1?: number}> = ({k, seed = 1, n = 160, r0 = 5, r1 = 30}) => {
	const items: Copy[] = [];
	for (let i = 0; i < n; i++) {
		const a = rnd(i * 2.1 + seed) * Math.PI * 2;
		const r = r0 + rnd(i * 3.7 + seed) * (r1 - r0);
		const len = (0.4 + rnd(i * 5.3) * 0.8) * k;
		items.push({p: [Math.cos(a) * r + len * 0.5, 0.3 - r * 0.1 + rnd(i * 6.1) * 0.6, Math.sin(a) * r], s: [0.12 + 0.1 * k, len, 0.12 + 0.1 * k], r: [0, 0, -Math.PI / 2]});
	}
	return <Many kind={`rimefield${seed}`} geom={() => new THREE.ConeGeometry(1, 1, 5)} items={items} color="#F4FAFF" outline={0.012} />;
};

/** Rime feathers along a line from a to b (on a post, a roof edge, a chain), length `k` metres, pointing +x. */
export const RimeLine: React.FC<{a: V3; b: V3; k: number; n?: number; seed?: number}> = ({a, b, k, n = 24, seed = 3}) => {
	if (k <= 0.01) return null;
	const items: Copy[] = [];
	for (let i = 0; i < n; i++) {
		const t = (i + rnd(i * 1.3 + seed) * 0.6) / n;
		const len = k * (0.6 + rnd(i * 2.9 + seed) * 0.6);
		items.push({p: [a[0] + (b[0] - a[0]) * t + len * 0.5, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + (rnd(i * 4.1) - 0.5) * 0.1], s: [0.05 + k * 0.08, len, 0.05 + k * 0.08], r: [0, 0, -Math.PI / 2]});
	}
	return <Many kind={`rimeline${seed}`} geom={() => new THREE.ConeGeometry(1, 1, 5)} items={items} color="#F4FAFF" outline={0.01} />;
};

/** A chain of links from a to b, sagging a little. */
const Chain: React.FC<{pts: V3[]; tight?: number; seed?: number}> = ({pts, tight = 0, seed = 1}) => {
	const items: Copy[] = [];
	for (let p = 0; p < pts.length - 1; p++) {
		const a = pts[p];
		const b = pts[p + 1];
		const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
		const n = Math.max(2, Math.round(d / 0.16));
		const dir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
		for (let i = 0; i < n; i++) {
			const t = i / n;
			const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
			const e = new THREE.Euler().setFromQuaternion(q);
			items.push({p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + tight * 0.02 * Math.sin(i), a[2] + (b[2] - a[2]) * t], s: 0.07, r: [e.x + (i % 2) * Math.PI / 2, e.y, e.z]});
		}
	}
	return <Many kind={`chain${seed}`} geom={() => new THREE.TorusGeometry(1, 0.32, 6, 10).scale(1.4, 1, 1)} items={items} color="#4A4A52" outline={0.01} />;
};

/** The building's size: a small wooden office, 6 m wide (x), 4.4 m deep (z), walls 2.8 m. Door on the south (+z) side. */
export const HOUSE = {w: 6, d: 4.4, h: 2.8, roof: 1.3};

/** The little wooden building chained to the summit, with the heated anemometer on a post above the roof. */
export const StageOffice: React.FC<{frame: number; rime?: number; shake?: number; door?: number; ice?: number; glow?: number; smoke?: boolean; lit?: boolean; cut?: boolean}> = ({frame, rime = 0, shake = 0, door = 0, ice = 0, glow = 1, smoke = true, lit = true, cut = false}) => {
	const {w, d, h, roof} = HOUSE;
	const wob = shake * (Math.sin(frame * 1.7) * 0.6 + Math.sin(frame * 2.9) * 0.4);
	const roofA = Math.atan2(roof, d / 2);
	const slope = Math.hypot(roof, d / 2);
	const chainsX = [-2.1, 0, 2.1];
	const tight = shake;
	return (
		<group>
			<group rotation={[wob * 0.006, 0, wob * 0.008]}>
				{/* walls: weathered boards */}
				<T shape={{kind: 'box', w, h, d}} color="#8A6440" position={[0, h / 2, 0]} outline={0.03} />
				{Array.from({length: 9}, (_, i) => (
					<T key={i} shape={{kind: 'box', w: w + 0.02, h: 0.03, d: d + 0.02}} color="#6A4A2E" position={[0, 0.3 + i * 0.3, 0]} />
				))}
				{/* gable roof (ridge along x), tar paper */}
				<group position={[0, h, 0]}>
					<T shape={{kind: 'box', w: w + 0.5, h: 0.14, d: slope + 0.3}} color="#3A3436" position={[0, roof / 2, d / 4]} rotation={[roofA, 0, 0]} outline={0.03} />
					<T shape={{kind: 'box', w: w + 0.5, h: 0.14, d: slope + 0.3}} color="#3A3436" position={[0, roof / 2, -d / 4]} rotation={[-roofA, 0, 0]} outline={0.03} />
					{/* gable ends */}
					{[-1, 1].map((s) => (
						<mesh key={s} position={[(s * w) / 2, 0, 0]} rotation={[0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
							<shapeGeometry args={[new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, roof)])]} />
							<meshToonMaterial color="#7A5636" gradientMap={toonRamp()} side={THREE.DoubleSide} />
						</mesh>
					))}
					{/* chimney */}
					<T shape={{kind: 'box', w: 0.4, h: 1.1, d: 0.4}} color="#7A3A2A" position={[-1.8, roof * 0.6, -0.6]} outline={0.02} />
				</group>
				{/* windows: frosted white, warm inside */}
				{[
					[-1.6, 1.6, d / 2 + 0.02, 0],
					[1.7, 1.6, d / 2 + 0.02, 0],
					[w / 2 + 0.02, 1.6, 0, Math.PI / 2],
					[-w / 2 - 0.02, 1.6, 0.6, -Math.PI / 2],
				].map(([x, y, z, ry], i) => (
					<group key={i} position={[x, y, z]} rotation={[0, ry, 0]}>
						<T shape={{kind: 'box', w: 0.9, h: 0.8, d: 0.05}} color="#5A3E26" />
						<T shape={{kind: 'box', w: 0.74, h: 0.64, d: 0.06}} color={lit ? '#FFD8A0' : '#CFE0EE'} emissive={lit ? '#FFB060' : undefined} emissiveIntensity={lit ? 0.35 : 0} />
						{rime > 0.2 ? <T shape={{kind: 'box', w: 0.74, h: 0.64 * Math.min(1, rime), d: 0.07}} color="#EEF6FF" position={[0, -0.32 + 0.32 * Math.min(1, rime), 0]} opacity={0.85} /> : null}
					</group>
				))}
				{/* the door (south side), swings open */}
				<group position={[0.2 - 0.45, 0, d / 2 + 0.03]} rotation={[0, -door * 1.6, 0]}>
					<T shape={{kind: 'box', w: 0.9, h: 1.95, d: 0.06}} color="#5A3A22" position={[0.45, 0.98, 0]} outline={0.02} />
				</group>
				{door > 0.1 ? <T shape={{kind: 'box', w: 0.86, h: 1.9, d: 0.02}} color="#FFC070" emissive="#FF9A40" emissiveIntensity={0.6} position={[0.2, 0.96, d / 2 + 0.005]} /> : null}
				{/* the ladder up the east end */}
				<group position={[w / 2 + 0.25, 0, -0.9]}>
					{[-0.25, 0.25].map((z) => (
						<T key={z} shape={{kind: 'box', w: 0.06, h: h + 0.9, d: 0.06}} color="#9A7A50" position={[0, (h + 0.9) / 2, z]} />
					))}
					{Array.from({length: 9}, (_, i) => (
						<T key={i} shape={{kind: 'box', w: 0.05, h: 0.05, d: 0.5}} color="#9A7A50" position={[0, 0.3 + i * 0.36, 0]} />
					))}
				</group>
				{/* the anemometer post on the roof ridge, east end */}
				<group position={[w / 2 - 0.8, h + roof, 0]}>
					<Anemometer frame={frame} spin={1} glow={glow} ice={ice} cut={cut} />
				</group>
				{/* rime on the roof edges and the walls facing the wind */}
				<RimeLine a={[w / 2, h + roof, 0]} b={[w / 2, h, d / 2]} k={rime * 0.9} n={18} seed={11} />
				<RimeLine a={[w / 2, h + roof, 0]} b={[w / 2, h, -d / 2]} k={rime * 0.9} n={18} seed={12} />
				<RimeLine a={[w / 2, h, d / 2]} b={[w / 2, 0.2, d / 2]} k={rime * 0.7} n={16} seed={13} />
				<RimeLine a={[w / 2, h, -d / 2]} b={[w / 2, 0.2, -d / 2]} k={rime * 0.7} n={16} seed={14} />
				<RimeLine a={[-w / 2, h + roof, 0]} b={[w / 2, h + roof, 0]} k={rime * 0.6} n={30} seed={15} />
			</group>
			{/* chains over the roof, bolted to the rocks on both sides */}
			{chainsX.map((x, i) => (
				<group key={x}>
					<Chain seed={i * 2 + 1} tight={tight} pts={[[x, 0.1, d / 2 + 1.4], [x, h + 0.08, d / 2 + 0.05], [x, h + roof + 0.12, 0], [x, h + 0.08, -d / 2 - 0.05], [x, 0.1, -d / 2 - 1.4]]} />
					<T shape={{kind: 'cyl', r: 0.12, h: 0.2}} color="#3A3A40" position={[x, 0.1, d / 2 + 1.4]} />
					<T shape={{kind: 'cyl', r: 0.12, h: 0.2}} color="#3A3A40" position={[x, 0.1, -d / 2 - 1.4]} />
					<RimeLine a={[x, h + roof + 0.12, 0]} b={[x, h + 0.08, d / 2]} k={rime * 0.35} n={8} seed={20 + i} />
				</group>
			))}
			{smoke ? <Smoke frame={frame} at={[-1.8 + 0, h + roof * 0.6 + 0.7, -0.6]} /> : null}
		</group>
	);
};

/** Chimney smoke, torn sideways by the wind (toward -x). */
const Smoke: React.FC<{frame: number; at: V3; wind?: number}> = ({frame, at, wind = 1}) => {
	const items: Copy[] = [];
	for (let i = 0; i < 12; i++) {
		const t = ((frame * 0.04 + i / 12) % 1);
		items.push({p: [at[0] - t * 8 * wind, at[1] + t * 1.5, at[2] + Math.sin(i + frame * 0.1) * 0.2], s: 0.25 + t * 0.6});
	}
	return <Many kind="smoke14" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={items} color="#C8CCD8" outline={0} opacity={0.75} />;
};

/** The heated anemometer: a short mast, a copper dish with six fins, heaters glowing inside. `ice` 0..1 packs the post in rime. */
export const Anemometer: React.FC<{frame: number; spin?: number; glow?: number; ice?: number; scale?: number; cut?: boolean}> = ({frame, spin = 1, glow = 1, ice = 0, scale = 1, cut = false}) => {
	const a = frame * 0.9 * spin * (1 - ice * 0.85);
	return (
		<group scale={scale}>
			<T shape={{kind: 'cyl', r: 0.06, h: 3.0}} color="#5A5A62" position={[0, 1.5, 0]} outline={0.015} />
			{/* the rotor: a copper pan with six shallow fins */}
			<group position={[0, 3.05, 0]} rotation={[0, a, 0]}>
				<T shape={{kind: 'cyl', r: 0.2, r2: 0.15, h: 0.1, seg: 28}} color="#C87A3A" outline={0.014} opacity={cut ? 0.35 : 1} />
				{Array.from({length: 6}, (_, i) => (
					<group key={i} rotation={[0, (i / 6) * Math.PI * 2, 0]}>
						<T shape={{kind: 'box', w: 0.2, h: 0.09, d: 0.025}} color="#D88A4A" position={[0.16, 0.02, 0]} rotation={[0.5, 0, 0]} outline={0.008} />
					</group>
				))}
				{glow > 0 ? <Glow shape={{kind: 'sphere', r: cut ? 0.2 : 0.12}} color="#FF8A30" position={[0, 0.03, 0]} opacity={0.7 * glow} /> : null}
			</group>
			{/* the counter box under the rotor */}
			<T shape={{kind: 'box', w: 0.22, h: 0.24, d: 0.22}} color="#6A6A72" position={[0, 2.88, 0]} outline={0.012} opacity={cut ? 0.35 : 1} />
			{/* rime packed on the post */}
			{ice > 0.02 ? (
				<group>
					{Array.from({length: 14}, (_, i) => (
						<T key={i} shape={{kind: 'cone', r: 0.06 + ice * 0.09, h: 0.2 + ice * 0.6}} color="#F4FAFF" position={[0.12 + ice * 0.3, 1.6 + (i / 14) * 1.3, (rnd(i * 2.7) - 0.5) * 0.12]} rotation={[0, 0, -Math.PI / 2]} outline={0.008} />
					))}
					<T shape={{kind: 'box', w: 0.14 + ice * 0.3, h: 1.4, d: 0.12 + ice * 0.16, round: 0.04}} color="#E8F2FF" position={[0.04 + ice * 0.1, 2.3, 0]} outline={0.01} />
				</group>
			) : null}
			{cut ? (
				<group position={[0, 2.92, 0]}>
					{[0, 1, 2, 3].map((i) => (
						<T key={i} shape={{kind: 'torus', r: 0.08 + (i % 2) * 0.03, tube: 0.012}} color="#FF8A30" emissive="#FF5A10" emissiveIntensity={1.6 + Math.sin(frame * 0.3 + i) * 0.3} position={[0, -0.06 + i * 0.045, 0]} rotation={[Math.PI / 2, 0, 0]} />
					))}
				</group>
			) : null}
		</group>
	);
};

/** Wind made visible: thin streaks flying toward -x, plus blowing snow. `speed` 0..1. */
export const WindStreaks: React.FC<{frame: number; speed?: number; n?: number; box?: [number, number, number]; at?: V3; snow?: number; color?: string}> = ({frame, speed = 1, n = 140, box = [40, 10, 30], at = [0, 3, 0], snow = 1, color = '#F4F8FF'}) => {
	const streaks: Copy[] = [];
	const flakes: Copy[] = [];
	const [bx, by, bz] = box;
	for (let i = 0; i < n; i++) {
		const u = (rnd(i * 1.3) + frame * (0.02 + 0.05 * speed) * (0.7 + rnd(i * 2.1) * 0.6)) % 1;
		const x = at[0] + bx / 2 - u * bx;
		const y = at[1] + (rnd(i * 3.7) - 0.5) * by + Math.sin(frame * 0.2 + i) * 0.15;
		const z = at[2] + (rnd(i * 5.1) - 0.5) * bz;
		streaks.push({p: [x, y, z], s: [1.2 + speed * 3 * rnd(i * 7.1), 0.03, 0.03]});
	}
	for (let i = 0; i < n * 1.6 * snow; i++) {
		const u = (rnd(i * 2.3) + frame * (0.015 + 0.035 * speed) * (0.7 + rnd(i * 3.1) * 0.6)) % 1;
		flakes.push({p: [at[0] + bx / 2 - u * bx, at[1] + (rnd(i * 4.3) - 0.5) * by - u * 1.5, at[2] + (rnd(i * 6.7) - 0.5) * bz], s: [0.05 + speed * 0.2, 0.04, 0.04]});
	}
	return (
		<group>
			<Many kind="windstreak" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={streaks} color={color} outline={0} glow opacity={0.55} shadow={false} />
			{flakes.length ? <Many kind="windflake" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={flakes} color="#FFFFFF" outline={0} glow shadow={false} /> : null}
		</group>
	);
};

// ---------------------------------------------------------------- inside the building

/** A cat: `s` scales it (1 = grown cat, 0.45 = kitten). Faces +z. */
export const Cat: React.FC<{at: V3; color?: string; s?: number; turn?: number; sleep?: boolean; frame?: number}> = ({at, color = '#8A8A92', s = 1, turn = 0, sleep = false, frame = 0}) => {
	const breathe = 1 + Math.sin(frame * 0.12 + at[0] * 9) * 0.03;
	return (
		<group position={at} rotation={[0, turn, 0]} scale={s}>
			<T shape={{kind: 'capsule', r: 0.09, len: 0.16}} color={color} position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, breathe]} outline={0.008} />
			<group position={[0, sleep ? 0.11 : 0.2, 0.15]}>
				<T shape={{kind: 'sphere', r: 0.08}} color={color} outline={0.008} />
				<T shape={{kind: 'cone', r: 0.03, h: 0.06}} color={color} position={[-0.045, 0.07, 0]} outline={0.005} />
				<T shape={{kind: 'cone', r: 0.03, h: 0.06}} color={color} position={[0.045, 0.07, 0]} outline={0.005} />
				{sleep ? (
					<>
						<T shape={{kind: 'box', w: 0.025, h: 0.005, d: 0.005}} color="#1A1414" position={[-0.03, 0.01, 0.078]} />
						<T shape={{kind: 'box', w: 0.025, h: 0.005, d: 0.005}} color="#1A1414" position={[0.03, 0.01, 0.078]} />
					</>
				) : (
					<>
						<T shape={{kind: 'sphere', r: 0.014}} color="#1A1414" position={[-0.03, 0.01, 0.07]} />
						<T shape={{kind: 'sphere', r: 0.014}} color="#1A1414" position={[0.03, 0.01, 0.07]} />
					</>
				)}
				<T shape={{kind: 'sphere', r: 0.01}} color="#E88A9A" position={[0, -0.015, 0.08]} />
			</group>
			<T shape={{kind: 'capsule', r: 0.02, len: 0.18}} color={color} position={[0, 0.12, -0.18]} rotation={[0.9 + Math.sin(frame * 0.1) * 0.2, 0, 0]} outline={0.005} />
		</group>
	);
};

/** The mother cat and five kittens asleep in a box. */
export const KittenBox: React.FC<{at: V3; frame: number}> = ({at, frame}) => (
	<group position={at}>
		<T shape={{kind: 'box', w: 0.6, h: 0.18, d: 0.45}} color="#B88A5A" position={[0, 0.09, 0]} outline={0.01} />
		<T shape={{kind: 'box', w: 0.54, h: 0.02, d: 0.39}} color="#D8C8B0" position={[0, 0.17, 0]} />
		<Cat at={[-0.12, 0.17, -0.02]} color="#4A4A52" s={0.9} turn={1.2} sleep frame={frame} />
		{[
			['#E8A060', 0.08, 0.06, 0.4],
			['#4A4A52', 0.16, -0.05, -0.6],
			['#F4F0E8', 0.04, -0.1, 2.2],
			['#8A8A92', 0.2, 0.1, 1.0],
			['#E8A060', -0.02, 0.12, -1.6],
		].map(([c, x, z, r], i) => (
			<Cat key={i} at={[x as number, 0.17, z as number]} color={c as string} s={0.42} turn={r as number} sleep frame={frame + i * 10} />
		))}
	</group>
);

/** The wind dial on the wall: a round face, a needle at `mph`, and a light that flashes on each click. */
export const WindDial: React.FC<{frame: number; mph: number; click?: boolean; at?: V3; ry?: number; s?: number}> = ({frame, mph, click = false, at = [0, 0, 0], ry = 0, s = 1}) => {
	const a = Math.PI * 0.75 - (Math.min(mph, 250) / 250) * Math.PI * 1.5;
	return (
		<group position={at} rotation={[0, ry, 0]} scale={s}>
			<T shape={{kind: 'box', w: 0.5, h: 0.62, d: 0.1}} color="#3A2A1E" outline={0.01} />
			<T shape={{kind: 'cyl', r: 0.2, h: 0.03, seg: 32}} color="#F4ECD8" position={[0, 0.06, 0.06]} rotation={[Math.PI / 2, 0, 0]} />
			{Array.from({length: 11}, (_, i) => {
				const t = Math.PI * 0.75 - (i / 10) * Math.PI * 1.5;
				return <T key={i} shape={{kind: 'box', w: 0.006, h: 0.03, d: 0.005}} color="#3A2A1E" position={[Math.cos(t) * 0.17, 0.06 + Math.sin(t) * 0.17, 0.08]} rotation={[0, 0, t - Math.PI / 2]} />;
			})}
			<group position={[0, 0.06, 0.085]} rotation={[0, 0, a - Math.PI / 2]}>
				<T shape={{kind: 'box', w: 0.012, h: 0.17, d: 0.005}} color="#C8342A" position={[0, 0.08, 0]} />
			</group>
			<T shape={{kind: 'sphere', r: 0.035}} color={click ? '#FFE070' : '#6A5A3A'} emissive={click ? '#FFD040' : undefined} emissiveIntensity={click ? 1.5 : 0} position={[0, -0.22, 0.06]} />
		</group>
	);
};

/** The room inside: 5.6 x 4 m. The door is on +z, the east window on +x. `bulge` makes the walls breathe. */
export const Room: React.FC<{frame: number; bulge?: number; lamp?: number; mph?: number; click?: boolean; rime?: number; night?: boolean}> = ({frame, bulge = 0, lamp = 0, mph = 0, click = false, rime = 1, night = false}) => {
	const b = bulge * Math.max(0, Math.sin(frame * 0.9) * 0.6 + Math.sin(frame * 1.7) * 0.4);
	const W = 5.6;
	const D = 4;
	const H = 2.6;
	const swing = lamp * Math.sin(frame * 0.2) * 0.35;
	return (
		<group>
			{/* floor */}
			<T shape={{kind: 'box', w: W, h: 0.1, d: D}} color="#7A5A3A" position={[0, -0.05, 0]} />
			{Array.from({length: 10}, (_, i) => (
				<T key={i} shape={{kind: 'box', w: 0.02, h: 0.11, d: D}} color="#5A3E26" position={[-W / 2 + 0.3 + i * 0.55, -0.05, 0]} />
			))}
			{/* walls: back (-z), left (-x), right (+x, east, bulging) */}
			<group position={[0, H / 2, -D / 2]} scale={[1, 1, 1 + b * 2]}>
				<T shape={{kind: 'box', w: W, h: H, d: 0.12}} color="#A87A4E" />
			</group>
			<T shape={{kind: 'box', w: 0.12, h: H, d: D}} color="#9A6E44" position={[-W / 2, H / 2, 0]} />
			<group position={[W / 2 - b * 0.08, H / 2, 0]}>
				<T shape={{kind: 'box', w: 0.12, h: H, d: D}} color="#9A6E44" />
			</group>
			{Array.from({length: 8}, (_, i) => (
				<T key={i} shape={{kind: 'box', w: W, h: 0.02, d: 0.14}} color="#7A5636" position={[0, 0.3 + i * 0.3, -D / 2 + 0.01]} />
			))}
			{/* ceiling beams */}
			{[-1.6, 0, 1.6].map((x) => (
				<T key={x} shape={{kind: 'box', w: 0.14, h: 0.16, d: D}} color="#6A4A2E" position={[x, H - 0.08, 0]} />
			))}
			{/* the east window, white with rime; snow streaks past outside */}
			<group position={[W / 2 - 0.07 - b * 0.08, 1.55, -0.6]} rotation={[0, -Math.PI / 2, 0]}>
				<T shape={{kind: 'box', w: 1.0, h: 0.85, d: 0.06}} color="#5A3E26" />
				<T shape={{kind: 'box', w: 0.84, h: 0.7, d: 0.07}} color={night ? '#5A6A8A' : '#D8E6F2'} emissive={night ? undefined : '#C8DCF0'} emissiveIntensity={night ? 0 : 0.3} />
				{rime > 0 ? <T shape={{kind: 'box', w: 0.84, h: 0.7 * Math.min(1, rime), d: 0.08}} color="#F4FAFF" position={[0, -0.35 + 0.35 * Math.min(1, rime), 0]} opacity={0.8} /> : null}
				<T shape={{kind: 'box', w: 0.04, h: 0.7, d: 0.09}} color="#5A3E26" />
				<T shape={{kind: 'box', w: 0.84, h: 0.04, d: 0.09}} color="#5A3E26" />
			</group>
			{/* the stove and its pipe */}
			<group position={[-2.0, 0, -1.3]}>
				<T shape={{kind: 'box', w: 0.7, h: 0.75, d: 0.6, round: 0.05}} color="#2A2A30" position={[0, 0.42, 0]} outline={0.015} />
				<T shape={{kind: 'box', w: 0.32, h: 0.22, d: 0.02}} color="#FF8A30" emissive="#FF6A10" emissiveIntensity={1.2 + Math.sin(frame * 0.5) * 0.3} position={[0, 0.36, 0.31]} />
				<T shape={{kind: 'cyl', r: 0.09, h: 1.8}} color="#2A2A30" position={[0, 1.7, -0.1]} />
				<Glow shape={{kind: 'sphere', r: 0.5}} color="#FF9A40" position={[0, 0.4, 0.5]} opacity={0.25} />
			</group>
			{/* the desk, logbook and radio */}
			<group position={[1.3, 0, -1.55]}>
				<T shape={{kind: 'box', w: 1.8, h: 0.06, d: 0.75}} color="#8A6038" position={[0, 0.76, 0]} outline={0.012} />
				{[-0.8, 0.8].map((x) => (
					<T key={x} shape={{kind: 'box', w: 0.06, h: 0.76, d: 0.7}} color="#6A4A2E" position={[x, 0.38, 0]} />
				))}
				<T shape={{kind: 'box', w: 0.5, h: 0.03, d: 0.36}} color="#E8DCC0" position={[-0.35, 0.8, 0.12]} />
				<T shape={{kind: 'box', w: 0.02, h: 0.031, d: 0.36}} color="#8A2A22" position={[-0.35, 0.805, 0.12]} />
				{/* the radio set */}
				<T shape={{kind: 'box', w: 0.6, h: 0.42, d: 0.36}} color="#3A3A3E" position={[0.5, 1.0, -0.12]} outline={0.01} />
				{[0.36, 0.5, 0.64].map((x) => (
					<T key={x} shape={{kind: 'cyl', r: 0.035, h: 0.03}} color="#C8B890" position={[x, 0.96, 0.07]} rotation={[Math.PI / 2, 0, 0]} />
				))}
				<T shape={{kind: 'sphere', r: 0.025}} color="#70FF90" emissive="#40FF70" emissiveIntensity={1.4} position={[0.5, 1.13, 0.07]} />
				{/* the clicker box that counts the wind */}
				<T shape={{kind: 'box', w: 0.26, h: 0.18, d: 0.2}} color="#5A4A3A" position={[0.0, 0.88, -0.1]} outline={0.01} />
				<T shape={{kind: 'sphere', r: 0.03}} color={click ? '#FFE070' : '#6A5A3A'} emissive={click ? '#FFD040' : undefined} emissiveIntensity={click ? 1.6 : 0} position={[0.0, 0.92, 0.01]} />
			</group>
			<WindDial frame={frame} mph={mph} click={click} at={[0.4, 1.75, -D / 2 + 0.1]} />
			{/* a bunk on the west wall */}
			<group position={[-2.35, 0, 0.9]}>
				<T shape={{kind: 'box', w: 0.8, h: 0.1, d: 1.9}} color="#6A4A2E" position={[0, 0.5, 0]} />
				<T shape={{kind: 'box', w: 0.74, h: 0.14, d: 1.84}} color="#4A6A8A" position={[0, 0.62, 0]} />
				<T shape={{kind: 'box', w: 0.8, h: 0.1, d: 1.9}} color="#6A4A2E" position={[0, 1.6, 0]} />
				<T shape={{kind: 'box', w: 0.74, h: 0.14, d: 1.84}} color="#8A3A3A" position={[0, 1.72, 0]} />
			</group>
			{/* the oil lamp, hanging from a beam */}
			<group position={[0, H - 0.16, 0.2]} rotation={[0, 0, swing]}>
				<T shape={{kind: 'cyl', r: 0.008, h: 0.5}} color="#2A2A2A" position={[0, -0.25, 0]} />
				<T shape={{kind: 'cyl', r: 0.08, r2: 0.06, h: 0.2}} color="#E8D8A0" position={[0, -0.6, 0]} emissive="#FFC060" emissiveIntensity={0.8} />
				<Glow shape={{kind: 'sphere', r: 0.35}} color="#FFC870" position={[0, -0.6, 0]} opacity={0.3} />
			</group>
			{/* coats on pegs, snowshoes */}
			<T shape={{kind: 'box', w: 0.5, h: 0.8, d: 0.1}} color="#4A5A3A" position={[-1.0, 1.6, -D / 2 + 0.12]} />
			<T shape={{kind: 'box', w: 0.5, h: 0.8, d: 0.1}} color="#6A3A2A" position={[-0.4, 1.6, -D / 2 + 0.12]} />
			<KittenBox at={[-1.25, 0, -1.4]} frame={frame} />
		</group>
	);
};
