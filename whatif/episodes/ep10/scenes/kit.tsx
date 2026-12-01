import {loadFont} from '@remotion/fonts';
import React, {useMemo} from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import * as THREE from 'three';
import {FONT} from '../../../brand/fonts';
import {person, YOU, type Look} from '../../../characters/Hero';
import {lerp, pop, span} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {Ground} from '../../../three/giant3d';
import {CanvasPlane} from '../../../three/props3d2';
import type {Light3} from '../../../three/Stage3D';
import {Glow, T} from '../../../three/toon';
import {SHOTS} from '../timeline';

// Shared pieces for Episode 10 (frozen for 1,000 years): who's in it, the
// cryo hall and its pods, the 2026 clinic, the control panel, the warming
// coil, and the on-screen clocks (backup power, the year).

export type V3 = [number, number, number];

export const HAND = 'Caveat';
export const PLATE = 'Oswald';
loadFont({family: HAND, url: staticFile('fonts/Caveat-700.woff2'), weight: '700'});
loadFont({family: PLATE, url: staticFile('fonts/Oswald-700.woff2'), weight: '700'});

/** The first frame of a shot in the whole episode. */
export const startOf = (id: string) => SHOTS.find((s) => s.id === id)?.from ?? 0;

export const P10: Record<string, Look> = {
	keeper: person('#E8BC94', '#8C909E', 'long', '#3A2620', {collar: true}),
	ancestor: person('#E8BC94', '#6A5A7A', 'long', '#3A2620', {collar: true}),
	doctor: person('#C89270', '#F4F2FF', 'short', '#2A1E2E', {collar: true, glasses: true}),
	mum: person('#F2C8A0', '#E8453C', 'bun', '#6A3A2A'),
	friend: person('#8A5A3A', '#FFB020', 'spiky', '#1A1414'),
	future1: person('#D8A27A', '#7A8090', 'short', '#2A2A3A', {collar: true}),
	future2: person('#F0D0B0', '#9AA0B0', 'cap', '#5A4A3A', {collar: true}),
	tech1: person('#E0B890', '#2E8AE8', 'cap', '#2A1E2E'),
	tech2: person('#9A6A4A', '#3AB87A', 'short', '#1A1414'),
	tech3: person('#F2D0B0', '#E87A3C', 'long', '#C89A4A'),
	tech4: person('#C8A080', '#7A4AE8', 'none', '#1A1414'),
	tech5: person('#FFD8B8', '#D8D8E8', 'bun', '#8A5A2A', {collar: true}),
	tech6: person('#B07A5A', '#5AC8C8', 'spiky', '#2A1E2E', {collar: true}),
};
export {YOU};
export const TECHS = [P10.tech1, P10.tech2, P10.tech3, P10.tech4, P10.tech5, P10.tech6];

// ---------------------------------------------------------------- light

const L = (sky: string, ground: string, ambient: number, sun: V3, sunColor: string, intensity: number, rimColor: string, rim: number, extra: Partial<Light3> = {}): Light3 => ({
	sky,
	ground,
	ambient,
	sun: {from: sun, color: sunColor, intensity},
	rim: {from: [-sun[0], sun[1] * 0.4, -sun[2]], color: rimColor, intensity: rim},
	shadow: {size: 12, far: 60, at: [0, 0, -2]},
	...extra,
});

const AISLE: Light3['points'] = [
	{at: [0, 4.6, 2], color: '#7FE0FF', intensity: 3, distance: 10},
	{at: [0, 4.6, -8], color: '#7FE0FF', intensity: 3, distance: 12},
	{at: [0, 4.6, -20], color: '#7FE0FF', intensity: 3, distance: 14},
];

/** The cryo hall. `red` 0..1 adds the alarm; `dark` 0..1 is the blackout. */
export const hallLight = (red = 0, dark = 0, extraPoints: NonNullable<Light3['points']> = []): Light3 => {
	const lit = 1 - dark * 0.8;
	return L(
		red > 0.5 ? '#6A3A5A' : '#3A5A8A',
		'#0A0E1A',
		(1.15 - red * 0.25) * lit,
		[4, 9, 7],
		red > 0.5 ? '#FFC8C8' : '#CFE4FF',
		1.6 * lit,
		'#7FE0FF',
		1.6 * (1 - dark * 0.7),
		{
			fog: {color: dark > 0.5 ? '#02040A' : '#081024', near: 10, far: 48},
			points: [...(AISLE ?? []).map((p) => ({...p, intensity: p.intensity * (1 - dark) * (1 - red * 0.5)})), ...(red > 0 ? [{at: [3, 4, 1] as V3, color: '#FF3A3A', intensity: 5 * red, distance: 14}, {at: [-3, 4, -6] as V3, color: '#FF3A3A', intensity: 5 * red, distance: 14}] : []), ...extraPoints],
		},
	);
};

export const LIGHT10 = {
	clinic: L('#FFF4E8', '#8A8AA0', 1.45, [5, 9, 8], '#FFFFFF', 2.2, '#7FE0FF', 1.2, {shadow: {size: 8, far: 40, at: [0, 0, 0]}}),
	studio: L('#D8D0FF', '#3A2E80', 1.35, [4, 9, 8], '#FFFFFF', 2.4, '#FF8AD8', 1.8, {shadow: {size: 8, far: 40, at: [0, 0, 0]}}),
	lab: L('#F2F8FF', '#7A8AA0', 1.4, [5, 9, 6], '#FFFFFF', 2.3, '#7FE0FF', 1.3, {shadow: {size: 8, far: 40, at: [0, 0, 0]}}),
	snow: L('#DCEBFF', '#8A9AB8', 1.35, [-4, 8, 6], '#F4F8FF', 2.0, '#BFE0FF', 1.2, {shadow: {size: 4, far: 30, at: [0, 0, 0]}}),
	spring: L('#E8FFD8', '#5A8A3A', 1.35, [-4, 8, 6], '#FFF6D8', 2.6, '#FFE0A0', 1.3, {shadow: {size: 4, far: 30, at: [0, 0, 0]}}),
	memory: L('#FFE8C8', '#8A6A4A', 1.4, [5, 9, 8], '#FFE8C0', 2.2, '#FFC890', 1.2, {shadow: {size: 8, far: 40, at: [0, 0, 0]}}),
	space: L('#9AA8FF', '#140E3A', 0.9, [8, 4, 6], '#FFFFFF', 3.0, '#7FE0FF', 1.0, {shadow: {size: 4, far: 40, at: [0, 0, 0]}}),
};

