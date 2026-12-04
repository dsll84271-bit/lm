import React from 'react';
import * as THREE from 'three';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, lerp, span, Sound, Finish, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow, T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {Aerial, Tag, YourBoat} from './A';
import {Bathtubs, Factory, GlacierScreen, OtherFjords, Studio} from './art';
import {BoatSet} from './B';
import {BG13, CREW13, LIGHT13, PLATE, rnd, Sea13, type V3} from './kit';

// Part D: the lab, the science, why it keeps happening, Tracy Arm 2025, the
// early-warning hope, the real people, the bay today and the outro.

// ---------------------------------------------------------------- the lab model (1 unit = 1 m)

const RAMP_A = 0.7; // slide ramp angle
const SLOPE_A = 0.72; // run-up slope angle
const SLOPE_L = 1.3; // length of the run-up slope
const MARK = 0.82; // where the splash reaches, as a fraction of the slope

const Tank: React.FC<{frame: number; fire: number; splash: number}> = ({frame, fire, splash}) => {
	const g = span(frame, fire, fire + 14, (x) => x * x);
	// gravel box slides down the ramp from its top
	const rampTop: V3 = [-1.5, 0.95, 0];
	const along = lerp(0.1, 1.05, g);
	const gp: V3 = [rampTop[0] + Math.cos(RAMP_A) * along, rampTop[1] - Math.sin(RAMP_A) * along + 0.06, 0];
	const k = span(frame, splash, splash + 20) * (1 - span(frame, splash + 110, splash + 150) * 0.7);
	const runL = SLOPE_L * MARK * span(frame, splash, splash + 20, (x) => 1 - (1 - x) ** 3);
	const sx0 = 0.25;
	const drops: Copy[] = [];
	if (k > 0.02) {
		for (let i = 0; i < 26; i++) {
			const s = rnd(i * 1.7) * runL;
			drops.push({p: [sx0 + Math.cos(SLOPE_A) * s + 0.04, Math.sin(SLOPE_A) * s + 0.06 + rnd(i * 2.3) * 0.08 * k, (rnd(i * 3.1) - 0.5) * 0.6], s: 0.03 + rnd(i * 4.3) * 0.04});
		}
		for (let i = 0; i < 14; i++) {
			const a = rnd(i * 5.9) * Math.PI;
			drops.push({p: [-0.4 + Math.cos(a) * 0.3 * k, 0.4 + Math.sin(a) * 0.35 * k, (rnd(i * 6.7) - 0.5) * 0.5], s: 0.04 + rnd(i * 7.3) * 0.04});
		}
	}
	return (
		<group>
			{/* lab floor, back wall, table */}
			<T shape={{kind: 'box', w: 14, h: 0.1, d: 10}} color="#3A4050" position={[0, -0.95, 0]} />
			<T shape={{kind: 'box', w: 14, h: 5, d: 0.2}} color="#D8DCE6" position={[0, 1.5, -2.6]} />
			<T shape={{kind: 'box', w: 3.0, h: 1.4, d: 0.05}} color="#F4F6FA" position={[-2.6, 1.9, -2.48]} />
			<T shape={{kind: 'box', w: 4.0, h: 0.12, d: 1.4}} color="#8A6A4A" position={[0, -0.12, 0]} />
			{[-1.8, 1.8].map((x) => [-0.55, 0.55].map((z) => <T key={`${x}${z}`} shape={{kind: 'box', w: 0.1, h: 0.8, d: 0.1}} color="#5A5A66" position={[x, -0.55, z]} />))}
			{/* the model: slide ramp (left), water, run-up slope (right) */}
			<T shape={{kind: 'box', w: 1.3, h: 0.06, d: 0.9}} color="#7A6A60" position={[-1.5 + Math.cos(RAMP_A) * 0.65, 0.95 - Math.sin(RAMP_A) * 0.65, 0]} rotation={[0, 0, -RAMP_A]} />
			<T shape={{kind: 'box', w: SLOPE_L, h: 0.06, d: 0.9}} color="#4A7A4A" position={[sx0 + Math.cos(SLOPE_A) * SLOPE_L * 0.5, Math.sin(SLOPE_A) * SLOPE_L * 0.5, 0]} rotation={[0, 0, SLOPE_A]} />
			{/* red tape: the 1,720 ft mark, scaled down */}
			<T shape={{kind: 'box', w: 0.03, h: 0.07, d: 0.92}} color="#E8342A" position={[sx0 + Math.cos(SLOPE_A) * SLOPE_L * MARK, Math.sin(SLOPE_A) * SLOPE_L * MARK + 0.03, 0]} rotation={[0, 0, SLOPE_A]} />
			<T shape={{kind: 'box', w: 1.9, h: 0.3, d: 0.86}} color="#4AA8E0" position={[-0.55, 0.15, 0]} opacity={0.8} />
			{/* glass tank */}
			<T shape={{kind: 'box', w: 3.4, h: 1.1, d: 0.96}} color="#CFEFFF" position={[0, 0.5, 0]} opacity={0.14} />
			{/* gravel */}
			<group position={gp} rotation={[0, 0, -RAMP_A]}>
				<T shape={{kind: 'box', w: 0.22, h: 0.12, d: 0.6, round: 0.02}} color="#9A8A78" />
			</group>
			{/* water running up the slope */}
			{runL > 0.02 && k > 0.02 ? (
				<T shape={{kind: 'box', w: runL, h: 0.06, d: 0.86}} color="#6FCBF2" position={[sx0 + Math.cos(SLOPE_A) * runL * 0.5 - Math.sin(SLOPE_A) * 0.06, Math.sin(SLOPE_A) * runL * 0.5 + Math.cos(SLOPE_A) * 0.06, 0]} rotation={[0, 0, SLOPE_A]} opacity={0.9 * k + 0.1} />
			) : null}
			{drops.length ? <Many kind="labdrops" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={drops} color="#BFEFFF" outline={0.01} /> : null}
		</group>
	);
};

