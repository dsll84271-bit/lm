import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, track, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Says, Shot3, type Angle3} from '../../../three/shot3';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {NortonMap} from './art';
import {Driver, Flat, SPEED, STRIDE} from './A';
import {OTHER2} from './B';
import {Aurora, BG11, Blizzard, Cabin3D, COATS, FarRange, forestAlong, FrostRim, LIGHT11, PARKA, Roadhouse3D, SeaIce3D, Sled3D, SleepingHusky, Snowfall, Snowfield, Spruces, Stars11, Team3D, TrailHud, type V3} from './kit';

// Part C: meeting the relay, the choice, the crossing, the night at Isaac's
// Point, the ice gone in the morning, and the climb to Golovin.

/** Your clock from the meeting to Golovin (hours, miles left), by whole-episode seconds. */
export const yoursAt = (sec: number) => ({
	hours: track(sec, [
		[249, 84],
		[280, 86],
		[304, 94],
		[315, 100],
		[325, 100],
		[346, 113],
	], (t) => t),
	miles: track(sec, [
		[249, 169],
		[280, 169],
		[304, 130],
		[325, 130],
		[346, 78],
	], (t) => t),
});

// ---------------------------------------------------------------- the meeting

export const Meet: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const serum = cue(l0, 'The serum');
	const yours = cue(l0, 'The medicine');
	const turn = cue(l0, 'You turn');
	// Coming in from the right (heading east = −x), stopping, then turning for home (+x).
	const stop = span(frame, 0, serum, (t) => 1 - (1 - t) * (1 - t));
	const xIn = lerp(10, -10, stop);
	const turned = frame >= turn;
	const rot = turned ? Math.PI * (1 - span(frame, turn, turn + 24)) : Math.PI;
	const xOut = -10 + Math.max(0, frame - (turn + 24)) * SPEED;
	const x = turned ? xOut : xIn;
	const r = yoursAt(249.2 + frame / 30);
	const waver: V3 = [-14, 0, 3.4];
	const angles: Angle3[] = [lookFrom([-1, 2.0, 7], [-10, 1.2, 1.5], 40, {dyaw: 3}), lookFrom([-9.5, 1.7, 7], [-13, 1.5, 2.6], 34), lookFrom([-6, 1.8, 6], [-10, 1.1, 0.5], 36), lookFrom([x - 10, 2.4, 9], [x + 2, 1, 0], 40)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, serum - 3, yours - 3, turn + 10]}
				angles={angles}
				light={LIGHT11.storm([x, 0, 0])}
				bg={BG11.storm}
				blur={0}
				far={
					<group>
						<Snowfield seed={15} x0={-120} x1={120} />
						{[-22, -28, -34].map((cx, i) => (
							<Cabin3D key={cx} at={[cx, 0, -9 - (i % 2) * 4]} rot={0.2 * i} />
						))}
						<FarRange z={-130} />
					</group>
				}
				near={
					<group>
						<Team3D at={[x, 0, 0]} rot={rot} run={frame / STRIDE} speed={turned ? span(frame, turn + 10, turn + 30) : 1 - stop * 0.9} frame={frame} breath={1} glow={frame >= yours ? 1 : 0}>
							<Driver face={frame > serum ? 'shocked' : 'determined'} />
						</Team3D>
						<Hero3D who={OTHER2} position={waver} turn={0.6} hood armL={[160, 170]} armR={[160, 170]} talk={frame > serum && frame < yours ? 0.8 : 0} face="happy" />
					</group>
				}
				overlay={(cam) => (
					<AbsoluteFill>
						<Blizzard frame={frame} amount={0.45} />
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} at={0} />
						<Label text="OUTSIDE SHAKTOOLIK" x={960} y={850} size={54} frame={frame} at={6} until={serum - 4} color={UI.cream} />
						{frame >= serum ? <Says cam={cam} head={[waver[0], 1.9, waver[2]]} text="The serum! I have it here!" frame={frame} at={serum + 2} until={yours - 2} size={38} /> : null}
						<Big text="THE MEDICINE IS YOURS" x={960} y={850} size={86} frame={frame} at={yours + 6} until={turn + 6} color={UI.yellow} />
						<Big text="HEAD FOR HOME" x={960} y={850} size={90} frame={frame} at={turn + 24} color={UI.cyan} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="brakes" at={serum - 10} volume={0.25} />
			<Sound name="chime" at={yours + 4} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the choice

export const ChoiceShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0, l1] = lines;
	const round = cue(l0, 'The long way');
	const across = cue(l0, 'Or you could');
	const crack = cue(l0, 'But in a storm');
	const go = l1.a;
	if (frame < go - 3) {
		return (
			<>
				<Flat bg="#1A3A5A">
					<NortonMap frame={frame} round={span(frame, round, round + 40)} across={span(frame, across, across + 30)} pick={frame >= go ? 'across' : undefined} />
					<Choice frame={frame} at={crack + 10} a="ACROSS THE ICE" b="THE LONG WAY ROUND" y={790} />
					<Label text="A saves a day · B is safer" x={960} y={890} size={40} frame={frame} at={crack + 20} color={UI.cream} />
					<Label text="Which would YOU pick?" x={960} y={245} size={52} frame={frame} at={l0.b + 4} color={UI.yellow} />
				</Flat>
				<Sound name="tick" at={l0.b + 6} volume={0.3} />
			</>
		);
	}
	const f = frame - (go - 3);
	const x = f * SPEED;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([x - 7, 1.8, 3.2], [x + 6, 0.9, 0], 40, {ddist: -1})]}
				light={LIGHT11.night([x, 0, 0], 60)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<group position={[-60, 0, 0]}>
							<Snowfield seed={16} x0={-100} x1={60} />
						</group>
						<SeaIce3D frame={frame} x0={0} x1={160} />
						<Stars11 frame={frame} at={[x, 0, 0]} />
					</group>
				}
				near={
					<Team3D at={[x, 0.1, 0]} run={frame / STRIDE} frame={frame} breath={1} glow={0.6}>
						<Driver />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<Choice frame={frame} at={0} until={go + 30} a="ACROSS THE ICE" b="THE LONG WAY ROUND" pick="a" pickAt={go} y={790} />
						<Big text="ACROSS THE ICE" x={960} y={245} size={96} frame={frame} at={go + 4} color={UI.orange} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={go} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- on the sea ice

export const Ice: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const dark = cue(l0, "It's pitch");
	const harness = cue(l0, 'A harness');
	const numb = cue(l0, 'Seconds later');
	const lead = cue(l0, 'Your lead dog');
	const miles = cue(l0, 'That day');
	const cuts = [0, dark - 3, harness - 3, numb - 3, lead - 3, miles - 3];
	const x = frame * SPEED;
	const r = yoursAt(280 + frame / 30);
	const mitten = frame >= harness && frame < lead;
	const LEADX = x + 8.2;
	const angles: Angle3[] = [
		lookFrom([x + 3, 1.6, 8.5], [x + 3, 1.0, 0], 38, {dyaw: -3}),
		lookFrom([x - 6, 2.4, 3.5], [x + 4, 0.9, 0], 40),
		lookFrom([x + 0.9, 1.6, 1.3], [x - 1.15, 1.3, 0], 32, {ddist: -0.1}),
		lookFrom([x + 0.5, 1.4, 1.0], [x - 1.1, 1.2, 0.1], 30),
		lookFrom([LEADX + 2.2, 0.9, 1.4], [LEADX, 0.8, 0], 30, {ddist: -0.2}),
		lookFrom([x + 12, 5, 16], [x + 3, 0.6, 0], 42, {dyaw: 4}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.night([x, 0, 0], 40)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<SeaIce3D frame={frame} x0={-60} x1={260} />
						<Stars11 frame={frame} at={[x, 0, 0]} moon={false} />
					</group>
				}
				near={
					<Team3D at={[x, 0.1, 0]} run={frame / STRIDE} frame={frame} breath={1} glow={0.6} leadLook={frame >= lead ? -0.2 : 0}>
						<Driver face={mitten ? 'scared' : 'determined'} armR={mitten ? [70, 100] : [25, 40]} reachR={mitten ? 80 : 55} lean={mitten ? 16 : 6} />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<Blizzard frame={frame} amount={0.55} wind={1.5} />
						<FrostRim amount={0.6} />
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} temp={-50} at={0} />
						<Label text="WIND: 65 MPH+" x={960} y={850} size={56} frame={frame} at={6} until={dark - 4} color={UI.cream} icon="🌬️" />
						<Label text="CAN'T SEE THE TRAIL" x={960} y={850} size={54} frame={frame} at={dark + 6} until={harness - 4} color={UI.cream} />
						<Label text="ONE MITTEN OFF…" x={960} y={850} size={56} frame={frame} at={harness + 10} until={numb - 4} color={UI.orange} />
						<Big text="FINGERS NUMB IN SECONDS" x={960} y={850} size={78} frame={frame} at={numb + 4} until={lead - 4} color={UI.red} />
						<Label text="HE FEELS THE TRAIL" x={960} y={850} size={56} frame={frame} at={lead + 6} until={miles - 4} color={UI.yellow} icon="⭐" />
						<Big text="84 MILES IN ONE DAY" x={960} y={850} size={92} frame={frame} at={miles + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.18} loop={dur} />
			<Sound name="snap" at={harness + 6} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the night at Isaac's Point

export const Sleep: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const dogs = cue(l0, 'The dogs');
	const two = cue(l0, 'And at two');
	const r = yoursAt(304.3 + frame / 30);
	const out = frame >= two;
	const angles: Angle3[] = [lookFrom([6, 3, 12], [0, 1.5, 0], 40, {dyaw: 3}), lookFrom([4.5, 2.4, 8.5], [1.5, 0.4, 3.4], 34, {ddist: -0.5}), lookFrom([-4, 2.2, 9], [2, 1.2, 2], 38)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, dogs - 3, two - 3]}
				angles={angles}
				light={LIGHT11.night([0, 0, 0], 70)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield seed={18} />
						<Spruces spots={forestAlong(-40, 40, 18, 12, 30)} />
						<Roadhouse3D at={[0, 0, -2]} frame={frame} name="ISAAC'S POINT" />
						<Stars11 frame={frame} />
						<Aurora frame={frame} amount={0.9} />
					</group>
				}
				near={
					<group>
						<Sled3D at={[-4, 0, 3.4]} />
						{[0, 1, 2, 3, 4, 5].map((i) => (
							<SleepingHusky key={i} at={[-1 + i * 1.0, 0, 3.2 + (i % 2) * 0.8]} rot={i * 0.7} coat={COATS[i % COATS.length]} frame={frame} />
						))}
						{out ? <Hero3D who={PARKA} position={[-1.2, 0, 2.6]} turn={0.6} hood face="determined" walk={frame / 20} /> : null}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Snowfall frame={frame} amount={0.4} />
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} at={0} />
						<Big text="8 PM" x={960} y={245} size={110} frame={frame} at={6} until={two - 4} color={UI.cream} />
						<Big text="2 AM: BACK ON THE TRAIL" x={960} y={245} size={84} frame={frame} at={two + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};

// ---------------------------------------------------------------- the ice is gone

export const Broke: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const few = cue(l0, 'A few hours');
	const apart = span(frame, few, few + 90, (t) => 1 - (1 - t) * (1 - t));
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, few - 3]}
				angles={[lookFrom([-30, 18, 40], [10, 0, 0], 44, {ddist: -6}), lookFrom([-14, 9, 22], [12, 0, 0], 44, {ddist: -3})]}
				light={LIGHT11.dusk([0, 0, 0])}
				bg={BG11.dusk}
				blur={0}
				far={
					<group>
						<group position={[-110, 0, 0]}>
							<Snowfield seed={19} x0={-80} x1={70} />
						</group>
						<SeaIce3D frame={frame} breakX={200} apart={apart} x0={-40} x1={160} />
						{/* your sled tracks running out onto the ice */}
						<mesh position={[30, 0.12 - apart * 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
							<planeGeometry args={[140, 0.25]} />
							<meshBasicMaterial color="#8A98B0" transparent opacity={1 - apart * 0.8} />
						</mesh>
					</group>
				}
				near={null}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE NEXT MORNING" x={960} y={245} size={54} frame={frame} at={4} until={few - 4} color={UI.cream} />
						<Big text="THE ICE YOU CROSSED…" x={960} y={245} size={84} frame={frame} at={few + 10} color={UI.cream} />
						<Big text="…IS GONE" x={960} y={850} size={120} frame={frame} at={few + 70} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={few + 6} volume={0.45} />
			<Sound name="boom" at={few + 70} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the climb, Golovin

export const Climb: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const tired = cue(l0, 'Your dogs');
	const three = cue(l0, 'But at three');
	const ninety = cue(l0, 'You carried');
	const total = cue(l0, 'Counting');
	const r = yoursAt(325.1 + frame / 30);
	const golovin = frame >= three - 3;
	const slope = 0.22;
	const along = frame * SPEED * 0.6;
	const climbAngles: Angle3[] = [lookFrom([along + 3, along * Math.sin(slope) + 3, 10], [along + 2, along * Math.sin(slope) + 1.5, 0], 40), lookFrom([along - 3, along * Math.sin(slope) + 2, 3], [along + 4, along * Math.sin(slope) + 2, 0], 40)];
	if (golovin) {
		const hand = span(frame, three + 30, three + 60);
		return (
			<>
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0, ninety - 3, total - 3]}
					angles={[lookFrom([4, 2.4, 9], [-1, 1.1, 0.5], 40), lookFrom([-1.0, 2.2, 6.2], [-3.8, 1.2, 0.6], 34), lookFrom([10, 6, 16], [0, 1, 0], 42)]}
					light={LIGHT11.dusk([0, 0, 0])}
					bg={BG11.dusk}
					blur={0}
					far={
						<group>
							<Snowfield seed={21} />
							{[-12, -18, -6, 6].map((cx, i) => (
								<Cabin3D key={cx} at={[cx, 0, -9 - (i % 2) * 3]} rot={0.15 * i} />
							))}
							<FarRange z={-120} />
						</group>
					}
					near={
						<group>
							<Team3D at={[-3, 0, 0]} run={0} speed={0} frame={frame} breath={1} glow={hand < 1 ? 1 : 0}>
								<Hero3D who={PARKA} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood face="happy" armR={hand > 0 ? [50, 70] : [25, 40]} reachR={55} armL={[25, 40]} reachL={55} />
							</Team3D>
							<Hero3D who={OTHER2} position={[-2.6, 0, 1.5]} turn={-2.4} hood face="happy" armR={hand > 0.5 ? [50, 70] : [12, 6]} reachR={50} />
						</group>
					}
					overlay={() => (
						<AbsoluteFill>
							<TrailHud frame={frame} hours={r.hours} miles={r.miles} at={0} />
							<Label text="GOLOVIN · 3 PM" x={960} y={245} size={56} frame={frame} at={4} color={UI.cream} />
							<Big text="91 MILES WITH THE MEDICINE" x={960} y={850} size={78} frame={frame} at={ninety + 6} until={total - 4} color={UI.yellow} />
							<Big text="261 MILES IN ALL" x={960} y={850} size={96} frame={frame} at={total + 6} color={UI.yellow} />
						</AbsoluteFill>
					)}
				/>
				<Sound name="chime" at={ninety + 6} volume={0.3} />
				<Sound name="pop" at={total + 6} volume={0.3} />
			</>
		);
	}
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, tired - 3]}
				angles={climbAngles}
				light={LIGHT11.day([along, 0, 0])}
				bg={BG11.day}
				blur={0}
				far={
					<group>
						<group rotation={[0, 0, slope]}>
							<Snowfield seed={20} x0={-60} x1={120} />
							<Spruces spots={forestAlong(-40, 100, 20, 6, 25, 0.6)} />
						</group>
						<FarRange z={-140} />
					</group>
				}
				near={
					<group rotation={[0, 0, slope]}>
						<Team3D at={[along, 0, 0]} run={frame / (STRIDE * 1.4)} speed={0.8} frame={frame} breath={1}>
							<Hero3D who={PARKA} position={[-1.5, 0, 0.6]} turn={Math.PI / 2} hood face="determined" walk={frame / 12} run lean={14} />
						</Team3D>
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} at={0} />
						<Label text="ABOUT 5,000 FT OF CLIMBING IN 8 MILES" x={960} y={850} size={50} frame={frame} at={8} until={tired - 4} color={UI.cream} icon="⛰️" />
						<Big text="RUN BEHIND THE SLED" x={960} y={850} size={80} frame={frame} at={tired + 6} color={UI.orange} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="run" at={4} volume={0.25} />
		</>
	);
};

export {Aurora};
