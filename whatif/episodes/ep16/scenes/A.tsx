import React from 'react';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {project} from '../../../three/Stage3D';
import {Glow} from '../../../three/toon';
import {ClockCard, SizePanel, Studio, WhyPanel} from './art';
import {CRATER_DIR, DIMO_POST, DIMO_PRE, Dart, Didymos, Dimorphos, DustPuff, Ejecta, Flash, Licia, ORBIT, You, add, look, onRock, orbitAt, rockPoint, type V3} from './kit';
import {SpaceShot, SurfShot, part} from './sets';

// Part A: the cold open, the stakes, the roadmap, why, the pair, how big,
// the test, DART and its little camera satellite.

/** You, holding on to a boulder beside you, dust drifting up round your boots. */
export const Holding: React.FC<{frame: number; face?: string}> = ({frame, face = 'determined'}) => (
	<>
		<You position={onRock(0, 0)} turn={0.59} face={face as never} lean={14} armL={[70, 50]} armR={[40, 20]} reachL={20} />
		<DustPuff at={onRock(0, 0.1)} t={(frame % 240) + 20} n={36} r={1.6} />
	</>
);
export const HOLD_BIG: Array<[number, number, number]> = [[1.05, -0.55, 1.5], [-6, -9, 3.5], [8, -14, 5]];

/** Orbit ring round Didymos. */
export const Ring: React.FC<{r?: number; opacity?: number; color?: string; w?: number}> = ({r = ORBIT, opacity = 0.35, color = '#9FE8FF', w = 4}) => (
	<group rotation={[Math.PI / 2, 0, 0]}>
		<Glow shape={{kind: 'torus', r, tube: w}} color={color} opacity={opacity} />
	</group>
);

/** DART coming in along `dir` to point `hit`, `k` metres short of it (scaled up `s` so it reads at a distance), with a streak. */
export const Incoming: React.FC<{hit: V3; dir: V3; k: number; s?: number}> = ({hit, dir, k, s = 1}) => {
	if (k < 0) return null;
	const p = add(hit, dir, k);
	const yaw = Math.atan2(-dir[0], -dir[2]);
	const pitch = Math.asin(dir[1]);
	return (
		<group position={p} rotation={[0, yaw, 0]}>
			<group rotation={[pitch, 0, 0]}>
				<Dart s={s} />
				<group position={[0, 0, -32 * s]} rotation={[-Math.PI / 2, 0, 0]}>
					<Glow shape={{kind: 'cyl', r: 0.4 * s, r2: 0.05 * s, h: 60 * s, seg: 10}} color="#BFE8FF" opacity={0.35} />
				</group>
			</group>
		</group>
	);
};

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const hop = cue(l0, 'One gentle hop');
	const smashed = cue(l0, 'And the ground');
	const purpose = cue(l0, 'On purpose');
	if (frame < smashed) {
		return (
			<>
				<SurfShot
					frame={frame}
					dur={smashed}
					lines={lines}
					big={HOLD_BIG}
					cuts={[0, hop]}
					angles={[look([3.1, 0.75, 4.7], [-0.3, 1.55, 0], 55, {ddist: -0.6}), look([3.3, 1.5, 4.6], [-0.2, 1.1, 0], 36, {ddist: -0.4})]}
					near={<Holding frame={frame} face={frame < hop ? 'happy' : 'scared'} />}
					overlay={() => (
						<>
							<Label text="ONE HOP = GONE FOREVER" x={1460} y={800} size={50} frame={frame} at={hop + 20} color={UI.yellow} />
						</>
					)}
				/>
				<Sound name="whoosh" at={hop + 10} volume={0.2} />
			</>
		);
	}
	const {f, d} = part(frame, smashed, dur);
	const hit = rockPoint(CRATER_DIR, DIMO_PRE);
	const tHit = 34;
	return (
		<>
			<SpaceShot
				frame={f}
				dur={d}
				lines={lines}
				size={200}
				angles={[look(add(hit, [-0.75, 0.25, 0.6], 340), hit, 42, {ddist: -30})]}
				near={
					<>
						<Dimorphos post={f > tHit} />
						<Incoming hit={hit} dir={CRATER_DIR} k={(tHit - f) * 9} s={5} />
						<Flash at={hit} t={f - tHit} r={26} />
						<Ejecta at={hit} dir={CRATER_DIR} t={f - tHit} scale={1.2} />
					</>
				}
				overlay={() => <Big text="ON PURPOSE." x={960} y={830} size={110} frame={frame} at={purpose} color={UI.yellow} />}
			/>
			<Sound name="boom" at={smashed + tHit} volume={0.45} />
		</>
	);
};