export const Lab: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fired = cue(l0, 'They fired');
	const water = cue(l0, 'And the water');
	const right = cue(l0, 'Miller was right');
	const fire = fired + 18;
	const angles: Angle3[] = [lookFrom([0.6, 1.7, 4.2], [0, 0.6, 0], 44), lookFrom([0.9, 0.95, 1.7], [0.1, 0.5, 0], 40), lookFrom([0.2, 1.5, 4.0], [0, 0.8, -0.4], 46)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, fired - 3, right - 3]}
				angles={angles}
				light={LIGHT13.lab([0, 0, 0])}
				bg={BG13.lab}
				blur={0}
				far={null}
				near={
					<group>
						<Tank frame={frame} fire={fire} splash={fire + 14} />
						<Hero3D who={CREW13[2]} position={[-2.1, -0.9, -1.2]} turn={0.4} height={1.75} still lite face={frame >= right ? 'happy' : frame >= fire + 14 ? 'shocked' : 'neutral'} />
						<Hero3D who={CREW13[3]} position={[2.2, -0.9, -1.1]} turn={-0.45} height={1.65} still lite face={frame >= right ? 'happy' : frame >= fire + 14 ? 'shocked' : 'neutral'} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="SWITZERLAND · MODEL 675 TIMES SMALLER" x={960} y={200} size={48} frame={frame} at={6} until={fired - 4} color={UI.cream} />
						<Label text="GRAVEL = THE FALLING MOUNTAIN" x={960} y={200} size={48} frame={frame} at={fired + 4} until={water + 6} color={UI.cream} />
						<Label text="THE SAME HEIGHT" x={960} y={200} size={56} frame={frame} at={water + 10} until={right - 4} color={UI.yellow} />
						<Big text="MILLER WAS RIGHT" x={960} y={210} size={110} frame={frame} at={right + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={fire} volume={0.4} />
			<Sound name="splash" at={fire + 14} volume={0.5} />
			<Sound name="chime" at={right + 4} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- science: two bathtubs

export const Science: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const tilt = cue(l0, 'like tilting');
	const ocean = cue(l0, 'That wave');
	const mega = cue(l0, 'But this');
	const cannon = cue(l0, 'like cannonballing');
	const fades = cue(l0, 'A gigantic');
	const left = span(frame, tilt - 30, tilt);
	const right = span(frame, mega, mega + 10);
	return (
		<AbsoluteFill>
			<Studio>
				<Bathtubs frame={frame >= cannon ? frame - cannon : frame} left={left * (1 - span(frame, mega, mega + 10) * 0.6)} right={right} ghost={span(frame, 4, 24) * 0.45} />
				<Big text="WHAT WAS IT?" x={960} y={200} size={100} frame={frame} at={4} until={tilt - 34} color={UI.cream} />
				<Label text="NORMAL TSUNAMI" x={520} y={330} size={60} frame={frame} at={tilt - 20} color={UI.cyan} />
				<Label text="THE SEA FLOOR MOVES" x={520} y={420} size={44} frame={frame} at={tilt} color={UI.cream} />
				<Label text="LONG, LOW · CAN CROSS AN OCEAN" x={520} y={920} size={44} frame={frame} at={ocean + 4} color={UI.cream} />
				<Label text="MEGATSUNAMI" x={1440} y={330} size={60} frame={frame} at={mega + 4} color={UI.yellow} />
				<Label text="SOMETHING HUGE FALLS IN" x={1440} y={420} size={44} frame={frame} at={cannon} color={UI.cream} />
				<Label text="HUGE SPLASH · FADES FAST" x={1440} y={920} size={44} frame={frame} at={fades + 4} color={UI.cream} />
			</Studio>
			<Sound name="splash" at={cannon + 18} volume={0.5} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- the wave factory

export const FactoryShot: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const a = cue(l0, 'Steep cliffs');
	const b = cue(l0, 'Earthquakes');
	const c = cue(l0, 'And a long');
	const keeps = cue(l0, 'It keeps');
	const y15 = cue(l0, 'In twenty fifteen');
	const y23 = cue(l0, 'In twenty twenty three');
	const out = 1 - span(frame, keeps - 6, keeps + 4);
	return (
		<AbsoluteFill>
			<Studio>
				<Big text="BUILT TO MAKE THEM" x={960} y={200} size={90} frame={frame} at={4} until={keeps - 6} color={UI.yellow} />
				<div style={{position: 'absolute', inset: 0, opacity: out}}>
					<Factory frame={frame} at={[a, b, c]} />
				</div>
				{frame >= keeps - 4 ? <OtherFjords frame={frame} at={y15} at2={y23} /> : null}
				<Big text="IT KEEPS HAPPENING" x={960} y={200} size={90} frame={frame} at={keeps + 2} color={UI.cream} />
			</Studio>
			<Sound name="pop" at={a} volume={0.3} />
			<Sound name="pop" at={b} volume={0.3} />
			<Sound name="pop" at={c} volume={0.3} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- Tracy Arm (1 unit = 10 m)

const WALL_T = 0.611; // walls about 55 degrees steep
const UP_R: V3 = [0, Math.cos(WALL_T), Math.sin(WALL_T)];
const UP_L: V3 = [0, Math.cos(WALL_T), -Math.sin(WALL_T)];
const N_R: V3 = [0, Math.sin(WALL_T), -Math.cos(WALL_T)];
const N_L: V3 = [0, Math.sin(WALL_T), Math.cos(WALL_T)];
const W = 50; // half-width of the fjord
const SLIDE_X = -60;
const RUN_L = 48 / Math.cos(WALL_T); // 481 m of run-up, measured along the wall
const onWall = (right: boolean, x: number, s: number, off: number): V3 => {
	const up = right ? UP_R : UP_L;
	const n = right ? N_R : N_L;
	const z0 = right ? W : -W;
	return [x, up[1] * s + n[1] * off, z0 + up[2] * s + n[2] * off];
};

const Fjord: React.FC<{frame: number; slide: number; run: number}> = ({frame, slide, run}) => {
	const trees: Copy[] = [];
	for (const right of [true, false]) {
		for (let i = 0; i < 520; i++) {
			const x = (rnd(i * 1.37 + (right ? 0 : 9)) - 0.5) * 760;
			const s = 4 + rnd(i * 2.71 + (right ? 3 : 7)) * 70;
			if (right && Math.abs(x - SLIDE_X) < 55 && s < RUN_L * run) continue;
			if (!right && Math.abs(x - SLIDE_X) < 40 && s > 30 && slide > 0.05) continue;
			const h = 3.5 + rnd(i * 3.3) * 2.5;
			const p = onWall(right, x, s, 3 + h * 0.5);
			trees.push({p, s: [h * 0.35, h, h * 0.35], r: [0, i, 0]});
		}
	}
	const sl = span(slide, 0, 1);
	const slab = onWall(false, SLIDE_X, lerp(55, -8, sl), 5);
	return (
		<group>
			<Sea13 frame={frame} color="#2E7A8E" />
			{/* the two walls */}
			<T shape={{kind: 'box', w: 800, h: 180, d: 6}} color="#5A6A5E" position={onWall(true, 0, 90, 0)} rotation={[WALL_T, 0, 0]} />
			<T shape={{kind: 'box', w: 800, h: 180, d: 6}} color="#5A6A5E" position={onWall(false, 0, 90, 0)} rotation={[-WALL_T, 0, 0]} />
			{/* snow tops */}
			<T shape={{kind: 'box', w: 800, h: 40, d: 6.4}} color="#EEF3FA" position={onWall(true, 0, 160, 0.2)} rotation={[WALL_T, 0, 0]} />
			<T shape={{kind: 'box', w: 800, h: 40, d: 6.4}} color="#EEF3FA" position={onWall(false, 0, 160, 0.2)} rotation={[-WALL_T, 0, 0]} />
			<Many kind="tracytrees" geom={() => new THREE.ConeGeometry(1, 1, 7)} items={trees} color="#24503A" outline={0.02} />
			{/* the glacier at the head of the fjord */}
			<T shape={{kind: 'box', w: 60, h: 26, d: 110}} color="#CFEAF6" position={[-420, 10, 0]} />
			{/* scar left where the slope fell */}
			{slide > 0.05 ? <T shape={{kind: 'box', w: 80, h: 34, d: 0.4}} color="#9A8A78" position={onWall(false, SLIDE_X, 44, 3.3)} rotation={[-WALL_T, 0, 0]} /> : null}
			{/* the slab */}
			{sl < 1 ? (
				<group position={slab} rotation={[-WALL_T, 0, 0]}>
					<T shape={{kind: 'box', w: 72, h: 30, d: 10, round: 2}} color="#8A7A6A" />
				</group>
			) : null}
			{/* run-up: the stripped band, with white water at its top */}
			{run > 0.01 ? (
				<>
					<T shape={{kind: 'box', w: 110, h: RUN_L * run, d: 0.4}} color="#B89A78" position={onWall(true, SLIDE_X, (RUN_L * run) / 2, 3.3)} rotation={[WALL_T, 0, 0]} />
					<T shape={{kind: 'box', w: 112, h: 6, d: 1.2}} color="#E8FAFF" position={onWall(true, SLIDE_X, RUN_L * run - 3, 3.8)} rotation={[WALL_T, 0, 0]} opacity={1 - span(run, 0.95, 1) * 0.7} />
				</>
			) : null}
		</group>
	);
};

const Camp: React.FC<{frame: number; at: V3; drift: number}> = ({frame, at, drift}) => {
	const gear: Copy[] = [];
	for (let i = 0; i < 9; i++) gear.push({p: [at[0] + 4 + rnd(i * 1.9) * 6 + drift * (3 + i), 0.15 + Math.sin(frame * 0.1 + i) * 0.05, at[2] + (rnd(i * 2.7) - 0.5) * 8], s: [0.5, 0.25, 0.35], r: [0, i, 0]});
	return (
		<group>
			<T shape={{kind: 'cyl', r: 9, h: 1.2}} color="#5A7A4A" position={[at[0], 0.4, at[2]]} />
			{[0, 1, 2].map((i) => (
				<T key={i} shape={{kind: 'cone', r: 0.7, h: 0.9}} color={['#E8A030', '#3A8AD0', '#D04A4A'][i]} position={[at[0] - 2 + i * 1.8, 1.4, at[2] + (i - 1) * 1.2]} />
			))}
			<Many kind="gear" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={gear} color="#E86A2A" outline={0.01} />
		</group>
	);
};

export const Tracy: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const ran = cue(l0, 'The water ran');
	const second = cue(l0, 'The second');
	const early = cue(l0, 'It happened');
	const kay = cue(l0, 'Three kayakers');
	const slide = span(frame, ran - 50, ran - 10, (x) => x * x);
	const run = span(frame, ran - 8, ran + 40, (x) => 1 - (1 - x) ** 3);
	const camp: V3 = [230, 0, 30];
	const angles: Angle3[] = [lookFrom([140, 46, -6], [-70, 34, 8], 52), lookFrom([-20, 26, -36], [SLIDE_X, 28, 50], 54), lookFrom([camp[0] + 7, 2.8, camp[2] + 9], [camp[0] + 0.5, 1.1, camp[2]], 40)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, ran + 6, kay - 3]}
				angles={angles}
				light={LIGHT13.dawn([0, 0, 0], 3000)}
				bg={BG13.dawn}
				blur={0}
				far={<Fjord frame={frame} slide={slide} run={run} />}
				near={<Camp frame={frame} at={camp} drift={span(frame, kay, dur)} />}
				overlay={(cam) => (
					<AbsoluteFill>
						<Label text="TRACY ARM, ALASKA · AUGUST 2025" x={960} y={200} size={52} frame={frame} at={6} until={second - 4} color={UI.cream} />
						<Tag cam={cam} p={onWall(true, SLIDE_X, RUN_L, 4)} frame={frame} at={ran + 30} until={kay - 4} text="1,578 FT" color={UI.yellow} size={56} />
						<Big text="2ND HIGHEST EVER RECORDED" x={960} y={860} size={74} frame={frame} at={second + 4} until={early - 4} color={UI.yellow} />
						<Label text="5:30 AM · BEFORE THE TOUR BOATS" x={960} y={860} size={52} frame={frame} at={early + 4} until={kay - 4} color={UI.cream} />
						<Label text="3 KAYAKERS: GEAR LOST · EVERYONE SAFE" x={960} y={200} size={50} frame={frame} at={kay + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="thud" at={ran - 12} volume={0.6} />
			<Sound name="splash" at={ran - 8} volume={0.6} />
		</>
	);
};

// ---------------------------------------------------------------- warning

export const Warning: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const hope = cue(l0, "And here's");
	const inst = cue(l0, 'In the hours');
	const day = cue(l0, 'One day');
	const shrink = span(frame, 10, hope - 10);
	const tremor = span(frame, inst + 10, inst + 30);
	return (
		<AbsoluteFill>
			<Studio>
				<GlacierScreen frame={frame} shrink={shrink} tremor={tremor} />
				<Label text="THE GLACIER SHRANK" x={500} y={200} size={48} frame={frame} at={6} color={UI.cyan} />
				<Label text="LESS ICE HOLDING UP THE SLOPE" x={500} y={960} size={38} frame={frame} at={hope - 60} color={UI.cream} />
				<Label text="TINY QUAKES CAME FIRST" x={1400} y={350} size={46} frame={frame} at={inst + 12} color={UI.yellow} />
				<Big text="ONE DAY: AN EARLY WARNING" x={1400} y={960} size={52} frame={frame} at={day + 4} color={UI.yellow} />
			</Studio>
			<Sound name="tick" at={inst + 12} volume={0.3} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- the real people (named only, never shown)

const NameCard: React.FC<{frame: number; at: number; until?: number; role: string; name: string; note: string}> = ({frame, at, until, role, name, note}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: 960, top: 560, transform: `translate(-50%, -50%) translateY(${(1 - p) * 40}px)`, opacity: p, width: 1180, padding: '28px 40px 32px', background: 'rgba(10,10,24,0.9)', border: `4px solid ${UI.yellow}`, borderRadius: 26, fontFamily: FONT, fontWeight: 700, textAlign: 'center'}}>
			<div style={{fontSize: 34, letterSpacing: 3, color: UI.cyan}}>{role}</div>
			<div style={{fontSize: 84, fontFamily: `${PLATE}, ${FONT}`, color: UI.cream, marginTop: 6}}>{name}</div>
			<div style={{fontSize: 36, color: UI.yellow, marginTop: 8}}>{note}</div>
		</div>
	);
};

export const Real: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const sw = cue(l0, 'The couple carried');
	const wag = cue(l0, 'And the boat');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([lerp(-20, 20, span(frame, 0, dur)), 70, 120], [0, 0, 10], 42, {ddist: -6})]}
				light={LIGHT13.evening([0, 0, 20], 700)}
				bg={BG13.evening}
				blur={1.5}
				far={<Aerial frame={frame} front={999} runup={1} boats={false} />}
				near={null}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE REAL PEOPLE" x={960} y={215} size={50} frame={frame} at={4} color={UI.cream} />
						<NameCard frame={frame} at={6} until={sw - 4} role="THE FATHER WHO FACED THE WAVE" name="HOWARD ULRICH" note="WITH HIS SON, SONNY, AGE 7" />
						<NameCard frame={frame} at={sw} until={wag - 4} role="CARRIED OVER THE TREES" name="BILL & VIVIAN SWANSON" note="RESCUED FROM THEIR LITTLE BOAT" />
						<NameCard frame={frame} at={wag} role="NEVER CAME HOME" name="ORVILLE & MILDRED WAGNER" note="REMEMBERED" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="chime" at={6} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- today

