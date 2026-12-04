import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {bargeAt, Barges, Flat, MineSet, Surface} from './A';
import {PoolFill, Skater, SpinDrain} from './art';
import {ShaftRide} from './B';
import {BG12, Cage3D, CanalFall, CREW, Cypress, ISLAND, LIGHT12, MineHud, P, Pickup3D, ShaftFoot, Skiff3D, Tug3D, You, type V3} from './kit';

// Part C: the truck through the far tunnels, the line for the lift, the ride
// up, the whirlpool, why it spins, everything swallowed, the canal running
// backwards over a waterfall, and the empty lake.

// ---------------------------------------------------------------- truck

export const Truck: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const supervisor = cue(l0, 'So a supervisor');
	const lights = cue(l0, 'Headlights');
	const wave = cue(l0, 'and he waves');
	// the truck comes round the pillar at x = P, then stops by you
	const tx = lerp(P + 14, 3.5, span(frame, lights - 10, wave + 6));
	const tz = lerp(-14, 0.5, span(frame, lights - 10, lights + 20));
	const yaw = lerp(Math.PI / 2 + 0.2, Math.PI, span(frame, lights - 10, lights + 20));
	const inTruck = frame > wave + 24;
	const angles: Angle3[] = [lookFrom([-12, 2.4, 6], [10, 3, -4], 52, {ddist: -2}), lookFrom([-8, 2.0, 7], [6, 1.6, -2], 48, {ddist: -1.5})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, lights - 4]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0], 0.55)}
				bg={BG12.mine}
				blur={0}
				far={<MineSet frame={frame} seed={6} />}
				near={
					<group>
						{frame >= lights - 10 ? (
							<Pickup3D at={[tx, 0, tz]} yaw={yaw}>
								<Hero3D who={CREW[3].who} hardHat={CREW[3].hat} lamp={1} position={[2.0, -0.6, -0.4]} turn={0} height={0.95} sit face="determined" lite />
								{inTruck ? <You position={[-0.4, -0.25, 0.2]} turn={-Math.PI / 2} sit face="determined" /> : null}
							</Pickup3D>
						) : null}
						{!inTruck ? <You position={[frame < supervisor ? 0 : lerp(0, 1.5, span(frame, wave, wave + 20)), 0, 3]} turn={frame < lights ? Math.PI / 2 : Math.PI / 2 + 0.4} walk={frame < lights || frame > wave ? frame / 7 : undefined} run face={frame > lights ? 'happy' : 'scared'} /> : null}
						<Hero3D who={CREW[5].who} hardHat={CREW[5].hat} lamp={1} position={[frame < lights ? -3 + frame * 0.05 : 1.6, 0, 4.4]} turn={Math.PI / 2} walk={frame / 7} run face="scared" lite />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="ABOUT 8:15 AM" depth={1500} warn />
						<Big text="THE RIGHT CALL" x={960} y={850} size={90} frame={frame} at={6} until={supervisor - 4} color={UI.yellow} />
						<Label text="A SUPERVISOR DRIVES THE FAR TUNNELS" x={960} y={850} size={50} frame={frame} at={supervisor + 4} until={wave - 4} color={UI.cream} />
						<Big text="JUMP IN!" x={960} y={850} size={100} frame={frame} at={wave + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="brakes" at={wave} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- lift

export const Lift: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const one = cue(l0, "There's only");
	const nobody = cue(l0, 'Nobody');
	const gate = cue(l0, 'Then the gate');
	const cageY = frame < gate - 30 ? 30 : lerp(30, 0, span(frame, gate - 30, gate - 4));
	const open = span(frame, gate, gate + 14);
	const step = span(frame, gate + 16, dur);
	const angles: Angle3[] = [lookFrom([-7, 3.4, 11], [1.8, 2.2, 2], 46, {ddist: -2}), lookFrom([-4.5, 2.0, 8], [1.4, 1.8, 2.4], 42, {ddist: -1})];
	const line: Array<{c: number; p: V3}> = [
		{c: 0, p: [2.4, 0, 3.6]},
		{c: 2, p: [3.6, 0, 4.6]},
		{c: 4, p: [4.8, 0, 5.4]},
		{c: 5, p: [6.0, 0, 6.2]},
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, nobody - 3]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0], 0.8)}
				bg={BG12.mine}
				blur={0}
				far={
					<group>
						<MineSet frame={frame} x0={-60} x1={60} seed={8} />
						<ShaftFoot at={[0, 0, 0]} />
					</group>
				}
				near={
					<group>
						<Cage3D at={[0, cageY, 0]} gate={open} />
						{line.map(({c, p}, i) => (
							<Hero3D key={i} who={CREW[c].who} hardHat={CREW[c].hat} lamp={1} position={p} turn={Math.PI + 0.7 + (i % 2 ? 0.1 : -0.1)} face="determined" lite />
						))}
						<You position={[lerp(1.2, 0, step), 0, lerp(2.4, 0.4, step)]} turn={Math.PI + 0.5} walk={step > 0 && step < 1 ? frame / 12 : undefined} face="determined" />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="ABOUT 8:30 AM" depth={1500} warn />
						<Big text="ONLY ONE LIFT" x={960} y={850} size={92} frame={frame} at={one + 4} until={nobody - 4} color={UI.yellow} />
						<Label text="NOBODY PUSHES · NOBODY PANICS" x={960} y={850} size={54} frame={frame} at={nobody + 4} until={gate - 4} color={UI.cream} />
						<Big text="YOUR TURN" x={960} y={850} size={100} frame={frame} at={gate + 8} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.18} />
			<Sound name="squeak" at={gate - 30} volume={0.25} />
			<Sound name="snap" at={gate} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- up

