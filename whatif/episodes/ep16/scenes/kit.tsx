import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {staticFile} from 'remotion';
import * as THREE from 'three';
import {YOU, type Look} from '../../../characters/Hero';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import type {Angle3} from '../../../three/shot3';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T, toonRamp} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';

// Shared pieces for Episode 16 (Dimorphos, the asteroid DART hit on purpose):
// you in a spacesuit; the two asteroids, built from one lumpy-rock recipe so
// a boulder, a moonlet and Didymos all match; the crater; boulders; stars and
// the Sun; DART, the little camera satellite, Hera, your lander and the two
// CubeSats; Mars, Deimos and Earth; the ejecta, the dust tail and a tether.
//
// Scale: 1 unit = 1 m. Surface shots put the landing site at the origin with
// +y straight up; space shots put Didymos at the origin.

export type V3 = [number, number, number];

export const PLATE = 'Oswald';
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});

export const rnd = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const norm = (v: V3): V3 => {
	const l = Math.hypot(v[0], v[1], v[2]) || 1;
	return [v[0] / l, v[1] / l, v[2] / l];
};
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

/** Any camera here: lookFrom with a far plane that reaches the stars. */
export const look = (from: V3, to: V3, fov = 40, extra: Partial<Angle3> = {}): Angle3 => lookFrom(from, to, fov, {near: 0.1, far: 60000, ...extra});

// ---------------------------------------------------------------- you

/** You, in a white spacesuit with orange trim. */
export const SUIT: Look = {...YOU, hoodie: '#F2F4F8', hoodieLight: '#FFFFFF', hoodieDark: '#C4CAD6', legs: '#E6EAF0', legsLight: '#F6F8FA', shoe: '#5A5E6A', sole: '#2A2A34'};
export const TRIM = '#FF8A2A';
export const You: React.FC<Partial<React.ComponentProps<typeof Hero3D>>> = (p) => <Hero3D who={SUIT} space={TRIM} {...p} />;

// ---------------------------------------------------------------- light and sky

/** Where the Sun is (a direction). */
export const SUN: V3 = norm([1, 0.42, 0.55]);

/** Hard space light: one bright Sun, almost no fill, a faint blue rim. */
export const SPACE = (at: V3 = [0, 0, 0], size = 20, extra: Partial<Light3> = {}): Light3 => ({
	sky: '#8A90B0',
	ground: '#1A1626',
	ambient: 0.55,
	sun: {from: [SUN[0] * size * 3, SUN[1] * size * 3, SUN[2] * size * 3], color: '#FFF6E6', intensity: 3.0},
	rim: {from: [-SUN[0] * 50, 20, -SUN[2] * 50], color: '#7A96FF', intensity: 0.55},
	shadow: {size, far: size * 7, at},
	...extra,
});
export const BG = {
	space: '#04030A',
	studio: '#120C2E',
	earth: 'linear-gradient(#2A6AC8 0%, #9CC8F0 70%, #DDEBF6 100%)',
};

/** Stars on a huge sphere round `c`, and the Sun with its glare. */
export const Stars: React.FC<{c?: V3; n?: number; sun?: boolean; dim?: number}> = ({c = [0, 0, 0], n = 900, sun = true, dim = 1}) => {
	const items = useMemo(() => {
		const out: Copy[] = [];
		const cols = ['#FFFFFF', '#FFF2D8', '#D8E4FF', '#FFE0C8'];
		for (let i = 0; i < n; i++) {
			const u = rnd(i * 1.31) * 2 - 1;
			const a = rnd(i * 2.77) * Math.PI * 2;
			const r = Math.sqrt(1 - u * u);
			const R = 20000;
			const big = rnd(i * 5.1);
			out.push({p: [c[0] + Math.cos(a) * r * R, c[1] + u * R, c[2] + Math.sin(a) * r * R], s: 14 + big * big * big * 46, c: cols[i % 4]});
		}
		return out;
	}, [c[0], c[1], c[2], n]);
	const S: V3 = [c[0] + SUN[0] * 18000, c[1] + SUN[1] * 18000, c[2] + SUN[2] * 18000];
	return (
		<group>
			<Many kind={`stars${n}`} geom={() => new THREE.SphereGeometry(1, 6, 4)} items={items} color="#FFFFFF" outline={0} glow opacity={dim} shadow={false} />
			{sun ? (
				<group position={S}>
					<Glow shape={{kind: 'sphere', r: 160, seg: 24}} color="#FFFDF4" />
					<Glow shape={{kind: 'sphere', r: 420, seg: 24}} color="#FFF0C8" opacity={0.25} />
					<Glow shape={{kind: 'sphere', r: 900, seg: 24}} color="#FFE8B0" opacity={0.08} />
				</group>
			) : null}
		</group>
	);
};

// ---------------------------------------------------------------- rocks

/** One lumpy rock: half-sizes, a seed, how lumpy, and an optional crater. */
export type Rock = {axes: V3; seed: number; bump: number; crater?: {dir: V3; size: number; depth: number}; ridge?: number};

