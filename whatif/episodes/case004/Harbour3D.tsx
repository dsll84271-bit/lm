/**
 * A stylised 3D Pearl Harbor for Case File 004: Ford Island, Battleship Row
 * (seven hulls in their 7 December moorings), incoming formations from the
 * north, and smoke once the attack starts. Built from simple shapes in
 * Three.js; it is a diagram, not a reconstruction.
 */
import {useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {clamp} from '../../docs-kit/kit';

type V3 = [number, number, number];

// Ford Island outline (x east, z south), roughly its long oval with a pointed NE end
const ISLAND: [number, number][] = [
	[-34, 6], [-30, -4], [-20, -10], [-6, -13], [10, -12], [24, -9], [36, -3], [42, 3], [38, 9], [24, 12], [6, 13], [-12, 13], [-26, 11],
];

// hulls along the island's south-east shore: [x, z, outboard?, lost?]
const HULLS: [number, number, boolean, boolean][] = [
	[-22, 17, false, false], // California
	[-8, 17, false, false], // Maryland
	[-8, 22.5, true, true], // Oklahoma
	[6, 17, false, false], // Tennessee
	[6, 22.5, true, false], // West Virginia
	[19, 16.5, false, true], // Arizona
	[31, 14, false, false], // Nevada
];

const Island: React.FC = () => {
	const geo = useMemo(() => {
		const s = new THREE.Shape();
		ISLAND.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z)));
		s.closePath();
		const g = new THREE.ExtrudeGeometry(s, {depth: 1.2, bevelEnabled: true, bevelSize: 0.8, bevelThickness: 0.4, bevelSegments: 2});
		g.rotateX(Math.PI / 2);
		return g;
	}, []);
	return (
		<mesh geometry={geo} position={[0, 1.2, 0]}>
			<meshStandardMaterial color="#a9a083" roughness={0.95} />
		</mesh>
	);
};

const Hull: React.FC<{x: number; z: number; burn: number; lost: boolean}> = ({x, z, burn, lost}) => {
	const geo = useMemo(() => {
		const s = new THREE.Shape();
		s.moveTo(-5.5, 0);
		s.lineTo(-4.6, -1.1);
		s.lineTo(4.2, -1.1);
		s.lineTo(5.8, 0);
		s.lineTo(4.2, 1.1);
		s.lineTo(-4.6, 1.1);
		s.closePath();
		const g = new THREE.ExtrudeGeometry(s, {depth: 0.9, bevelEnabled: false});
		g.rotateX(-Math.PI / 2);
		return g;
	}, []);
	const c = new THREE.Color('#5b6672').lerp(new THREE.Color(lost ? '#3a2a22' : '#4a4038'), burn);
	return (
		<group position={[x, 0, z]} rotation={[0, 0.12, 0]}>
			<mesh geometry={geo}>
				<meshStandardMaterial color={c} roughness={0.7} metalness={0.2} />
			</mesh>
			<mesh position={[0, 1.3, 0]}>
				<boxGeometry args={[2.4, 0.9, 1.2]} />
				<meshStandardMaterial color={c} roughness={0.7} />
			</mesh>
			<mesh position={[-1.8, 2.2, 0]}>
				<cylinderGeometry args={[0.18, 0.25, 1.8, 6]} />
				<meshStandardMaterial color={c} />
			</mesh>
			{burn > 0 && (
				<pointLight position={[0, 2.5, 0]} color="#ff8a3c" intensity={burn * (lost ? 60 : 25)} distance={14} />
			)}
		</group>
	);
};

let SMOKE_TEX: THREE.Texture | null = null;
const smokeTex = () => {
	if (SMOKE_TEX) return SMOKE_TEX;
	const c = document.createElement('canvas');
	c.width = c.height = 128;
	const g = c.getContext('2d')!;
	const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
	gr.addColorStop(0, 'rgba(255,255,255,1)');
	gr.addColorStop(0.45, 'rgba(255,255,255,.55)');
	gr.addColorStop(1, 'rgba(255,255,255,0)');
	g.fillStyle = gr;
	g.fillRect(0, 0, 128, 128);
	SMOKE_TEX = new THREE.CanvasTexture(c);
	return SMOKE_TEX;
};