export const Up: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const day = cue(l0, 'And then');
	const depth = Math.max(0, 1500 * (1 - span(frame, 0, day + 4, (x) => x)));
	const sky = span(frame, day - 10, day + 8);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([0.4, 1.4, 0.6], [0, 60, -1.2], 70, {dyaw: 0, ddist: 0})]}
				light={LIGHT12.mine([0, 0, 0], 0.5)}
				bg="#141218"
				blur={0}
				far={
					<group>
						<ShaftRide frame={frame} v={-1.6} />
						<Glow shape={{kind: 'box', w: 5.4, h: 0.2, d: 5.4}} color="#FFF4D8" position={[0, lerp(160, 34, sky), 0]} />
					</group>
				}
				near={<Cage3D at={[0, -0.4, 0]} gate={0} lamp={false} />}
				overlay={() => (
					<AbsoluteFill>
						<AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(255,250,225,${0.25 + 0.6 * span(frame, 0, day, (x) => x)}) 0%, rgba(255,250,225,0) ${18 + 50 * span(frame, 0, day + 10, (x) => x)}%)`}} />
						<AbsoluteFill style={{background: '#FFF8E0', opacity: span(frame, day + 6, dur) * 0.85}} />
						<div style={{position: 'absolute', left: 960, top: 540, transform: 'translate(-50%, -50%)', fontFamily: 'Oswald', fontWeight: 700, fontSize: 200, color: depth > 0 ? UI.cyan : UI.yellow, WebkitTextStroke: `16px ${UI.ink}`, paintOrder: 'stroke fill'}}>
							{depth > 0 ? `${(Math.round(depth / 10) * 10).toLocaleString('en-US')} FT` : 'DAYLIGHT'}
						</div>
					</AbsoluteFill>
				)}
			/>
			<Sound name="squeak" at={0} volume={0.2} />
			<Sound name="chime" at={day} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- whirl

const MINE_DOOR: V3 = [ISLAND[0] + 14, 7.2, ISLAND[2] + 8];

export const Whirl: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const spinning = cue(l0, 'The lake is spinning');
	const angles: Angle3[] = [lookFrom([MINE_DOOR[0] - 5, MINE_DOOR[1] + 2.6, MINE_DOOR[2] + 3], [MINE_DOOR[0] + 10, MINE_DOOR[1] - 0.5, MINE_DOOR[2] - 3], 46, {ddist: -1}), lookFrom([MINE_DOOR[0] - 8, MINE_DOOR[1] + 7, MINE_DOOR[2] + 6], [0, -3, 0], 46, {ddist: -6})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, spinning - 3]}
				angles={angles}
				light={LIGHT12.day([MINE_DOOR[0], 8, MINE_DOOR[2]])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame + 900} whirl={0.8} level={-0.6} />}
				near={
					<group>
						<Barges t={(i) => 0.15 + (i % 4) * 0.05} skip={[0, 1]} />
						<You position={[MINE_DOOR[0] + lerp(-1.5, 0.5, span(frame, 0, 40)), MINE_DOOR[1], MINE_DOOR[2]]} turn={Math.PI / 2 + 0.2} walk={frame < 40 ? frame / 12 : undefined} face={frame > 20 ? 'shocked' : 'neutral'} lamp={0} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="MID-MORNING" depth={0} />
						<Big text="THE LAKE IS SPINNING" x={960} y={850} size={96} frame={frame} at={spinning + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.4} />
			<Sound name="whoosh" at={spinning} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- spin

export const Spin: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const turning = cue(l0, 'is almost always');
	const squeezes = cue(l0, 'And as it squeezes');
	const skater = cue(l0, "It's the same");
	const arms = cue(l0, 'pulls her arms');
	return (
		<>
			<Flat bg="#1E2A5A">
				<SpinDrain frame={frame} />
				{frame > skater - 4 ? <Skater frame={frame} k={span(frame, arms, arms + 15)} /> : null}
				<Big text="WHY DOES IT SPIN?" x={960} y={215} size={84} frame={frame} at={4} until={turning - 4} color={UI.yellow} />
				<Label text="WATER GOING DOWN A DRAIN IS ALREADY TURNING A LITTLE" x={960} y={215} size={42} frame={frame} at={turning + 4} until={squeezes - 4} color={UI.cream} />
				<Big text="SMALLER CIRCLE, FASTER SPIN" x={960} y={215} size={72} frame={frame} at={squeezes + 6} color={UI.yellow} />
			</Flat>
			<Sound name="swish" at={squeezes} volume={0.3} />
			<Sound name="whoosh" at={arms} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- swallow

export const Swallow: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const eleven = cue(l0, 'Eleven');
	const tug = cue(l0, 'Then a tugboat');
	const shore = cue(l0, 'Then the shore');
	const acres = cue(l0, 'Sixty five');
	const fisher = cue(l0, 'Out on the lake');
	const bt = (i: number) => span(frame, 6 + i * ((eleven + 30) / 11), 6 + i * ((eleven + 30) / 11) + 70, (x) => x);
	const tugT = span(frame, tug, tug + 70, (x) => x);
	const tugP = (() => {
		const r = 18 * (1 - tugT * 0.95);
		const a = 1.9 + tugT * 2.4;
		return [Math.cos(a) * r, 0.1 - Math.max(0, tugT - 0.55) * 30, Math.sin(a) * r] as V3;
	})();
	const slide = span(frame, shore, acres + 30);
	const gone = BARGES_GONE(frame, bt);
	const angles: Angle3[] = [lookFrom([26, 20, 36], [0, -2, 0], 46, {ddist: -4}), lookFrom([24, 9, 20], [-2, -2, 0], 46), lookFrom([-21, 6.5, 47], [-12.5, -2, 28], 36, {ddist: -3})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, shore - 3, fisher - 3]}
				angles={angles}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame + 900} whirl={0.9} level={lerp(-0.8, -2.2, span(frame, 0, dur))} />}
				near={
					<group>
						<Barges t={bt} skip={[]} />
						{tugP[1] > -12 ? <Tug3D at={tugP} yaw={-(1.9 + tugT * 2.4)} roll={Math.max(0, tugT - 0.4)} /> : null}
						{/* shore near the crater edge sliding in, trees and all */}
						<group position={[16, -slide * 9, -26]} rotation={[slide * 0.5, 0, -slide * 0.3]}>
							<mesh position={[0, -1, 0]}>
								<boxGeometry args={[14, 3, 8]} />
								<meshToonMaterial color="#6A9A4A" />
							</mesh>
							<Cypress
								kind="slide"
								spots={[
									{p: [-4, 0.5, 0], s: 1, tilt: slide * 0.6},
									{p: [1, 0.5, 2], s: 1.2, tilt: slide * 0.4},
									{p: [4, 0.5, -1], s: 0.9, tilt: slide * 0.8},
								]}
							/>
						</group>
						<Skiff3D at={[lerp(-11.5, -16.5, span(frame, fisher - 3, dur, (x) => x)), 0.1 + lerp(-0.8, -2.2, span(frame, 0, dur)), lerp(25, 36, span(frame, fisher - 3, dur, (x) => x))]} yaw={-2.0} frame={frame} wake={1} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						{frame < fisher - 4 ? <Count from={0} to={gone} x={960} y={850} size={92} frame={frame} at={0} dur={1} suffix=" OF 11 BARGES" color={UI.yellow} /> : null}
						<Label text="THEN A TUGBOAT" x={960} y={215} size={52} frame={frame} at={tug + 4} until={shore - 4} color={UI.cream} />
						<Big text="65 ACRES OF LAND" x={960} y={215} size={84} frame={frame} at={acres + 4} until={fisher - 4} color={UI.red} />
						<Label text="A FISHERMAN AND HIS NEPHEW REACH THE SHORE" x={960} y={215} size={44} frame={frame} at={fisher + 10} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.45} />
			<Sound name="crunch" at={shore} volume={0.4} />
			<Sound name="boom" at={acres} volume={0.3} />
		</>
	);
};

/** How many barges have gone under by `frame`. */
const BARGES_GONE = (frame: number, bt: (i: number) => number) => Array.from({length: 11}, (_, i) => (bargeAt(i, bt(i)).p[1] < -3 ? 1 : 0)).reduce<number>((a, b) => a + b, 0);

// ---------------------------------------------------------------- canal

export const Canal: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const backwards = cue(l0, 'So the canal');
	const fall = cue(l0, 'over a waterfall');
	const tallest = cue(l0, 'The tallest');
	const angles: Angle3[] = [lookFrom([-84, 12, 62], [0, 20, 0], 44, {ddist: -6}), lookFrom([-58, 5, 34], [0, 17, 0], 48, {ddist: -6})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, fall - 3]}
				angles={angles}
				light={LIGHT12.day([0, 10, 0])}
				bg={BG12.day}
				blur={0}
				far={<CanalFall frame={frame} H={30} flow={frame < backwards ? 0.3 : 1} />}
				near={null}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE CANAL NORMALLY FLOWS OUT TO THE SEA" x={960} y={850} size={46} frame={frame} at={6} until={backwards - 4} color={UI.cream} />
						<Big text="NOW IT RUNS BACKWARDS" x={960} y={850} size={84} frame={frame} at={backwards + 4} until={fall - 4} color={UI.yellow} />
						<Big text="A WATERFALL ABOUT 150 FT HIGH" x={960} y={850} size={76} frame={frame} at={fall + 6} until={tallest + 60} color={UI.yellow} />
						<Label text="LOUISIANA'S TALLEST EVER · IT LASTS A FEW DAYS" x={960} y={850} size={44} frame={frame} at={tallest + 64} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.5} />
			<Sound name="splash" at={fall} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- empty

export const Empty: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const around = cue(l0, 'Around three');
	const half = cue(l0, 'That works out');
	if (frame >= half - 3) {
		return (
			<>
				<Flat bg="#1E2A5A">
					<PoolFill frame={frame} />
				</Flat>
				{[0, 1, 2, 3, 4].map((i) => (
					<Sound key={i} name="splash" at={half + 30 * i} volume={0.2} />
				))}
			</>
		);
	}
	const angles: Angle3[] = [lookFrom([40, 30, 50], [0, -4, 0], 48, {ddist: -6})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame} level={-6} crater={12} />}
				near={
					<group>
						<Skiff3D at={[-20, -1.6, 30]} yaw={1.2} frame={0} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="ABOUT 11 AM" depth={0} />
						<Big text="THE LAKE IS GONE" x={960} y={850} size={100} frame={frame} at={6} until={around - 4} color={UI.yellow} />
						<Label text="ABOUT 3 BILLION GALLONS · ABOUT 3 HOURS" x={960} y={850} size={52} frame={frame} at={around + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};