/** The rock's radius factor in unit direction d. */
export const rockR = (d: V3, k: Rock) => {
	const [x, y, z] = d;
	const s = k.seed;
	let r =
		1 +
		k.bump *
			(0.5 * Math.sin(2.1 * x + 1.3 * y + s) * Math.cos(1.7 * z - 0.8 * x + s * 0.7) +
				0.28 * Math.sin(4.3 * x - 3.1 * z + s * 1.9) * Math.cos(3.7 * y + s) +
				0.14 * Math.sin(9.1 * y + 7.3 * z + s * 2.3) * Math.cos(8.3 * x - s) +
				0.06 * Math.sin(17.3 * x + 15.1 * y - 13.7 * z + s));
	if (k.ridge) r += k.ridge * Math.exp(-(y * y) / 0.05);
	if (k.crater) {
		const c = k.crater;
		const a = Math.acos(clamp(x * c.dir[0] + y * c.dir[1] + z * c.dir[2], -1, 1));
		const t = a / c.size;
		if (t < 1) r -= c.depth * (1 - t * t);
		else if (t < 1.4) r += c.depth * 0.3 * Math.sin(((t - 1) / 0.4) * Math.PI);
	}
	return r;
};
/** The surface point in unit direction d (before the rock is moved or turned). */
export const rockPoint = (d: V3, k: Rock): V3 => {
	const r = rockR(d, k);
	return [d[0] * r * k.axes[0], d[1] * r * k.axes[1], d[2] * r * k.axes[2]];
};
/** The height of the rock's top surface above (x, z). */
export const rockTop = (x: number, z: number, k: Rock) => {
	let r = 1;
	let d: V3 = [0, 1, 0];
	for (let i = 0; i < 5; i++) {
		const u = x / (k.axes[0] * r);
		const w = z / (k.axes[2] * r);
		d = [u, Math.sqrt(Math.max(0.0001, 1 - u * u - w * w)), w];
		r = rockR(d, k);
	}
	return d[1] * r * k.axes[1];
};

const rockGeomCache = new Map<string, THREE.BufferGeometry>();
/** The rock's mesh: a fine icosphere pushed out to the rock's shape, flat-shaded, with patchy colour. */
export const rockGeom = (k: Rock, detail: number, base: string, key: string) => {
	const hit = rockGeomCache.get(key);
	if (hit) return hit;
	const g0 = new THREE.IcosahedronGeometry(1, detail);
	const p = g0.attributes.position as THREE.BufferAttribute;
	for (let i = 0; i < p.count; i++) {
		const d = norm([p.getX(i), p.getY(i), p.getZ(i)]);
		const q = rockPoint(d, k);
		p.setXYZ(i, q[0], q[1], q[2]);
	}
	const g = g0.index ? g0.toNonIndexed() : g0;
	g.computeVertexNormals();
	const pos = g.attributes.position as THREE.BufferAttribute;
	const col = new Float32Array(pos.count * 3);
	const c0 = new THREE.Color(base);
	const c = new THREE.Color();
	for (let i = 0; i < pos.count; i += 3) {
		const x = pos.getX(i) / k.axes[0];
		const y = pos.getY(i) / k.axes[1];
		const z = pos.getZ(i) / k.axes[2];
		const n = 0.5 * Math.sin(5.3 * x + 2.1 * z + k.seed) * Math.cos(4.1 * y - k.seed) + 0.5 * rnd(Math.floor(x * 40) * 13 + Math.floor(y * 40) * 7 + Math.floor(z * 40));
		c.copy(c0).multiplyScalar(0.82 + n * 0.3);
		if (k.crater) {
			const d = norm([x, y, z]);
			const a = Math.acos(clamp(d[0] * k.crater.dir[0] + d[1] * k.crater.dir[1] + d[2] * k.crater.dir[2], -1, 1)) / k.crater.size;
			if (a < 1.6) c.multiplyScalar(a < 1 ? 0.78 + a * 0.12 : 1.12);
		}
		for (let j = 0; j < 3; j++) col.set([c.r, c.g, c.b], (i + j) * 3);
	}
	g.setAttribute('color', new THREE.BufferAttribute(col, 3));
	rockGeomCache.set(key, g);
	return g;
};

/** Lumpy boulder shapes (three of them, for variety). */
const boulderGeom = (seed: number) => () => {
	const g0 = new THREE.IcosahedronGeometry(1, 2);
	const p = g0.attributes.position as THREE.BufferAttribute;
	for (let i = 0; i < p.count; i++) {
		const d = norm([p.getX(i), p.getY(i), p.getZ(i)]);
		const r = 1 + 0.18 * Math.sin(3.1 * d[0] + 2.3 * d[1] + seed) * Math.cos(2.7 * d[2] - seed) + 0.08 * Math.sin(7 * d[1] + 5 * d[2] + seed * 2);
		const flat = d[1] < -0.3 ? 0.75 : 1;
		p.setXYZ(i, d[0] * r, d[1] * r * flat, d[2] * r);
	}
	const g = g0.toNonIndexed();
	g.computeVertexNormals();
	return g;
};
export const BOULDER_GEOMS = [boulderGeom(1), boulderGeom(2.7), boulderGeom(4.4)];