export const BG10 = {
	hall: '#060A16',
	dark: '#010205',
	clinic: '#E8F0F4',
	studio: '#2A1E66',
	lab: '#DCE8F2',
	snow: 'linear-gradient(#9FB8DA 0%, #E8F2FF 70%)',
	spring: 'linear-gradient(#7AC8F0 0%, #DFF6FF 70%)',
	memory: '#F2DEC0',
	space: 'radial-gradient(ellipse at 60% 40%, #1E1A5A 0%, #05030C 70%)',
};

// ---------------------------------------------------------------- frost

const rand = (seed: number) => {
	let s = seed;
	return () => {
		s = (s * 16807) % 2147483647;
		return (s - 1) / 2147483646;
	};
};

const frostCache: Record<string, THREE.CanvasTexture> = {};
/** A frost pattern for the curved pod glass: feathery crystals, with an optional clear patch where the face is. */
const frostTex = (hole: boolean) => {
	const key = hole ? 'hole' : 'full';
	if (frostCache[key]) {
		return frostCache[key];
	}
	const W = 512;
	const H = 1024;
	const c = document.createElement('canvas');
	c.width = W;
	c.height = H;
	const ctx = c.getContext('2d')!;
	const r = rand(7);
	// A milky base, thicker at the bottom and edges.
	const g = ctx.createLinearGradient(0, 0, 0, H);
	g.addColorStop(0, 'rgba(230,246,255,0.55)');
	g.addColorStop(1, 'rgba(240,250,255,0.85)');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, W, H);
	// Feathery crystals: branching strokes.
	const branch = (x: number, y: number, a: number, len: number, depth: number) => {
		const x2 = x + Math.cos(a) * len;
		const y2 = y + Math.sin(a) * len;
		ctx.strokeStyle = `rgba(255,255,255,${0.35 + depth * 0.12})`;
		ctx.lineWidth = 0.6 + depth * 0.7;
		ctx.beginPath();
		ctx.moveTo(x, y);
		ctx.lineTo(x2, y2);
		ctx.stroke();
		if (depth > 0) {
			for (let k = 1; k <= 3; k++) {
				const t = k / 4;
				const bx = x + (x2 - x) * t;
				const by = y + (y2 - y) * t;
				branch(bx, by, a + 0.7, len * 0.45, depth - 1);
				branch(bx, by, a - 0.7, len * 0.45, depth - 1);
			}
		}
	};
	for (let i = 0; i < 70; i++) {
		branch(r() * W, r() * H, r() * Math.PI * 2, 40 + r() * 90, 2);
	}
	for (let i = 0; i < 2400; i++) {
		ctx.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.4})`;
		ctx.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2);
	}
	if (hole) {
		// A wiped patch over the face (u 0.5, about 62% of the way up).
		ctx.globalCompositeOperation = 'destination-out';
		const cx = W * 0.5;
		const cy = H * 0.36;
		const rg = ctx.createRadialGradient(cx, cy, 30, cx, cy, 170);
		rg.addColorStop(0, 'rgba(0,0,0,1)');
		rg.addColorStop(0.6, 'rgba(0,0,0,0.85)');
		rg.addColorStop(1, 'rgba(0,0,0,0)');
		ctx.fillStyle = rg;
		ctx.save();
		ctx.translate(cx, cy);
		ctx.scale(1, 1.25);
		ctx.translate(-cx, -cy);
		ctx.fillRect(0, 0, W, H);
		ctx.restore();
		ctx.globalCompositeOperation = 'source-over';
	}
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	frostCache[key] = t;
	return t;
};

// ---------------------------------------------------------------- the pod

export const POD = {r: 0.64, base: 0.22, h: 2.3, top: 2.52};

/**
 * A standing cryo pod, facing +z. The sleeper stands on the base at
 * (0, POD.base, 0). `open` swings the curved glass lid out to the left; `frost`
 * mists the glass (with a wiped patch over the face if `hole`); `display` is
 * the red year on the top; `glow` the blue light round the base.
 */
export const Pod3D: React.FC<{at: V3; rot?: number; open?: number; frost?: number; hole?: boolean; display?: string; displayColor?: string; glow?: number; children?: React.ReactNode; scale?: number}> = ({
	at,
	rot = 0,
	open = 0,
	frost = 0.8,
	hole = true,
	display,
	displayColor = '#FF3A3A',
	glow = 1,
	children,
	scale = 1,
}) => {
	const {r, base, h, top} = POD;
	const tex = frostTex(hole);
	return (
		<group position={at} rotation={[0, rot, 0]} scale={scale}>
			{/* base and top cap */}
			<T shape={{kind: 'cyl', r: r + 0.1, h: base, seg: 40}} color="#2E3448" position={[0, base / 2, 0]} outline={0.015} />
			<T shape={{kind: 'cyl', r: r + 0.12, h: 0.26, seg: 40}} color="#2E3448" position={[0, top + 0.13, 0]} outline={0.015} />
			<T shape={{kind: 'cyl', r: r * 0.6, r2: r * 0.2, h: 0.18, seg: 30}} color="#4A5470" position={[0, top + 0.35, 0]} outline={0.012} />
			<Glow shape={{kind: 'torus', r: r + 0.02, tube: 0.025}} color="#7FE0FF" position={[0, base + 0.01, 0]} rotation={[Math.PI / 2, 0, 0]} opacity={glow} />
			<Glow shape={{kind: 'torus', r: r + 0.04, tube: 0.02}} color="#7FE0FF" position={[0, top - 0.01, 0]} rotation={[Math.PI / 2, 0, 0]} opacity={glow * 0.8} />
			{/* the back shell */}
			<mesh position={[0, base + h / 2, 0]}>
				<cylinderGeometry args={[r + 0.02, r + 0.02, h, 40, 1, true, Math.PI / 2, Math.PI]} />
				<meshToonMaterial color="#B8C4D4" side={THREE.DoubleSide} />
			</mesh>
			<mesh position={[0, base + h / 2, 0]}>
				<cylinderGeometry args={[r + 0.05, r + 0.05, h, 40, 1, true, Math.PI / 2, Math.PI]} />
				<meshBasicMaterial color="#140A28" side={THREE.BackSide} />
			</mesh>
			{/* inside: a soft blue light strip down the back */}
			<Glow shape={{kind: 'box', w: 0.08, h: h * 0.8, d: 0.02}} color="#BFF0FF" position={[0, base + h / 2, -r + 0.02]} opacity={0.6 * glow} />
			{/* side rails and pipes */}
			{[-1, 1].map((s) => (
				<group key={s}>
					<T shape={{kind: 'box', w: 0.08, h: h, d: 0.1}} color="#3A4258" position={[s * (r + 0.02), base + h / 2, 0]} outline={0.01} />
					<T shape={{kind: 'cyl', r: 0.04, h: h, seg: 12}} color="#8A94A8" position={[s * (r + 0.1), base + h / 2, -0.25]} outline={0.008} />
				</group>
			))}
			{/* the lid: clear glass plus frost, hinged on the left edge */}
			<group position={[-r, 0, 0]} rotation={[0, -1.9 * open, 0]}>
				<group position={[r, 0, 0]}>
					<mesh position={[0, base + h / 2, 0]}>
						<cylinderGeometry args={[r, r, h, 40, 1, true, -Math.PI / 2, Math.PI]} />
						<meshStandardMaterial color="#CFEFFF" transparent opacity={0.16} roughness={0.1} metalness={0.2} depthWrite={false} side={THREE.DoubleSide} />
					</mesh>
					{frost > 0.01 ? (
						<mesh position={[0, base + h / 2, 0]}>
							<cylinderGeometry args={[r + 0.005, r + 0.005, h, 40, 1, true, -Math.PI / 2, Math.PI]} />
							<meshBasicMaterial map={tex} transparent opacity={frost} depthWrite={false} toneMapped={false} />
						</mesh>
					) : null}
					{/* the lid's edge seal */}
					<T shape={{kind: 'box', w: 0.05, h: h, d: 0.05}} color="#5A6480" position={[r, base + h / 2, 0.02]} outline={0.006} />
				</group>
			</group>
			{display ? (
				<group position={[0, top + 0.13, r + 0.13]}>
					<T shape={{kind: 'box', w: 0.62, h: 0.2, d: 0.03}} color="#0A0A14" outline={0.008} />
					<CanvasPlane
						w={0.58}
						h={0.17}
						px={300}
						dep={`${display}${displayColor}`}
						position={[0, 0, 0.02]}
						draw={(ctx, W, H) => {
							ctx.fillStyle = '#12060A';
							ctx.fillRect(0, 0, W, H);
							ctx.font = `700 ${Math.round(H * 0.82)}px ${PLATE}, ${FONT}`;
							ctx.textAlign = 'center';
							ctx.textBaseline = 'middle';
							ctx.shadowColor = displayColor;
							ctx.shadowBlur = 14;
							ctx.fillStyle = displayColor;
							ctx.fillText(display, W / 2, H * 0.54);
						}}
					/>
				</group>
			) : null}
			{children}
		</group>
	);
};

/** A pod in the background rows: no outlines, a vague sleeper inside. */
export const FarPod: React.FC<{at: V3; rot: number; glow?: number; seed?: number}> = ({at, rot, glow = 1, seed = 0}) => {
	const {r, base, h, top} = POD;
	const tall = 1.5 + ((seed * 37) % 10) * 0.03;
	return (
		<group position={at} rotation={[0, rot, 0]}>
			<mesh position={[0, base / 2, 0]}>
				<cylinderGeometry args={[r + 0.1, r + 0.1, base, 20]} />
				<meshToonMaterial color="#2E3448" />
			</mesh>
			<mesh position={[0, top + 0.13, 0]}>
				<cylinderGeometry args={[r + 0.12, r + 0.12, 0.26, 20]} />
				<meshToonMaterial color="#2E3448" />
			</mesh>
			<mesh position={[0, base + h / 2, 0]}>
				<cylinderGeometry args={[r, r, h, 20, 1, true, Math.PI / 2, Math.PI]} />
				<meshToonMaterial color="#9AA6BA" side={THREE.DoubleSide} />
			</mesh>
			<mesh position={[0, base + 0.1 + tall / 2, 0]}>
				<capsuleGeometry args={[0.2, tall - 0.4, 4, 10]} />
				<meshToonMaterial color="#5A6A8A" />
			</mesh>
			<mesh position={[0, base + h / 2, 0]}>
				<cylinderGeometry args={[r, r, h, 20, 1, true, -Math.PI / 2, Math.PI]} />
				<meshBasicMaterial color={glow > 0.2 ? '#BFE8FF' : '#5A6A80'} transparent opacity={0.55} depthWrite={false} />
			</mesh>
			<mesh position={[0, base + 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
				<torusGeometry args={[r + 0.02, 0.03, 6, 24]} />
				<meshBasicMaterial color="#7FE0FF" transparent opacity={glow} toneMapped={false} />
			</mesh>
		</group>
	);
};

/** Where the rows of pods stand: x of each row, and how far back they go. */
export const ROWS = {xs: [-4.4, -2.4, 2.4, 4.4], z0: -2.5, step: 1.75, n: 22};

/**
 * The hall: a long dark room, rows of pods either side of an aisle that
 * runs away from the camera (towards -z), light strips in the ceiling.
 * `rowsLit` 0..1 is how far down the hall the lights are on (the lights come
 * back one row at a time); `glow` the blue in the pods.
 */
export const Hall3D: React.FC<{glow?: number; rowsLit?: number; skipNear?: boolean}> = ({glow = 1, rowsLit = 1, skipNear = false}) => {
	const pods = useMemo(() => {
		const out: Array<{at: V3; rot: number; i: number; k: number}> = [];
		ROWS.xs.forEach((x, j) => {
			for (let k = 0; k < ROWS.n; k++) {
				if (skipNear && k === 0 && Math.abs(x) < 3) {
					continue;
				}
				out.push({at: [x, 0, ROWS.z0 - k * ROWS.step], rot: x > 0 ? -Math.PI / 2 : Math.PI / 2, i: j * 100 + k, k});
			}
		});
		return out;
	}, [skipNear]);
	return (
		<group>
			<Ground color="#141A2C" size={140} lines={{every: 1.75, color: '#1E2640', along: 'x'}} />
			{/* aisle stripe */}
			<mesh position={[0, 0.005, -18]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[1.4, 60]} />
				<meshToonMaterial color="#1E2840" />
			</mesh>
			{/* walls and ceiling */}
			{[-1, 1].map((s) => (
				<mesh key={s} position={[s * 6.4, 3.4, -18]}>
					<boxGeometry args={[0.3, 6.8, 64]} />
					<meshToonMaterial color="#1A2236" />
				</mesh>
			))}
			<mesh position={[0, 6.8, -18]}>
				<boxGeometry args={[13, 0.3, 64]} />
				<meshToonMaterial color="#10162A" />
			</mesh>
			<mesh position={[0, 3.4, -46]}>
				<boxGeometry args={[13, 6.8, 0.3]} />
				<meshToonMaterial color="#141A2C" />
			</mesh>
			{/* ribs on the walls */}
			{[...Array(18)].map((_, i) => (
				<group key={i}>
					{[-1, 1].map((s) => (
						<mesh key={s} position={[s * 6.2, 3.4, 4 - i * 3.5]}>
							<boxGeometry args={[0.2, 6.8, 0.3]} />
							<meshToonMaterial color="#232C46" />
						</mesh>
					))}
					<mesh position={[0, 6.6, 4 - i * 3.5]}>
						<boxGeometry args={[12.6, 0.2, 0.3]} />
						<meshToonMaterial color="#232C46" />
					</mesh>
				</group>
			))}
			{/* ceiling light strips, lit row by row */}
			{[-2.4, 2.4].map((x) =>
				[...Array(12)].map((_, i) => {
					const on = rowsLit * 12 > i ? 1 : 0;
					return (
						<mesh key={`${x}${i}`} position={[x, 6.6, 1 - i * 3.6]}>
							<boxGeometry args={[0.3, 0.06, 2.4]} />
							<meshBasicMaterial color={on ? '#DFF6FF' : '#1A2030'} toneMapped={false} />
						</mesh>
					);
				}),
			)}
			{pods.map((p) => (
				<FarPod key={p.i} at={p.at} rot={p.rot} seed={p.i} glow={glow * (rowsLit * ROWS.n >= p.k ? 1 : 0.15)} />
			))}
		</group>
	);
};

// ---------------------------------------------------------------- the control panel

export type PanelState = {gen?: boolean; nitro?: boolean; vent?: boolean; lever?: number; lit?: boolean; torch?: boolean};

/**
 * The old 2026 control panel: a slanted console with three labelled switches
 * and a big red lever on the right. Faces +z. `lever` 0 = up, 1 = pulled down.
 */
export const Console3D: React.FC<{at: V3; rot?: number; s?: PanelState}> = ({at, rot = 0, s = {}}) => {
	const {gen = false, nitro = false, vent = false, lever = 0, lit = true} = s;
	const dep = `${gen}${nitro}${vent}${lit}`;
	return (
		<group position={at} rotation={[0, rot, 0]}>
			<T shape={{kind: 'box', w: 2.4, h: 1.0, d: 0.8}} color="#4A5266" position={[0, 0.5, 0]} outline={0.015} />
			<T shape={{kind: 'box', w: 2.4, h: 1.6, d: 0.3}} color="#3A4256" position={[0, 1.6, -0.3]} outline={0.015} />
			<group position={[0, 1.05, 0.05]} rotation={[-0.75, 0, 0]}>
				<T shape={{kind: 'box', w: 2.3, h: 0.05, d: 0.78}} color="#2A3040" outline={0.01} />
				<CanvasPlane
					w={2.2}
					h={0.7}
					px={1024}
					dep={dep}
					position={[0, 0.03, 0]}
					rotation={[-Math.PI / 2, 0, 0]}
					draw={(ctx, W, H) => {
						ctx.fillStyle = '#1C2230';
						ctx.fillRect(0, 0, W, H);
						const items: Array<[string, boolean]> = [
							['BACKUP GENERATOR', gen],
							['NITROGEN RESERVE', nitro],
							['VENT', vent],
						];
						items.forEach(([t, on], i) => {
							const x = W * (0.17 + i * 0.27);
							ctx.fillStyle = '#E8E2C8';
							ctx.fillRect(x - W * 0.12, H * 0.1, W * 0.24, H * 0.22);
							ctx.fillStyle = '#141414';
							ctx.font = `700 ${Math.round(H * 0.11)}px ${PLATE}, ${FONT}`;
							ctx.textAlign = 'center';
							ctx.textBaseline = 'middle';
							ctx.fillText(t, x, H * 0.215);
							ctx.fillStyle = on ? '#4CFF7A' : lit ? '#5A1A1A' : '#2A1010';
							ctx.beginPath();
							ctx.arc(x, H * 0.78, H * 0.07, 0, Math.PI * 2);
							ctx.fill();
							ctx.font = `700 ${Math.round(H * 0.08)}px ${PLATE}, ${FONT}`;
							ctx.fillStyle = '#9AA4B8';
							ctx.fillText(on ? 'ON' : 'OFF', x + W * 0.07, H * 0.78);
						});
					}}
				/>
				{/* the three switches */}
				{[gen, nitro, vent].map((on, i) => (
					<group key={i} position={[-0.75 + i * 0.6, 0.04, 0.02]}>
						<T shape={{kind: 'box', w: 0.16, h: 0.04, d: 0.2}} color="#14141E" outline={0.006} />
						<T shape={{kind: 'cyl', r: 0.025, h: 0.16, seg: 10}} color="#C9D2DC" position={[0, 0.08, 0]} rotation={[on ? -0.6 : 0.6, 0, 0]} outline={0.006} />
					</group>
				))}
			</group>
			{/* the big red lever, on the right */}
			<group position={[1.45, 1.1, 0.1]}>
				<T shape={{kind: 'box', w: 0.3, h: 0.5, d: 0.3}} color="#2A3040" outline={0.012} />
				<group position={[0.16, 0.05, 0]} rotation={[lerp(-0.9, 0.9, lever), 0, 0]}>
					<T shape={{kind: 'cyl', r: 0.035, h: 0.7, seg: 12}} color="#C9D2DC" position={[0.02, 0.35, 0]} outline={0.008} />
					<T shape={{kind: 'sphere', r: 0.09}} color="#E8303A" position={[0.02, 0.72, 0]} outline={0.01} />
				</group>
				<T shape={{kind: 'box', w: 0.34, h: 0.12, d: 0.05}} color="#E8D24A" position={[0, -0.32, 0.16]} outline={0.006} />
			</group>
			{/* old screens on the back panel */}
			{[-0.7, 0, 0.7].map((x, i) => (
				<group key={x} position={[x, 1.75, -0.14]}>
					<T shape={{kind: 'box', w: 0.56, h: 0.42, d: 0.04}} color="#14141E" outline={0.008} />
					<Glow shape={{kind: 'box', w: 0.5, h: 0.36, d: 0.01}} color={lit ? ['#1E6A4A', '#1E4A6A', '#6A1E2A'][i] : '#06080C'} position={[0, 0, 0.025]} />
				</group>
			))}
		</group>
	);
};

// ---------------------------------------------------------------- warming coil

/** The nanowarming coil: a copper ring that glows gold, with a buzz of gold dots. */
export const Coil3D: React.FC<{at: V3; r?: number; glow: number; frame: number; s?: number}> = ({at, r = 0.95, glow, frame, s = 1}) => (
	<group position={at} scale={s}>
		{[0, 0.09, 0.18].map((y) => (
			<T key={y} shape={{kind: 'torus', r, tube: 0.045}} color="#C87A3A" position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
		))}
		<Glow shape={{kind: 'torus', r, tube: 0.09}} color="#FFD84A" position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]} opacity={glow * 0.55} />
		{glow > 0.05
			? [...Array(26)].map((_, i) => {
					const a = i * 0.9 + frame * 0.12;
					const rr = r * (0.3 + ((i * 7) % 10) / 14);
					return <Glow key={i} shape={{kind: 'sphere', r: 0.025}} color="#FFE88A" position={[Math.cos(a) * rr, 0.09 + Math.sin(frame * 0.2 + i) * 0.25, Math.sin(a) * rr]} opacity={glow} />;
				})
			: null}
	</group>
);

// ---------------------------------------------------------------- the 2026 clinic

/** A bright clinic room, the window at the back looking out on the city at night. Fireworks go off in the window from `fw`. */
export const Clinic3D: React.FC<{frame: number; fw?: number; w?: number; d?: number; seed?: number; wall?: string; sky?: string; city?: number; clock?: boolean}> = ({frame, fw = 9999, w = 12, d = 9, seed = 0, wall = '#E4EEF4', sky = '#141A48', city = 1, clock = true}) => {
	const h = 4;
	return (
		<group>
			<mesh position={[0, -0.05, 0]}>
				<boxGeometry args={[w, 0.1, d]} />
				<meshToonMaterial color="#B8C6D4" />
			</mesh>
			{[...Array(10)].map((_, i) => (
				<mesh key={i} position={[-w / 2 + 0.6 + i * 1.2, 0.006, 0]}>
					<boxGeometry args={[0.02, 0.01, d]} />
					<meshBasicMaterial color="#9AA8B8" />
				</mesh>
			))}
			<mesh position={[0, h / 2, -d / 2]}>
				<boxGeometry args={[w, h, 0.2]} />
				<meshToonMaterial color={wall} />
			</mesh>
			{[-1, 1].map((s) => (
				<mesh key={s} position={[(s * w) / 2, h / 2, 0]}>
					<boxGeometry args={[0.2, h, d]} />
					<meshToonMaterial color={wall} />
				</mesh>
			))}
			<mesh position={[0, 0.6, -d / 2 + 0.12]}>
				<boxGeometry args={[w, 0.04, 0.04]} />
				<meshToonMaterial color="#7FC8E8" />
			</mesh>
			{/* the big window */}
			<group position={[1.6, 2.0, -d / 2 + 0.12]}>
				<T shape={{kind: 'box', w: 4.2, h: 2.4, d: 0.1}} color="#FFFFFF" outline={0.01} />
				<Glow shape={{kind: 'box', w: 4.0, h: 2.2, d: 0.02}} color={sky} position={[0, 0, 0.06]} />
				{/* the city */}
				{[...Array(16)].map((_, i) => {
					const bh = (0.3 + ((i * 53 + seed * 31) % 9) * 0.1) * city;
					return (
						<group key={i}>
							<Glow shape={{kind: 'box', w: 0.22, h: bh, d: 0.01}} color="#232A5A" position={[-1.85 + i * 0.25, -1.1 + bh / 2, 0.08]} />
							{[...Array(Math.floor(bh / 0.12))].map((_, k) => (
								<Glow key={k} shape={{kind: 'box', w: 0.04, h: 0.04, d: 0.01}} color="#FFD98A" position={[-1.85 + i * 0.25 + ((k % 2) - 0.5) * 0.08, -1.05 + k * 0.12, 0.09]} opacity={(i + k) % 3 ? 0.9 : 0.2} />
							))}
						</group>
					);
				})}
				{/* fireworks */}
				{[0, 1, 2, 3, 4, 5].map((n) => {
					const t0 = fw + n * 14;
					const t = (frame - t0) / 34;
					if (t < 0 || t > 1) {
						return null;
					}
					const cx = -1.4 + ((n * 1.13) % 2.8);
					const cy = 0.1 + ((n * 0.71) % 0.8);
					const col = ['#FF5A8A', '#FFD84A', '#7FE0FF', '#7CF2A0', '#FF8A3D', '#C88AFF'][n];
					return [...Array(14)].map((_, k) => {
						const a = (k / 14) * Math.PI * 2;
						const rr = 0.5 * Math.sqrt(t);
						return <Glow key={`${n}${k}`} shape={{kind: 'sphere', r: 0.035, seg: 8}} color={col} position={[cx + Math.cos(a) * rr, cy + Math.sin(a) * rr - t * t * 0.2, 0.1]} opacity={1 - t} />;
					});
				})}
				<T shape={{kind: 'box', w: 0.06, h: 2.2, d: 0.06}} color="#FFFFFF" position={[0, 0, 0.08]} outline={0} />
			</group>
			{/* a heart monitor on a stand */}
			<group position={[-3.4, 0, -2.6]}>
				<T shape={{kind: 'cyl', r: 0.04, h: 1.5, seg: 10}} color="#C9D2DC" position={[0, 0.75, 0]} />
				<T shape={{kind: 'cyl', r: 0.3, h: 0.04, seg: 20}} color="#8A94A8" position={[0, 0.02, 0]} />
				<T shape={{kind: 'box', w: 0.7, h: 0.5, d: 0.12}} color="#2A3040" position={[0, 1.6, 0]} outline={0.01} />
				<Glow shape={{kind: 'box', w: 0.62, h: 0.42, d: 0.01}} color="#0A2A1E" position={[0, 1.6, 0.065]} />
				{[...Array(12)].map((_, i) => {
					const x = -0.28 + i * 0.05;
					const ph = (i + frame * 0.3) % 12;
					const y = ph > 5 && ph < 6.2 ? 0.12 : 0;
					return <Glow key={i} shape={{kind: 'box', w: 0.045, h: 0.015, d: 0.01}} color="#4CFF7A" position={[x, 1.58 + y, 0.075]} />;
				})}
			</group>
			{/* the wall clock / calendar */}
			<group position={[-2.2, 2.7, -d / 2 + 0.14]} visible={clock}>
				<T shape={{kind: 'box', w: 1.6, h: 0.6, d: 0.06}} color="#1A1E2A" outline={0.01} />
				<CanvasPlane
					w={1.5}
					h={0.5}
					px={600}
					dep="clock"
					position={[0, 0, 0.04]}
					draw={(ctx, W, H) => {
						ctx.fillStyle = '#0A0C14';
						ctx.fillRect(0, 0, W, H);
						ctx.textAlign = 'center';
						ctx.textBaseline = 'middle';
						ctx.fillStyle = '#7FE0FF';
						ctx.font = `700 ${Math.round(H * 0.44)}px ${PLATE}, ${FONT}`;
						ctx.fillText('11:55 PM', W / 2, H * 0.36);
						ctx.font = `700 ${Math.round(H * 0.24)}px ${PLATE}, ${FONT}`;
						ctx.fillStyle = '#BFD8E8';
						ctx.fillText('31 · 12 · 2026', W / 2, H * 0.78);
					}}
				/>
			</group>
			{/* a bench to sit on */}
			<group position={[-1.3, 0, -0.6]}>
				<T shape={{kind: 'box', w: 1.6, h: 0.12, d: 0.6}} color="#F4F6FA" position={[0, 0.5, 0]} outline={0.012} />
				{[-0.7, 0.7].map((x) => (
					<T key={x} shape={{kind: 'box', w: 0.08, h: 0.48, d: 0.5}} color="#8A94A8" position={[x, 0.24, 0]} outline={0.008} />
				))}
			</group>
		</group>
	);
};

// ---------------------------------------------------------------- small props

/** A 2026 phone. `screen` lights it; `swell` puffs it up (dead battery). */
export const Phone3D: React.FC<{at: V3; rot?: V3; screen?: number; swell?: number}> = ({at, rot, screen = 0, swell = 0}) => (
	<group position={at} rotation={rot}>
		<T shape={{kind: 'box', w: 0.075, h: 0.15, d: 0.01 + swell * 0.015}} color="#2A2A36" outline={0.004} />
		<Glow shape={{kind: 'box', w: 0.066, h: 0.138, d: 0.002}} color={screen > 0 ? '#7FA8FF' : '#05060A'} position={[0, 0, 0.006 + swell * 0.008]} opacity={screen > 0 ? screen : 1} />
	</group>
);

/** A glowing cup. */
export const Cup3D: React.FC<{at: V3; glow?: number; frame: number}> = ({at, glow = 1, frame}) => (
	<group position={at}>
		<T shape={{kind: 'cyl', r: 0.055, r2: 0.045, h: 0.12, seg: 20}} color="#E8E2F4" outline={0.006} opacity={0.85} />
		<Glow shape={{kind: 'cyl', r: 0.048, h: 0.02, seg: 20}} color="#FFD84A" position={[0, 0.05, 0]} opacity={glow} />
		{[0, 1, 2].map((i) => (
			<Glow key={i} shape={{kind: 'sphere', r: 0.012, seg: 8}} color="#FFE88A" position={[Math.sin(frame * 0.2 + i * 2) * 0.03, 0.08 + ((frame * 0.004 + i * 0.05) % 0.15), Math.cos(frame * 0.2 + i * 2) * 0.03]} opacity={glow} />
		))}
	</group>
);

/** A handheld torch with its beam. */
export const Torch3D: React.FC<{at: V3; rot?: V3; on?: boolean}> = ({at, rot, on = true}) => (
	<group position={at} rotation={rot}>
		<T shape={{kind: 'cyl', r: 0.025, h: 0.18, seg: 12}} color="#2A2A36" rotation={[Math.PI / 2, 0, 0]} outline={0.004} />
		{on ? <Glow shape={{kind: 'cone', r: 0.5, h: 2.4}} color="#FFF4C8" position={[0, 0, 1.25]} rotation={[-Math.PI / 2, 0, 0]} opacity={0.12} /> : null}
		{on ? <Glow shape={{kind: 'sphere', r: 0.03}} color="#FFFDE8" position={[0, 0, 0.095]} /> : null}
	</group>
);

/** A sheet of old paper in plastic, with your handwriting. */
export const Note3D: React.FC<{at: V3; rot?: V3; s?: number}> = ({at, rot, s = 1}) => (
	<group position={at} rotation={rot} scale={s}>
		<T shape={{kind: 'box', w: 0.24, h: 0.3, d: 0.006}} color="#E8F4FF" outline={0.004} opacity={0.5} />
		<CanvasPlane
			w={0.22}
			h={0.28}
			px={300}
			dep="note"
			position={[0, 0, 0.005]}
			draw={(ctx, W, H) => {
				ctx.fillStyle = '#E8D8A8';
				ctx.fillRect(0, 0, W, H);
				ctx.fillStyle = 'rgba(120,90,40,0.25)';
				for (let i = 0; i < 40; i++) {
					ctx.fillRect((i * 97) % W, (i * 53) % H, 6, 3);
				}
				ctx.fillStyle = '#2A2A6A';
				ctx.textAlign = 'center';
				ctx.font = `700 ${Math.round(W * 0.15)}px ${HAND}`;
				ctx.fillText('To whoever', W / 2, H * 0.3);
				ctx.fillText('wakes me', W / 2, H * 0.44);
				ctx.font = `700 ${Math.round(W * 0.09)}px ${HAND}`;
				ctx.fillText('thank you.', W / 2, H * 0.62);
				ctx.fillText('31 Dec 2026', W / 2, H * 0.82);
			}}
		/>
	</group>
);

// ---------------------------------------------------------------- overlays

const fmt = (sec: number) => {
	const s = Math.max(0, Math.round(sec));
	const h = Math.floor(s / 3600);
	const m = Math.floor((s % 3600) / 60);
	const ss = s % 60;
	return `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
};