/** Rising smoke: soft sprites drifting south-west with the trade wind. */
const Smoke: React.FC<{x: number; z: number; t: number; big: boolean; seed: number}> = ({x, z, t, big, seed}) => {
	const puffs = big ? 34 : 20;
	const tex = smokeTex();
	return (
		<group position={[x, 1.5, z]}>
			{Array.from({length: puffs}).map((_, i) => {
				const rnd = Math.sin(seed * 91.7 + i * 12.9898) * 43758.5453;
				const jit = rnd - Math.floor(rnd);
				const life = (t * 0.35 + i / puffs) % 1;
				const h = life * (big ? 30 : 17);
				const r = (big ? 3 : 2) + life * (big ? 11 : 7);
				const op = Math.min(1, t * 1.5) * Math.sin(Math.PI * Math.min(1, life * 1.15)) * (big ? 0.5 : 0.38);
				const col = life < 0.12 ? '#6b4a30' : life < 0.3 ? '#3b3533' : '#2a2b2f';
				return (
					<sprite key={i} position={[-h * 0.5 + (jit - 0.5) * 3, h, h * 0.22 + (jit - 0.5) * 2]} scale={[r, r, 1]}>
						<spriteMaterial map={tex} color={col} transparent opacity={op} depthWrite={false} />
					</sprite>
				);
			})}
		</group>
	);
};

const Plane: React.FC<{p: V3}> = ({p}) => (
	<group position={p} rotation={[0, Math.PI, 0]}>
		<mesh rotation={[Math.PI / 2, 0, 0]}>
			<coneGeometry args={[0.35, 2.2, 6]} />
			<meshStandardMaterial color="#c9c7bd" />
		</mesh>
		<mesh position={[0, 0, 0.2]}>
			<boxGeometry args={[3.2, 0.08, 0.6]} />
			<meshStandardMaterial color="#c9c7bd" />
		</mesh>
	</group>
);

export const Harbour3D: React.FC<{
	d: number;
	cam: {from: V3; to: V3; look: V3; lookTo?: V3};
	planesAt?: number; // frame the formations appear
	fireAt?: number; // frame the attack starts
}> = ({d, cam, planesAt, fireAt}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const e = interpolate(frame, [0, d], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
	const pos = cam.from.map((v, i) => v + (cam.to[i] - v) * e) as V3;
	const lt = cam.lookTo ?? cam.look;
	const look = cam.look.map((v, i) => v + (lt[i] - v) * e) as V3;
	const burn = fireAt === undefined ? 0 : interpolate(frame, [fireAt, fireAt + 40], [0, 1], clamp);
	const smokeT = fireAt === undefined ? 0 : Math.max(0, (frame - fireAt) / 30);
	// three V formations coming in from the north, over the island, toward Battleship Row
	const planes: V3[] = [];
	if (planesAt !== undefined && frame >= planesAt) {
		const k = (frame - planesAt) / 30;
		[-14, 0, 14].forEach((ox, g) => {
			for (let j = 0; j < 5; j++) {
				const side = j === 0 ? 0 : (j % 2 ? 1 : -1) * Math.ceil(j / 2);
				planes.push([ox + side * 2.6, 9 + g, -70 + k * 22 + Math.abs(side) * -2.4 - g * 5]);
			}
		});
	}
	return (
		<ThreeCanvas width={width} height={height} camera={{fov: 40, near: 0.1, far: 800, position: pos}} style={{background: '#9fb2bf'}}>
			<CameraLook look={look} pos={pos} />
			<fog attach="fog" args={['#a9b7c0', 60, 220]} />
			<ambientLight intensity={0.55} />
			<directionalLight position={[-60, 80, 30]} intensity={1.6} color="#ffe7c4" />
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
				<planeGeometry args={[800, 800]} />
				<meshStandardMaterial color="#2f4d63" roughness={0.35} metalness={0.25} />
			</mesh>
			{/* far shores so the harbour reads as enclosed */}
			<mesh position={[0, 0.6, -120]}>
				<boxGeometry args={[500, 1.2, 120]} />
				<meshStandardMaterial color="#6f7a55" roughness={1} />
			</mesh>
			<mesh position={[150, 0.6, 30]}>
				<boxGeometry args={[160, 1.2, 300]} />
				<meshStandardMaterial color="#6f7a55" roughness={1} />
			</mesh>
			<Island />
			{HULLS.map(([x, z, , lost], i) => (
				<Hull key={i} x={x} z={z} burn={burn} lost={lost} />
			))}
			{smokeT > 0 && HULLS.map(([x, z, , lost], i) => <Smoke key={i} x={x} z={z} t={smokeT + i * 0.13} big={lost} seed={i + 1} />)}
			{planes.map((p, i) => (
				<Plane key={i} p={p} />
			))}
		</ThreeCanvas>
	);
};

const CameraLook: React.FC<{look: V3; pos: V3}> = ({look, pos}) => {
	// re-aim the canvas camera on every frame
	const {camera} = useThree();
	camera.position.set(...pos);
	camera.lookAt(...look);
	camera.updateProjectionMatrix();
	return null;
};
