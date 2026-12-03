import React from 'react';
import {AbsoluteFill} from 'remotion';
import * as THREE from 'three';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Many, type Copy} from '../../../three/many';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow, T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {Barges, Flat, MineSet, RigCrew, Surface} from './A';
import {HoleWiden, SaltGlass} from './art';
import {BG12, Blackout, Cage3D, CREW, flicker, ISLAND, LIGHT12, Loader3D, MineHud, P, Rig3D, Tug3D, You, type V3} from './kit';

// Part B: the drill gets stuck, your shift starts, the rig tips over, why the
// hole grows, the water breaks in, the alarm, and your choice.

// ---------------------------------------------------------------- stuck

export const Stuck: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const crew = cue(l0, 'The crew');
	const pops = cue(l0, 'Then they hear');
	const shake = frame > pops ? Math.sin(frame * 1.9) * 0.08 * (1 - span(frame, pops + 40, dur)) : 0;
	const angles: Angle3[] = [lookFrom([26, 12, 30], [0, 10, 0], 44, {ddist: -3}), lookFrom([10, 7.5, 13], [0, 5.5, 0], 46, {ddist: -1})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, crew - 3]}
				angles={angles}
				light={LIGHT12.night([0, 0, 0])}
				bg={BG12.night}
				blur={0}
				far={<Surface frame={frame} />}
				near={
					<group position={[shake, 0, 0]}>
						<Rig3D at={[0, 0, 0]} lit />
						<RigCrew frame={frame} scared={frame > pops + 6} />
						<Barges />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="4:30 AM" />
						<Big text="THE DRILL IS STUCK" x={960} y={850} size={88} frame={frame} at={8} until={crew - 4} color={UI.yellow} />
						<Label text="1,228 FT DOWN" x={960} y={850} size={56} frame={frame} at={crew + 4} until={pops - 4} color={UI.cream} />
						<Big text="POP!" x={560} y={420} size={120} frame={frame} at={pops + 14} until={pops + 40} color={UI.orange} rotate={-10} />
						<Big text="BANG!" x={1360} y={520} size={120} frame={frame} at={pops + 28} until={pops + 54} color={UI.red} rotate={8} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="thud" at={pops + 14} volume={0.5} />
			<Sound name="boom" at={pops + 28} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- shift

/** Inside the shaft: timbers sliding past as the cage moves; `v` is speed (+ = going down). */
export const ShaftRide: React.FC<{frame: number; v: number; light?: boolean}> = ({frame, v}) => {
	const items: Copy[] = [];
	const step = 3;
	for (let i = 0; i < 30; i++) {
		const y = ((((i * step + frame * v) % 90) + 90) % 90) - 30;
		items.push({p: [0, y, -2.4], s: [6, 0.35, 0.35]});
		items.push({p: [0, y, 2.4], s: [6, 0.35, 0.35]});
		items.push({p: [-2.4, y, 0], s: [0.35, 0.35, 6]});
		items.push({p: [2.4, y, 0], s: [0.35, 0.35, 6]});
	}
	return (
		<group>
			{[
				[0, -2.7, 0],
				[0, 2.7, 0],
			].map(([x, z], i) => (
				<mesh key={i} position={[x, 0, z]}>
					<boxGeometry args={[6, 200, 0.3]} />
					<meshToonMaterial color="#5A5560" />
				</mesh>
			))}
			{[-2.7, 2.7].map((x, i) => (
				<mesh key={i} position={[x, 0, 0]}>
					<boxGeometry args={[0.3, 200, 6]} />
					<meshToonMaterial color="#4A4650" />
				</mesh>
			))}
			<Many kind="shaftsets" geom={() => new THREE.BoxGeometry(1, 1, 1)} items={items} color="#7A5A3A" outline={0.015} />
		</group>
	);
};

export const Shift: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const ride = cue(l0, 'You ride');
	const here = cue(l0, 'Down here');
	const depth = Math.round(span(frame, ride, here, (x) => x) * 1500);
	if (frame < ride - 3) {
		// dawn at the mine on the island: miners walk to the shaft house
		return (
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([ISLAND[0] + 12, 11, ISLAND[2] + 24], [ISLAND[0] - 4, 9.5, ISLAND[2] + 16], 46, {ddist: -2})]}
				light={LIGHT12.dawn([ISLAND[0], 8, ISLAND[2] + 16])}
				bg={BG12.dawn}
				blur={0}
				far={<Surface frame={frame} />}
				near={
					<group>
						{CREW.slice(0, 4).map((c, i) => (
							<Hero3D key={i} who={c.who} hardHat={c.hat} position={[ISLAND[0] + 8 - frame * 0.03 + i * 1.6, 7.9, ISLAND[2] + 18.5 + (i % 2) * 1.3]} turn={-Math.PI / 2} walk={frame / 16 + i * 0.3} lite />
						))}
						<You position={[ISLAND[0] + 4 - frame * 0.03, 7.9, ISLAND[2] + 20]} turn={-Math.PI / 2 + 0.5} walk={frame / 16} face="happy" />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="MORNING" depth={0} />
						<Label text="MEANWHILE: YOUR SHIFT" x={960} y={850} size={52} frame={frame} at={4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
		);
	}
	if (frame < here - 3) {
		// the ride down, inside the cage
		return (
			<>
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0]}
					angles={[lookFrom([2.2, 1.7, 2.6], [-0.3, 1.3, -0.4], 52)]}
					light={LIGHT12.mine([0, 0, 0], 0.55)}
					bg="#141218"
					blur={0}
					far={<ShaftRide frame={frame} v={0.9} />}
					near={
						<group>
							<Cage3D at={[0, 0, 0]} gate={0} />
							<You position={[-0.6, 0.18, -0.3]} turn={0.7} face="neutral" />
							<Hero3D who={CREW[0].who} hardHat={CREW[0].hat} lamp={1} position={[0.8, 0.18, -0.6]} turn={-0.3} face="neutral" lite />
						</group>
					}
					overlay={() => (
						<AbsoluteFill>
							<MineHud frame={frame} clock="MORNING" depth={depth} />
							<Label text="1,500 FT STRAIGHT DOWN" x={960} y={850} size={52} frame={frame} at={ride + 6} color={UI.cream} />
						</AbsoluteFill>
					)}
				/>
				<Sound name="squeak" at={ride} volume={0.2} />
			</>
		);
	}
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={[lookFrom([-9, 2.4, 8], [3, 3, -2], 48, {ddist: -2})]}
			light={LIGHT12.mine([0, 0, 0])}
			bg={BG12.mine}
			blur={0}
			far={<MineSet frame={frame} />}
			near={
				<group>
					<Loader3D at={[4, 0, -2]} yaw={Math.PI} frame={frame} on={1} />
					<You position={[-0.5, 0, 0.6]} turn={Math.PI / 2 + 0.6} face="neutral" armR={[20, 30]} reachR={50} />
				</group>
			}
			overlay={() => (
				<AbsoluteFill>
					<MineHud frame={frame} clock="MORNING" depth={1500} />
					<Label text="NO WINDOWS · NO WEATHER · NO IDEA" x={960} y={850} size={52} frame={frame} at={here + 6} color={UI.cream} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- tilt

/** A small work boat taking the rig crew off. */
const CrewBoat: React.FC<{at: V3; frame: number; yaw?: number}> = ({at, frame, yaw = 0}) => (
	<group position={[at[0], at[1] + Math.sin(frame * 0.3) * 0.06, at[2]]} rotation={[0, yaw, 0]}>
		<T shape={{kind: 'box', w: 7, h: 1.0, d: 2.6, round: 0.3}} color="#F2EEE4" position={[0, 0.4, 0]} outline={0.03} />
		<T shape={{kind: 'box', w: 2, h: 1.3, d: 2}} color="#C83A2A" position={[-1.6, 1.5, 0]} outline={0.02} />
		{CREW.slice(0, 5).map((c, i) => (
			<Hero3D key={i} who={c.who} hardHat={c.hat} position={[0.2 + (i % 3) * 1.1, 0.85, -0.6 + Math.floor(i / 3) * 1.2]} turn={-1.4} height={0.9} face="scared" still lite />
		))}
	</group>
);

export const Tilt: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const lean = cue(l0, 'starts to lean');
	const cut = cue(l0, 'The crew cuts');
	const whole = cue(l0, 'And then the whole');
	const lake = cue(l0, 'In a lake');
	const tilt = span(frame, lean, cut, (x) => x) * 0.12 + span(frame, whole, lake + 10) * 1.0;
	const sink = span(frame, whole + 20, lake + 40) * 26;
	const drift = span(frame, cut, dur, (x) => x);
	const boatX = lerp(-4, -36, span(frame, cut + 10, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([30, 8, 36], [0, 9, 0], 42, {ddist: -3}), lookFrom([24, 7, 30], [-10, 3, 6], 44), lookFrom([36, 11, 40], [0, 6, 0], 44, {ddist: -4})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, cut - 3, whole - 3]}
				angles={angles}
				light={LIGHT12.dawn([0, 0, 0])}
				bg={BG12.dawn}
				blur={0}
				far={<Surface frame={frame} whirl={span(frame, whole, dur) * 0.35} />}
				near={
					<group>
						<Rig3D at={[0, 0, 0]} tilt={tilt} sink={sink} />
						{frame < cut + 8 ? <RigCrew frame={frame} scared n={3} /> : null}
						<Barges t={(i) => drift * 0.12 + (i % 3) * 0.02} />
						<Tug3D at={[-6 - drift * 4, 0.1, 18]} yaw={0.4} />
						{frame > cut ? <CrewBoat at={[boatX, 0.1, 10]} frame={frame} yaw={0.2} /> : null}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="ABOUT 7 AM" />
						<Big text="THE RIG IS LEANING" x={960} y={850} size={88} frame={frame} at={lean + 4} until={cut - 4} color={UI.yellow} />
						<Label text="THE CREW GETS OFF" x={960} y={850} size={56} frame={frame} at={cut + 6} until={whole - 4} color={UI.cream} />
						<Big text="IN A LAKE ONLY 10 FT DEEP" x={960} y={850} size={84} frame={frame} at={lake + 2} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={lean} volume={0.4} />
			<Sound name="boom" at={whole + 10} volume={0.4} />
			<Sound name="splash" at={whole + 30} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- salt

export const Salt: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const fresh = cue(l0, 'And fresh');
	const litre = cue(l0, 'A single');
	const ate = cue(l0, 'It ate');
	const hole = cue(l0, 'A hole');
	return (
		<>
			<Flat bg="#1E2A5A">
				{frame < fresh - 3 ? (
					<HoleWiden frame={frame} p={0} x={960} />
				) : (
					<>
						<SaltGlass frame={frame} p={span(frame, litre, ate, (x) => x)} />
						<HoleWiden frame={frame} p={span(frame, ate, hole + 40, (x) => x)} />
					</>
				)}
				<Label text="THE DRILL HIT THE MINE (MOST LIKELY THE 1,300 FT LEVEL)" x={960} y={215} size={42} frame={frame} at={4} until={fresh - 4} color={UI.cream} />
				<Big text="WATER EATS SALT" x={960} y={215} size={84} frame={frame} at={fresh + 4} until={litre - 4} color={UI.yellow} />
				<Label text="1 LITRE DISSOLVES ABOUT 360 G OF SALT" x={960} y={215} size={50} frame={frame} at={litre + 4} until={ate - 4} color={UI.yellow} />
				<Big text="THE HOLE GETS WIDER AND WIDER" x={960} y={215} size={72} frame={frame} at={ate + 4} color={UI.red} />
			</Flat>
			<Sound name="bubbles" at={litre} volume={0.3} />
			<Sound name="rain" at={ate} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- water

export const WaterIn: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const flood = cue(l0, 'Not a trickle');
	const alarm = cue(l0, 'He raises');
	const run = Math.max(0, frame - alarm + 6);
	const angles: Angle3[] = [lookFrom([12, 2.4, 7], [P - 5, 5, -6], 46, {ddist: -2}), lookFrom([6, 1.8, 6], [18, 2.2, -1], 44, {ddist: -1.5})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, flood - 3]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0])}
				bg={BG12.mine}
				blur={0}
				far={<MineSet frame={frame} gush={span(frame, 0, flood + 10) * 0.6 + 0.4} pool={0.2 + span(frame, 0, dur) * 0.6} seed={4} />}
				near={
					<group>
						<Hero3D who={CREW[2].who} hardHat={CREW[2].hat} lamp={1} position={[22 - run * 0.09, 0, 1]} turn={run > 0 ? -Math.PI / 2 : Math.PI / 2 + 0.3} walk={run > 0 ? frame / 7 : undefined} run={run > 0} face="shocked" />
						<group position={[10, 0, -7.6]}>
							<T shape={{kind: 'box', w: 1.2, h: 1.6, d: 0.4}} color="#5A6A7A" position={[0, 1.8, 0]} outline={0.02} />
							<Glow shape={{kind: 'sphere', r: 0.12}} color={frame > alarm + 30 ? '#FF4A3A' : '#7AE87A'} position={[0.3, 2.3, 0.25]} />
						</group>
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="ABOUT 8 AM" depth={1300} warn />
						<Label text="THE 1,300 FT LEVEL" x={960} y={850} size={54} frame={frame} at={6} until={flood - 4} color={UI.cream} />
						<Big text="A FLOOD" x={960} y={850} size={110} frame={frame} at={flood + 10} until={alarm - 4} color={UI.red} />
						<Big text="THE ELECTRICIAN RAISES THE ALARM" x={960} y={850} size={70} frame={frame} at={alarm + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.4} />
			<Sound name="run" at={alarm} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- alarm

export const Alarm: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const flick = cue(l0, 'Off and on');
	const reports = cue(l0, 'Reports say');
	const out = cue(l0, 'Get out');
	const dark = flicker(frame, flick, 3, 12);
	const looking = frame > flick;
	const angles: Angle3[] = [lookFrom([3.4, 1.4, 4.4], [0, 1.8, 0], 40, {ddist: -0.8}), lookFrom([-3, 1.2, 3.6], [0.2, 2.6, -0.5], 44, {ddist: -0.5})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, reports - 3]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0])}
				bg={BG12.mine}
				blur={0}
				far={<MineSet frame={frame} />}
				near={
					<group>
						<Loader3D at={[-4, 0, -3]} frame={frame} on={1} />
						<You position={[0, 0, 0]} turn={looking ? 0.4 : -1.0} face={looking ? 'shocked' : 'neutral'} headUp={looking ? 26 : 0} look={looking ? [0, 0.7] : [0, 0]} armR={looking ? [20, 20] : [30, 60]} reachR={looking ? 10 : 60} />
					</group>
				}
				overlay={(cam) => (
					<AbsoluteFill>
						<Blackout k={dark} cam={cam} lamps={[[0.25, 1.9, 0.3]]} />
						<MineHud frame={frame} clock="ABOUT 8:10 AM" depth={1500} warn={frame > flick} />
						<Big text="OFF · ON · OFF · ON · OFF · ON" x={960} y={850} size={70} frame={frame} at={flick + 4} until={reports - 4} color={UI.cream} />
						<Big text="THE SIGNAL: GET OUT, NOW" x={960} y={850} size={84} frame={frame} at={out} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			{[0, 1, 2].map((i) => (
				<Sound key={i} name="tick" at={flick + i * 24} volume={0.5} />
			))}
		</>
	);
};

