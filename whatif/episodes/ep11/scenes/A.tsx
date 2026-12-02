import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, Finish, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {CutFlash} from '../../ep10/scenes/kit';
import {FrostHand, NortonMap} from './art';
import {Aurora, BG11, Biplane3D, Blizzard, Sled3D, FarRange, forestAlong, FrostRim, LIGHT11, MUSHER, Nome3D, PARKA, RelayMap, SeaIce3D, Snowfall, Snowfield, Spruces, Stars11, Team3D, Telegram, TrailHud, type V3} from './kit';

// Part A: the cold open on the breaking sea ice, the stakes, the roadmap,
// Nome in January 1925, the telegram, why no plane, and the plan.

export const SPEED = 0.12; // metres per frame the team runs
export const STRIDE = 9; // frames per stride

/** You on the runners, driving. */
export const Driver: React.FC<{face?: Parameters<typeof Hero3D>[0]['face']; look?: [number, number]; armR?: [number, number]; reachR?: number; lean?: number}> = ({face = 'determined', look = [0, 0], armR = [25, 40], reachR = 55, lean = 6}) => (
	<Hero3D who={PARKA} position={MUSHER} turn={Math.PI / 2} hood face={face} look={look} armL={[25, 40]} armR={armR} reachL={55} reachR={reachR} lean={lean} />
);

