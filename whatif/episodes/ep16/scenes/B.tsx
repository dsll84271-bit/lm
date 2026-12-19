import React, {useMemo} from 'react';
import * as THREE from 'three';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Many, type Copy} from '../../../three/many';
import {Shot3} from '../../../three/shot3';
import {project} from '../../../three/Stage3D';
import {Glow, T} from '../../../three/toon';
import {ClockCard, TwelveEarths, Viewfinder} from './art';
import {TopView} from './A';
import {BOULDER_GEOMS, CRATER_DIR, DIMO_POST, DIMO_PRE, Dart, Deimos, Didymos, Dimorphos, Ejecta, Flash, Hera, Lander, Licia, Mars, ORBIT, Tail, You, add, look, orbitAt, rnd, rockPoint, type V3} from './kit';
import {Dot, SpaceShot, part} from './sets';

// Part B: DART's approach, the impact, the camera satellite's pictures, the
// dust tail, the result, Hera's launch, Mars, arriving, the crater.

// ---------------------------------------------------------------- approach

export const Approach: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const egg = cue(l0, 'lumpy egg');
	const hit = rockPoint(CRATER_DIR, DIMO_PRE);
	const k = span(frame, 0, dur, (t) => t);
	const dist = 2600 * Math.pow(300 / 2600, k);
	const from = add(hit, CRATER_DIR, dist);
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={200}
			angles={[look(from, add(hit, CRATER_DIR, -40), 32)]}
			near={<Dimorphos />}
			overlay={() => (
				<>
					<Viewfinder frame={frame} range="DART CAMERA · 26 SEPT 2022" />
					<Label text="A GIANT, LUMPY EGG" x={960} y={820} size={54} frame={frame} at={egg} color={UI.yellow} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- impact

const E = (pitch: number, yaw: number) => new THREE.Euler(pitch, yaw, 0, 'YXZ');
/** The impact point's own frame: +z is the way DART travels, x along the solar wings. */
const frameAt = (hit: V3, dir: V3) => {
	const yaw = Math.atan2(-dir[0], -dir[2]);
	const pitch = Math.asin(dir[1]);
	const w = (l: V3): V3 => {
		const v = new THREE.Vector3(...l).applyEuler(E(pitch, yaw));
		return [hit[0] + v.x, hit[1] + v.y, hit[2] + v.z];
	};
	return {yaw, pitch, w};
};

/** A boulder breaking apart: chunks flying out from `at`, `t` frames after it's hit. */
const Shatter: React.FC<{at: V3; r: number; t: number; seed: number}> = ({at, r, t, seed}) => {
	const items: Copy[] = [];
	if (t <= 0) {
		items.push({p: at, s: [r, r * 0.75, r * 0.9], r: [0.3, seed, 0.2], c: '#8E8880'});
	} else {
		for (let i = 0; i < 26; i++) {
			const d: V3 = [rnd(i * 1.3 + seed) - 0.5, rnd(i * 2.1 + seed) - 0.3, rnd(i * 3.7 + seed) - 0.7];
			const v = 0.02 + rnd(i * 4.9 + seed) * 0.05;
			items.push({p: add(at, d, t * v * r), s: r * (0.12 + rnd(i * 6.1 + seed) * 0.22), r: [t * 0.02 * i, i, t * 0.01], c: i % 2 ? '#8E8880' : '#6C6862'});
		}
	}
	return <Many kind={`shatter${seed}-${items.length}`} geom={BOULDER_GEOMS[1]} items={items} color="#FFFFFF" outline={0.08} />;
};

export const Impact: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const it = cue(l0, 'it hit');
	const first = cue(l0, 'First, its solar');
	const smashed = cue(l0, 'smashed into');
	const six = cue(l0, 'six metres');
	const rest = cue(l0, 'Then the rest');
	const cone = cue(l0, 'A huge cone');
	const hit = rockPoint(CRATER_DIR, DIMO_PRE);
	const {yaw, pitch, w} = frameAt(hit, CRATER_DIR);
	// two boulders, 6 m wide, standing where the wings will cross
	const bL: V3 = [-6.4, 0.3, -2.6];
	const bR: V3 = [6.6, -0.4, -2.2];
	const fast = frame < first;
	// DART's distance short of the ground (m)
	const z = fast ? lerp(-300, -40, span(frame, 0, first, (t) => t)) : frame < rest ? lerp(-9, -3.2, span(frame, first, rest, (t) => t)) : lerp(-3.2, 0.5, span(frame, rest, rest + 6, (t) => t));
	const wingsHit = smashed + 8;
	const crumple = span(frame, wingsHit, wingsHit + 40);
	const tBody = frame - (rest + 6);
	const body = tBody < 0;
	const local = (
		<group position={hit} rotation={[0, yaw, 0]}>
			<group rotation={[pitch, 0, 0]}>
				{body ? (
					<group position={[0, 0, z]}>
						<Dart arrays={lerp(1, 0.55, crumple)} />
					</group>
				) : null}
				<Shatter at={bL} r={3} t={frame - wingsHit} seed={1} />
				<Shatter at={bR} r={3} t={frame - wingsHit - 2} seed={2} />
			</group>
		</group>
	);
	if (frame < cone) {
		const cam = fast ? look(w([22, 9, -60]), w([0, 0, -10]), 40) : look(w([4, 13, -24]), w([0, 0, -3]), 46, {ddist: -2});
		return (
			<>
				<SpaceShot
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0, first]}
					size={40}
					at={hit}
					angles={[cam, cam]}
					near={
						<>
							<Dimorphos boulders={300} />
							{local}
							<Flash at={hit} t={tBody} r={8} />
							<Ejecta at={hit} dir={CRATER_DIR} t={tBody} scale={0.25} />
						</>
					}
					overlay={() => (
						<>
							<Label text="14,000 MPH" x={960} y={820} size={66} frame={frame} at={it - 6} until={first - 6} color={UI.orange} />
							<Label text="SLOW MOTION" x={1640} y={230} size={40} frame={frame} at={first} until={cone} color={UI.cream} />
							<Label text="2 BOULDERS, 6 M WIDE" x={960} y={820} size={54} frame={frame} at={six} until={rest - 4} color={UI.yellow} />
						</>
					)}
				/>
				<Sound name="whoosh" at={it - 10} volume={0.3} />
				<Sound name="crunch" at={wingsHit} volume={0.4} />
				<Sound name="boom" at={rest + 6} volume={0.5} />
			</>
		);
	}
	const {f, d} = part(frame, cone, dur);
	return (
		<>
			<SpaceShot
				frame={f}
				dur={d}
				lines={lines}
				size={260}
				angles={[look(add(hit, [-0.6, 0.35, -0.72], 900), add(hit, CRATER_DIR, 160), 44, {ddist: -60})]}
				near={
					<>
						<Dimorphos post />
						<Ejecta at={hit} dir={CRATER_DIR} t={tBody} scale={1.5} n={320} />
					</>
				}
				overlay={() => <Big text="A HUGE CONE OF DUST AND ROCK" x={960} y={830} size={70} frame={f} at={8} color={UI.cream} />}
			/>
		</>
	);
};

