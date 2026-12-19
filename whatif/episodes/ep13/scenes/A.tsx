import React from 'react';
import {AbsoluteFill} from 'remotion';
import * as THREE from 'three';
import {FONT} from '../../../brand/fonts';
import {Many, type Copy} from '../../../three/many';
import {project} from '../../../three/Stage3D';
import {Glow, T} from '../../../three/toon';
import {CutFlash} from '../../ep10/scenes/kit';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Shot3, type Angle3} from '../../../three/shot3';
import {lookFrom} from '../../ep08/scenes/kit';
import {Backdrop, BayTerrain, BayWave, BayWater, BG13, BigRange, Chain, CREW13, groundH, LIGHT13, LocalShore, MapBoat, PLATE, rnd, Rockfall, Runup, Sea13, Son, SPOT, Spray, Troller3D, WaveWall, WL, You, type V3} from './kit';

// Part A: the cold open, the stakes, the roadmap, the bay, the fault, the
// trimlines, the 1936 wave, the evening, the light.

/** The whole bay from the air, at a moment: `front` is the wave front (z), `runup` 0..1. */
export const Aerial: React.FC<{frame: number; front?: number; runup?: number; scar?: number; grow?: number; boats?: boolean; children?: React.ReactNode}> = ({frame, front, runup, scar, grow, boats = true, children}) => (
	<group>
		<BayTerrain front={front} runup={runup} scar={scar} grow={grow} />
		<BayWater frame={frame} />
		<BigRange />
		{boats ? (
			<>
				<MapBoat at={SPOT.edrie} color="#2F6B4F" yaw={0.3} />
				<MapBoat at={SPOT.badger} color="#3A6AA8" yaw={-0.4} />
				<MapBoat at={SPOT.sunmore} color="#B8342A" yaw={0.5} />
			</>
		) : null}
		{children}
	</group>
);

