import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {AfterPanel, Studio} from './art';
import {BG15, LEADER, LIGHT15, PLATE, RIDER, Runner, RUNNERS, Stadium, SUITS, roadY} from './kit';
import {DOCS, DUSTY, HeldUp, RoadShot, onRoad, part} from './sets';

// Part D: caught, the real winner, the doctors, you at the finish, then and
// now, the real people, and the outro.

// ---------------------------------------------------------------- caught

export const Caught: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const shout = cue(l0, 'people start shouting');
	const joke = cue(l0, 'just a joke');
	const banned = cue(l0, "He's banned");
	const imagine = cue(l0, 'Imagine');
	if (frame >= imagine) {
		const {f, d} = part(frame, imagine, dur);
		const zy = -1600 - f * 0.09;
		const y = roadY(zy);
		return (
			<RoadShot
				frame={f}
				dur={d}
				lines={lines}
				z={zy}
				seed={11}
				angles={[lookFrom([2.2, y + 1.4, zy - 4.2], [0.4, y + 1.1, zy + 0.5], 42, {ddist: -0.6})]}
				near={<Runner who={DUSTY} at={onRoad(0.6, zy)} frame={frame} tired={0.9} face="sad" speed={0.8} />}
				overlay={() => <Label text="MEANWHILE, YOU'RE STILL RUNNING" x={960} y={230} size={54} frame={f} at={6} color={UI.cream} />}
			/>
		);
	}
	const pointing = frame > shout;
	return (
		<>
			<Shot3
				frame={frame}
				dur={imagine}
				lines={lines}
				cuts={[0, joke - 4]}
				angles={[lookFrom([6.5, 2.0, -38], [1.4, 1.5, -43.5], 44, {ddist: -0.8}), lookFrom([3.6, 1.45, -40.2], [1.6, 1.3, -42.4], 36)]}
				light={LIGHT15.stadium([0, 0, -42])}
				bg={BG15.stadium}
				blur={0}
				far={<Stadium frame={frame} cheer={pointing ? 1 : 0.4} />}
				near={
					<>
						<Hero3D who={RIDER} position={[1.6, 0, -42.4]} turn={0.5} face={frame > joke ? 'smug' : 'happy'} armL={frame > joke ? [70, 80] : undefined} armR={frame > joke ? [70, 80] : undefined} talk={frame > joke && frame < banned ? 1 : 0} still lite />
						<Hero3D who={SUITS[0]} boater position={[3.0, 0, -44.0]} turn={-1.2} face={pointing ? 'shocked' : 'happy'} armR={pointing ? [95, 10] : undefined} still lite />
						<Hero3D who={SUITS[2]} boater position={[0.2, 0, -45.0]} turn={0.6} face={pointing ? 'shocked' : 'happy'} armL={pointing ? [95, 10] : undefined} still lite />
					</>
				}
				overlay={() => (
					<>
						<Big text="“HE RODE IN A CAR!”" x={960} y={240} size={82} frame={frame} at={shout + 10} until={joke - 6} color={UI.red} rotate={-3} />
						<Label text="“IT WAS JUST A JOKE”" x={960} y={230} size={58} frame={frame} at={joke + 4} color={UI.cream} />
						<Big text="BANNED" x={960} y={820} size={110} frame={frame} at={banned + 6} color={UI.red} rotate={-4} />
					</>
				)}
			/>
			<Sound name="crowd" at={shout} volume={0.3} />
			<Sound name="thud" at={banned + 6} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- winner

export const Winner: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const carry = cue(l0, 'His helpers practically');
	const time = cue(l0, 'His time');
	const slowest = cue(l0, 'slowest');
	const x = -9 + frame * 0.022;
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, carry - 4]}
			angles={[lookFrom([x + 6, 1.45, -42.5], [x, 1.1, -42.5], 40, {ddist: -0.8}), lookFrom([x + 4.5, 1.6, -39], [x, 1.1, -42.5], 42)]}
			light={LIGHT15.stadium([0, 0, -42])}
			bg={BG15.stadium}
			blur={0}
			far={<Stadium frame={frame} cheer={0.9} />}
			near={<HeldUp frame={frame} at={[x, 0, -42.5]} turn={Math.PI / 2} who={LEADER} />}
			overlay={() => (
				<>
					<Label text="THE REAL LEADER" x={960} y={230} size={56} frame={frame} at={6} until={time - 6} color={UI.cream} />
					<Big text="3:28:53" x={960} y={250} size={110} frame={frame} at={time + 10} color={UI.yellow} />
					<Label text="STILL THE SLOWEST WINNING OLYMPIC MARATHON" x={960} y={820} size={46} frame={frame} at={slowest} color={UI.orange} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- doctors

export const Doctors: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const four = cue(l0, 'four doctors');
	const lost = cue(l0, 'he lost');
	const at: [number, number, number] = [6, 0, -36];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={[lookFrom([at[0] + 2.6, 3.8, at[2] + 2.8], [at[0], 0.6, at[2]], 42, {ddist: -0.8})]}
			light={LIGHT15.stadium([0, 0, -36])}
			bg={BG15.stadium}
			blur={0}
			far={<Stadium frame={frame} cheer={0.3} />}
			near={
				<group position={at}>
					{/* the stretcher */}
					<T shape={{kind: 'box', w: 0.75, h: 0.06, d: 2.1}} color="#E8E0CC" position={[0, 0.55, 0]} outline={0.012} />
					{[-0.42, 0.42].map((x) => (
						<T key={x} shape={{kind: 'cyl', r: 0.03, h: 2.6}} color="#6A4A2E" position={[x, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]} />
					))}
					<group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.9, 0]}>
						<Hero3D who={LEADER} position={[0, -0.9, 0]} face="sad" still lite />
					</group>
					<Hero3D who={DOCS[0]} position={[-0.95, 0, -0.6]} turn={Math.PI / 2} face="determined" armR={[80, 20]} still lite />
					<Hero3D who={DOCS[1]} position={[0.95, 0, -0.3]} turn={-Math.PI / 2} face="scared" armL={[80, 20]} still lite />
					<Hero3D who={DOCS[2]} position={[0.9, 0, 0.9]} turn={-Math.PI / 2 - 0.4} face="determined" still lite />
					<Hero3D who={{...DOCS[0], head: '#C88A5E'}} position={[-0.9, 0, 0.9]} turn={Math.PI / 2 + 0.4} face="neutral" still lite />
				</group>
			}
			overlay={() => (
				<>
					<Label text="FOUR DOCTORS" x={960} y={230} size={58} frame={frame} at={four} until={lost - 6} color={UI.cream} />
					<Count from={0} to={8} x={960} y={230} size={110} frame={frame} at={lost} dur={30} suffix=" LB" color={UI.yellow} />
					<Label text="LOST DURING THE RACE" x={960} y={340} size={46} frame={frame} at={lost + 20} color={UI.cream} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- you

export const YouFinish: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const cross = cue(l0, 'cross the finish');
	const only = cue(l0, 'Only fourteen');
	const one = cue(l0, "You're one");
	const x = Math.min(1.2, lerp(-12, 1.2, span(frame, 0, cross + 10, (t) => t)));
	const done = frame > cross + 10;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, only - 4]}
				angles={[lookFrom([x + 5.5, 1.5, -40.6], [x, 1.15, -42.4], 42), lookFrom([4.6, 1.6, -39.4], [1.2, 1.4, -42.4], 38, {ddist: -0.6})]}
				light={LIGHT15.stadium([0, 0, -42])}
				bg={BG15.stadium}
				blur={0}
				far={<Stadium frame={frame} cheer={1} />}
				near={
					<>
						{done ? (
							<Hero3D who={DUSTY} position={[1.2, 0, -42.4]} turn={0.7} face={frame > one ? 'happy' : 'sad'} armL={frame > one ? [170, 30] : [20, 20]} armR={frame > one ? [170, 30] : [20, 20]} lean={frame > one ? 0 : 24} still />
						) : (
							<Hero3D who={DUSTY} position={[x, 0, -42.4]} turn={Math.PI / 2} face="sad" walk={frame / 12} run lean={26} />
						)}
						{[0, 1, 2].map((i) => (
							<Hero3D key={i} who={RUNNERS[(i * 3 + 1) % RUNNERS.length]} position={[6 + i * 1.3, 0, -39 + (i % 2) * 0.8]} turn={-0.6 - i * 0.4} face="happy" sit lite />
						))}
					</>
				}
				overlay={() => (
					<>
						<Label text="THE FINISH LINE" x={960} y={230} size={56} frame={frame} at={6} until={only - 6} color={UI.cream} />
						<Count from={1} to={14} x={860} y={250} size={120} frame={frame} at={only} dur={40} color={UI.yellow} />
						<Label text="OF 32 FINISHED" x={1160} y={250} size={54} frame={frame} at={only + 10} color={UI.cream} />
						<Big text="YOU MADE IT" x={960} y={820} size={92} frame={frame} at={one} color={UI.green} />
					</>
				)}
			/>
			<Sound name="crowd" at={cross} volume={0.4} />
			<Sound name="chime" at={one} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- after