// ---------------------------------------------------------------- plume

export const Plume: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const three = cue(l0, 'Less than three');
	const sixty = cue(l0, 'less than sixty');
	const ten = cue(l0, 'About ten million');
	const hit = rockPoint(CRATER_DIR, DIMO_POST);
	const t = span(frame, 0, dur, (x) => x);
	// the satellite slides across the foreground as the camera follows it
	const sat: V3 = [lerp(-3, 3, t), 0, 0];
	const camPos: V3 = [lerp(-1.6, 1.8, t), 0.8, 4.2];
	const astro: V3 = [-250, -260, -2200];
	return (
		<>
			<SpaceShot
				frame={frame}
				dur={dur}
				lines={lines}
				size={6}
				angles={[look(camPos, add(sat, [0.4, 0.1, -3]), 40)]}
				near={
					<>
						<Licia at={sat} rot={[0.1, -0.6 + t * 0.6, 0.05]} s={2.4} />
						<group position={astro} rotation={[0.3, 2.3, 0]}>
							<Dimorphos post boulders={300} />
							<Ejecta at={hit} dir={CRATER_DIR} t={500 + frame} scale={1.4} n={320} />
						</group>
						{frame % 24 < 3 ? <Glow shape={{kind: 'sphere', r: 0.14, seg: 10}} color="#FFFFFF" position={add(sat, [0, 0, 0.5])} /> : null}
					</>
				}
				overlay={() => (
					<>
						<Label text="LESS THAN 3 MINUTES LATER" x={960} y={230} size={50} frame={frame} at={three} until={ten - 6} color={UI.cream} />
						<Label text="LESS THAN 60 KM AWAY" x={960} y={820} size={50} frame={frame} at={sixty} until={ten - 6} color={UI.cyan} />
						<Label text="10 MILLION KG OF ROCK AND DUST" x={960} y={820} size={54} frame={frame} at={ten + 6} color={UI.orange} />
					</>
				)}
			/>
			{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((i) => (i * 24 < dur ? <Sound key={i} name="shutter" at={i * 24} volume={0.12} /> : null))}
		</>
	);
};