/** Your boat at boat level, with you at the wheel and your son at the rail. `face` for your expression. */
export const YourBoat: React.FC<{frame: number; at?: V3; yaw?: number; pitch?: number; roll?: number; face?: string; sonFace?: string; chain?: number; snap?: number; turn?: number; sonTurn?: number; youAt?: V3; sonAt?: V3; arms?: [number, number]}> = ({frame, at = [0, 0, 0], yaw = 0, pitch = 0, roll = 0, face = 'scared', sonFace = 'scared', chain = 1, snap = 0, turn = Math.PI, sonTurn = Math.PI * 0.85, youAt = [0.6, 1.15, 3.6], sonAt = [-0.8, 1.15, 3.3], arms}) => (
	<Troller3D at={[at[0], at[1] + Math.sin(frame * 0.12) * 0.15, at[2]]} yaw={yaw} pitch={pitch + Math.sin(frame * 0.09) * 0.015} roll={roll + Math.sin(frame * 0.1) * 0.02}>
		<You position={youAt} turn={turn} face={face as never} still lite {...(arms ? {arm: arms} : {})} />
		<Son position={sonAt} turn={sonTurn} face={sonFace as never} still lite />
		{chain > 0 ? <Chain snap={snap} tight={0.7} /> : null}
	</Troller3D>
);

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const wall = cue(l0, 'And a wall');
	const z = lerp(-110, -48, span(frame, 0, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([3.5, 4.6, 17], [-1, 12, -60], 56, {ddist: -3}), lookFrom([-22, 3.2, 18], [9, 9, -24], 46, {ddist: -4})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, wall - 3]}
				angles={angles}
				light={LIGHT13.evening([0, 0, 0], 3000)}
				bg={BG13.evening}
				blur={0}
				far={
					<group>
						<Sea13 frame={frame} />
						<Backdrop />
						<LocalShore at={[-330, 0, 0]} rotY={Math.PI / 2} x0={-900} x1={300} seed={3} />
						<LocalShore at={[330, 0, 0]} rotY={-Math.PI / 2} x0={-300} x1={900} seed={5} />
						<WaveWall z={z} H={30} width={700} frame={frame} />
					</group>
				}
				near={
					<group>
						<YourBoat frame={frame} yaw={0} face="scared" />
						<Spray frame={frame} at={[0, 0, -6]} k={0.5} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="ALASKA · 10:20 PM" x={960} y={200} size={46} frame={frame} at={6} color={UI.cream} />
						<Big text="ABOUT 100 FT TALL" x={960} y={860} size={84} frame={frame} at={wall + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the bay

export const Bay: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const t = cue(l0, 'shaped like');
	const top = cue(l0, 'At the top');
	const bottom = cue(l0, 'At the bottom');
	const angles: Angle3[] = [lookFrom([0, 150, 105], [0, 0, -18], 42, {ddist: -15}), lookFrom([-30, 40, -10], [-38, 6, -80], 42, {ddist: -6}), lookFrom([30, 30, 110], [0, 0, 52], 40, {ddist: -6})];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, top - 3, bottom - 3]}
			angles={angles}
			light={LIGHT13.evening([0, 0, 0], 700)}
			bg={BG13.evening}
			blur={0}
			far={<Aerial frame={frame} boats={false} />}
			near={null}
			overlay={() => (
				<AbsoluteFill>
					<Big text="LITUYA BAY, ALASKA" x={960} y={200} size={84} frame={frame} at={4} until={t - 4} color={UI.yellow} />
					<Label text="ABOUT 7 MILES LONG · SHAPED LIKE A T" x={960} y={200} size={46} frame={frame} at={t + 4} until={top - 4} color={UI.cream} />
					<Label text="2 GLACIERS AT THE TOP OF THE T" x={960} y={200} size={46} frame={frame} at={top + 6} until={bottom - 4} color={UI.cream} />
					<Label text="A NARROW, SHALLOW WAY OUT" x={960} y={200} size={46} frame={frame} at={bottom + 6} color={UI.cream} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- stakes

/** A ring drawn round a point in the 3D view. */
export const Ring: React.FC<{cam: Parameters<typeof project>[0]; p: V3; frame: number; at: number; color?: string; text?: string; r?: number}> = ({cam, p, frame, at, color = UI.yellow, text, r = 46}) => {
	const k = span(frame, at, at + 10);
	if (k <= 0.01) return null;
	const [x, y] = project(cam, p);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * k})`, opacity: k}}>
			<div style={{width: r * 2, height: r * 2, borderRadius: '50%', border: `6px solid ${color}`, boxShadow: `0 0 18px ${color}`}} />
			{text ? <div style={{position: 'absolute', left: '50%', top: r * 2 + 8, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: UI.cream, textShadow: '0 3px 0 #0A0614'}}>{text}</div> : null}
		</div>
	);
};

export const Stakes: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const three = cue(l0, 'There are three');
	const six = cue(l0, 'with six');
	const four = cue(l0, 'And the wave');
	const angles: Angle3[] = [lookFrom([24, 70, 92], [2, 0, 40], 40, {ddist: -8})];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={angles}
			light={LIGHT13.evening([0, 0, 30], 600)}
			bg={BG13.evening}
			blur={0}
			far={<Aerial frame={frame} />}
			near={null}
			overlay={(cam) => (
				<AbsoluteFill>
					<Big text="1958" x={960} y={200} size={110} frame={frame} at={4} until={three - 4} color={UI.yellow} />
					<Ring cam={cam} p={SPOT.edrie} frame={frame} at={three + 4} text="YOU" />
					<Ring cam={cam} p={SPOT.badger} frame={frame} at={three + 12} color={UI.cyan} r={36} />
					<Ring cam={cam} p={SPOT.sunmore} frame={frame} at={three + 18} color={UI.cyan} r={36} />
					<Label text="3 BOATS · 6 PEOPLE" x={960} y={200} size={54} frame={frame} at={six + 2} until={four - 4} color={UI.cream} />
					<Big text="ABOUT 4 MINUTES" x={960} y={200} size={92} frame={frame} at={four + 6} color={UI.red} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- roadmap

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const splash = cue(l0, 'the water will');
	const boat = cue(l0, 'and a boat');
	const angles: Angle3[] = [lookFrom([12, 42, -18], [-34, 8, -66], 44), lookFrom([-12, 14, -46], [-44, 8, -64], 46), lookFrom([-50, 20, 66], [0, 22, -10], 46)];
	const seg = frame < splash - 3 ? 0 : frame < boat - 3 ? 1 : 2;
	const fallT = span(frame, 10, splash - 6);
	const upK = span(frame, splash, boat - 6);
	const lift = span(frame, boat - 3, boat + 45);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, splash - 3, boat - 3]}
				angles={angles}
				light={LIGHT13.evening([0, 0, 0], seg === 2 ? 2500 : 500)}
				bg={BG13.evening}
				blur={0}
				far={seg < 2 ? <Aerial frame={frame} runup={seg === 1 ? upK : 0} boats={false} /> : <group><Sea13 frame={frame} /><Backdrop /></group>}
				near={
					seg === 0 ? (
						<Rockfall t={fallT} />
					) : seg === 1 ? (
						<Runup k={upK} frame={frame} />
					) : (
						<group>
							<SpitTrees />
							<Troller3D at={[0, 36.4, lerp(-32, 2, lift) - 1]} yaw={0} pitch={-0.2} roll={Math.sin(frame * 0.2) * 0.08} hull="#3A6AA8" />
							<WaveWall z={lerp(-32, 2, lift)} H={34} width={600} frame={frame} />
						</group>
					)
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="A PIECE OF MOUNTAIN FALLS" x={960} y={200} size={48} frame={frame} at={6} until={splash - 4} color={UI.cream} />
						<Label text="THE WATER CLIMBS 1,720 FT" x={960} y={200} size={48} frame={frame} at={splash + 4} until={boat - 4} color={UI.cream} />
						<Label text="A BOAT SAILS OVER THE TREES" x={960} y={200} size={48} frame={frame} at={boat + 4} color={UI.cream} />
						<CutFlash frame={frame} at={[splash - 3, boat - 3]} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="boom" at={8} volume={0.4} />
			<Sound name="whoosh" at={splash} volume={0.4} />
			<Sound name="splash" at={boat} volume={0.4} />
		</>
	);
};

/** The gravel spit at the entrance, with a strip of trees, at boat level (runs along x at z = 0). */
export const SpitTrees: React.FC<{bare?: number}> = ({bare = 0}) => {
	const trees: Copy[] = [];
	for (let i = 0; i < 120; i++) {
		const x = (rnd(i * 1.3) - 0.5) * 260;
		const z = (rnd(i * 2.9) - 0.5) * 18;
		const s = 2.6 + rnd(i * 4.1) * 2.4;
		trees.push({p: [x, 1.2 + s * 1.3, z], s: [s * 0.75, s * 2.6, s * 0.75], r: [0, i, 0]});
	}
	return (
		<group>
			<mesh position={[0, 0.6, 0]} receiveShadow>
				<boxGeometry args={[300, 1.6, 26]} />
				<meshToonMaterial color="#C8B898" />
			</mesh>
			{bare < 1 ? <Many kind="spittrees" geom={() => new THREE.ConeGeometry(1, 1, 7)} items={trees} color="#1E4A34" outline={0.03} /> : null}
		</group>
	);
};

// ---------------------------------------------------------------- the fault

export const Fault: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const pac = cue(l0, 'On one side');
	const na = cue(l0, 'On the other');
	const grind = cue(l0, "They're slowly");
	const draw = span(frame, 8, pac - 4);
	const slide = Math.sin(frame * 0.05) * 0.6 * span(frame, grind, grind + 20);
	const angles: Angle3[] = [lookFrom([10, 120, 40], [0, 0, -40], 40, {ddist: -12})];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={angles}
			light={LIGHT13.evening([0, 0, -30], 600)}
			bg={BG13.evening}
			blur={0}
			far={<Aerial frame={frame} boats={false} />}
			near={
				<group>
					{/* the fault: a red line along the top of the T, drawn on */}
					<Glow shape={{kind: 'box', w: 160 * draw, h: 0.6, d: 1.4}} color="#FF4A3A" position={[-80 + 80 * draw, 22, -56]} rotation={[0, 0.09, 0]} />
					{/* the two plates' arrows */}
					{pac > 0 ? <Arrow3 at={[-30 + slide * 4, 24, -30]} yaw={0} k={span(frame, pac, pac + 12)} color="#4AC8FF" /> : null}
					{na > 0 ? <Arrow3 at={[30 - slide * 4, 24, -84]} yaw={Math.PI} k={span(frame, na, na + 12)} color="#FFD84A" /> : null}
				</group>
			}
			overlay={(cam) => (
				<AbsoluteFill>
					<Big text="FAIRWEATHER FAULT" x={960} y={860} size={84} frame={frame} at={8} until={pac - 4} color={UI.red} />
					<Tag cam={cam} p={[-30, 26, -24]} frame={frame} at={pac + 6} text="PACIFIC PLATE" color={UI.cyan} />
					<Tag cam={cam} p={[30, 26, -92]} frame={frame} at={na + 6} text="NORTH AMERICAN PLATE" color={UI.yellow} />
					<Label text="SLOWLY SLIDING PAST EACH OTHER" x={960} y={870} size={46} frame={frame} at={grind + 6} color={UI.cream} />
				</AbsoluteFill>
			)}
		/>
	);
};

/** A big flat arrow in 3D, pointing along +x (turned by `yaw`). */
export const Arrow3: React.FC<{at: V3; yaw?: number; k?: number; color: string}> = ({at, yaw = 0, k = 1, color}) => (
	<group position={at} rotation={[0, yaw, 0]} scale={[k, 1, k]}>
		<Glow shape={{kind: 'box', w: 30, h: 0.5, d: 5}} color={color} position={[-6, 0, 0]} />
		<Glow shape={{kind: 'cone', r: 7, h: 12}} color={color} position={[14, 0, 0]} rotation={[0, 0, -Math.PI / 2]} />
	</group>
);

/** A text tag stuck to a 3D point. */
export const Tag: React.FC<{cam: Parameters<typeof project>[0]; p: V3; frame: number; at: number; until?: number; text: string; color?: string; size?: number}> = ({cam, p, frame, at, until, text, color = UI.cream, size = 38}) => {
	const k = span(frame, at, at + 10) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (k <= 0.01) return null;
	const [x, y] = project(cam, p);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * k})`, opacity: k, whiteSpace: 'nowrap', padding: '8px 20px', background: 'rgba(10,10,24,0.85)', border: `3px solid ${color}`, borderRadius: 14, fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: size, color}}>
			{text}
		</div>
	);
};