const ROCKC = ['#8E8880', '#7A746E', '#9C968C', '#6C6862', '#A49C90'];

/** Boulders spread over a rock's whole surface (far views). */
const surfaceBoulders = (k: Rock, n: number, smin: number, smax: number, seed: number, clear = 0) => {
	const out: Copy[][] = [[], [], []];
	for (let i = 0; i < n; i++) {
		const y = 1 - ((i + 0.5) / n) * 2;
		const a = i * 2.39996 + seed;
		const r = Math.sqrt(1 - y * y);
		const d = norm([Math.cos(a) * r + (rnd(i + seed) - 0.5) * 0.06, y, Math.sin(a) * r + (rnd(i * 3 + seed) - 0.5) * 0.06]);
		const u = rnd(i * 7.7 + seed);
		const s = Math.min(smax, smin / Math.pow(1 - u * 0.985, 0.55));
		const q = rockPoint(d, k);
		if (clear > 0 && Math.hypot(q[0], q[2]) < clear && q[1] > 0) continue;
		const pIn = add(q, norm(q), -s * 0.35);
		out[i % 3].push({p: pIn, s: [s * (0.8 + rnd(i * 1.9) * 0.5), s * (0.55 + rnd(i * 2.3) * 0.35), s * (0.8 + rnd(i * 2.9) * 0.5)], r: [rnd(i) * 6, rnd(i * 4.1) * 6, rnd(i * 5.3) * 6], c: ROCKC[i % 5]});
	}
	return out;
};

/** The rock itself (mesh + boulders), centred on its own middle. */
export const RockBody: React.FC<{k: Rock; detail?: number; base?: string; gkey: string; boulders?: number; bmin?: number; bmax?: number; outline?: number; recv?: boolean; clear?: number}> = ({k, detail = 48, base = '#8C867E', gkey, boulders = 0, bmin = 1, bmax = 7, outline = 0, recv = false, clear = 0}) => {
	const geom = useMemo(() => rockGeom(k, detail, base, gkey), [gkey]);
	const bs = useMemo(() => (boulders ? surfaceBoulders(k, boulders, bmin, bmax, k.seed, clear) : [[], [], []]), [gkey, boulders, clear]);
	const mat = useMemo(() => Object.assign(new THREE.MeshToonMaterial({vertexColors: true, gradientMap: toonRamp()}), {flatShading: true}), []);
	const line = useMemo(() => new THREE.MeshBasicMaterial({color: '#0A0614', side: THREE.BackSide}), []);
	const R = Math.max(...k.axes);
	return (
		<group>
			<mesh geometry={geom} material={mat} castShadow={recv} receiveShadow={recv} />
			{outline > 0 ? <mesh geometry={geom} material={line} scale={1 + outline / R} /> : null}
			{bs.map((items, j) => (items.length ? <Many key={j} kind={`${gkey}-b${j}-${items.length}-${clear}`} geom={BOULDER_GEOMS[j]} items={items} color="#FFFFFF" outline={0.06} /> : null))}
		</group>
	);
};

// Dimorphos before and after DART (half-sizes from 179 × 169 × 115 m and 192 × 148 × 118 m),
// and Didymos (about 780 m across, a spinning top with a ridge round its middle).
export const DIMO_PRE: Rock = {axes: [89, 58, 84], seed: 1.3, bump: 0.09};
export const CRATER_DIR: V3 = norm([0.62, 0.32, 0.72]);
export const DIMO_POST: Rock = {axes: [96, 59, 74], seed: 1.3, bump: 0.1, crater: {dir: CRATER_DIR, size: 0.5, depth: 0.22}};
export const DIDY: Rock = {axes: [392, 300, 392], seed: 4.1, bump: 0.05, ridge: 0.07};
export const DEIMOS: Rock = {axes: [7.5, 5.5, 6], seed: 7.7, bump: 0.16};

/** Dimorphos: `post` shows the crater and new shape. `spin` turns it (radians). */
export const Dimorphos: React.FC<{at?: V3; post?: boolean; spin?: V3; boulders?: number; outline?: number; recv?: boolean; clear?: number}> = ({at = [0, 0, 0], post = false, spin = [0, 0, 0], boulders = 520, outline = 0, recv = false, clear = 0}) => (
	<group position={at} rotation={spin}>
		<RockBody k={post ? DIMO_POST : DIMO_PRE} gkey={post ? 'dimo-post' : 'dimo-pre'} base={post ? '#8A847C' : '#8E887E'} boulders={boulders} bmin={0.9} bmax={7} outline={outline} recv={recv} clear={clear} />
	</group>
);
export const Didymos: React.FC<{at?: V3; spin?: number; boulders?: number}> = ({at = [0, 0, 0], spin = 0, boulders = 700}) => (
	<group position={at} rotation={[0.12, spin, 0.05]}>
		<RockBody k={DIDY} gkey="didy" base="#8A7E72" boulders={boulders} bmin={4} bmax={22} detail={56} />
	</group>
);