// ---------------------------------------------------------------- choice

export const ChoiceShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0, l1] = lines;
	const finish = cue(l0, 'You could finish');
	const drop = cue(l0, 'Or you could');
	const pick = l1 ? l1.a : dur - 20;
	const going = frame > pick + 6;
	const x = going ? (frame - pick - 6) * 0.1 : 0;
	const angles: Angle3[] = [lookFrom([2.6, 2.1, 6.4], [0.2, 1.5, 0], 40, {ddist: -1})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0], 0.8)}
				bg={BG12.mine}
				blur={0}
				far={<MineSet frame={frame} />}
				near={
					<group>
						<Loader3D at={[-7, 0, -4.5]} frame={frame} on={0} />
						<You position={[x, 0, 0]} turn={going ? Math.PI / 2 : 0.3} walk={going ? frame / 7 : undefined} run={going} face={going ? 'determined' : 'scared'} look={going ? [0, 0] : [frame % 60 < 30 ? -0.6 : 0.6, 0]} />
						{!going ? <T shape={{kind: 'box', w: 0.12, h: 0.9, d: 0.12}} color="#8A8E98" position={[0.62, 0.85, 0.3]} rotation={[0.3, 0, 0.2]} outline={0.01} /> : <T shape={{kind: 'box', w: 0.9, h: 0.12, d: 0.12}} color="#8A8E98" position={[0.5, 0.06, 0.6]} outline={0.01} />}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="ABOUT 8:10 AM" depth={1500} warn />
						<Choice frame={frame} at={finish} a="FINISH THE JOB" b="DROP EVERYTHING" pick="b" pickAt={pick} y={800} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={finish} volume={0.3} />
			<Sound name="pop" at={drop} volume={0.3} />
			<Sound name="chime" at={pick} volume={0.4} />
			<Sound name="run" at={pick + 6} volume={0.3} />
		</>
	);
};