export const After: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const drugs = cue(l0, 'the kind of drugs');
	const every = cue(l0, 'Every marathon');
	const rode = cue(l0, 'And the runner who rode');
	return (
		<Studio>
			<Label text="RACES TODAY" x={960} y={110} size={56} frame={frame} at={4} color={UI.yellow} />
			<AfterPanel frame={frame} at={10} banned={drugs} dist={every} boston={rode + 20} />
		</Studio>
	);
};

// ---------------------------------------------------------------- real

const NameCard: React.FC<{frame: number; at: number; until?: number; role: string; name: string; note: string}> = ({frame, at, until, role, name, note}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: 960, top: 560, transform: `translate(-50%, -50%) translateY(${(1 - p) * 40}px)`, opacity: p, width: 1280, padding: '28px 40px 32px', background: 'rgba(10,10,24,0.9)', border: `4px solid ${UI.yellow}`, borderRadius: 26, fontFamily: FONT, fontWeight: 700, textAlign: 'center'}}>
			<div style={{fontSize: 34, letterSpacing: 3, color: UI.cyan}}>{role}</div>
			<div style={{fontSize: 76, fontFamily: `${PLATE}, ${FONT}`, color: UI.cream, marginTop: 6}}>{name}</div>
			<div style={{fontSize: 36, color: UI.yellow, marginTop: 8}}>{note}</div>
		</div>
	);
};