/** Where Dimorphos is on its orbit (radius 1190 m) at angle a, round Didymos at the origin. */
export const ORBIT = 1190;
export const orbitAt = (a: number, r = ORBIT): V3 => [Math.cos(a) * r, 0, -Math.sin(a) * r];

// ---------------------------------------------------------------- the surface, close up

/** The top of Dimorphos (after the impact), with the landing site at the origin. */
export const TOP = rockTop(0, 0, DIMO_POST);
export const groundY = (x: number, z: number) => rockTop(x, z, DIMO_POST) - TOP;
export const onRock = (x: number, z: number, up = 0): V3 => [x, groundY(x, z) + up, z];

/** The ground round the landing site: Dimorphos itself, plus pebbles and boulders close by. */
export const Surface: React.FC<{seed?: number; n?: number; area?: number; clear?: number; big?: Array<[number, number, number]>}> = ({seed = 1, n = 340, area = 34, clear = 2.2, big = []}) => {
	const items = useMemo(() => {
		const out: Copy[][] = [[], [], []];
		for (let i = 0; i < n; i++) {
			const a = rnd(i * 1.7 + seed) * Math.PI * 2;
			const rr = clear + Math.pow(rnd(i * 2.9 + seed), 0.8) * area;
			const x = Math.cos(a) * rr;
			const z = Math.sin(a) * rr;
			const u = rnd(i * 4.3 + seed);
			const s = Math.min(2.4, 0.08 / Math.pow(1 - u * 0.97, 0.75));
			out[i % 3].push({p: onRock(x, z, s * 0.25), s: [s * (0.8 + rnd(i) * 0.5), s * (0.5 + rnd(i * 3.1) * 0.35), s * (0.8 + rnd(i * 5.7) * 0.5)], r: [rnd(i * 1.1) * 0.6, rnd(i * 6.1) * 6, rnd(i * 7.3) * 0.6], c: ROCKC[i % 5]});
		}
		big.forEach(([x, z, s], j) => out[j % 3].push({p: onRock(x, z, s * 0.25), s: [s, s * 0.7, s * 0.9], r: [0.2, j * 1.7, 0.1], c: ROCKC[(j + 2) % 5]}));
		return out;
	}, [seed, n, area, clear, big.length]);
	return (
		<group>
			<group position={[0, -TOP, 0]}>
				<Dimorphos post boulders={520} recv clear={16} />
			</group>
			{items.map((it, j) => (
				<Many key={j} kind={`surf${seed}-${j}-${it.length}`} geom={BOULDER_GEOMS[j]} items={it} color="#FFFFFF" outline={0.025} />
			))}
		</group>
	);
};

/** Fine dust grains floating up slowly round a point (frames since they were kicked up). */
export const DustPuff: React.FC<{at: V3; t: number; n?: number; r?: number; seed?: number}> = ({at, t, n = 40, r = 1.4, seed = 1}) => {
	if (t < 0) return null;
	const items: Copy[] = [];
	for (let i = 0; i < n; i++) {
		const a = rnd(i * 1.3 + seed) * Math.PI * 2;
		const v = 0.3 + rnd(i * 2.1 + seed) * 0.7;
		const up = 0.2 + rnd(i * 3.7 + seed) * 0.8;
		const k = (t / 30) * v;
		items.push({p: [at[0] + Math.cos(a) * k * r, at[1] + up * k * r * 0.8, at[2] + Math.sin(a) * k * r], s: 0.025 + rnd(i * 5.3) * 0.035, c: '#C8C0B4'});
	}
	return <Many kind={`dust${seed}-${n}`} geom={() => new THREE.IcosahedronGeometry(1, 0)} items={items} color="#FFFFFF" outline={0} shadow={false} opacity={Math.max(0.15, 1 - t / 400)} />;
};

/** A rope through points, as a tube. */
export const Rope: React.FC<{pts: V3[]; r?: number; color?: string}> = ({pts, r = 0.025, color = TRIM}) => {
	const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), Math.max(8, pts.length * 8), r, 6, false), [JSON.stringify(pts), r]);
	return (
		<mesh geometry={g} castShadow>
			<meshToonMaterial color={color} gradientMap={toonRamp()} />
		</mesh>
	);
};
/** A sagging rope from a to b. */
export const tether = (a: V3, b: V3, sag = 0.3, wob = 0): V3[] =>
	Array.from({length: 9}, (_, i) => {
		const t = i / 8;
		const s = Math.sin(t * Math.PI);
		return [a[0] + (b[0] - a[0]) * t + s * wob, a[1] + (b[1] - a[1]) * t - s * sag, a[2] + (b[2] - a[2]) * t] as V3;
	});