/** A full-frame 2D picture with the house bars. */
export const Flat: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#05030C'}) => (
	<AbsoluteFill style={{background: bg}}>
		{children}
		<Finish />
	</AbsoluteFill>
);

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const behind = cue(l0, 'And behind');
	const x = frame * SPEED;
	const breakX = x - 7 + Math.max(0, frame - behind) * 0.02;
	const apart = span(frame, behind, behind + 60);
	const cuts = [0, behind - 3];
	const angles: Angle3[] = [lookFrom([x + 0.7, 1.8, 3.8], [x - 2.4, 1.0, -0.6], 40), lookFrom([x + 7, 3.4, 4.6], [x - 5, 0.4, 0], 40)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.night([x, 0, 0], 60)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<SeaIce3D frame={frame} breakX={breakX} apart={apart} x0={-80} x1={120} />
						<Stars11 frame={frame} at={[x, 0, 0]} />
						<Aurora frame={frame} at={[x, 0, 0]} amount={0.8} />
					</group>
				}
				near={
					<Team3D at={[x, 0.1, 0]} run={frame / STRIDE} frame={frame} breath={1}>
						<Driver face={frame > behind + 10 ? 'scared' : 'determined'} look={frame > behind + 10 ? [-0.8, 0] : [0.4, 0]} />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<FrostRim amount={0.55} />
						<Blizzard frame={frame} amount={0.18} />
						<Big text="674 MILES" x={960} y={850} size={120} frame={frame} at={2} until={behind - 6} color={UI.yellow} />
						<Big text="THE ICE IS BREAKING" x={960} y={850} size={96} frame={frame} at={behind + 16} color={UI.red} />
						<TrailHud frame={frame} hours={92} miles={150} temp={-50} at={0} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={2} volume={0.25} />
			<Sound name="snap" at={behind + 4} volume={0.5} />
			<Sound name="crunch" at={behind + 14} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- stakes

export const Stakes: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const inside = cue(l0, 'Inside it');
	const really = cue(l0, 'This really');
	const twenty = cue(l0, 'Twenty');
	const longest = cue(l0, 'And the longest');
	const x = frame * SPEED;
	if (frame >= really - 3) {
		return (
			<>
				<Flat bg="#1A3A5A">
					<RelayMap frame={frame} p={span(frame, twenty, longest, (t) => t)} highlight={frame >= longest ? [505, 596] : undefined} />
					<Big text="ALASKA · 1925" x={960} y={245} size={84} frame={frame} at={really} until={twenty - 4} color={UI.cream} />
					<Label text="20 TEAMS · ABOUT 150 DOGS · 674 MILES" x={960} y={850} size={52} frame={frame} at={twenty + 4} until={longest - 4} color={UI.yellow} />
					<Big text="THE LONGEST STRETCH: YOURS" x={960} y={850} size={78} frame={frame} at={longest + 8} color={UI.red} />
				</Flat>
				<Sound name="swish" at={really - 3} volume={0.3} />
				<Sound name="pop" at={longest + 8} volume={0.3} />
			</>
		);
	}
	const angles: Angle3[] = [lookFrom([x - 2.4, 2.0, 1.4], [x + 0.2, 0.9, 0], 34, {ddist: -0.3}), lookFrom([x + 1.6, 1.5, 2.4], [x - 0.3, 1.0, 0], 32, {ddist: -0.2})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, inside - 3]}
				angles={angles}
				light={LIGHT11.night([x, 0, 0], 60)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<SeaIce3D frame={frame} x0={-60} x1={120} />
						<Stars11 frame={frame} at={[x, 0, 0]} />
					</group>
				}
				near={
					<Team3D at={[x, 0.1, 0]} run={frame / STRIDE} frame={frame} breath={1} glow={frame >= inside ? 1 : 0}>
						<Driver />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<FrostRim amount={0.5} />
						<Label text="ABOUT 9 KG · WRAPPED IN FUR" x={960} y={850} size={48} frame={frame} at={14} until={inside - 4} color={UI.cream} />
						<Big text="THE ONLY MEDICINE" x={960} y={850} size={88} frame={frame} at={inside + 6} color={UI.yellow} />
						<TrailHud frame={frame} hours={92.2} miles={149} temp={-50} at={0} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="chime" at={inside + 6} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- roadmap

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const winds = cue(l0, 'winds');
	const cold = cue(l0, 'cold that');
	const short = cue(l0, 'and a shortcut');
	const sink = cue(l0, 'Or sink');
	const cuts = [winds - 3, cold - 3, short - 3, sink - 3];
	const which = frame < cold - 3 ? 0 : frame < short - 3 ? 1 : frame < sink - 3 ? 2 : 3;
	const x = frame * SPEED;
	let body: React.ReactNode;
	if (which === 0) {
		const flip = span(frame, winds + 6, winds + 24);
		body = (
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([x + 3, 1.6, 7], [x + 2, 0.8, 0], 40)]}
				light={LIGHT11.storm([x, 0, 0])}
				bg={BG11.storm}
				blur={0}
				far={
					<group>
						<Snowfield seed={5} />
						<Spruces spots={forestAlong(-40, 120, 5)} />
					</group>
				}
				near={
					<group position={[x, 0, 0]}>
						<Team3D at={[0, 0, 0]} run={frame / STRIDE} speed={1 - flip} frame={frame} breath={1} sledHidden />
						<group position={[0, 0, 0]} rotation={[flip * 1.3, 0, 0]}>
							<Sled3D />
							<Driver face="scared" />
						</group>
					</group>
				}
				overlay={() => <Blizzard frame={frame} amount={0.85} wind={1.6} />}
			/>
		);
	} else if (which === 1) {
		body = (
			<Flat bg="#1A2448">
				<FrostHand frost={span(frame, cold, short - 6)} />
			</Flat>
		);
	} else if (which === 2) {
		body = (
			<Flat bg="#1A3A5A">
				<NortonMap frame={frame} round={1} across={span(frame, short, short + 20)} pick="across" />
			</Flat>
		);
	} else {
		const s = frame - (sink - 3);
		body = (
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([4, 2.2, 4], [0, 0, 0], 40, {ddist: -1})]}
				light={LIGHT11.night([0, 0, 0], 50)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<SeaIce3D frame={frame} breakX={3} apart={Math.min(1, s / 30)} x0={-60} x1={60} />
						<Stars11 frame={frame} />
					</group>
				}
				near={null}
			/>
		);
	}
	return (
		<>
			{body}
			<AbsoluteFill>
				<Big text="WINDS THAT FLIP SLEDS" x={960} y={245} size={84} frame={frame} at={winds} until={cold - 4} color={UI.cream} />
				<Big text="FROSTBITE IN MINUTES" x={960} y={245} size={84} frame={frame} at={cold} until={short - 4} color={UI.cyan} />
				<Big text="A SHORTCUT…" x={960} y={850} size={90} frame={frame} at={short + 6} until={sink - 4} color={UI.orange} />
				<Big text="…OR SINK YOU" x={960} y={850} size={110} frame={frame} at={sink + 2} color={UI.red} />
				<CutFlash frame={frame} at={cuts.slice(1)} />
			</AbsoluteFill>
			{cuts.slice(1).map((c, i) => (
				<Sound key={i} name="whoosh" at={c} volume={0.22} />
			))}
			<Sound name="crunch" at={sink + 4} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- Nome, January 1925

const DOCTOR = person11('#C8A07A', '#3A3A4A', 'short', '#3A2A1A');
function person11(head: string, top: string, hair: 'short' | 'bun' | 'long' | 'cap' | 'none' | 'spiky', hairColor: string) {
	return {...PARKA, head, headLight: head, headDark: head, hoodie: top, hoodieLight: top, hoodieDark: '#2A2A34', hair, hairColor, emblem: false, collar: true};
}

export const NomeShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const locks = cue(l0, 'and in winter');
	const sick = cue(l0, 'Now a dangerous');
	const doctor = cue(l0, "The town's only");
	const date = cue(l0, 'But all of it');
	const cuts = [0, locks - 3, sick - 3, doctor - 3];
	const angles: Angle3[] = [
		lookFrom([-26, 3.2, 0], [10, 1.6, 0], 42, {ddist: -4}),
		lookFrom([30, 14, 26], [0, 0, -10], 46, {dyaw: 4}),
		lookFrom([4, 2.0, 3], [-4, 1.6, -4], 40, {dyaw: -4}),
		lookFrom([3.6, 2.0, -0.4], [-0.9, 2.2, -6.2], 40, {ddist: -0.5}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.town([0, 0, 0])}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield trail={false} />
						<Nome3D frame={frame} />
						<group position={[0, 0, -60]}>
							<SeaIce3D frame={frame} x0={-80} x1={120} />
						</group>
						<Stars11 frame={frame} />
						<FarRange z={160} />
					</group>
				}
				near={<Hero3D who={DOCTOR} position={[-1.6, 0, -4.6]} turn={Math.PI * 0.85} still face="sad" />}
				grade={`sepia(${0.25})`}
				overlay={() => (
					<AbsoluteFill>
						<Snowfall frame={frame} amount={0.7} />
						<Label text="NOME, ALASKA · JANUARY 1925" x={960} y={245} size={54} frame={frame} at={4} until={locks - 4} color={UI.cream} />
						<Label text="FROZEN IN UNTIL SUMMER: NO SHIPS" x={960} y={850} size={50} frame={frame} at={locks + 10} until={sick - 4} color={UI.cyan} icon="🧊" />
						<Label text="A SICKNESS SPREADING AMONG THE CHILDREN" x={960} y={850} size={48} frame={frame} at={sick + 10} until={doctor - 4} color={UI.yellow} />
						<Big text="MEDICINE: OUT OF DATE" x={960} y={850} size={86} frame={frame} at={date + 4} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="thud" at={date + 4} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- telegram

export const TelegramShot: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const nearest = cue(l0, 'The nearest');
	const three = cue(l0, 'Three hundred');
	if (frame >= nearest - 3) {
		return (
			<>
				<Flat bg="#1A3A5A">
					<RelayMap frame={frame} p={0} showStops={frame >= three} />
					<Label text="ANCHORAGE: ABOUT 1,000 MILES AWAY" x={1100} y={850} size={48} frame={frame} at={nearest + 6} until={three - 4} color={UI.cream} />
					<Big text="300,000 UNITS FOUND" x={1000} y={850} size={84} frame={frame} at={three + 4} color={UI.green} />
					<Label text="glass bottles · padded quilts · a metal can" x={1000} y={245} size={44} frame={frame} at={three + 50} color={UI.cream} />
				</Flat>
				<Sound name="chime" at={three + 4} volume={0.3} />
			</>
		);
	}
	return (
		<>
			<Flat bg="linear-gradient(#0A0E24, #1E2650)">
				<Snowfall frame={frame} amount={0.5} />
				<Telegram frame={frame} at={-8} lines={['MEDICINE NEEDED IN NOME', 'SEND ONE MILLION UNITS', 'SICKNESS SPREADING']} />
			</Flat>
			<Sound name="tick" at={10} volume={0.35} />
			<Sound name="tick" at={20} volume={0.35} />
			<Sound name="tick" at={30} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- why no plane

/** A wooden shed for the plane: floor, back wall and sides, an open door full of snow light. */
const Shed: React.FC = () => (
	<group>
		<mesh position={[0, -0.05, 0]}>
			<boxGeometry args={[16, 0.1, 12]} />
			<meshToonMaterial color="#7A6048" />
		</mesh>
		<mesh position={[0, 3, -6]}>
			<boxGeometry args={[16, 6, 0.2]} />
			<meshToonMaterial color="#8A6A48" />
		</mesh>
		{[-1, 1].map((s) => (
			<mesh key={s} position={[s * 8, 3, 0]}>
				<boxGeometry args={[0.2, 6, 12]} />
				<meshToonMaterial color="#7A5A3A" />
			</mesh>
		))}
		{[...Array(8)].map((_, i) => (
			<mesh key={i} position={[-7 + i * 2, 3, -5.85]}>
				<boxGeometry args={[0.08, 6, 0.06]} />
				<meshBasicMaterial color="#5A4028" />
			</mesh>
		))}
		<mesh position={[5.5, 1.8, -5.85]}>
			<boxGeometry args={[3.2, 3.4, 0.02]} />
			<meshBasicMaterial color="#DCE8F6" />
		</mesh>
	</group>
);

export const NoPlane: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const open = cue(l0, 'In 1925');
	const day = cue(l0, "There's only");
	const never = cue(l0, 'And no plane');
	const gov = cue(l0, 'So the governor');
	const train = cue(l0, 'The train');
	const dogs = cue(l0, "And from there");
	if (frame >= gov - 3) {
		return (
			<>
				<Flat bg="#1A3A5A">
					<RelayMap frame={frame} p={0} />
					<Label text="THE TRAIN: AS FAR AS NENANA" x={1150} y={245} size={48} frame={frame} at={train + 4} until={dogs - 4} color={UI.cream} icon="🚂" />
					<Big text="THEN: DOGS" x={1100} y={850} size={110} frame={frame} at={dogs + 6} color={UI.yellow} />
				</Flat>
				<Sound name="pop" at={dogs + 6} volume={0.3} />
			</>
		);
	}
	const angles: Angle3[] = [lookFrom([6.5, 2.6, 6.5], [-0.5, 1.4, -1.2], 42, {dyaw: 4}), lookFrom([3.8, 3.2, 3.8], [0.4, 1.6, 0.6], 38, {ddist: -0.4}), lookFrom([-6, 3.0, 6], [0, 1.6, -2], 42)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, open - 3, never - 3]}
				angles={angles}
				light={LIGHT11.room}
				bg="#1A120C"
				blur={0}
				far={<Shed />}
				near={<Biplane3D at={[0, 0, 0.6]} rot={0} frost={0.6} />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="OPEN COCKPIT" x={700} y={245} size={50} frame={frame} at={open + 8} until={day - 4} color={UI.cream} icon="✈️" />
						<Label text="TAKEN APART FOR WINTER" x={1250} y={850} size={50} frame={frame} at={open + 40} until={day - 4} color={UI.cream} />
						<Big text="DAYLIGHT: ABOUT 6 HOURS" x={960} y={850} size={78} frame={frame} at={day + 4} until={never - 4} color={UI.yellow} />
						<Label text="LONGEST WINTER FLIGHT: 260 MILES" x={960} y={790} size={50} frame={frame} at={never + 6} color={UI.cream} />
						<Big text="NEEDED: 674" x={960} y={890} size={78} frame={frame} at={never + 30} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};

// ---------------------------------------------------------------- the plan

export const Plan: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const twenty = cue(l0, 'Twenty mushers');
	const day = cue(l0, 'usually about');
	const mail = cue(l0, 'The mail');
	const days = cue(l0, 'This time');
	return (
		<>
			<Flat bg="#1A3A5A">
				<RelayMap frame={frame} p={span(frame, twenty, mail, (t) => t)} />
				<Label text="20 MUSHERS · ABOUT 150 DOGS" x={1100} y={245} size={50} frame={frame} at={twenty + 4} until={day - 4} color={UI.cream} icon="🐕" />
				<Label text="EACH STRETCH: ABOUT ONE HARD DAY'S RUN" x={1100} y={245} size={46} frame={frame} at={day + 4} until={mail - 4} color={UI.cream} />
				<Label text="THE MAIL: ABOUT A MONTH" x={1100} y={790} size={50} frame={frame} at={mail + 4} color={UI.cream} icon="✉️" />
				<Big text="THIS TIME: DAYS" x={1100} y={890} size={86} frame={frame} at={days + 4} color={UI.yellow} />
			</Flat>
			<Sound name="tick" at={twenty} volume={0.25} />
			<Sound name="pop" at={days + 4} volume={0.3} />
		</>
	);
};

export const lerpV = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export {T};