export const Today: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const space = cue(l0, 'you can still');
	const gb = cue(l0, 'And in nearby');
	const k = span(frame, 0, dur, (x) => x);
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={[lookFrom([0, lerp(300, 190, k), lerp(70, 110, k)], [0, 0, 0], 40, {ddist: -10})]}
			light={LIGHT13.day([0, 0, 0], 900)}
			bg={BG13.day}
			blur={0}
			far={<Aerial frame={frame} front={999} runup={1} grow={0.75} boats={false} />}
			near={null}
			overlay={() => (
				<AbsoluteFill>
					<Label text="TODAY · GLACIER BAY NATIONAL PARK" x={960} y={200} size={48} frame={frame} at={6} until={space - 4} color={UI.cream} />
					<Big text="STILL VISIBLE FROM SPACE" x={960} y={200} size={84} frame={frame} at={space + 4} until={gb - 4} color={UI.yellow} />
					<Label text="NEARBY: A SLOW-MOVING SLOPE, WATCHED CLOSELY" x={960} y={200} size={46} frame={frame} at={gb + 6} color={UI.cream} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- outro

export const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const be = cue(l0, 'So, be honest');
	const next = cue(l0, 'And next time');
	const angles: Angle3[] = [lookFrom([5.5, 3.6, 12.5], [0.3, 2.3, 3.2], 34)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={LIGHT13.evening([0, 0, 0], 3000)}
				bg={BG13.evening}
				blur={0}
				far={<BoatSet frame={frame} color="#3A6E98" bare={1} />}
				near={<YourBoat frame={frame} at={[0, Math.sin(frame * 0.05) * 0.1, 0]} roll={Math.sin(frame * 0.04) * 0.03} face="smug" sonFace="happy" chain={0} turn={0.2} sonTurn={0.35} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="THE WAVE IS COMING. DO YOU..." x={960} y={230} size={74} frame={frame} at={be} until={next - 4} color={UI.cream} />
						<Choice frame={frame} at={be + 10} until={next - 4} a="RACE FOR THE EXIT" b="FACE THE WAVE" y={800} />
						<Big text="NEXT TIME: THE WIND HITS 231 MPH" x={960} y={850} size={64} frame={frame} at={next + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={be + 10} volume={0.3} />
		</>
	);
};