// ---------------------------------------------------------------- spacecraft

const GOLD = '#D8A840';
const GOLD2 = '#B88A30';
const PANEL = '#1C2A70';
const PANEL2 = '#2A3C90';
const SILVER = '#C8CCD4';

/** A solar panel: a dark blue sheet with cell lines, `len` long along +x. */
const SolarWing: React.FC<{len: number; w: number; cells?: number; at?: V3; flip?: boolean}> = ({len, w, cells = 6, at = [0, 0, 0], flip = false}) => (
	<group position={at} scale={[flip ? -1 : 1, 1, 1]}>
		<T shape={{kind: 'box', w: 0.5, h: 0.06, d: 0.06}} color={SILVER} position={[0.25, 0, 0]} outline={0.01} />
		<T shape={{kind: 'box', w: len, h: 0.04, d: w}} color={PANEL} position={[0.5 + len / 2, 0, 0]} outline={0.02} />
		{Array.from({length: cells - 1}, (_, i) => (
			<T key={i} shape={{kind: 'box', w: 0.04, h: 0.05, d: w}} color={PANEL2} position={[0.5 + ((i + 1) * len) / cells, 0, 0]} outline={0} />
		))}
		<T shape={{kind: 'box', w: len, h: 0.05, d: 0.04}} color={PANEL2} position={[0.5 + len / 2, 0, 0]} outline={0} />
	</group>
);

/** DART: a 1.2 m box, a camera at the front (+z), a dish, two 8.5 m roll-out solar arrays. */
export const Dart: React.FC<{at?: V3; rot?: V3; s?: number; arrays?: number}> = ({at = [0, 0, 0], rot = [0, 0, 0], s = 1, arrays = 1}) => (
	<group position={at} rotation={rot} scale={s}>
		<T shape={{kind: 'box', w: 1.2, h: 1.3, d: 1.3, round: 0.04}} color={GOLD} outline={0.03} />
		<T shape={{kind: 'box', w: 1.22, h: 0.4, d: 1.32}} color={GOLD2} position={[0, -0.35, 0]} outline={0} />
		<T shape={{kind: 'cyl', r: 0.16, h: 0.6, seg: 20}} color="#2A2A34" position={[0, 0.2, 0.9]} rotation={[Math.PI / 2, 0, 0]} outline={0.015} />
		<Glow shape={{kind: 'cyl', r: 0.1, h: 0.02, seg: 20}} color="#5AA8FF" position={[0, 0.2, 1.21]} rotation={[Math.PI / 2, 0, 0]} />
		<group position={[0, 0.66, -0.2]}>
			<T shape={{kind: 'cyl', r: 0.06, h: 0.3}} color={SILVER} position={[0, 0.15, 0]} outline={0.01} />
			<T shape={{kind: 'cyl', r: 0.55, r2: 0.2, h: 0.12, seg: 32}} color="#F0F0F0" position={[0, 0.34, 0]} outline={0.015} />
		</group>
		{arrays > 0 ? (
			<>
				<group position={[0.6, 0, 0]} scale={[arrays, 1, 1]}>
					<SolarWing len={8.5} w={2.3} cells={8} />
				</group>
				<group position={[-0.6, 0, 0]} scale={[arrays, 1, 1]}>
					<SolarWing len={8.5} w={2.3} cells={8} flip />
				</group>
			</>
		) : null}
	</group>
);

/** LICIACube: a shoebox-sized satellite (6U) with two little solar wings. */
export const Licia: React.FC<{at?: V3; rot?: V3; s?: number}> = ({at = [0, 0, 0], rot = [0, 0, 0], s = 1}) => (
	<group position={at} rotation={rot} scale={s}>
		<T shape={{kind: 'box', w: 0.22, h: 0.12, d: 0.34}} color={SILVER} outline={0.008} />
		<T shape={{kind: 'cyl', r: 0.035, h: 0.04, seg: 16}} color="#1A1A22" position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]} outline={0.004} />
		<group position={[0.11, 0, 0]}>
			<SolarWing len={0.34} w={0.3} cells={2} at={[-0.48, 0, 0]} />
		</group>
		<group position={[-0.11, 0, 0]}>
			<SolarWing len={0.34} w={0.3} cells={2} at={[0.48, 0, 0]} flip />
		</group>
	</group>
);