// ---------------------------------------------------------------- stakes

export const Stakes: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const four = cue(l0, 'Four years ago');
	const last = cue(l0, 'Last month');
	const first = cue(l0, "You're the first");
	return (
		<>
			<SpaceShot
				frame={frame}
				dur={dur}
				lines={lines}
				size={200}
				angles={[look([-260, 120, 330], [40, 0, 0], 40, {ddist: -40})]}
				near={<Dimorphos post spin={[0.2, frame * 0.004, 0.1]} />}
				overlay={() => (
					<>
						<Big text="DIMORPHOS" x={1400} y={250} size={96} frame={frame} at={4} color={UI.cream} />
						<Label text="150 METRES ACROSS" x={1400} y={370} size={46} frame={frame} at={14} color={UI.cyan} />
						<Label text="HIT BY NASA IN 2022" x={1400} y={470} size={46} frame={frame} at={four} color={UI.orange} />
						<Label text="HERA ARRIVED: NOV 2026" x={1400} y={570} size={46} frame={frame} at={last} color={UI.yellow} />
						<Label text="YOU: THE FIRST HUMAN" x={1400} y={690} size={56} frame={frame} at={first} color={UI.green} />
					</>
				)}
			/>
			<Sound name="pop" at={four} volume={0.2} />
			<Sound name="chime" at={first} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- roadmap

/** You drifting up off the ground, arms flailing. */
export const Floating: React.FC<{frame: number; up: number}> = ({frame, up}) => (
	<>
		<You position={onRock(0, 0, up)} turn={0.4} face="shocked" armL={[150 + Math.sin(frame * 0.3) * 25, 40]} armR={[150 + Math.cos(frame * 0.33) * 25, 40]} walk={frame / 22} tilt={Math.sin(frame * 0.05) * 8} />
		<DustPuff at={onRock(0, 0)} t={frame + 10} n={30} />
	</>
);

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fourteen = cue(l0, 'fourteen thousand');
	const you = cue(l0, "and you'll find");
	const less = cue(l0, 'weigh less');
	if (frame < you) {
		const {f, d} = part(frame, 0, you);
		const hit = rockPoint(CRATER_DIR, DIMO_PRE);
		return (
			<>
				<SpaceShot
					frame={f}
					dur={d}
					lines={lines}
					size={260}
					angles={[look(add(hit, [0.9, 0.15, -0.4], 520), add(hit, CRATER_DIR, 60), 44, {ddist: -40})]}
					near={
						<>
							<Dimorphos post={f > 24} />
							<Incoming hit={hit} dir={CRATER_DIR} k={(24 - f) * 10} s={5} />
							<Flash at={hit} t={f - 24} r={26} />
							<Ejecta at={hit} dir={CRATER_DIR} t={f - 24} scale={1.3} />
						</>
					}
					overlay={() => <Label text="14,000 MPH" x={960} y={820} size={64} frame={frame} at={fourteen} color={UI.orange} />}
				/>
				<Sound name="boom" at={24} volume={0.4} />
			</>
		);
	}
	const {f, d} = part(frame, you, dur);
	return (
		<SurfShot
			frame={f}
			dur={d}
			lines={lines}
			angles={[look([3.4, 1.0, 5.0], [0, 1.6 + f * 0.012, 0], 48)]}
			near={<Floating frame={f} up={0.2 + f * 0.012} />}
			overlay={() => <Label text="YOU WEIGH LESS THAN A PAPERCLIP" x={960} y={820} size={56} frame={frame} at={less + 6} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- why

export const Why: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const before = cue(l0, 'Because asteroids');
	const hit = cue(l0, 'Sixty six');
	const ten = cue(l0, 'ten kilometres');
	const push = cue(l0, 'If one');
	return (
		<Studio>
			<WhyPanel frame={frame} hit={hit} push={push} />
			{frame < hit ? <Label text="ASTEROIDS HAVE HIT EARTH BEFORE" x={960} y={170} size={52} frame={frame} at={before} color={UI.cream} /> : null}
			{frame >= hit && frame < push ? (
				<>
					<Label text="66 MILLION YEARS AGO" x={520} y={160} size={56} frame={frame} at={hit + 4} color={UI.yellow} />
					<Label text="ABOUT 10 KM WIDE" x={520} y={260} size={46} frame={frame} at={ten} color={UI.orange} />
				</>
			) : null}
			{frame >= push ? <Big text="PUSH IT ASIDE" x={960} y={170} size={90} frame={frame} at={push + 30} color={UI.cyan} /> : null}
			<Sound name="boom" at={hit + 50} volume={0.35} />
			<Sound name="whoosh" at={push + 30} volume={0.25} />
		</Studio>
	);
};

// ---------------------------------------------------------------- pair

export const Pair: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const big = cue(l0, 'The big one');
	const little = cue(l0, 'The little one');
	const worry = cue(l0, "don't worry");
	const a = 0.55 + frame * 0.0016;
	const dimo = orbitAt(a);
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={1500}
			angles={[look([1500, 1050, 2500], [250, -80, 0], 46, {dyaw: 3})]}
			near={
				<>
					<Didymos spin={frame * 0.01} />
					<Dimorphos at={dimo} spin={[0, -a, 0]} />
					<Ring opacity={0.25 * span(frame, little, little + 30)} />
				</>
			}
			overlay={(cam) => {
				const [dx, dy] = project(cam, [0, 420, 0]);
				const [mx, my] = project(cam, add(dimo, [0, 150, 0]));
				return (
					<>
						<Label text="DIDYMOS" x={dx} y={Math.max(220, dy)} size={52} frame={frame} at={big} color={UI.cream} />
						<Label text="DIMORPHOS" x={mx} y={Math.max(220, my)} size={46} frame={frame} at={little} color={UI.yellow} />
						<Label text="NO DANGER TO EARTH" x={960} y={830} size={54} frame={frame} at={worry + 10} color={UI.green} />
					</>
				);
			}}
		/>
	);
};