// ---------------------------------------------------------------- trimlines

/** A slope of forest seen from the water: tall old trees above a line, short young trees below. `line` = the trimline height. */
export const TrimForest: React.FC<{line?: number; young?: number; bare?: number}> = ({line = 14, young = 1, bare = 0}) => {
	const old: Copy[] = [];
	const yng: Copy[] = [];
	for (let i = 0; i < 520; i++) {
		const x = (rnd(i * 1.3) - 0.5) * 180;
		const d = 3 + rnd(i * 2.7) * 70;
		const y = d * 0.55;
		if (y < line) {
			if (bare > 0) continue;
			const s = (1.2 + rnd(i * 4.1) * 0.9) * young;
			yng.push({p: [x, y + s * 1.2, -d], s: [s * 0.8, s * 2.6, s * 0.8], r: [0, i, 0]});
		} else {
			const s = 3.4 + rnd(i * 4.1) * 2.2;
			old.push({p: [x, y + s * 1.2, -d], s: [s * 0.8, s * 2.6, s * 0.8], r: [0, i, 0]});
		}
	}
	return (
		<group>
			<mesh position={[0, 0, -40]} rotation={[-Math.PI / 2 + Math.atan(0.55), 0, 0]}>
				<planeGeometry args={[200, 120]} />
				<meshToonMaterial color={bare > 0 ? '#9A7A58' : '#3A6A3A'} />
			</mesh>
			<Many kind="oldtrees" geom={() => new THREE.ConeGeometry(1, 1, 7)} items={old} color="#1A4430" outline={0.03} />
			{yng.length ? <Many kind="youngtrees" geom={() => new THREE.ConeGeometry(1, 1, 7)} items={yng} color="#6AAA4A" outline={0.03} /> : null}
			<mesh position={[0, 0.4, 4]} rotation={[-Math.PI / 2, 0, 0]}>
				<planeGeometry args={[200, 8]} />
				<meshToonMaterial color="#C8B898" />
			</mesh>
		</group>
	);
};

