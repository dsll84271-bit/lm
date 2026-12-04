import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import * as THREE from 'three';
import {FONT} from '../../../brand/fonts';
import {person, YOU, type Look} from '../../../characters/Hero';
import {span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import {CanvasPlane} from '../../../three/props3d2';
import {project, type Cam3, type Light3} from '../../../three/Stage3D';
import {Glow, T} from '../../../three/toon';

// Shared pieces for Episode 12 (Lake Peigneur, 20 Nov 1980): you as a salt
// miner in a hard hat, the giant white salt rooms, the lift, the lake with the
// oil rig and barges, the whirlpool, the canal waterfall, and the HUD.

export type V3 = [number, number, number];

export const PLATE = 'Oswald';
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});

export const rnd = (n: number) => {
	const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};

// ---------------------------------------------------------------- people

/** You, in a work shirt and jeans; wear `hardHat={HAT}`. */
export const MINER: Look = {...YOU, hoodie: '#3E6EA8', hoodieLight: '#5A8CC8', hoodieDark: '#26446E', legs: '#2C3550', legsLight: '#424E70', sole: '#3A2A20', shoe: '#6A4A30'};
export const HAT = '#FFC21A';
/** Other miners and the rig crew (generic people, not real ones). */
export const CREW: Array<{who: Look; hat: string}> = [
	{who: person('#C68A5E', '#7A8A5A', 'short', '#2A1E1A', {legs: '#3A3A4A', legsLight: '#55556A'}), hat: '#FFFFFF'},
	{who: person('#8A5A3C', '#B8663A', 'none', '#1A1414', {legs: '#2E3A52', legsLight: '#46557A'}), hat: HAT},
	{who: person('#F0C8A8', '#5A6A8A', 'short', '#6A4A2A', {legs: '#3A3A4A', legsLight: '#55556A'}), hat: '#FFFFFF'},
	{who: person('#6A4430', '#8A3A3A', 'short', '#141010', {legs: '#2C3550', legsLight: '#424E70'}), hat: HAT},
	{who: person('#E0B090', '#4A7A6A', 'none', '#3A2A20', {legs: '#3A3A4A', legsLight: '#55556A'}), hat: '#F07A2A'},
	{who: person('#A8704A', '#6A5A8A', 'short', '#2A1E1A', {legs: '#2E3A52', legsLight: '#46557A'}), hat: '#FFFFFF'},
];

/** You, the miner. */
export const You: React.FC<Partial<React.ComponentProps<typeof Hero3D>>> = (p) => <Hero3D who={MINER} hardHat={HAT} lamp={1} {...p} />;

// ---------------------------------------------------------------- light

const L = (sky: string, ground: string, ambient: number, sun: V3, sunColor: string, intensity: number, rimColor: string, rim: number, extra: Partial<Light3> = {}): Light3 => ({
	sky,
	ground,
	ambient,
	sun: {from: sun, color: sunColor, intensity},
	rim: {from: [-sun[0], sun[1] * 0.4, -sun[2]], color: rimColor, intensity: rim},
	...extra,
});

export const LIGHT12 = {
	/** Inside the salt mine: cool floodlights, dark far away. */
	mine: (at: V3 = [0, 0, 0], k = 1): Light3 =>
		L('#E8ECFF', '#6A6058', 1.25 * k, [6, 14, 8], '#FFF4E0', 1.5 * k, '#9FC8FF', 1.0 * k, {
			fog: {color: '#0E0C14', near: 22, far: 95},
			shadow: {size: 12, far: 60, at},
			points: k > 0.2 ? [{at: [at[0] + 4, 11, at[2] + 4], color: '#FFF0D0', intensity: 4 * k, distance: 40}] : [],
		}),
	/** The surface, early morning, soft pink. */
	dawn: (at: V3 = [0, 0, 0]): Light3 => L('#FFC8B0', '#5A6A7A', 1.25, [40, 18, 30], '#FFC89A', 1.9, '#9FB8FF', 1.1, {fog: {color: '#E8C8C8', near: 60, far: 320}, shadow: {size: 30, far: 160, at}}),
	/** Mid-morning, bright, a touch hazy. */
	day: (at: V3 = [0, 0, 0]): Light3 => L('#D8E8FF', '#7A8A6A', 1.3, [30, 40, 25], '#FFF8E8', 2.1, '#FFE8C8', 1.0, {fog: {color: '#D8E4EE', near: 80, far: 380}, shadow: {size: 30, far: 200, at}}),
	/** Night on the rig. */
	night: (at: V3 = [0, 0, 0]): Light3 => L('#3A4A8A', '#1A2030', 0.9, [-20, 30, 20], '#AFC0FF', 0.9, '#FFC880', 1.2, {fog: {color: '#0E1430', near: 40, far: 200}, shadow: {size: 20, far: 120, at}, points: [{at: [at[0], 14, at[2] + 4], color: '#FFE0A0', intensity: 6, distance: 40}]}),
	/** Sunset, for the outro. */
	sunset: (at: V3 = [0, 0, 0]): Light3 => L('#FFB08A', '#4A4A7A', 1.2, [-40, 12, 20], '#FFB070', 2.0, '#9FA8FF', 1.2, {fog: {color: '#E8A890', near: 60, far: 320}, shadow: {size: 30, far: 160, at}}),
};

export const BG12 = {
	mine: '#0E0C14',
	dawn: 'linear-gradient(#6A7AB8 0%, #E8A8B0 55%, #FFD8B0 100%)',
	day: 'linear-gradient(#7AB0E8 0%, #D8E8F8 70%)',
	night: 'linear-gradient(#060A20 0%, #1A2456 60%, #2A3A70 100%)',
	sunset: 'linear-gradient(#4A4A9A 0%, #E8889A 50%, #FFC080 100%)',
	studio: '#1E2A5A',
};

// ---------------------------------------------------------------- salt textures

const saltTexture = (seed: number, w = 256, h = 512) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	const ctx = c.getContext('2d') as CanvasRenderingContext2D;
	ctx.fillStyle = '#EDEAE4';
	ctx.fillRect(0, 0, w, h);
	// wavy bands of grey and pinkish salt, like the layers in a real salt dome
	for (let i = 0; i < 26; i++) {
		const y0 = rnd(seed + i * 3.1) * h;
		const th = 4 + rnd(seed + i * 5.3) * 18;
		const g = rnd(seed + i * 7.7);
		ctx.fillStyle = g < 0.4 ? 'rgba(150,150,160,0.35)' : g < 0.75 ? 'rgba(200,170,160,0.3)' : 'rgba(110,110,120,0.3)';
		ctx.beginPath();
		ctx.moveTo(0, y0);
		for (let x = 0; x <= w; x += 16) {
			ctx.lineTo(x, y0 + Math.sin(x * 0.03 + i) * 9 + Math.sin(x * 0.011 + i * 2) * 14);
		}
		for (let x = w; x >= 0; x -= 16) {
			ctx.lineTo(x, y0 + th + Math.sin(x * 0.03 + i + 1) * 9 + Math.sin(x * 0.011 + i * 2) * 14);
		}
		ctx.closePath();
		ctx.fill();
	}
	// drill / cutter marks and sparkles
	for (let i = 0; i < 260; i++) {
		ctx.fillStyle = `rgba(255,255,255,${0.4 + rnd(seed + i) * 0.5})`;
		ctx.fillRect(rnd(seed + i * 1.3) * w, rnd(seed + i * 2.9) * h, 2, 2);
	}
	ctx.strokeStyle = 'rgba(120,120,130,0.18)';
	ctx.lineWidth = 3;
	for (let i = 0; i < 10; i++) {
		const x = rnd(seed + i * 9.1) * w;
		ctx.beginPath();
		ctx.arc(x, h * 0.5, 60 + rnd(seed + i) * 80, -0.6, 0.6);
		ctx.stroke();
	}
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.wrapS = THREE.RepeatWrapping;
	t.wrapT = THREE.RepeatWrapping;
	return t;
};