/** The backup-power clock: top right, a bar and H:MM:SS. Full at 3 hours. */
export const PowerHud: React.FC<{frame: number; sec: number; at?: number; until?: number; x?: number; y?: number; label?: string}> = ({frame, sec, at = 0, until, x = 1650, y = 200, label = 'BACKUP POWER'}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 10));
	if (p <= 0.01) {
		return null;
	}
	const k = Math.min(1, sec / 10800);
	const col = sec > 3600 ? UI.green : sec > 1800 ? UI.orange : UI.red;
	const blink = sec <= 1800 && sec > 0 && Math.floor(frame / 8) % 2 === 0 ? 0.55 : 1;
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(-50%, -50%) translateY(${(1 - p) * -60}px)`,
				opacity: p,
				width: 440,
				padding: '10px 18px 14px',
				background: 'rgba(8,10,22,0.88)',
				border: `3px solid ${col}`,
				borderRadius: 18,
				boxShadow: `0 0 30px ${col}55`,
				fontFamily: FONT,
				fontWeight: 700,
				color: UI.cream,
			}}
		>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
				<span style={{fontSize: 22, letterSpacing: 2, color: col, whiteSpace: 'nowrap'}}>⚡ {label}</span>
				<span style={{fontSize: 40, whiteSpace: 'nowrap', fontFamily: `${PLATE}, ${FONT}`, opacity: blink, color: sec <= 1800 ? UI.red : UI.cream}}>{fmt(sec)}</span>
			</div>
			<div style={{marginTop: 8, height: 22, borderRadius: 11, background: '#1E2236', overflow: 'hidden'}}>
				<div style={{width: `${k * 100}%`, height: '100%', background: col, borderRadius: 11}} />
			</div>
		</div>
	);
};

/** The power left, at a frame of the whole episode, while you're awake and before the blackout. */
export const powerNow = (globalFrame: number) => {
	const a = startOf('thaw');
	const b = startOf('blackout');
	return lerp(9600, 1800, Math.max(0, Math.min(1, (globalFrame - a) / (b - a))));
};

/** The year: top left, big digits on a dark tag. `spin` adds a blur while it rolls. */
export const YearHud: React.FC<{frame: number; year: number; at?: number; until?: number; x?: number; y?: number; spin?: boolean; size?: number}> = ({frame, year, at = 0, until, x = 250, y = 235, spin = false, size = 76}) => {
	const p = pop(frame, at, 240) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p <= 0.01) {
		return null;
	}
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(-50%, -50%) scale(${p})`,
				padding: '8px 26px 12px',
				background: 'rgba(8,10,22,0.88)',
				border: `3px solid ${UI.cyan}`,
				borderRadius: 18,
				fontFamily: FONT,
				fontWeight: 700,
				textAlign: 'center',
				color: UI.cream,
			}}
		>
			<div style={{fontSize: size * 0.34, letterSpacing: 4, color: UI.cyan}}>YEAR</div>
			<div style={{fontSize: size, lineHeight: 1, fontFamily: `${PLATE}, ${FONT}`, filter: spin ? 'blur(1.2px)' : undefined}}>{Math.round(year)}</div>
		</div>
	);
};