// ---------------------------------------------------------------- tail

export const TailShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const hubble = cue(l0, 'Hubble');
	const grew = cue(l0, 'It grew');
	const twelve = cue(l0, 'twelve Earths');
	const grow = 0.25 + 0.75 * span(frame, 0, grew + 60);
	const d = orbitAt(1.0);
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={1500}
			angles={[look(add(d, [-3600, 1600, 6400]), add(d, [-4000, -400, -2200]), 52, {dyaw: 2})]}
			near={
				<>
					<Didymos boulders={200} />
					<Dimorphos at={d} post boulders={200} />
					<Tail at={d} len={16000} w={620} grow={grow} />
				</>
			}
			overlay={() => (
				<>
					<Label text="WATCHED BY HUBBLE" x={1480} y={230} size={46} frame={frame} at={hubble} until={grew - 4} color={UI.cream} />
					<Big text="160,000 KM LONG" x={960} y={230} size={84} frame={frame} at={grew + 20} color={UI.yellow} />
					{frame >= twelve ? <TwelveEarths frame={frame} at={twelve} /> : null}
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- result

export const Result: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const goal = cue(l0, 'Remember');
	const changed = cue(l0, 'The crash changed');
	const times = cue(l0, "That's about twenty");
	const humans = cue(l0, 'Humans had');
	const r = lerp(ORBIT, ORBIT * 0.97, span(frame, changed, changed + 50));
	return (
		<>
			<TopView
				frame={frame}
				dur={dur}
				lines={lines}
				r={r}
				post
				overlay={() => (
					<>
						<ClockCard frame={frame} at={goal} x={420} y={330} label="GOAL" time="−73 SEC" color={UI.yellow} />
						<ClockCard frame={frame} at={changed} x={1500} y={330} label="BEFORE" time="11 H 55 MIN" color={UI.cream} />
						<ClockCard frame={frame} at={changed + 30} x={1500} y={600} label="AFTER" time="11 H 22 MIN" color={UI.green} />
						<Big text="−32 MINUTES" x={420} y={620} size={92} frame={frame} at={changed + 50} color={UI.green} />
						<Label text="≈ 25× THE GOAL" x={420} y={760} size={48} frame={frame} at={times} until={humans - 4} color={UI.cyan} />
						<Label text="FIRST TIME EVER" x={960} y={830} size={60} frame={frame} at={humans + 10} color={UI.yellow} />
					</>
				)}
			/>
			<Sound name="chime" at={changed + 50} volume={0.3} />
			<Sound name="applause" at={humans + 10} volume={0.15} />
		</>
	);
};

// ---------------------------------------------------------------- hera

const DAY = {
	sky: '#CFE4FF',
	ground: '#6A7A5A',
	ambient: 1.2,
	sun: {from: [40, 60, 30] as V3, color: '#FFF6E0', intensity: 2.2},
	rim: {from: [-30, 20, -30] as V3, color: '#BFD8FF', intensity: 0.8},
	shadow: {size: 60, far: 200, at: [0, 20, 0] as V3},
	fog: {color: '#C8DCF0', near: 200, far: 1400},
};

/** A rocket lifting off: white body, flame and smoke, `h` metres up. */
const Rocket: React.FC<{frame: number; h: number}> = ({frame, h}) => {
	const smoke = useMemo(() => Array.from({length: 70}, (_, i) => i), []);
	const items: Copy[] = smoke.map((i) => {
		const t = ((frame * 0.9 + i * 7) % 160) / 160;
		const a = rnd(i) * Math.PI * 2;
		const y = Math.max(0, h - 4 - t * (h + 10));
		return {p: [Math.cos(a) * (4 + t * 30) * rnd(i * 2), y + 2, Math.sin(a) * (4 + t * 30) * rnd(i * 3)] as V3, s: 4 + t * 14, c: i % 2 ? '#F4F4F4' : '#E0E0E4'};
	});
	return (
		<group>
			<group position={[0, h, 0]}>
				<T shape={{kind: 'cyl', r: 1.85, h: 42, seg: 24}} color="#F4F4F8" position={[0, 21, 0]} outline={0.12} />
				<T shape={{kind: 'cyl', r: 1.87, h: 3, seg: 24}} color="#22222A" position={[0, 30, 0]} outline={0} />
				<T shape={{kind: 'cyl', r: 2.6, h: 10, seg: 24}} color="#F4F4F8" position={[0, 47, 0]} outline={0.12} />
				<T shape={{kind: 'cone', r: 2.6, h: 6}} color="#F4F4F8" position={[0, 55, 0]} outline={0.12} />
				<Glow shape={{kind: 'cone', r: 2.4, h: 26 + Math.sin(frame * 0.9) * 2}} color="#FFB040" position={[0, -13, 0]} rotation={[Math.PI, 0, 0]} />
				<Glow shape={{kind: 'cone', r: 1.4, h: 16}} color="#FFF4C0" position={[0, -8, 0]} rotation={[Math.PI, 0, 0]} />
			</group>
			<Many kind="smoke" geom={() => new THREE.SphereGeometry(1, 12, 8)} items={items} color="#FFFFFF" outline={0.02} />
			<T shape={{kind: 'box', w: 400, h: 1, d: 400}} color="#8A9A6A" position={[0, -0.5, 0]} outline={0} />
			<T shape={{kind: 'box', w: 24, h: 2, d: 24}} color="#9A9AA2" position={[0, 0.5, 0]} outline={0.1} />
			<T shape={{kind: 'box', w: 5, h: 70, d: 5}} color="#C84A2A" position={[-11, 35, 0]} outline={0.1} />
		</group>
	);
};

/** Hera with your lander on its side and you inside, waving. */
export const HeraYou: React.FC<{frame: number; at?: V3; rot?: V3; s?: number; wave?: boolean}> = ({frame, at, rot, s, wave = true}) => (
	<Hera at={at} rot={rot} s={s} lander>
		<Lander legs={0}>
			<You position={[0, 0.36, 0]} sit face="happy" armR={wave ? [150 + Math.sin(frame * 0.3) * 20, 25] : [20, 10]} />
		</Lander>
	</Hera>
);

export const HeraShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const so = cue(l0, 'So, in October');
	const called = cue(l0, 'called Hera');
	const board = cue(l0, "And you're on board");
	if (frame < so) {
		const {f, d} = part(frame, 0, so);
		return (
			<SpaceShot
				frame={f}
				dur={d}
				lines={lines}
				size={200}
				angles={[look([-200, 120, 380], [0, 0, 0], 38, {ddist: -40})]}
				near={<Dimorphos post spin={[0, f * 0.003, 0]} />}
				overlay={() => <Big text="WHAT DID THE CRASH DO?" x={960} y={830} size={78} frame={f} at={10} color={UI.cream} />}
			/>
		);
	}
	if (frame < board) {
		const {f, d} = part(frame, so, board);
		const h = Math.max(0, (f - 20) * (f - 20) * 0.012);
		return (
			<>
				<Shot3
					frame={f}
					dur={d}
					lines={lines}
					cuts={[0]}
					angles={[look([60, 18, 150], [0, 30 + h * 0.8, 0], 44)]}
					light={DAY}
					bg="linear-gradient(#3A7ACC 0%, #A8D0F4 70%, #E4F0FA 100%)"
					blur={0}
					far={<group />}
					near={<Rocket frame={f} h={h} />}
					overlay={() => (
						<>
							<Label text="OCTOBER 2024" x={960} y={230} size={56} frame={f} at={6} color={UI.yellow} />
							<Big text="HERA" x={960} y={830} size={110} frame={frame} at={called} color={UI.cream} />
						</>
					)}
				/>
				<Sound name="boom" at={so + 16} volume={0.4} />
			</>
		);
	}
	const {f, d} = part(frame, board, dur);
	return (
		<SpaceShot
			frame={f}
			dur={d}
			lines={lines}
			size={10}
			angles={[look([-3.5, -0.4, -6.2], [0, -0.9, -1.6], 40, {ddist: -0.8})]}
			near={<HeraYou frame={f} />}
			overlay={() => <Label text="AND YOU'RE ON BOARD" x={960} y={820} size={58} frame={f} at={4} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- mars

export const MarsShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const two = cue(l0, 'two years');
	const mars = cue(l0, 'past Mars');
	const deimos = cue(l0, 'called Deimos');
	const t = span(frame, 0, dur, (x) => x);
	const hp: V3 = [lerp(-14, 14, t), 0, 0];
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={20}
			angles={[look(add(hp, [-4, 2.2, 9]), add(hp, [2, -1, -10]), 46)]}
			near={
				<>
					<HeraYou frame={frame} at={hp} rot={[0, -0.4, 0]} wave={false} />
					<Mars at={[60, -40, -260]} r={110} spin={frame * 0.002} />
					<Deimos at={[-30, 14, -160]} s={0.5} spin={frame * 0.01} />
				</>
			}
			overlay={(cam) => {
				const [dx, dy] = project(cam, [-30, 20, -160]);
				return (
					<>
						<Label text="2-YEAR TRIP" x={960} y={230} size={50} frame={frame} at={two} until={mars - 4} color={UI.cream} />
						<Label text="MARS · MARCH 2025" x={1400} y={820} size={50} frame={frame} at={mars} color={UI.orange} />
						<Label text="DEIMOS" x={dx} y={Math.max(220, dy)} size={46} frame={frame} at={deimos} color={UI.cream} />
					</>
				);
			}}
		/>
	);
};

// ---------------------------------------------------------------- arrive

export const Arrive: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const nov = cue(l0, 'in November');
	const grow = cue(l0, 'grow bigger');
	const shock = cue(l0, 'are a shock');
	const k = span(frame, grow - 20, shock, (t) => t * t * (3 - 2 * t));
	const dist = lerp(60000, 4200, k);
	const dimo = orbitAt(2.2);
	const mid: V3 = [dimo[0] * 0.35, 0, dimo[2] * 0.35];
	const dots = 1 - span(frame, grow + 10, grow + 70);
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={1500}
			angles={[look(add(mid, [0.35, 0.22, 0.91], dist), mid, 34)]}
			near={
				<>
					<Didymos boulders={400} />
					<Dimorphos at={dimo} post />
					{dots > 0 ? (
						<>
							<Dot at={[0, 0, 0]} r={dist * 0.0022} color="#FFF4E0" />
							<Dot at={dimo} r={dist * 0.0011} color="#FFF4E0" />
						</>
					) : null}
				</>
			}
			overlay={() => (
				<>
					<Label text="NOVEMBER 2026" x={960} y={230} size={58} frame={frame} at={nov} color={UI.yellow} />
					<Label text="THE FIRST CLOSE-UPS" x={960} y={820} size={52} frame={frame} at={shock} color={UI.cream} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- crater

export const Crater: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const huge = cue(l0, 'huge crater');
	const shape = cue(l0, 'whole shape');
	const rubble = cue(l0, 'covered in a layer');
	const c = rockPoint(CRATER_DIR, DIMO_POST);
	return (
		<>
			<SpaceShot
				frame={frame}
				dur={dur}
				lines={lines}
				size={160}
				angles={[look(add(c, [CRATER_DIR[0] + 0.25, CRATER_DIR[1] + 0.35, CRATER_DIR[2] - 0.1], 300), add(c, CRATER_DIR, -30), 40, {dyaw: 8, ddist: -40})]}
				near={
					<>
						<Dimorphos post />
						<HeraYou frame={frame} at={add(c, [0.3, 0.4, 0.2], 200 - frame * 0.1)} rot={[0, -0.8, 0]} s={3} wave={false} />
					</>
				}
				overlay={() => (
					<>
						<Big text="A HUGE CRATER" x={960} y={230} size={96} frame={frame} at={huge} color={UI.orange} />
						<Label text="A NEW SHAPE" x={560} y={820} size={50} frame={frame} at={shape} color={UI.cream} />
						<Label text="COVERED IN FALLEN RUBBLE" x={1360} y={820} size={50} frame={frame} at={rubble} color={UI.yellow} />
					</>
				)}
			/>
			<Sound name="thud" at={huge} volume={0.3} />
		</>
	);
};