// ---------------------------------------------------------------- size

export const Size: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const at = cue(l0, 'Dimorphos is about');
	const fields = cue(l0, "That's about one");
	const big = cue(l0, 'The big one');
	const day = cue(l0, 'One whole day');
	return (
		<Studio>
			<SizePanel frame={frame} at={at} big={big} day={day} />
			{frame < big ? (
				<>
					<Label text="DIMORPHOS: ABOUT 150 M" x={960} y={140} size={54} frame={frame} at={at + 6} color={UI.yellow} />
					<Label text="≈ 1½ FOOTBALL FIELDS" x={960} y={240} size={46} frame={frame} at={fields} color={UI.green} />
				</>
			) : (
				<>
					<Label text="DIDYMOS: ABOUT 780 M" x={960} y={140} size={54} frame={frame} at={big + 6} color={UI.orange} />
					<Label text="1 DAY = 2 H 15 MIN" x={960} y={240} size={50} frame={frame} at={day} color={UI.cyan} />
				</>
			)}
			<Sound name="pop" at={at + 6} volume={0.2} />
			<Sound name="thud" at={big + 10} volume={0.3} />
		</Studio>
	);
};

// ---------------------------------------------------------------- test

/** The pair from above, with the orbit ring and Dimorphos going round. */
export const TopView: React.FC<{frame: number; dur: number; lines: ShotProps['lines']; r?: number; speed?: number; overlay: () => React.ReactNode; post?: boolean}> = ({frame, dur, lines, r = ORBIT, speed = 0.004, overlay, post = false}) => {
	const a = 1.2 + frame * speed;
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={1500}
			angles={[look([0, 3600, 1100], [0, 0, 120], 42, {dyaw: 2})]}
			near={
				<>
					<Didymos spin={frame * 0.01} />
					<Dimorphos at={orbitAt(a, r)} post={post} spin={[0, -a, 0]} />
					<Ring r={r} opacity={0.45} w={7} />
				</>
			}
			overlay={overlay}
		/>
	);
};