export const Real: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const car = cue(l0, 'The runner in the car');
	const mail = cue(l0, 'The mailman');
	const sa = cue(l0, 'The runners from South');
	const dust = cue(l0, 'And the runner hurt');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([lerp(-30, 10, span(frame, 0, dur)), 16, 36], [0, 2, -40], 46)]}
				light={LIGHT15.sunset([0, 0, -20])}
				bg={BG15.sunset}
				blur={1.5}
				far={<Stadium frame={frame} cheer={0} />}
				near={<group />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE REAL PEOPLE" x={960} y={230} size={50} frame={frame} at={4} color={UI.cream} />
						<NameCard frame={frame} at={6} until={car - 4} role="THE WINNER" name="THOMAS HICKS" note="USA · 3:28:53" />
						<NameCard frame={frame} at={car} until={mail - 4} role="THE RUNNER IN THE CAR" name="FRED LORZ" note="WON THE BOSTON MARATHON IN 1905" />
						<NameCard frame={frame} at={mail} until={sa - 4} role="THE MAILMAN FROM CUBA" name="ANDARÍN CARVAJAL" note="FINISHED 4TH, AFTER A NAP" />
						<NameCard frame={frame} at={sa} until={dust - 4} role="THE RUNNERS FROM SOUTH AFRICA" name="LEN TAUNYANE · JAN MASHIANI" note="9TH AND 12TH · THE FIRST BLACK OLYMPIANS" />
						<NameCard frame={frame} at={dust} role="HURT BY THE DUST" name="WILLIAM GARCIA" note="HE RECOVERED" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="chime" at={6} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- outro

export const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const be = cue(l0, 'So, be honest');
	const would = cue(l0, 'Would you');
	const next = cue(l0, 'And next time');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([4.4, 1.7, -39.4], [1.2, 1.45, -42.4], 38, {ddist: -0.6})]}
				light={LIGHT15.sunset([0, 0, -42])}
				bg={BG15.sunset}
				blur={0}
				far={<Stadium frame={frame} cheer={0.2} />}
				near={
					<>
						<Hero3D who={DUSTY} position={[1.2, 0, -42.4]} turn={0.95} face="smug" armR={[150, 30]} still />
						<group position={[1.2 + Math.sin(0.95) * 0.3, 0.82, -42.4 + Math.cos(0.95) * 0.3]} rotation={[0, 0.95, 0]}>
							<T shape={{kind: 'cyl', r: 0.11, h: 0.03, seg: 24}} color="#F4C430" rotation={[Math.PI / 2, 0, 0]} outline={0.008} />
						</group>
					</>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="90°F. CHOKING DUST. A CAR SLOWS DOWN..." x={960} y={230} size={58} frame={frame} at={be} until={next - 4} color={UI.cream} />
						<Choice frame={frame} at={would} until={next - 4} a="HOP IN A CAR" b="KEEP RUNNING" y={760} />
						<Big text="NEXT TIME: YOU LAND ON AN ASTEROID" x={960} y={800} size={66} frame={frame} at={next + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={would} volume={0.3} />
		</>
	);
};