/** Hera: a 1.6 m box in gold and silver, a big dish on top, two long solar wings. */
export const Hera: React.FC<{at?: V3; rot?: V3; s?: number; lander?: boolean; children?: React.ReactNode}> = ({at = [0, 0, 0], rot = [0, 0, 0], s = 1, lander = false, children}) => (
	<group position={at} rotation={rot} scale={s}>
		<T shape={{kind: 'box', w: 1.6, h: 1.7, d: 1.6, round: 0.05}} color={SILVER} outline={0.03} />
		<T shape={{kind: 'box', w: 1.62, h: 0.8, d: 1.62}} color={GOLD} position={[0, -0.3, 0]} outline={0} />
		<group position={[0, 0.85, 0]}>
			<T shape={{kind: 'cyl', r: 0.08, h: 0.25}} color={SILVER} position={[0, 0.12, 0]} outline={0.01} />
			<T shape={{kind: 'cyl', r: 0.56, r2: 0.2, h: 0.16, seg: 36}} color="#F4F4F4" position={[0, 0.32, 0]} outline={0.015} />
			<T shape={{kind: 'cyl', r: 0.05, h: 0.3}} color={SILVER} position={[0, 0.5, 0]} outline={0.008} />
		</group>
		<T shape={{kind: 'cyl', r: 0.14, h: 0.3, seg: 20}} color="#2A2A34" position={[0, 0.2, 0.9]} rotation={[Math.PI / 2, 0, 0]} outline={0.012} />
		<SolarWing len={4.6} w={1.3} cells={4} at={[0.8, 0, 0]} />
		<SolarWing len={4.6} w={1.3} cells={4} at={[-0.8, 0, 0]} flip />
		{lander ? (
			<group position={[0, -1.0, -1.7]} rotation={[0, Math.PI, 0]} scale={0.7}>
				{children}
			</group>
		) : null}
	</group>
);

/** A 6U CubeSat with deployable panels (Milani, Juventas). */
export const CubeSat: React.FC<{at?: V3; rot?: V3; s?: number; color?: string; radar?: boolean}> = ({at = [0, 0, 0], rot = [0, 0, 0], s = 1, color = SILVER, radar = false}) => (
	<group position={at} rotation={rot} scale={s}>
		<T shape={{kind: 'box', w: 0.22, h: 0.34, d: 0.12}} color={color} outline={0.008} />
		<T shape={{kind: 'box', w: 0.16, h: 0.12, d: 0.01}} color={GOLD} position={[0, 0.08, 0.062]} outline={0} />
		<T shape={{kind: 'cyl', r: 0.03, h: 0.03, seg: 12}} color="#1A1A22" position={[0, -0.08, 0.07]} rotation={[Math.PI / 2, 0, 0]} outline={0.004} />
		<Glow shape={{kind: 'sphere', r: 0.018, seg: 8}} color={radar ? '#FF9A3A' : '#5AE0FF'} position={[0.07, 0.15, 0.065]} />
		<SolarWing len={0.3} w={0.3} cells={2} at={[0.11, 0, 0]} />
		<SolarWing len={0.3} w={0.3} cells={2} at={[-0.11, 0, 0]} flip />
		{radar ? [-1, 1].map((x) => <T key={x} shape={{kind: 'box', w: 0.01, h: 0.012, d: 1.4}} color="#E8E0C8" position={[x * 0.08, 0.17, 0.7]} outline={0.002} />) : null}
	</group>
);

let domeMat: THREE.ShaderMaterial | null = null;
const glassDome = () =>
	(domeMat ??= new THREE.ShaderMaterial({
		transparent: true,
		depthWrite: false,
		side: THREE.DoubleSide,
		vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
		fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = 0.08 + smoothstep(0.5, 0.95, f) * 0.8; gl_FragColor = vec4(mix(vec3(0.75,0.88,1.0), vec3(0.04,0.03,0.08), smoothstep(0.86,0.98,f)), a); }',
	}));