export const Test: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const eleven = cue(l0, 'eleven hours');
	const changes = cue(l0, 'and that time');
	const goal = cue(l0, "NASA's goal");
	return (
		<>
			<TopView
				frame={frame}
				dur={dur}
				lines={lines}
				overlay={() => (
					<>
						<ClockCard frame={frame} at={eleven} x={1530} y={360} label="ONE LAP" time="11 H 55 MIN" color={UI.cream} />
						<Label text="TIME CHANGES = YOU PUSHED IT" x={960} y={830} size={48} frame={frame} at={changes} until={goal - 6} color={UI.cyan} />
						<ClockCard frame={frame} at={goal + 8} x={1530} y={640} label="NASA'S GOAL" time="−73 SECONDS" color={UI.yellow} />
					</>
				)}
			/>
			<Sound name="tick" at={eleven} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- dart

export const DartShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const called = cue(l0, 'called DART');
	const kg = cue(l0, 'six hundred');
	const panels = cue(l0, 'two long solar');
	const launched = cue(l0, 'It launched');
	const ten = cue(l0, 'ten months');
	const job = cue(l0, 'one job');
	const a = 0.7 + span(frame, 0, dur) * 0.9;
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={12}
			angles={[look([Math.sin(a) * 13, 3.6, Math.cos(a) * 13], [0, 0, 0], 46)]}
			near={<Dart rot={[0, 0, Math.sin(frame * 0.01) * 0.05]} />}
			overlay={() => (
				<>
					<Big text="DART" x={960} y={230} size={110} frame={frame} at={called} until={launched - 6} color={UI.cream} />
					<Label text="ABOUT 600 KG" x={560} y={820} size={48} frame={frame} at={kg} until={launched - 6} color={UI.orange} />
					<Label text="SOLAR PANELS: 8.5 M EACH" x={1360} y={820} size={48} frame={frame} at={panels + 10} until={launched - 6} color={UI.cyan} />
					<Label text="LAUNCHED: NOV 2021" x={960} y={230} size={56} frame={frame} at={launched} color={UI.yellow} />
					<Label text="10 MONTHS, ALL ALONE" x={560} y={820} size={48} frame={frame} at={ten} color={UI.cream} />
					<Label text="ONE JOB: HIT DIMORPHOS" x={1360} y={820} size={48} frame={frame} at={job} color={UI.red} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- watcher

export const Watcher: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const friend = cue(l0, 'a little friend');
	const shoebox = cue(l0, 'shoebox');
	const go = cue(l0, 'let go');
	const t = Math.max(0, frame - go);
	const lp: V3 = [lerp(0.4, 2.2, Math.min(1, t / 160)), -1.0 - Math.min(1, t / 160) * 0.8, -0.6 - t * 0.012];
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={12}
			angles={[look(add(lp, [2.3 - t * 0.002, 0.1, 3.3]), add(lp, [-0.55 * (1 - Math.min(1, t / 200)), 0.3 * (1 - Math.min(1, t / 200)), -0.3]), 40, {ddist: -0.3})]}
			near={
				<>
					<Dart />
					<Licia at={lp} rot={[0.3, frame * 0.006, 0.2]} s={2.2} />
				</>
			}
			overlay={(cam) => {
				const [x, y] = project(cam, lp);
				return (
					<>
						<Label text="LICIACUBE: THE CAMERA" x={Math.min(1500, x + 380)} y={Math.min(760, Math.max(240, y + 40))} size={46} frame={frame} at={friend + 10} color={UI.cyan} />
						<Label text="ABOUT THE SIZE OF A SHOEBOX" x={Math.min(1500, x + 380)} y={Math.min(840, Math.max(320, y + 120))} size={42} frame={frame} at={shoebox} color={UI.cream} />
					</>
				);
			}}
		/>
	);
};
