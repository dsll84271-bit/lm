import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, pop, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {project} from '../../../three/Stage3D';
import {Choice} from '../../ep10/scenes/kit';
import {HOLD_BIG, Holding} from './A';
import {NameCard, NudgePanel, GravelPanel, RubblePanel, ShedPanel, Studio, TX} from './art';
import {CubeSat, Didymos, Dimorphos, DustPuff, Earth, Hera, Lander, Rope, You, add, look, onRock, orbitAt, tether, type V3} from './kit';
import {SpaceShot, SurfShot, part} from './sets';

// Part D: jumping, pulling yourself along, the rubble, the sky, the two
// CubeSats, why it matters, after, the real people, and the outro.

// ---------------------------------------------------------------- jump

export const Jump: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const dont = cue(l0, "Don't");
	const nine = cue(l0, 'nine centimetres');
	const walk = cue(l0, 'slower than you walk');
	const hop = cue(l0, 'One hop');
	if (frame < hop) {
		const {f, d} = part(frame, 0, hop);
		return (
			<SurfShot
				frame={f}
				dur={d}
				lines={lines}
				big={[[-3, -4, 1.8]]}
				angles={[look([2.6, 1.1, 3.6], [0, 0.9, 0], 42, {ddist: -0.4})]}
				near={<You position={onRock(0, 0)} turn={0.6} face={frame > dont ? 'scared' : 'determined'} lean={18} armL={[30, 30]} armR={[30, 30]} />}
				overlay={() => (
					<>
						<Big text="DON'T!" x={1450} y={300} size={100} frame={frame} at={dont} until={nine - 4} color={UI.red} />
						<Label text="ESCAPE SPEED: 8.7 CM/S" x={1400} y={300} size={52} frame={frame} at={nine} color={UI.yellow} />
						<Label text="WALKING: ABOUT 140 CM/S" x={1400} y={410} size={48} frame={frame} at={walk} color={UI.cream} />
					</>
				)}
			/>
		);
	}
	const {f, d} = part(frame, hop, dur);
	const up = f * 0.016;
	return (
		<>
			<SurfShot
				frame={f}
				dur={d}
				lines={lines}
				big={[[-3, -4, 1.8], [4, -7, 2.6]]}
				angles={[look([3.4, 0.8, 5.2], [0, 1.2 + up * 0.85, 0], 46)]}
				near={
					<>
						<You position={onRock(0, 0, up)} turn={0.6} face="shocked" armL={[150 + Math.sin(f * 0.25) * 25, 40]} armR={[150 + Math.cos(f * 0.28) * 25, 40]} walk={f / 26} tilt={Math.sin(f * 0.04) * 10} />
						<DustPuff at={onRock(0, 0)} t={f} n={44} r={1.8} seed={5} />
					</>
				}
				overlay={() => <Big text="…AND YOU'RE GONE. FOREVER." x={960} y={830} size={78} frame={f} at={20} color={UI.orange} />}
			/>
			<Sound name="whoosh" at={hop + 6} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- walk

const PEG_A: V3 = onRock(-5.5, -1.2, 0.35);
const PEG_B: V3 = onRock(4.5, 1.6, 0.35);
const Peg: React.FC<{at: V3}> = ({at}) => <Rope pts={[add(at, [0, -0.4, 0]), at]} r={0.06} color="#5A5E6A" />;

export const Walk: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const cant = cue(l0, "So you can't walk");
	const rope = cue(l0, 'clipped to a rope');
	const t = lerp(0.25, 0.62, span(frame, 0, dur, (x) => x));
	const along = (k: number): V3 => [lerp(PEG_A[0], PEG_B[0], k), lerp(PEG_A[1], PEG_B[1], k) - Math.sin(k * Math.PI) * 0.12, lerp(PEG_A[2], PEG_B[2], k)];
	const hand = along(t);
	const yaw = Math.atan2(PEG_B[0] - PEG_A[0], PEG_B[2] - PEG_A[2]);
	const swing = Math.sin(frame * 0.12);
	const body: V3 = [hand[0] - Math.sin(yaw) * 0.55, onRock(hand[0], hand[2])[1] + 0.05, hand[2] - Math.cos(yaw) * 0.55];
	return (
		<SurfShot
			frame={frame}
			dur={dur}
			lines={lines}
			big={[[-6.5, -1.8, 1.4], [5.4, 2.4, 1.2]]}
			angles={[look(add(body, [3.6, 1.6, -3.4]), add(body, [0.4, 0.6, 0.4]), 44, {ddist: -0.3})]}
			near={
				<>
					<Rope pts={tether(PEG_A, PEG_B, 0.12)} r={0.03} />
					<Peg at={PEG_A} />
					<Peg at={PEG_B} />
					<You position={body} turn={yaw} face="determined" lean={42} armL={[95 + swing * 25, 10]} armR={[95 - swing * 25, 10]} headUp={20} />
					<Rope pts={tether(add(body, [0, 0.8, 0]), hand, 0.1)} r={0.02} color="#FFD84A" />
					<DustPuff at={onRock(body[0], body[2])} t={(frame % 150) + 10} n={20} r={1} seed={7} />
				</>
			}
			overlay={() => (
				<>
					<Label text="NO WALKING" x={960} y={230} size={56} frame={frame} at={cant} color={UI.red} />
					<Label text="HAND OVER HAND, ON A ROPE" x={960} y={820} size={50} frame={frame} at={rope - 10} color={UI.yellow} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- rubble

export const Rubble: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const pile = cue(l0, 'rubble pile');
	const rocks = cue(l0, 'rocks and boulders');
	const grav = cue(l0, 'held together');
	const formed = cue(l0, 'Scientists think');
	const push = cue(l0, 'Push your hand');
	if (frame < formed) {
		return (
			<Studio tint="#2A2030">
				<RubblePanel frame={frame} at={6} rocks={rocks} grav={grav} />
				<Big text="A RUBBLE PILE" x={960} y={130} size={92} frame={frame} at={pile} color={UI.yellow} />
				<Label text="HELD TOGETHER BY WEAK GRAVITY" x={960} y={240} size={42} frame={frame} at={grav + 6} color={UI.cyan} />
				<Sound name="whoosh" at={6} volume={0.2} />
			</Studio>
		);
	}
	if (frame < push) {
		return (
			<Studio>
				<ShedPanel frame={frame} at={formed} />
				<Label text="MADE FROM BITS OF DIDYMOS?" x={960} y={170} size={56} frame={frame} at={formed + 4} color={UI.cream} />
			</Studio>
		);
	}
	return (
		<Studio tint="#1A1830">
			<GravelPanel frame={frame} at={push} />
			<Label text="PUSH YOUR HAND IN..." x={960} y={150} size={52} frame={frame} at={push + 2} color={UI.cream} />
			<Big text="LIKE A BAG OF GRAVEL" x={960} y={260} size={80} frame={frame} at={push + 70} color={UI.orange} />
			<Sound name="whoosh" at={push + 40} volume={0.2} />
		</Studio>
	);
};

// ---------------------------------------------------------------- sky

export const Sky: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const big = cue(l0, 'The big asteroid');
	const slides = cue(l0, 'slowly slides');
	const lap = cue(l0, "You're going round");
	const drift = span(frame, slides - 30, dur) * 0.18 + Math.sin(frame * 0.02) * 0.02;
	return (
		<SurfShot
			frame={frame}
			dur={dur}
			lines={lines}
			sky={drift}
			cuts={[0]}
			big={[[-3, 3, 1.6]]}
			angles={[look([1.6, 0.4, 2.6], [-0.9, 2.1, -1.0], 62, {ddist: -0.2})]}
			near={<You position={onRock(0, 0)} turn={-0.6} face="happy" headUp={34} look={[0, 1]} armR={[60, 30]} />}
			overlay={() => (
				<>
					<Big text="DIDYMOS" x={960} y={230} size={96} frame={frame} at={big} color={UI.cream} />
					<Label text="ONE LAP: 11 H 22 MIN" x={960} y={820} size={52} frame={frame} at={lap} color={UI.yellow} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- cubesats

export const CubeSats: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const two = cue(l0, 'two little satellites');
	const one = cue(l0, 'One will map');
	const radar = cue(l0, 'The other has');
	const k = span(frame, 0, dur, (x) => x);
	const m: V3 = onRock(-1.4, -0.8, lerp(5.5, 2.6, k));
	const j: V3 = onRock(1.5, -1.8, lerp(6.5, 1.6, k));
	return (
		<SurfShot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={[look([3.8, 1.0, 5.0], [0, 1.7, -0.8], 48, {ddist: -0.4})]}
			near={
				<>
					<You position={onRock(0.6, 0.6)} turn={-0.4} face="happy" headUp={22} armR={[150 + Math.sin(frame * 0.3) * 20, 25]} />
					<CubeSat at={m} rot={[0.2, frame * 0.01, 0.1]} s={2.6} />
					<CubeSat at={j} rot={[0.1, -frame * 0.008, -0.1]} s={2.6} color="#E8D8A8" radar />
				</>
			}
			overlay={(cam) => {
				const [mx, my] = project(cam, add(m, [0, 0.9, 0]));
				const [jx, jy] = project(cam, add(j, [0, 0.9, 0]));
				return (
					<>
						<Label text="MILANI" x={mx} y={Math.max(220, my - 40)} size={46} frame={frame} at={two} color={UI.cyan} />
						<Label text="JUVENTAS" x={jx} y={Math.max(220, jy - 40)} size={46} frame={frame} at={two + 8} color={UI.orange} />
						<Label text="MILANI: WHAT IT'S MADE OF" x={960} y={820} size={46} frame={frame} at={one} until={radar - 4} color={UI.cyan} />
						<Label text="JUVENTAS: RADAR · PLANNED TO LAND" x={960} y={820} size={46} frame={frame} at={radar} color={UI.orange} />
					</>
				);
			}}
		/>
	);
};

// ---------------------------------------------------------------- why2

export const Why2: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const danger = cue(l0, 'if a dangerous');
	const early = cue(l0, 'Find it years');
	const nudge = cue(l0, 'give it a small');
	const miss = cue(l0, 'misses us');
	return (
		<Studio>
			<NudgePanel frame={frame} at={danger} hit={nudge + 10} />
			<Label text="FIND IT YEARS EARLY" x={960} y={140} size={54} frame={frame} at={early} until={nudge} color={UI.yellow} />
			<Label text="A SMALL NUDGE" x={960} y={140} size={60} frame={frame} at={nudge + 10} until={miss - 4} color={UI.cyan} />
			<Big text="IT MISSES US" x={960} y={150} size={96} frame={frame} at={miss} color={UI.green} />
			<Sound name="thud" at={nudge + 10} volume={0.3} />
			<Sound name="chime" at={miss} volume={0.3} />
		</Studio>
	);
};

// ---------------------------------------------------------------- after

export const After: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const nobody = cue(l0, 'no human');
	const hera = cue(l0, 'But Hera');
	const until = cue(l0, 'until twenty');
	return (
		<SurfShot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			big={[[-4, -6, 2.2]]}
			angles={[look([2.8, 1.0, 4.2], [-0.6, 2.0, -1.6], 54, {ddist: -0.4})]}
			near={
				<>
					<You position={onRock(0, 0)} turn={0.2} face="happy" headUp={24} armR={[160 + Math.sin(frame * 0.3) * 18, 25]} />
					<Hera at={[-2.5, 11, -12]} rot={[0.3, 0.6, 0]} s={1.4} />
				</>
			}
			overlay={() => (
				<>
					<Label text="IN REAL LIFE: NO HUMAN HAS EVER BEEN HERE" x={960} y={230} size={46} frame={frame} at={nobody} color={UI.cream} />
					<Label text="HERA IS THERE RIGHT NOW" x={960} y={820} size={50} frame={frame} at={hera} until={until - 4} color={UI.yellow} />
					<Label text="STUDYING IT UNTIL 2027" x={960} y={820} size={50} frame={frame} at={until} color={UI.cyan} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- real

export const Real: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const dart = cue(l0, 'DART was built');
	const hera = cue(l0, 'Hera is the');
	const milani = cue(l0, 'One of Hera');
	const pravec = cue(l0, 'And Dimorphos was');
	const dimo = orbitAt(2.6);
	return (
		<>
			<SpaceShot
				frame={frame}
				dur={dur}
				lines={lines}
				size={1500}
				angles={[look([-2600, 400, 2600], [-100, -700, -300], 44, {dyaw: 3})]}
				near={
					<>
						<Didymos spin={frame * 0.01} />
						<Dimorphos at={dimo} post spin={[0.3, frame * 0.003, 0.1]} />
						<Earth at={[7000, 4200, -12000]} r={70} spin={frame * 0.002} />
					</>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE REAL PEOPLE" x={960} y={230} size={50} frame={frame} at={4} color={UI.cream} />
						<NameCard frame={frame} at={dart} until={hera - 4} role="BUILT AND FLEW DART, FOR NASA" name="JOHNS HOPKINS APL" note="THE APPLIED PHYSICS LABORATORY" />
						<NameCard frame={frame} at={hera} until={milani - 4} role="HERA" name="EUROPEAN SPACE AGENCY" note="ARRIVED IN NOVEMBER 2026" />
						<NameCard frame={frame} at={milani} until={pravec - 4} role="A CUBESAT NAMED AFTER" name="ANDREA MILANI" note="STARTED EUROPE'S ASTEROID-WATCH SYSTEM" />
						<NameCard frame={frame} at={pravec} role="DISCOVERED DIMORPHOS, 2003" name="PETR PRAVEC AND TEAM" note="IT'S ONLY 150 M ACROSS" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="chime" at={dart} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- outro

export const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const would = cue(l0, 'Would you');
	const next = cue(l0, 'And next time');
	const card = pop(frame, next, 200);
	return (
		<>
			<SurfShot
				frame={frame}
				dur={dur}
				lines={lines}
				big={HOLD_BIG}
				cuts={[0]}
				angles={[look([3.1, 0.75, 4.7], [-0.3, 1.55, 0], 55, {ddist: -0.4})]}
				near={
					<>
						<Holding frame={frame} face="smug" />
						<Lander at={onRock(-4.5, -4.5, 0.98)} rot={[0, 0.8, 0]} />
					</>
				}
				overlay={() => (
					<>
						<Choice frame={frame} at={would} until={next - 6} a="STAY IN ORBIT" b="LAND ON IT" y={800} />
						<Label text="TELL ME IN THE COMMENTS" x={960} y={230} size={48} frame={frame} at={would + 40} until={next - 6} color={UI.cream} />
						{card > 0.01 ? (
							<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
								<div style={{transform: `scale(${card})`, background: 'rgba(10,6,24,0.92)', border: `5px solid ${UI.yellow}`, borderRadius: 30, padding: '34px 60px', textAlign: 'center'}}>
									<div style={TX(44, UI.cyan)}>NEXT TIME</div>
									<div style={{...TX(78, UI.cream), marginTop: 12}}>THE FIRST BALLOON PASSENGERS</div>
									<div style={{...TX(48, UI.yellow), marginTop: 14}}>A SHEEP, A DUCK AND A ROOSTER</div>
								</div>
							</AbsoluteFill>
						) : null}
					</>
				)}
			/>
			<Sound name="pop" at={would} volume={0.25} />
			<Sound name="chime" at={next} volume={0.3} />
		</>
	);
};