const useSalt = (seed: number, rx = 1, ry = 1) =>
	useMemo(() => {
		const t = saltTexture(seed);
		t.repeat.set(rx, ry);
		return t;
	}, [seed, rx, ry]);

// ---------------------------------------------------------------- the salt mine

/** Pillar grid: pillars PW square, rooms RW wide, so one step is P. */
export const PW = 18;
export const RW = 16;
export const P = PW + RW;
/** Room height (about 80 ft, scaled so you look tiny). */
export const RH = 15;
/** The main aisle runs along x at z = 0, between pillar rows at z = ±P/2. */
export const aisleZ = 0;

/**
 * A level of the salt mine: a white floor, a dark ceiling, and a grid of giant
 * salt pillars with floodlights on them. `x0..x1` is how far it goes.
 */
export const SaltMine: React.FC<{x0?: number; x1?: number; rows?: number; lamps?: boolean; seed?: number}> = ({x0 = -80, x1 = 140, rows = 2, lamps = true, seed = 1}) => {
	const tex = useSalt(seed, 1, 0.7);
	const floorTex = useSalt(seed + 9, 30, 12);
	const pillars: V3[] = [];
	for (let x = Math.floor(x0 / P) * P; x <= x1; x += P) {
		for (let r = 0; r < rows; r++) {
			pillars.push([x, RH / 2, P / 2 + r * P]);
			pillars.push([x, RH / 2, -P / 2 - r * P]);
		}
	}
	const lampsAt: V3[] = [];
	pillars.forEach(([x, , z], i) => {
		if (Math.abs(z) < P) {
			lampsAt.push([x + (i % 2 ? 4 : -4), RH * 0.72, z - Math.sign(z) * (PW / 2 + 0.25)]);
		}
	});
	return (
		<group>
			<mesh position={[(x0 + x1) / 2, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
				<planeGeometry args={[x1 - x0 + 200, 300]} />
				<meshToonMaterial color="#D8D4CC" map={floorTex} />
			</mesh>
			<mesh position={[(x0 + x1) / 2, RH, 0]} rotation={[Math.PI / 2, 0, 0]}>
				<planeGeometry args={[x1 - x0 + 200, 300]} />
				<meshToonMaterial color="#8A8680" map={floorTex} />
			</mesh>
			{pillars.map((p, i) => (
				<mesh key={i} position={p} castShadow receiveShadow>
					<boxGeometry args={[PW, RH, PW]} />
					<meshToonMaterial color="#F4F1EA" map={tex} />
				</mesh>
			))}
			{lamps
				? lampsAt.map((p, i) => (
						<group key={i} position={p}>
							<T shape={{kind: 'box', w: 0.9, h: 0.6, d: 0.5}} color="#3A3A44" outline={0.02} />
							<Glow shape={{kind: 'box', w: 0.7, h: 0.4, d: 0.05}} color="#FFF6D8" position={[0, 0, -Math.sign(p[2]) * 0.27]} />
							<Glow shape={{kind: 'cone', r: 3.6, h: 9}} color="#FFF4D0" position={[0, -3.6, -Math.sign(p[2]) * 3]} rotation={[Math.sign(p[2]) * 0.9, 0, 0]} opacity={0.05} />
						</group>
					))
				: null}
		</group>
	);
};

/** Bits of salt rubble along the walls. */
export const Rubble: React.FC<{x0: number; x1: number; seed?: number}> = ({x0, x1, seed = 1}) => {
	const items: Copy[] = [];
	for (let i = 0; i < 70; i++) {
		const side = rnd(i * 3.3 + seed) > 0.5 ? 1 : -1;
		const s = 0.2 + rnd(i * 1.9 + seed) * 0.7;
		items.push({p: [x0 + rnd(i * 2.1 + seed) * (x1 - x0), s * 0.3, side * (RW / 2 - 0.5 - rnd(i * 4.4 + seed) * 2.5)], s: [s, s * 0.7, s], r: [rnd(i) * 3, rnd(i * 2) * 3, 0]});
	}
	return <Many kind="saltrubble" geom={() => new THREE.DodecahedronGeometry(1, 0)} items={items} color="#E4E0D8" outline={0.02} />;
};

/** Muddy lake water gushing down a wall (a sheet that streams down) with a spreading pool. */
export const Gush: React.FC<{at: V3; frame: number; w?: number; h?: number; amount?: number; pool?: number; facing?: number}> = ({at, frame, w = 6, h = RH, amount = 1, pool = 0, facing = 0}) => {
	const foam: Copy[] = [];
	for (let i = 0; i < 26; i++) {
		const a = rnd(i * 1.7) * Math.PI * 2;
		const r = rnd(i * 2.3) * w * 0.55;
		const bob = Math.abs(Math.sin(frame * 0.4 + i)) * 0.6;
		foam.push({p: [Math.cos(a) * r, 0.2 + bob, 0.8 + Math.abs(Math.sin(a)) * 1.5], s: (0.3 + rnd(i * 4.1) * 0.5) * amount});
	}
	return (
		<group position={at} rotation={[0, facing, 0]}>
			{amount > 0.01 ? (
				<CanvasPlane
					w={w}
					h={h}
					px={256}
					dep={`g${frame}`}
					position={[0, h / 2, 0.3]}
					draw={(ctx, W, H) => {
						for (let i = 0; i < 46; i++) {
							const x = rnd(i * 3.7) * W;
							const sw = 4 + rnd(i * 5.1) * 14;
							const off = ((frame * (14 + rnd(i) * 10) + rnd(i * 9) * H) % (H * 1.4)) - H * 0.4;
							const g = ctx.createLinearGradient(0, off, 0, off + H * 0.5);
							g.addColorStop(0, 'rgba(150,120,80,0)');
							g.addColorStop(0.4, `rgba(${200 + rnd(i) * 50},${215 + rnd(i * 2) * 35},215,${0.85 * amount})`);
							g.addColorStop(1, 'rgba(150,120,80,0)');
							ctx.fillStyle = g;
							ctx.fillRect(x - sw / 2, off, sw, H * 0.5);
						}
						ctx.fillStyle = `rgba(105,120,110,${0.88 * amount})`;
						ctx.fillRect(W * 0.1, 0, W * 0.8, H);
						ctx.fillStyle = `rgba(140,110,70,${0.35 * amount})`;
						ctx.fillRect(W * 0.3, 0, W * 0.3, H);
						for (let i = 0; i < 30; i++) {
							ctx.fillStyle = `rgba(255,250,235,${0.5 * amount})`;
							const y = ((frame * 22 + rnd(i * 7) * H) % H);
							ctx.fillRect(W * 0.12 + rnd(i * 2) * W * 0.76, y, 4, 30);
						}
					}}
				/>
			) : null}
			{amount > 0.01 ? <Many kind="gushfoam" geom={() => new THREE.SphereGeometry(1, 10, 8)} items={foam} color="#EDE4D0" outline={0.02} /> : null}
			{pool > 0.01 ? (
				<mesh position={[0, 0.06, w * 0.4]} rotation={[-Math.PI / 2, 0, 0]} scale={[pool, pool, 1]}>
					<circleGeometry args={[14, 40]} />
					<meshToonMaterial color="#6A7A70" transparent opacity={0.92} />
				</mesh>
			) : null}
		</group>
	);
};

/** A big yellow mining loader, facing +x. */
export const Loader3D: React.FC<{at: V3; yaw?: number; frame: number; on?: number}> = ({at, yaw = 0, frame, on = 0}) => {
	const shake = on * Math.sin(frame * 2.1) * 0.02;
	const wheel = (x: number, z: number) => (
		<group key={`${x}${z}`} position={[x, 0.75, z]}>
			<T shape={{kind: 'cyl', r: 0.78, h: 0.55, seg: 24}} color="#1E1E22" rotation={[Math.PI / 2, 0, 0]} outline={0.03} />
			<T shape={{kind: 'cyl', r: 0.36, h: 0.58, seg: 16}} color="#C8A020" rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
		</group>
	);
	return (
		<group position={[at[0], at[1] + shake, at[2]]} rotation={[0, yaw, 0]}>
			{[-1.6, 1.6].flatMap((x) => [wheel(x, -1.15), wheel(x, 1.15)])}
			<T shape={{kind: 'box', w: 5.2, h: 1.1, d: 1.9, round: 0.1}} color="#F2B21C" position={[0, 1.4, 0]} outline={0.04} />
			<T shape={{kind: 'box', w: 1.6, h: 1.3, d: 1.7}} color="#F2B21C" position={[-1.6, 2.5, 0]} outline={0.04} />
			<T shape={{kind: 'box', w: 1.2, h: 0.9, d: 1.72}} color="#9FC8E8" position={[-1.5, 2.6, 0]} outline={0.02} />
			<T shape={{kind: 'box', w: 0.2, h: 0.2, d: 0.2}} color="#FF7A2A" position={[-1.8, 3.25, 0]} />
			{/* boom and bucket */}
			<T shape={{kind: 'box', w: 2.4, h: 0.3, d: 0.3}} color="#E0A010" position={[2.6, 1.9, 0.7]} rotation={[0, 0, -0.35]} outline={0.02} />
			<T shape={{kind: 'box', w: 2.4, h: 0.3, d: 0.3}} color="#E0A010" position={[2.6, 1.9, -0.7]} rotation={[0, 0, -0.35]} outline={0.02} />
			<T shape={{kind: 'box', w: 1.2, h: 1.0, d: 2.3, round: 0.06}} color="#6A6A70" position={[3.9, 1.0, 0]} outline={0.03} />
			<T shape={{kind: 'box', w: 0.8, h: 0.4, d: 2.0}} color="#EDEAE4" position={[3.9, 1.5, 0]} outline={0.01} />
		</group>
	);
};

/** A pickup truck with headlights, facing +x. `lights` 0..1. */
export const Pickup3D: React.FC<{at: V3; yaw?: number; lights?: number; color?: string; children?: React.ReactNode}> = ({at, yaw = 0, lights = 1, color = '#E8E4D8', children}) => (
	<group position={at} rotation={[0, yaw, 0]}>
		{[-1.3, 1.4].flatMap((x) =>
			[-0.85, 0.85].map((z) => <T key={`${x}${z}`} shape={{kind: 'cyl', r: 0.42, h: 0.3, seg: 20}} color="#1A1A1E" position={[x, 0.42, z]} rotation={[Math.PI / 2, 0, 0]} outline={0.02} />),
		)}
		<T shape={{kind: 'box', w: 4.6, h: 0.7, d: 1.8, round: 0.08}} color={color} position={[0, 0.9, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 1.6, h: 0.8, d: 1.7, round: 0.08}} color={color} position={[0.45, 1.6, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 1.1, h: 0.55, d: 1.72}} color="#3A4A60" position={[0.55, 1.65, 0]} outline={0.01} />
		<T shape={{kind: 'box', w: 0.05, h: 0.5, d: 1.5}} color="#9FC8E8" position={[1.27, 1.62, 0]} />
		{/* the open bed */}
		<T shape={{kind: 'box', w: 1.9, h: 0.5, d: 0.08}} color={color} position={[-1.3, 1.45, 0.86]} outline={0.02} />
		<T shape={{kind: 'box', w: 1.9, h: 0.5, d: 0.08}} color={color} position={[-1.3, 1.45, -0.86]} outline={0.02} />
		<T shape={{kind: 'box', w: 0.08, h: 0.5, d: 1.8}} color={color} position={[-2.27, 1.45, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 0.1, h: 0.2, d: 0.35}} color="#FF7A2A" position={[0.6, 2.05, 0]} />
		{[-0.6, 0.6].map((z) => (
			<group key={z}>
				<Glow shape={{kind: 'box', w: 0.06, h: 0.22, d: 0.36}} color={lights > 0.1 ? '#FFFBE0' : '#8A8A80'} position={[2.31, 0.98, z]} />
				{lights > 0.1 ? <Glow shape={{kind: 'cone', r: 2.4, h: 12}} color="#FFF4C0" position={[8.3, 0.9, z * 1.6]} rotation={[0, 0, Math.PI / 2]} opacity={0.12 * lights} /> : null}
			</group>
		))}
		<group position={[-1.3, 1.2, 0]}>{children}</group>
	</group>
);

/** The lift cage: a steel box with bars and a gate. `gate` 0 = shut, 1 = open (slid up). Opening faces +z. */
export const Cage3D: React.FC<{at: V3; gate?: number; lamp?: boolean}> = ({at, gate = 0, lamp = true}) => {
	const w = 3.2;
	const d = 2.6;
	const h = 3.1;
	const bars: Copy[] = [];
	for (let i = 0; i <= 10; i++) {
		const x = -w / 2 + (i / 10) * w;
		bars.push({p: [x, h / 2, -d / 2], s: [0.05, h, 0.05]});
	}
	for (let i = 0; i <= 8; i++) {
		const z = -d / 2 + (i / 8) * d;
		bars.push({p: [-w / 2, h / 2, z], s: [0.05, h, 0.05]});
		bars.push({p: [w / 2, h / 2, z], s: [0.05, h, 0.05]});
	}
	const gateBars: Copy[] = [];
	for (let i = 0; i <= 10; i++) {
		gateBars.push({p: [-w / 2 + (i / 10) * w, h / 2 + gate * (h - 0.3), d / 2], s: [0.05, h * 0.95, 0.05]});
	}
	return (
		<group position={at}>
			<T shape={{kind: 'box', w: w + 0.2, h: 0.18, d: d + 0.2}} color="#4A4E58" position={[0, 0.09, 0]} outline={0.03} />
			<T shape={{kind: 'box', w: w + 0.2, h: 0.18, d: d + 0.2}} color="#4A4E58" position={[0, h, 0]} outline={0.03} />
			{[
				[-1, -1],
				[1, -1],
				[-1, 1],
				[1, 1],
			].map(([sx, sz]) => (
				<T key={`${sx}${sz}`} shape={{kind: 'box', w: 0.14, h, d: 0.14}} color="#5A5E68" position={[(sx * w) / 2, h / 2, (sz * d) / 2]} outline={0.02} />
			))}
			<Many kind="cagebars" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={bars} color="#6A6E78" outline={0.01} />
			<Many kind="cagegate" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={gateBars} color="#8A8E98" outline={0.01} />
			<T shape={{kind: 'box', w: w + 0.2, h: 0.12, d: 0.12}} color="#8A8E98" position={[0, 0.3 + gate * (h - 0.3), d / 2]} outline={0.01} />
			{/* hoist rope */}
			<T shape={{kind: 'cyl', r: 0.06, h: 60, seg: 8}} color="#2A2A30" position={[0, h + 30, 0]} />
			{lamp ? <Glow shape={{kind: 'sphere', r: 0.16}} color="#FFF4C8" position={[0, h - 0.2, 0]} /> : null}
		</group>
	);
};

/** The bottom of the shaft: a rock-and-timber opening in the salt with a signal board. Cage stands at `at`. */
export const ShaftFoot: React.FC<{at: V3}> = ({at}) => {
	const timbers: Copy[] = [];
	for (let i = 0; i < 6; i++) {
		timbers.push({p: [-2.3, 1 + i * 2.2, 0], s: [0.4, 0.4, 3.6]});
		timbers.push({p: [2.3, 1 + i * 2.2, 0], s: [0.4, 0.4, 3.6]});
	}
	return (
		<group position={at}>
			<T shape={{kind: 'box', w: 0.5, h: 14, d: 0.5}} color="#6A4A2A" position={[-2.3, 7, 1.8]} outline={0.02} />
			<T shape={{kind: 'box', w: 0.5, h: 14, d: 0.5}} color="#6A4A2A" position={[2.3, 7, 1.8]} outline={0.02} />
			<T shape={{kind: 'box', w: 5.1, h: 0.6, d: 0.6}} color="#6A4A2A" position={[0, 4.0, 1.8]} outline={0.02} />
			<Many kind="shafttimber" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={timbers} color="#7A5A3A" outline={0.015} />
			<mesh position={[0, 8, -1.9]}>
				<boxGeometry args={[4.8, 16, 0.3]} />
				<meshToonMaterial color="#3A3640" />
			</mesh>
			{/* signal board */}
			<T shape={{kind: 'box', w: 1.2, h: 0.9, d: 0.15}} color="#C8302A" position={[3.6, 2.4, 1.9]} outline={0.02} />
			<Glow shape={{kind: 'sphere', r: 0.1}} color="#FFD84A" position={[3.4, 2.5, 2.0]} />
			<Glow shape={{kind: 'sphere', r: 0.1}} color="#7AE87A" position={[3.8, 2.5, 2.0]} />
		</group>
	);
};

// ---------------------------------------------------------------- the surface

/** Lake radius (scaled: the real one is about a mile and a half across). The rig and the hole are at the centre. */
export const RL = 45;
/** Jefferson Island: the hill on the west shore. */
export const ISLAND: V3 = [-62, 0, -6];

/** Cypress trees: flared trunks, flat-topped canopies. */
export const Cypress: React.FC<{spots: Array<{p: V3; s: number; tilt?: number}>; kind?: string}> = ({spots, kind = 'cyp'}) => {
	const trunks: Copy[] = [];
	const crowns: Copy[] = [];
	const moss: Copy[] = [];
	spots.forEach(({p, s, tilt = 0}, i) => {
		trunks.push({p: [p[0], p[1] + 2 * s, p[2]], s: [0.35 * s, 4 * s, 0.35 * s], r: [tilt, 0, tilt * 0.5]});
		for (let k = 0; k < 3; k++) {
			const a = i * 2 + k * 2.1;
			const dy = (2.8 + k * 1.1) * s;
			crowns.push({p: [p[0] + Math.cos(a) * 0.8 * s + Math.sin(tilt) * dy, p[1] + dy, p[2] + Math.sin(a) * 0.8 * s], s: [2.0 * s * (1 - k * 0.2), 0.9 * s, 1.8 * s * (1 - k * 0.2)], r: [tilt, a, 0]});
		}
		moss.push({p: [p[0] + 0.9 * s, p[1] + 2.6 * s, p[2]], s: [0.3 * s, 1.1 * s, 0.3 * s]});
	});
	return (
		<group>
			<Many kind={`${kind}trunk`} geom={() => new THREE.CylinderGeometry(0.6, 1.4, 1, 7)} items={trunks} color="#6A5040" outline={0.03} />
			<Many kind={`${kind}crown`} geom={() => new THREE.SphereGeometry(1, 10, 7)} items={crowns} color="#3E7A3A" outline={0.04} />
			<Many kind={`${kind}moss`} geom={() => new THREE.ConeGeometry(1, 1, 6)} items={moss} color="#9AA88A" outline={0} />
		</group>
	);
};

export const shoreTrees = (seed = 1, n = 70, r0 = RL + 3, r1 = RL + 40): Array<{p: V3; s: number}> => {
	const out: Array<{p: V3; s: number}> = [];
	for (let i = 0; i < n; i++) {
		const a = rnd(i * 2.7 + seed) * Math.PI * 2;
		const r = r0 + Math.pow(rnd(i * 4.1 + seed), 1.5) * (r1 - r0);
		const p: V3 = [Math.cos(a) * r, 0.4, Math.sin(a) * r];
		// keep the island top and the canal clear
		if (Math.hypot(p[0] - ISLAND[0], p[2] - ISLAND[2]) < 20 || (p[0] > RL && Math.abs(p[2]) < 6)) {
			continue;
		}
		out.push({p, s: 0.9 + rnd(i * 1.3 + seed) * 0.8});
	}
	return out;
};

/** The old 1870 house on the island, with a porch and columns (generic Victorian look). */
export const OldHouse3D: React.FC<{at: V3; yaw?: number}> = ({at, yaw = 0}) => (
	<group position={at} rotation={[0, yaw, 0]}>
		<T shape={{kind: 'box', w: 6, h: 4.2, d: 5}} color="#F2E6D2" position={[0, 2.1, 0]} outline={0.04} />
		<T shape={{kind: 'cone', r: 4.6, h: 2.6}} color="#5A4A4A" position={[0, 5.5, 0]} rotation={[0, Math.PI / 4, 0]} outline={0.04} />
		<T shape={{kind: 'box', w: 7.2, h: 0.25, d: 1.6}} color="#E8DCC8" position={[0, 2.4, 3.2]} outline={0.02} />
		{[-3, -1, 1, 3].map((x) => (
			<T key={x} shape={{kind: 'cyl', r: 0.13, h: 2.4, seg: 10}} color="#FFFFFF" position={[x, 1.2, 3.8]} outline={0.01} />
		))}
		{[-1.8, 1.8].map((x) => (
			<group key={x}>
				<T shape={{kind: 'box', w: 0.9, h: 1.2, d: 0.05}} color="#3A4A6A" position={[x, 3.3, 2.53]} outline={0.01} />
				<T shape={{kind: 'box', w: 0.9, h: 1.2, d: 0.05}} color="#3A4A6A" position={[x, 1.2, 2.53]} outline={0.01} />
			</group>
		))}
		<T shape={{kind: 'box', w: 0.5, h: 1.6, d: 0.6}} color="#8A6A5A" position={[1.6, 7, 0]} outline={0.02} />
	</group>
);

/** A spreading live oak. */
export const LiveOaks: React.FC<{spots: Array<{p: V3; s: number}>}> = ({spots}) => {
	const trunks: Copy[] = [];
	const crowns: Copy[] = [];
	spots.forEach(({p, s}, i) => {
		trunks.push({p: [p[0], p[1] + 1.1 * s, p[2]], s: [0.45 * s, 2.2 * s, 0.45 * s]});
		for (let k = 0; k < 4; k++) {
			const a = (k / 4) * Math.PI * 2 + i;
			crowns.push({p: [p[0] + Math.cos(a) * 1.8 * s, p[1] + 2.6 * s, p[2] + Math.sin(a) * 1.8 * s], s: [2.2 * s, 1.1 * s, 2.2 * s]});
		}
	});
	return (
		<group>
			<Many kind="oaktrunk" geom={() => new THREE.CylinderGeometry(0.7, 1, 1, 7)} items={trunks} color="#5A4636" outline={0.03} />
			<Many kind="oakcrown" geom={() => new THREE.SphereGeometry(1, 10, 7)} items={crowns} color="#4E8A3A" outline={0.04} />
		</group>
	);
};

/** The mine's headframe (the tower over the shaft) and its buildings. */
export const Headframe3D: React.FC<{at: V3; yaw?: number}> = ({at, yaw = 0}) => (
	<group position={at} rotation={[0, yaw, 0]}>
		<T shape={{kind: 'box', w: 9, h: 5, d: 7}} color="#C8C2B8" position={[-7, 2.5, 0]} outline={0.04} />
		<T shape={{kind: 'box', w: 9.4, h: 0.4, d: 7.4}} color="#8A8E98" position={[-7, 5.2, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 7, h: 8, d: 5}} color="#B8B2A8" position={[6, 4, -3]} outline={0.04} />
		<T shape={{kind: 'cyl', r: 0.7, h: 4, seg: 12}} color="#8A8E98" position={[8, 10, -3]} outline={0.02} />
		{/* steel tower */}
		{[
			[-1.6, -1.6],
			[1.6, -1.6],
			[-1.6, 1.6],
			[1.6, 1.6],
		].map(([x, z]) => (
			<T key={`${x}${z}`} shape={{kind: 'box', w: 0.35, h: 15, d: 0.35}} color="#7A2E24" position={[x * 0.8, 7.5, z * 0.8]} rotation={[z * 0.025, 0, -x * 0.025]} outline={0.02} />
		))}
		{[3, 6, 9, 12].map((y) => (
			<T key={y} shape={{kind: 'box', w: 3.2 - y * 0.06, h: 0.25, d: 3.2 - y * 0.06}} color="#8A3A2E" position={[0, y, 0]} outline={0.015} />
		))}
		<T shape={{kind: 'torus', r: 1.3, tube: 0.16}} color="#3A3A40" position={[0, 15.2, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 3.6, h: 0.4, d: 1}} color="#8A3A2E" position={[0, 14, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 3, h: 3, d: 3}} color="#6A6E78" position={[0, 1.5, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 1.6, h: 2.2, d: 0.1}} color="#2A2A30" position={[0, 1.1, 1.52]} />
	</group>
);

/** The oil rig: a lattice derrick on a platform with a drill floor. Tilts about its +x edge and sinks. */
export const Rig3D: React.FC<{at: V3; tilt?: number; sink?: number; lit?: boolean; frame?: number}> = ({at, tilt = 0, sink = 0, lit = false}) => {
	const H = 22;
	const legs: Copy[] = [];
	const braces: Copy[] = [];
	const corners: Array<[number, number]> = [
		[-1, -1],
		[1, -1],
		[-1, 1],
		[1, 1],
	];
	const half = (y: number) => 2.4 - (y / H) * 1.7;
	corners.forEach(([sx, sz]) => {
		const lean = Math.atan(1.7 / H);
		legs.push({p: [sx * half(H / 2), 4 + H / 2, sz * half(H / 2)], s: [0.25, H, 0.25], r: [sz * lean, 0, -sx * lean]});
	});
	for (let k = 0; k < 7; k++) {
		const y = 4 + (k + 0.5) * (H / 7);
		const hw = half(y - 4);
		braces.push({p: [0, y, hw], s: [hw * 2.6, 0.14, 0.14], r: [0, 0, k % 2 ? 0.7 : -0.7]});
		braces.push({p: [0, y, -hw], s: [hw * 2.6, 0.14, 0.14], r: [0, 0, k % 2 ? -0.7 : 0.7]});
		braces.push({p: [hw, y, 0], s: [0.14, 0.14, hw * 2.6], r: [k % 2 ? 0.7 : -0.7, 0, 0]});
		braces.push({p: [-hw, y, 0], s: [0.14, 0.14, hw * 2.6], r: [k % 2 ? -0.7 : 0.7, 0, 0]});
	}
	return (
		<group position={[at[0], at[1] - sink, at[2]]}>
			<group position={[7, 0, 0]} rotation={[0, 0, -tilt]}>
				<group position={[-7, 0, 0]}>
					{/* platform on legs in the shallow lake */}
					{[-5, 5].flatMap((x) => [-4, 4].map((z) => <T key={`${x}${z}`} shape={{kind: 'cyl', r: 0.45, h: 6, seg: 10}} color="#5A5E68" position={[x, 0, z]} outline={0.02} />))}
					<T shape={{kind: 'box', w: 14, h: 1.0, d: 11}} color="#8A8E98" position={[0, 2.9, 0]} outline={0.04} />
					<T shape={{kind: 'box', w: 6, h: 1.2, d: 6}} color="#C8B02A" position={[0, 4.0, 0]} outline={0.03} />
					<T shape={{kind: 'box', w: 4, h: 2.4, d: 3.5}} color="#E8E4D8" position={[-4.5, 4.6, 3]} outline={0.03} />
					<T shape={{kind: 'box', w: 3, h: 1.4, d: 3}} color="#C83A2A" position={[4.5, 4.1, -3]} outline={0.03} />
					<T shape={{kind: 'cyl', r: 0.4, h: 2.5, seg: 10}} color="#3A3A40" position={[4.5, 6, -3]} outline={0.02} />
					<Many kind="rigleg" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={legs} color="#D8D4C8" outline={0.02} />
					<Many kind="rigbrace" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={braces} color="#C8C4B8" outline={0.012} />
					<T shape={{kind: 'box', w: 1.8, h: 0.8, d: 1.8}} color="#C83A2A" position={[0, 4 + H + 0.4, 0]} outline={0.02} />
					<T shape={{kind: 'cyl', r: 0.12, h: H, seg: 8}} color="#3A3A40" position={[0, 4 + H / 2, 0]} />
					{/* pipe rack */}
					{[0, 1, 2, 3, 4].map((i) => (
						<T key={i} shape={{kind: 'cyl', r: 0.18, h: 7, seg: 8}} color="#8A6A4A" position={[-3, 3.6 + (i % 2) * 0.3, -2 - i * 0.4]} rotation={[0, 0, Math.PI / 2]} outline={0.01} />
					))}
					{lit
						? [
								[0, 12],
								[0, 20],
								[-4.5, 6.2],
							].map(([x, y]) => <Glow key={`${x}${y}`} shape={{kind: 'sphere', r: 0.35}} color="#FFE8A0" position={[x, y, 1.6]} />)
						: null}
				</group>
			</group>
		</group>
	);
};

/** A flat supply barge with a load of pipe. */
export const Barge3D: React.FC<{at: V3; yaw?: number; roll?: number; pitch?: number; color?: string}> = ({at, yaw = 0, roll = 0, pitch = 0, color = '#8A3A2A'}) => (
	<group position={at} rotation={[pitch, yaw, roll]}>
		<T shape={{kind: 'box', w: 12, h: 1.4, d: 4.2, round: 0.1}} color={color} position={[0, 0.3, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 12.1, h: 0.25, d: 4.3}} color="#2A2A30" position={[0, -0.2, 0]} outline={0} />
		{[0, 1, 2].map((i) => (
			<T key={i} shape={{kind: 'cyl', r: 0.3, h: 9, seg: 10}} color="#9A9AA2" position={[0, 1.3 + (i === 2 ? 0.45 : 0), -0.4 + (i === 2 ? 0.2 : i * 0.7)]} rotation={[0, 0, Math.PI / 2]} outline={0.01} />
		))}
		<T shape={{kind: 'box', w: 2, h: 1, d: 2}} color="#5A6A7A" position={[4.4, 1.5, 1]} outline={0.02} />
	</group>
);

/** A small tugboat. */
export const Tug3D: React.FC<{at: V3; yaw?: number; roll?: number; pitch?: number}> = ({at, yaw = 0, roll = 0, pitch = 0}) => (
	<group position={at} rotation={[pitch, yaw, roll]}>
		<T shape={{kind: 'box', w: 7, h: 1.6, d: 3, round: 0.3}} color="#1E2E4A" position={[0, 0.4, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 7.1, h: 0.4, d: 3.1, round: 0.1}} color="#2A2A2A" position={[0, 1.3, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 3, h: 1.8, d: 2.2}} color="#F2EEE4" position={[0.4, 2.3, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 1.8, h: 0.9, d: 1.8}} color="#F2EEE4" position={[0.6, 3.6, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 1.9, h: 0.4, d: 2.25}} color="#3A4A6A" position={[0.6, 3.7, 0]} outline={0.01} />
		<T shape={{kind: 'cyl', r: 0.3, h: 1.6, seg: 10}} color="#C83A2A" position={[-1.2, 3.6, 0]} outline={0.02} />
		{[-2.6, 2.6].map((x) => (
			<T key={x} shape={{kind: 'torus', r: 0.4, tube: 0.15}} color="#3A3A3A" position={[x, 0.7, 1.55]} outline={0.01} />
		))}
	</group>
);

/** A small aluminium fishing boat with two people in it. */
export const Skiff3D: React.FC<{at: V3; yaw?: number; frame: number; rowing?: boolean; wake?: number}> = ({at, yaw = 0, frame, wake = 0}) => (
	<group position={[at[0], at[1] + Math.sin(frame * 0.3) * 0.05, at[2]]} rotation={[0, yaw, Math.sin(frame * 0.21) * 0.04]}>
		{/* hull: dark green with a cream rail, so it reads as a boat and not a box */}
		<T shape={{kind: 'box', w: 4.2, h: 0.62, d: 1.6, round: 0.22}} color="#2F6B4F" position={[0, 0.22, 0]} outline={0.03} />
		<T shape={{kind: 'cone', r: 0.8, h: 1.1}} color="#2F6B4F" position={[2.6, 0.22, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.9]} outline={0.03} />
		<T shape={{kind: 'box', w: 4.25, h: 0.12, d: 1.66}} color="#F2E6C8" position={[0, 0.56, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 3.9, h: 0.1, d: 1.3}} color="#3A3026" position={[0, 0.5, 0]} />
		{/* outboard motor */}
		<T shape={{kind: 'box', w: 0.55, h: 0.75, d: 0.45, round: 0.08}} color="#1E1E24" position={[-2.3, 0.75, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 0.14, h: 0.8, d: 0.14}} color="#1E1E24" position={[-2.35, 0.05, 0]} />
		<Hero3D who={CREW[1].who} position={[-1.4, 0.3, 0]} turn={Math.PI / 2} sit height={1.25} still lite face="scared" />
		<Hero3D who={CREW[4].who} position={[0.7, 0.3, 0]} turn={Math.PI / 2} sit height={1.0} still lite face="scared" />
		{wake > 0 ? (
			<group position={[-3.2, 0.06, 0]}>
				<Glow shape={{kind: 'box', w: 5, h: 0.02, d: 0.35}} color="#FFFFFF" position={[-2.2, 0, 0.9]} rotation={[0, -0.32, 0]} opacity={0.55 * wake} />
				<Glow shape={{kind: 'box', w: 5, h: 0.02, d: 0.35}} color="#FFFFFF" position={[-2.2, 0, -0.9]} rotation={[0, 0.32, 0]} opacity={0.55 * wake} />
				<Glow shape={{kind: 'box', w: 3, h: 0.02, d: 0.7}} color="#FFFFFF" position={[-1.2, 0, 0]} opacity={0.4 * wake} />
			</group>
		) : null}
	</group>
);

// ---------------------------------------------------------------- the lake and the whirlpool

const spiralTex = () => {
	const c = document.createElement('canvas');
	c.width = 512;
	c.height = 256;
	const ctx = c.getContext('2d') as CanvasRenderingContext2D;
	ctx.fillStyle = '#4A7A8A';
	ctx.fillRect(0, 0, 512, 256);
	// diagonal stripes; on a funnel (lathe) these become a spiral
	for (let i = -8; i < 24; i++) {
		ctx.fillStyle = i % 3 === 0 ? 'rgba(230,245,250,0.85)' : i % 3 === 1 ? 'rgba(40,70,85,0.55)' : 'rgba(150,190,200,0.5)';
		ctx.beginPath();
		ctx.moveTo(i * 32, 0);
		ctx.lineTo(i * 32 + 14, 0);
		ctx.lineTo(i * 32 + 14 + 180, 256);
		ctx.lineTo(i * 32 + 180, 256);
		ctx.closePath();
		ctx.fill();
	}
	const g = ctx.createLinearGradient(0, 0, 0, 256);
	g.addColorStop(0, 'rgba(0,0,0,0)');
	g.addColorStop(1, 'rgba(10,20,25,0.85)');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 512, 256);
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.wrapS = THREE.RepeatWrapping;
	t.wrapT = THREE.RepeatWrapping;
	t.repeat.set(3, 1);
	return t;
};

/**
 * The lake. `level` is the water height (0 = full, about -5 = drained to the
 * mud); `whirl` 0..1 opens the whirlpool at the centre; `crater` is the hole's
 * radius in the lake bed; `salty` darkens the refilled water.
 */
export const Lake3D: React.FC<{frame: number; level?: number; whirl?: number; crater?: number; salty?: number; canal?: number; flecks?: boolean}> = ({frame, level = 0, whirl = 0, crater = 4, salty = 0, canal = 0, flecks = true}) => {
	const spiral = useMemo(spiralTex, []);
	const wr = 3 + whirl * 20; // whirlpool radius
	const depth = 2 + whirl * 14;
	const funnel = useMemo(() => {
		const pts: THREE.Vector2[] = [];
		for (let i = 0; i <= 24; i++) {
			const t = i / 24;
			const r = wr * Math.pow(1 - t, 1.8) + 0.3;
			pts.push(new THREE.Vector2(r, -depth * t));
		}
		return new THREE.LatheGeometry(pts, 64);
	}, [Math.round(wr * 4), Math.round(depth * 4)]);
	const bowl = useMemo(() => {
		const cr = Math.max(crater, whirl > 0.01 ? wr + 1 : 0);
		const prof: Array<[number, number]> = [
			[RL + 0.6, 0.45],
			[RL - 2, -1.2],
			[RL - 8, -3.2],
			[cr + 10, -4.2],
			[cr + 3, -6],
			[cr, -10],
			[cr * 0.6, -20],
			[cr * 0.2, -34],
			[0.01, -36],
		];
		return new THREE.LatheGeometry(
			prof.map(([r, y]) => new THREE.Vector2(r, y)),
			72,
		);
	}, [Math.round(Math.max(crater, whirl > 0.01 ? wr + 1 : 0) * 2)]);
	spiral.offset.set(-frame * 0.012 * whirl, -frame * 0.006 * whirl);
	const water = salty > 0 ? '#3A6A6A' : '#5A8AA0';
	const items: Copy[] = [];
	if (flecks) {
		for (let i = 0; i < 70; i++) {
			const r0 = 4 + rnd(i * 1.9) * (RL - 6);
			const a0 = rnd(i * 3.7) * Math.PI * 2;
			// with the whirlpool on, flecks spiral round and in
			const w = whirl * (1.6 / Math.max(3, r0)) * frame;
			const r = whirl > 0 ? Math.max(wr * 0.9, r0 - ((frame * whirl * 0.05 + rnd(i) * 30) % (RL - 6))) : r0;
			items.push({p: [Math.cos(a0 + w) * r, level + 0.05, Math.sin(a0 + w) * r], s: [0.6 + rnd(i * 5) * 1.0, 0.04, 0.12], r: [0, -(a0 + w) + (whirl > 0 ? 0 : rnd(i) * 3), 0], c: rnd(i * 8) > 0.5 ? '#E8F4F8' : '#A8D0DC'});
		}
	}
	return (
		<group>
			{/* lake bed (shows when the water drops) */}
			<mesh geometry={bowl} receiveShadow>
				<meshToonMaterial color="#6A5A44" side={THREE.DoubleSide} />
			</mesh>
			{level < -4 ? (
				<mesh position={[0, -11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
					<circleGeometry args={[Math.max(crater, 4) * 0.75, 40]} />
					<meshToonMaterial color="#4A5A48" />
				</mesh>
			) : null}
			{/* land around the lake */}
			<mesh position={[0, 0.45, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
				<ringGeometry args={[RL + 0.5, 600, 96, 1]} />
				<meshToonMaterial color="#6A9A4A" />
			</mesh>
			<mesh position={[0, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<ringGeometry args={[RL + 0.4, RL + 2.2, 96, 1]} />
				<meshToonMaterial color="#8A7A5A" />
			</mesh>
			{/* water surface: a ring around the whirlpool, then the funnel */}
			{level > -5.5 ? (
				<mesh position={[0, level, 0]} rotation={[-Math.PI / 2, 0, 0]}>
					<ringGeometry args={[whirl > 0.01 ? wr : 0.01, RL + 1, 96, 1]} />
					<meshToonMaterial color={water} transparent opacity={0.94} />
				</mesh>
			) : null}
			{whirl > 0.01 && level > -5.5 ? (
				<mesh geometry={funnel} position={[0, level, 0]}>
					<meshBasicMaterial map={spiral} side={THREE.DoubleSide} toneMapped={false} />
				</mesh>
			) : null}
			{items.length && level > -5.5 ? <Many kind="lakefleck" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={items} outline={0} shadow={false} opacity={0.55} /> : null}
			{/* the canal, east */}
			<group position={[RL + 60, 0, 0]}>
				<mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
					<planeGeometry args={[122, 7]} />
					<meshToonMaterial color={canal > 0 ? '#6A8A80' : water} />
				</mesh>
				{canal > 0
					? Array.from({length: 22}, (_, i) => {
							const x = 60 - ((frame * 0.5 + i * 5.6) % 122);
							return <T key={i} shape={{kind: 'box', w: 2.2, h: 0.05, d: 0.25}} color="#E8F4F0" position={[x, 0.26, ((i % 3) - 1) * 1.8]} outline={0} shadow={false} />;
						})
					: null}
				<mesh position={[0, 0.7, 4.2]}>
					<boxGeometry args={[122, 1.2, 1.4]} />
					<meshToonMaterial color="#7A8A5A" />
				</mesh>
				<mesh position={[0, 0.7, -4.2]}>
					<boxGeometry args={[122, 1.2, 1.4]} />
					<meshToonMaterial color="#7A8A5A" />
				</mesh>
			</group>
		</group>
	);
};

/** Jefferson Island: a low hill with the old house, oaks and gardens, and the mine on its side. */
export const Island3D: React.FC<{mine?: boolean}> = ({mine = true}) => (
	<group>
		<T shape={{kind: 'sphere', r: 1, seg: 40}} color="#6AA24A" position={[ISLAND[0], -3, ISLAND[2]]} scale={[30, 12, 34]} outline={0} />
		<OldHouse3D at={[ISLAND[0] - 2, 8.6, ISLAND[2] - 4]} yaw={Math.PI / 2} />
		<LiveOaks
			spots={[
				{p: [ISLAND[0] + 8, 7.2, ISLAND[2] - 10], s: 1.2},
				{p: [ISLAND[0] + 10, 6.6, ISLAND[2] + 1], s: 1.0},
				{p: [ISLAND[0] - 6, 8.4, ISLAND[2] + 6], s: 1.1},
				{p: [ISLAND[0] + 4, 8.2, ISLAND[2] + 10], s: 0.9},
				{p: [ISLAND[0] - 10, 7.4, ISLAND[2] - 12], s: 1.0},
			]}
		/>
		{/* garden beds */}
		{[0, 1, 2, 3, 4].map((i) => (
			<T key={i} shape={{kind: 'sphere', r: 1, seg: 12}} color={['#E8668A', '#FFB0C8', '#F2D84A', '#E8668A', '#C88AE8'][i]} position={[ISLAND[0] + 6 + (i % 3) * 2.4, 7.6 - (i % 3) * 0.4, ISLAND[2] - 3 + i * 1.6]} scale={[1.2, 0.5, 0.9]} outline={0.015} />
		))}
		{mine ? <Headframe3D at={[ISLAND[0] - 4, 7.8, ISLAND[2] + 16]} yaw={Math.PI / 2} /> : null}
	</group>
);

/** The canal pouring over the crater's edge: a muddy cliff with a waterfall. Falls from y=H to 0, toward -x. */
export const CanalFall: React.FC<{frame: number; H?: number; flow?: number}> = ({frame, H = 30, flow = 1}) => {
	const mist: Copy[] = [];
	for (let i = 0; i < 46; i++) {
		const a = rnd(i * 2.3) * Math.PI;
		const r = 2 + rnd(i * 3.1) * 9;
		const t = (frame * 0.015 + rnd(i)) % 1;
		mist.push({p: [-3 - Math.sin(a) * r, 1 + t * 9, Math.cos(a) * r], s: 1.5 + t * 3});
	}
	const bands = ['#7A6248', '#8A7052', '#6A543E', '#94785A', '#76604A'];
	const clods: Copy[] = [];
	for (let i = 0; i < 40; i++) {
		clods.push({p: [-1 - rnd(i * 1.3) * 18, 0.3, (rnd(i * 2.9) - 0.5) * 90], s: [1 + rnd(i) * 3, 0.6 + rnd(i * 4) * 1.5, 1 + rnd(i * 7) * 3], r: [0, rnd(i * 5) * 3, 0]});
	}
	return (
		<group>
			{/* the crater wall: bands of mud and clay, scalloped where it slumped */}
			{bands.map((c, i) => (
				<mesh key={i} position={[30 + i * 0.6, (H / bands.length) * (i + 0.5), 0]}>
					<boxGeometry args={[60, H / bands.length + 0.05, 300]} />
					<meshToonMaterial color={c} />
				</mesh>
			))}
			<mesh position={[31, H + 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[60, 300]} />
				<meshToonMaterial color="#6A9A4A" />
			</mesh>
			<Cypress kind="falltrees" spots={[-80, -55, -36, -20, 18, 30, 52, 74].map((z, i) => ({p: [4 + (i % 3) * 5, H, z] as V3, s: 1.2 + (i % 2) * 0.4}))} />
			{/* canal channel on top, flowing toward the edge */}
			<mesh position={[30, H + 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[60, 12]} />
				<meshToonMaterial color="#5E8A84" />
			</mesh>
			{Array.from({length: 24}, (_, i) => {
				const x = 60 - ((frame * 0.6 * flow + i * 2.6) % 60);
				return <T key={i} shape={{kind: 'box', w: 2, h: 0.05, d: 0.25}} color="#E8F4F0" position={[x, H + 0.28, ((i % 4) - 1.5) * 2.4]} outline={0} shadow={false} />;
			})}
			{/* the lip and the falling sheet */}
			<T shape={{kind: 'cyl', r: 1.2, h: 12, seg: 16}} color="#8ABAB4" position={[-0.6, H - 0.6, 0]} rotation={[Math.PI / 2, 0, 0]} outline={0.02} />
			<CanvasPlane
				w={12}
				h={H}
				px={256}
				dep={`f${frame}`}
				position={[-1.7, H / 2, 0]}
				rotation={[0, -Math.PI / 2, 0]}
				draw={(ctx, W, Hh) => {
					const g = ctx.createLinearGradient(0, 0, W, 0);
					g.addColorStop(0, `rgba(110,140,130,${0.3 * flow})`);
					g.addColorStop(0.15, `rgba(120,150,140,${0.92 * flow})`);
					g.addColorStop(0.85, `rgba(120,150,140,${0.92 * flow})`);
					g.addColorStop(1, `rgba(110,140,130,${0.3 * flow})`);
					ctx.fillStyle = g;
					ctx.fillRect(0, 0, W, Hh);
					for (let i = 0; i < 80; i++) {
						const x = rnd(i * 3.1) * W;
						const y = ((frame * (40 + rnd(i) * 40) + rnd(i * 7) * Hh) % (Hh * 1.3)) - Hh * 0.3;
						ctx.fillStyle = `rgba(240,250,245,${0.75 * flow})`;
						ctx.fillRect(x, y, 3 + rnd(i * 2) * 6, 40 + rnd(i * 5) * 80);
					}
				}}
			/>
			<Many kind="fallmist" geom={() => new THREE.SphereGeometry(1, 10, 8)} items={mist} color="#F2F6F4" outline={0} shadow={false} opacity={0.7} />
			{/* the muddy crater floor, with a growing pool */}
			<mesh position={[-90, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[180, 300]} />
				<meshToonMaterial color="#5A4A36" />
			</mesh>
			<Many kind="fallclods" geom={() => new THREE.DodecahedronGeometry(1, 0)} items={clods} color="#4A3C2C" outline={0.03} />
			<mesh position={[-12, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
				<circleGeometry args={[16, 40]} />
				<meshToonMaterial color="#5E8A84" />
			</mesh>
		</group>
	);
};

/** Gas storage today: a few white tanks and pipes on the far shore. */
export const GasPlant3D: React.FC<{at: V3; yaw?: number}> = ({at, yaw = 0}) => (
	<group position={at} rotation={[0, yaw, 0]}>
		{[-6, 0, 6].map((x) => (
			<T key={x} shape={{kind: 'cyl', r: 2.2, h: 5, seg: 20}} color="#F2F2EE" position={[x, 2.5, 0]} outline={0.03} />
		))}
		<T shape={{kind: 'box', w: 18, h: 0.5, d: 0.5}} color="#E8C84A" position={[0, 1.2, 3]} outline={0.02} />
		<T shape={{kind: 'box', w: 0.5, h: 0.5, d: 6}} color="#E8C84A" position={[9, 1.2, 0]} outline={0.02} />
		<T shape={{kind: 'box', w: 5, h: 3, d: 4}} color="#C8CCD4" position={[12, 1.5, -2]} outline={0.03} />
	</group>
);

// ---------------------------------------------------------------- HUD

/** Top-right: the time of day and how deep you are. */
export const MineHud: React.FC<{frame: number; clock: string; depth?: number; at?: number; until?: number; warn?: boolean}> = ({frame, clock, depth, at = 0, until, warn = false}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 10));
	if (p <= 0.01) {
		return null;
	}
	const blink = warn && Math.floor(frame / 8) % 2 === 0;
	return (
		<div style={{position: 'absolute', left: 1630, top: 225, transform: `translate(-50%, -50%) translateY(${(1 - p) * -50}px)`, opacity: p, width: 430, padding: '10px 20px 12px', background: 'rgba(10,10,20,0.88)', border: `3px solid ${warn ? UI.red : UI.yellow}`, borderRadius: 18, fontFamily: FONT, fontWeight: 700, color: UI.cream}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
				<span style={{fontSize: 22, letterSpacing: 2, color: UI.yellow}}>TIME</span>
				<span style={{fontSize: 40, fontFamily: `${PLATE}, ${FONT}`}}>{clock}</span>
			</div>
			{depth !== undefined ? (
				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
					<span style={{fontSize: 22, letterSpacing: 2, color: warn ? (blink ? UI.red : UI.cream) : UI.cyan}}>{depth > 0 ? 'UNDERGROUND' : 'SURFACE'}</span>
					<span style={{fontSize: 40, fontFamily: `${PLATE}, ${FONT}`, color: UI.cyan}}>{depth > 0 ? `${Math.round(depth).toLocaleString('en-US')} FT` : '0 FT'}</span>
				</div>
			) : null}
		</div>
	);
};

/** Darken the whole frame (the mine lights going off); `lamps` are headlamp glows drawn on top. */
export const Blackout: React.FC<{k: number; cam: Cam3; lamps?: V3[]}> = ({k, cam, lamps = []}) =>
	k > 0.01 ? (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill style={{background: '#020205', opacity: k * 0.93}} />
			{lamps.map((p, i) => {
				const [x, y] = project(cam, p);
				return <div key={i} style={{position: 'absolute', left: x - 130, top: y - 130, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,248,210,0.95) 0%, rgba(255,240,180,0.35) 18%, rgba(255,240,180,0) 60%)', opacity: k}} />;
			})}
		</AbsoluteFill>
	) : null;

/** The mine's light signal: off-on three times starting at `at` (each blink about 0.5 s). Returns 0..1 darkness. */
export const flicker = (frame: number, at: number, times = 3, len = 14) => {
	const t = frame - at;
	if (t < 0 || t >= times * len * 2) {
		return 0;
	}
	return t % (len * 2) < len ? 1 : 0;
};