/** Your lander: a white and orange pod on four legs, with a glass dome. Put people inside as children (the seat is at y 0.5). `burn` lights the thrusters. */
export const Lander: React.FC<{at?: V3; rot?: V3; burn?: number; legs?: number; children?: React.ReactNode}> = ({at = [0, 0, 0], rot = [0, 0, 0], burn = 0, legs = 1, children}) => (
	<group position={at} rotation={rot}>
		<T shape={{kind: 'cyl', r: 1.5, r2: 1.2, h: 0.55, seg: 8}} color="#F2F4F8" position={[0, 0.22, 0]} outline={0.025} />
		<T shape={{kind: 'cyl', r: 1.52, h: 0.12, seg: 8}} color={TRIM} position={[0, 0.44, 0]} outline={0.015} />
		<T shape={{kind: 'cyl', r: 1.1, h: 0.12, seg: 8}} color="#3A3E4A" position={[0, -0.1, 0]} outline={0.015} />
		{[0, 1, 2, 3].map((i) => {
			const a = (i * Math.PI) / 2 + Math.PI / 4;
			const ext = 0.4 + legs * 0.6;
			return (
				<group key={i} rotation={[0, a, 0]}>
					<T shape={{kind: 'cyl', r: 0.05, h: 1.3}} color={SILVER} position={[1.1 + ext * 0.35, -0.45, 0]} rotation={[0, 0, 0.6]} outline={0.01} />
					<T shape={{kind: 'cyl', r: 0.22, r2: 0.26, h: 0.06, seg: 16}} color="#5A5E6A" position={[1.35 + ext * 0.7, -0.98, 0]} outline={0.01} />
				</group>
			);
		})}
		{[0, 1, 2, 3].map((i) => {
			const a = (i * Math.PI) / 2;
			const p: V3 = [Math.cos(a) * 0.7, -0.25, Math.sin(a) * 0.7];
			return (
				<group key={`t${i}`} position={p}>
					<T shape={{kind: 'cyl', r: 0.08, r2: 0.13, h: 0.2, seg: 12}} color="#3A3E4A" outline={0.01} />
					{burn > 0 ? <Glow shape={{kind: 'cone', r: 0.12, h: 0.5 * burn}} color="#9FD8FF" position={[0, -0.12 - 0.25 * burn, 0]} rotation={[Math.PI, 0, 0]} opacity={0.8} /> : null}
				</group>
			);
		})}
		<T shape={{kind: 'box', w: 0.8, h: 0.24, d: 0.5}} color="#3A3E4A" position={[0, 0.6, -0.3]} outline={0.01} />
		{children}
		<mesh position={[0, 0.5, 0]} material={glassDome()} renderOrder={8}>
			<sphereGeometry args={[1.4, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
		</mesh>
		<mesh position={[-0.55, 1.5, 0.75]} rotation={[0, -0.5, -0.6]} scale={[1, 0.3, 0.2]} renderOrder={9}>
			<sphereGeometry args={[0.2, 16, 12]} />
			<meshBasicMaterial color="#ffffff" transparent opacity={0.6} toneMapped={false} depthWrite={false} />
		</mesh>
	</group>
);

// ---------------------------------------------------------------- planets

/** A planet sphere with patchy colour from `pick(x, y, z)`. */
const planetGeom = (key: string, pick: (x: number, y: number, z: number) => string, detail = 48) => {
	const hit = rockGeomCache.get(key);
	if (hit) return hit;
	const g = new THREE.IcosahedronGeometry(1, detail).toNonIndexed();
	g.computeVertexNormals();
	const pos = g.attributes.position as THREE.BufferAttribute;
	const col = new Float32Array(pos.count * 3);
	const c = new THREE.Color();
	for (let i = 0; i < pos.count; i += 3) {
		const x = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
		const y = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
		const z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
		c.set(pick(x, y, z));
		for (let j = 0; j < 3; j++) col.set([c.r, c.g, c.b], (i + j) * 3);
	}
	g.setAttribute('color', new THREE.BufferAttribute(col, 3));
	rockGeomCache.set(key, g);
	return g;
};
const land = (x: number, y: number, z: number, s: number) => Math.sin(2.3 * x + 1.1 * y + s) * Math.cos(1.9 * z - 0.7 * y + s) + 0.5 * Math.sin(5.1 * x - 4.3 * z + s * 2) * Math.cos(4.7 * y + s);

export const Earth: React.FC<{at?: V3; r?: number; spin?: number}> = ({at = [0, 0, 0], r = 1, spin = 0}) => {
	const g = useMemo(
		() =>
			planetGeom('earth', (x, y, z) => {
				if (Math.abs(y) > 0.88) return '#F4F8FF';
				const cl = Math.sin(7.3 * x + 3.1 * z + 2.0 * y) * Math.cos(6.1 * y - 2.3 * x) + 0.5 * Math.sin(13 * z - 9 * x);
				if (cl > 0.95) return '#FFFFFF';
				const l = land(x, y, z, 0.7);
				if (l > 0.55) return Math.abs(y) < 0.35 && l > 0.9 ? '#C8A868' : '#4A9A4A';
				if (l > 0.42) return '#6AB0D8';
				return '#2A6AC0';
			}),
		[],
	);
	return (
		<group position={at} scale={r} rotation={[0.3, spin, 0.2]}>
			<mesh geometry={g}>
				<meshToonMaterial vertexColors {...({flatShading: false} as object)} gradientMap={toonRamp()} />
			</mesh>
			<mesh scale={1.06}>
				<sphereGeometry args={[1, 48, 32]} />
				<meshBasicMaterial color="#7AB8FF" transparent opacity={0.16} depthWrite={false} toneMapped={false} />
			</mesh>
		</group>
	);
};

export const Mars: React.FC<{at?: V3; r?: number; spin?: number}> = ({at = [0, 0, 0], r = 1, spin = 0}) => {
	const g = useMemo(
		() =>
			planetGeom('mars', (x, y, z) => {
				if (y > 0.9) return '#F4ECE4';
				const l = land(x, y, z, 2.1);
				if (l > 0.6) return '#8A3E22';
				if (l > 0.1) return '#C2582E';
				return '#D8744A';
			}),
		[],
	);
	return (
		<group position={at} scale={r} rotation={[0.4, spin, 0]}>
			<mesh geometry={g}>
				<meshToonMaterial vertexColors gradientMap={toonRamp()} />
			</mesh>
			<mesh scale={1.04}>
				<sphereGeometry args={[1, 48, 32]} />
				<meshBasicMaterial color="#FFB890" transparent opacity={0.12} depthWrite={false} toneMapped={false} />
			</mesh>
		</group>
	);
};

export const Deimos: React.FC<{at?: V3; s?: number; spin?: number}> = ({at = [0, 0, 0], s = 1, spin = 0}) => (
	<group position={at} scale={s} rotation={[0.3, spin, 0.2]}>
		<RockBody k={DEIMOS} gkey="deimos" base="#A08C78" detail={28} />
	</group>
);

// ---------------------------------------------------------------- the impact

/** The ejecta: rocks and dust thrown out of `at` in a cone along `dir`, `t` frames after the hit. */
export const Ejecta: React.FC<{at: V3; dir: V3; t: number; scale?: number; n?: number; seed?: number}> = ({at, dir, t, scale = 1, n = 260, seed = 1}) => {
	if (t < 0) return null;
	const d = norm(dir);
	// two vectors across the cone
	const a = norm(Math.abs(d[1]) < 0.9 ? [d[2], 0, -d[0]] : [1, 0, 0]);
	const b: V3 = [d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]];
	const rocks: Copy[] = [];
	const dust: Copy[] = [];
	const m = n * 3;
	for (let i = 0; i < m; i++) {
		const ang = rnd(i * 1.7 + seed) * Math.PI * 2;
		const open = 0.42 + rnd(i * 2.3 + seed) * 0.22; // a hollow cone, like the real one
		const v = (0.4 + Math.pow(rnd(i * 3.1 + seed), 2) * 1.6) * scale;
		const k = t * v;
		const dv = norm(add(add(d, a, Math.cos(ang) * open), b, Math.sin(ang) * open));
		const p = add(at, dv, k);
		if (i % 6 === 0) rocks.push({p, s: (0.3 + rnd(i * 4.1) * 1.0) * scale, r: [rnd(i) * 6, t * 0.05 * rnd(i * 2), rnd(i * 3) * 6], c: ROCKC[i % 5]});
		else dust.push({p, s: (0.5 + rnd(i * 5.7) * 1.1) * scale * (1 + t * 0.01), c: i % 2 ? '#F4ECDC' : '#E0D4C0'});
	}
	const fade = clamp(1 - t / 900);
	// the sheath: a soft glowing cone from the crater outward
	const L = t * 1.1 * scale;
	const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-d[0], -d[1], -d[2]));
	return (
		<group>
			<Many kind={`ej-rocks${m}`} geom={BOULDER_GEOMS[0]} items={rocks} color="#FFFFFF" outline={0.05} />
			<Many kind={`ej-dust${m}`} geom={() => new THREE.IcosahedronGeometry(1, 1)} items={dust} color="#FFFFFF" outline={0} glow opacity={0.32 * fade + 0.08} shadow={false} />
			{L > 1 ? (
				<group position={add(at, d, L / 2)} quaternion={q}>
					<Glow shape={{kind: 'cone', r: L * 0.62, h: L}} color="#F4E8D0" opacity={0.1 * fade + 0.03} />
					<Glow shape={{kind: 'cone', r: L * 0.42, h: L * 0.9}} color="#FFF4E0" opacity={0.07 * fade + 0.02} />
				</group>
			) : null}
		</group>
	);
};