export const Trims: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const line = cue(l0, "There's a line");
	const sci = cue(l0, 'Scientists later');
	const giant = cue(l0, 'Giant waves');
	const angles: Angle3[] = [lookFrom([0, 6, 60], [0, 12, -20], 44, {ddist: -8}), lookFrom([-20, 10, 30], [6, 16, -30], 40, {dyaw: 6})];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, sci - 3]}
			angles={angles}
			light={LIGHT13.evening([0, 0, -20], 400)}
			bg={BG13.evening}
			blur={0}
			far={<group><Sea13 frame={frame} /><Backdrop z={-700} /></group>}
			near={<TrimForest line={14} />}
			overlay={(cam) => (
				<AbsoluteFill>
					<Tag cam={cam} p={[-50, 30, -40]} frame={frame} at={line + 6} until={giant - 4} text="OLD, TALL TREES" color={UI.cream} />
					<Tag cam={cam} p={[40, 8, -18]} frame={frame} at={line + 16} until={giant - 4} text="YOUNG TREES" color={UI.yellow} />
					<Big text="WAVES HAVE HIT HERE BEFORE" x={960} y={200} size={72} frame={frame} at={giant + 4} color={UI.yellow} />
					<Tag cam={cam} p={[-20, 15.5, -26]} frame={frame} at={giant + 12} text="1853" color={UI.red} size={44} />
					<Tag cam={cam} p={[25, 15.5, -26]} frame={frame} at={giant + 20} text="1936" color={UI.red} size={44} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- 1936

export const Before: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const up = cue(l0, 'It splashed');
	const no = cue(l0, 'And that time');
	const front = lerp(-46, 30, span(frame, up - 30, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([0, 95, 95], [0, 0, -12], 42, {ddist: -8})];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={angles}
			light={LIGHT13.day([0, 0, -20], 600)}
			bg={BG13.day}
			blur={0}
			grade="sepia(0.75) contrast(1.05)"
			far={<Aerial frame={frame} front={front} boats={false} />}
			near={
				<group>
					{frame > up - 30 ? <BayWave z={front} frame={frame} h={1.3} /> : null}
					<MapBoat at={[4, 0, 10]} color="#8A6A4A" s={1.4} />
				</group>
			}
			overlay={() => (
				<AbsoluteFill>
					<Big text="1936" x={960} y={200} size={120} frame={frame} at={4} until={up - 4} color={UI.yellow} />
					<Label text="490 FT UP THE SHORE · ALL 4 PEOPLE SURVIVED" x={960} y={200} size={46} frame={frame} at={up + 6} until={no - 4} color={UI.cream} />
					<Big text="NO EARTHQUAKE" x={960} y={200} size={88} frame={frame} at={no + 6} color={UI.red} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- evening

/** Two other fishing boats at anchor, small, near the entrance. */
export const OtherBoats: React.FC<{frame: number; at?: V3}> = ({frame, at = [-90, 0, -260]}) => (
	<group position={at}>
		<Troller3D at={[0, Math.sin(frame * 0.1) * 0.1, 0]} yaw={0.6} hull="#3A6AA8" />
		<Troller3D at={[40, Math.sin(frame * 0.1 + 1) * 0.1, 18]} yaw={-0.3} hull="#B8342A" />
	</group>
);

export const Evening: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const son = cue(l0, 'with your young');
	const two = cue(l0, 'Two other');
	const calm = cue(l0, "It's calm");
	const angles: Angle3[] = [lookFrom([16, 6, 22], [0, 2, 0], 42, {ddist: -3}), lookFrom([2, 3.3, 11.5], [-0.1, 2.3, 3.4], 38), lookFrom([12, 12, 30], [-60, 4, -220], 34)];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, son - 3, two - 3]}
			angles={angles}
			light={LIGHT13.evening([0, 0, 0], 3000)}
			bg={BG13.evening}
			blur={0}
			far={
				<group>
					<Sea13 frame={frame} />
					<LocalShore at={[-330, 0, 0]} rotY={Math.PI / 2} x0={-900} x1={300} seed={3} />
					<LocalShore at={[330, 0, 0]} rotY={-Math.PI / 2} x0={-300} x1={900} seed={5} />
					<Backdrop />
					<OtherBoats frame={frame} />
				</group>
			}
			near={<YourBoat frame={frame} face="happy" sonFace="happy" chain={0} turn={0.2} sonTurn={-0.4} />}
			overlay={() => (
				<AbsoluteFill>
					<Label text="8 PM · ANCHORED IN A SMALL COVE" x={960} y={200} size={46} frame={frame} at={6} until={son - 4} color={UI.cream} />
					<Label text="YOU AND YOUR SON" x={960} y={200} size={50} frame={frame} at={son + 4} until={two - 4} color={UI.yellow} />
					<Label text="2 OTHER FISHING BOATS" x={960} y={200} size={50} frame={frame} at={two + 4} until={calm - 2} color={UI.cream} />
				</AbsoluteFill>
			)}
		/>
	);
};

export const Light: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const at = cue(l0, 'At a quarter');
	const angles: Angle3[] = [lookFrom([60, 14, 80], [0, 6, -40], 40, {ddist: -10}), lookFrom([1.5, 3.4, 11.5], [0, 2.4, 3.4], 38)];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, at - 3]}
			angles={angles}
			light={LIGHT13.dusk([0, 0, 0], 3000)}
			bg={BG13.dusk}
			blur={0}
			far={
				<group>
					<Sea13 frame={frame} color="#3A6E98" />
					<LocalShore at={[-330, 0, 0]} rotY={Math.PI / 2} x0={-900} x1={300} seed={3} />
					<LocalShore at={[330, 0, 0]} rotY={-Math.PI / 2} x0={-300} x1={900} seed={5} />
					<Backdrop />
				</group>
			}
			near={<YourBoat frame={frame} face="happy" sonFace="happy" chain={0} turn={0.3} sonTurn={-0.3} />}
			overlay={() => (
				<AbsoluteFill>
					<Label text="IN JULY, THIS FAR NORTH, THE SUN SETS AFTER 10 PM" x={960} y={200} size={44} frame={frame} at={6} until={at - 4} color={UI.cream} />
					<Big text="10:15 PM" x={960} y={200} size={110} frame={frame} at={at + 4} color={UI.yellow} />
				</AbsoluteFill>
			)}
		/>
	);
};