/** Frost creeping in round the edge of the picture. */
export const FrostEdge: React.FC<{amount: number}> = ({amount}) => {
	if (amount <= 0.01) {
		return null;
	}
	const crystals = [];
	const r = rand(11);
	for (let i = 0; i < 90; i++) {
		const side = i % 4;
		const t = r();
		const x = side === 0 ? t * 1920 : side === 1 ? 1920 - r() * 160 * amount : side === 2 ? t * 1920 : r() * 160 * amount;
		const y = side === 0 ? r() * 140 * amount : side === 1 ? t * 1080 : 1080 - r() * 140 * amount;
		const a = r() * Math.PI * 2;
		const len = 30 + r() * 70;
		crystals.push(
			<g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} opacity={0.6}>
				<line x1={0} y1={0} x2={len} y2={0} stroke="#FFFFFF" strokeWidth={2} />
				<line x1={len * 0.3} y1={0} x2={len * 0.5} y2={-len * 0.18} stroke="#FFFFFF" strokeWidth={1.4} />
				<line x1={len * 0.3} y1={0} x2={len * 0.5} y2={len * 0.18} stroke="#FFFFFF" strokeWidth={1.4} />
				<line x1={len * 0.6} y1={0} x2={len * 0.75} y2={-len * 0.12} stroke="#FFFFFF" strokeWidth={1.2} />
				<line x1={len * 0.6} y1={0} x2={len * 0.75} y2={len * 0.12} stroke="#FFFFFF" strokeWidth={1.2} />
			</g>,
		);
	}
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: Math.min(1, amount)}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent ${Math.round(70 - amount * 25)}%, rgba(215,240,255,0.85) 100%)`}} />
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
				{crystals}
			</svg>
		</AbsoluteFill>
	);
};

/** Cold mist rolling along the bottom of the picture. */
export const Mist: React.FC<{frame: number; amount: number; y?: number}> = ({frame, amount, y = 900}) => {
	if (amount <= 0.01) {
		return null;
	}
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: amount}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<defs>
					<filter id="mistblur">
						<feGaussianBlur stdDeviation="28" />
					</filter>
				</defs>
				<g filter="url(#mistblur)">
					{[...Array(12)].map((_, i) => (
						<ellipse key={i} cx={((i * 197 + frame * (1.5 + (i % 3))) % 2400) - 240} cy={y + Math.sin(frame * 0.03 + i) * 30 - (i % 4) * 50} rx={260} ry={90} fill="#E8F6FF" opacity={0.42} />
					))}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** The red alarm wash, pulsing. */
export const RedPulse: React.FC<{frame: number; amount: number}> = ({frame, amount}) =>
	amount > 0.01 ? <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at center, transparent 40%, #FF1A2A 120%)', opacity: amount * (0.45 + 0.4 * Math.max(0, Math.sin(frame * 0.25)))}} /> : null;

/** A pod temperature gauge: a vertical thermometer from -200 to -100 °C with the danger line at -130. */
export const TempGauge: React.FC<{frame: number; at: number; until?: number; temp: number; x: number; y: number; label?: string; h?: number}> = ({frame, at, until, temp, x, y, label = 'POD TEMP', h = 420}) => {
	const p = span(frame, at, at + 10) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p <= 0.01) {
		return null;
	}
	const k = (t: number) => (t + 200) / 100; // 0 at -200, 1 at -100
	const danger = temp > -135;
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * p})`, opacity: p, width: 200, height: h + 110, fontFamily: FONT, fontWeight: 700, color: UI.cream, textAlign: 'center'}}>
			<div style={{fontSize: 26, letterSpacing: 2, color: UI.cyan}}>{label}</div>
			<div style={{position: 'relative', margin: '8px auto', width: 70, height: h, borderRadius: 35, background: 'rgba(8,10,22,0.9)', border: '4px solid #C9D2DC', overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${Math.max(0, Math.min(1, k(temp))) * 100}%`, background: danger ? UI.red : UI.cyan, transition: 'none'}} />
				<div style={{position: 'absolute', left: 0, right: 0, bottom: `${k(-130) * 100}%`, height: 5, background: UI.yellow}} />
			</div>
			<div style={{fontSize: 46, fontFamily: `${PLATE}, ${FONT}`, color: danger ? UI.red : UI.cream}}>{Math.round(temp)}°C</div>
		</div>
	);
};

/** A choice card pair, A on the left and B on the right. */
export const Choice: React.FC<{frame: number; at: number; until?: number; a: string; b: string; pick?: 'a' | 'b'; pickAt?: number; y?: number}> = ({frame, at, until, a, b, pick, pickAt = 9e9, y = 790}) => {
	const out = until === undefined ? 0 : span(frame, until, until + 8);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{[
				['A', a, 620, UI.cyan],
				['B', b, 1300, UI.orange],
			].map(([k, t, x, col], i) => {
				const p = pop(frame, at + i * 6, 220) * (1 - out);
				const chosen = pick && frame >= pickAt ? (pick === 'a') === (i === 0) : null;
				return p > 0.01 ? (
					<div
						key={String(k)}
						style={{
							position: 'absolute',
							left: Number(x),
							top: y,
							transform: `translate(-50%, -50%) scale(${p * (chosen === true ? 1.12 : chosen === false ? 0.85 : 1)})`,
							opacity: chosen === false ? 0.35 : 1,
							display: 'flex',
							alignItems: 'center',
							gap: 18,
							padding: '18px 34px',
							background: 'rgba(14,8,34,0.92)',
							border: `5px solid ${String(col)}`,
							borderRadius: 24,
							fontFamily: FONT,
							fontWeight: 700,
							color: UI.cream,
							fontSize: 54,
							whiteSpace: 'nowrap',
							boxShadow: chosen ? `0 0 40px ${String(col)}` : '0 16px 40px rgba(0,0,0,0.5)',
						}}
					>
						<span style={{background: String(col), color: UI.ink, borderRadius: 14, padding: '0 16px'}}>{String(k)}</span>
						{String(t)}
					</div>
				) : null;
			})}
		</AbsoluteFill>
	);
};

/** A quick teaser grade: a white flash on each cut. */
export const CutFlash: React.FC<{frame: number; at: number[]; color?: string}> = ({frame, at, color = '#FFFFFF'}) => {
	const k = Math.max(0, ...at.map((a) => (frame >= a && frame < a + 6 ? 1 - (frame - a) / 6 : 0)));
	return k > 0 ? <AbsoluteFill style={{background: color, opacity: k * 0.7, pointerEvents: 'none'}} /> : null;
};