/** The impact flash. */
export const Flash: React.FC<{at: V3; t: number; r?: number}> = ({at, t, r = 30}) => {
	if (t < 0 || t > 24) return null;
	const k = t < 3 ? t / 3 : 1 - (t - 3) / 21;
	return (
		<group position={at}>
			<Glow shape={{kind: 'sphere', r: r * (0.4 + t * 0.05), seg: 24}} color="#FFFFFF" opacity={k} />
			<Glow shape={{kind: 'sphere', r: r * (1 + t * 0.1), seg: 24}} color="#FFE8B0" opacity={k * 0.4} />
		</group>
	);
};

/** The dust tail streaming away from the Sun, `len` long, from `at`. */
export const Tail: React.FC<{at: V3; len: number; w?: number; grow?: number}> = ({at, len, w = 120, grow = 1}) => {
	const dir: V3 = [-SUN[0], -SUN[1] * 0.3, -SUN[2]];
	const d = norm(dir);
	const L = len * grow;
	const items: Copy[] = [];
	for (let i = 0; i < 140; i++) {
		const t = Math.pow(rnd(i * 1.9), 0.7);
		const off = (rnd(i * 2.7) - 0.5) * w * (0.4 + t * 2.2);
		const up = (rnd(i * 3.3) - 0.5) * w * (0.3 + t);
		const p = add(add(at, d, t * L), [-d[2], 0, d[0]], off);
		items.push({p: [p[0], p[1] + up, p[2]], s: w * (0.25 + t * 0.9) * (0.6 + rnd(i * 4.4) * 0.6), c: i % 3 ? '#E8DCC8' : '#F4ECDC'});
	}
	return <Many kind="tail" geom={() => new THREE.SphereGeometry(1, 10, 8)} items={items} color="#FFFFFF" outline={0} glow opacity={0.13} shadow={false} />;
};
