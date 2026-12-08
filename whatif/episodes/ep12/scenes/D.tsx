import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {BARGES, Flat, Surface} from './A';
import {WhyBoard} from './art';
import {Barge3D, BG12, CREW, GasPlant3D, ISLAND, LIGHT12, MineHud, PLATE, You, type V3} from './kit';
import {FONT} from '../../../brand/fonts';

// Part D: the lake refills and the barges pop back up, everyone got out, whose
// fault was it, what happened after, the real people, today, and the question.

// ---------------------------------------------------------------- refill

export const Refill: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const weird = cue(l0, 'And then something');
	const pop = cue(l0, 'Barges start');
	const nine = cue(l0, 'Nine of');
	const never = cue(l0, 'The rig and');
	const up = (i: number) => span(frame, pop + i * 9, pop + i * 9 + 24, (x) => 1 - Math.pow(1 - x, 3));
	const angles: Angle3[] = [lookFrom([42, 26, 54], [0, 0, 0], 46, {ddist: -4}), lookFrom([30, 9, 34], [0, 1, 0], 44, {ddist: -3})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, weird - 3]}
				angles={angles}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame} level={lerp(-3, 0, span(frame, 0, weird))} salty={1} />}
				near={
					<group>
						{BARGES.slice(0, 9).map((b, i) => {
							const k = up(i);
							if (k <= 0) {
								return null;
							}
							const p: V3 = [b.p[0] * 0.8, lerp(-6, 0.2, k) + Math.sin((frame - pop - i * 9) * 0.3) * 0.3 * (1 - span(frame, pop + i * 9 + 24, pop + i * 9 + 70)), b.p[2] * 0.8];
							return <Barge3D key={i} at={p} yaw={b.yaw + 0.6} roll={(1 - k) * 0.6} color={b.c} />;
						})}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="2 DAYS LATER" />
						<Label text="THE LAKE REFILLS · NOW WITH SALTY WATER" x={960} y={850} size={48} frame={frame} at={6} until={weird - 4} color={UI.cream} />
						<Big text="POP!" x={560} y={430} size={110} frame={frame} at={pop + 14} until={pop + 40} color={UI.yellow} rotate={-8} />
						<Big text="9 OF 11 BARGES CAME BACK UP" x={960} y={850} size={78} frame={frame} at={nine + 4} until={never - 4} color={UI.yellow} />
						<Label text="THE RIG AND THE TUGBOAT NEVER DID" x={960} y={850} size={50} frame={frame} at={never + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			{Array.from({length: 9}, (_, i) => (
				<Sound key={i} name="pop" at={pop + i * 9 + 18} volume={0.25} />
			))}
		</>
	);
};

// ---------------------------------------------------------------- count

const GATE: V3 = [ISLAND[0] + 4, 7.9, ISLAND[2] + 20];

export const CountShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const every = cue(l0, 'Every miner');
	const nobody = cue(l0, 'Not one');
	const cheer = frame > nobody;
	const crowd: Array<{c: number; p: V3; t: number}> = [
		{c: 0, p: [GATE[0] - 2.2, GATE[1], GATE[2] - 1], t: 0.3},
		{c: 1, p: [GATE[0] + 2.4, GATE[1], GATE[2] - 0.6], t: -0.4},
		{c: 2, p: [GATE[0] - 3.4, GATE[1], GATE[2] + 1.2], t: 0.6},
		{c: 3, p: [GATE[0] + 3.6, GATE[1], GATE[2] + 1.4], t: -0.7},
		{c: 4, p: [GATE[0] - 1, GATE[1], GATE[2] - 2.4], t: 0.1},
		{c: 5, p: [GATE[0] + 1.2, GATE[1], GATE[2] - 2.6], t: -0.1},
	];
	const angles: Angle3[] = [lookFrom([GATE[0] + 1, GATE[1] + 2.2, GATE[2] + 9], [GATE[0], GATE[1] + 1.2, GATE[2]], 44, {ddist: -1.5})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={LIGHT12.day([GATE[0], GATE[1], GATE[2]])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame} level={-3} />}
				near={
					<group>
						{crowd.map(({c, p, t}, i) => (
							<Hero3D key={i} who={CREW[c].who} hardHat={CREW[c].hat} position={p} turn={t} face="happy" armL={cheer ? [150, 20] : [12, 6]} armR={cheer ? [150, 20] : [12, 6]} hop={cheer ? Math.abs(Math.sin((frame + i * 5) * 0.25)) * 0.25 : 0} lite />
						))}
						<You position={[GATE[0], GATE[1], GATE[2] + 1]} turn={0} face="happy" lamp={0} armL={cheer ? [160, 10] : [30, 40]} armR={cheer ? [160, 10] : [30, 40]} hop={cheer ? Math.abs(Math.sin(frame * 0.25)) * 0.3 : 0} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="EVERY MINER · THE 7 RIG WORKERS · THE FISHERMAN" x={960} y={215} size={44} frame={frame} at={every + 4} color={UI.cream} />
						<Big text="0 PEOPLE HURT" x={960} y={850} size={120} frame={frame} at={nobody + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="applause" at={nobody + 4} volume={0.35} />
			<Sound name="chime" at={nobody + 6} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- why

export const Why: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const hear = cue(l0, "You'll hear");
	const report = cue(l0, 'But the official');
	const spot = cue(l0, 'Was the rig');
	const check = cue(l0, 'With the mine');
	const settled = cue(l0, 'The companies');
	return (
		<>
			<Flat bg="#1E2A5A">
				{frame >= spot - 3 && frame < settled - 3 ? <WhyBoard frame={frame} at={spot - 3} stampAt={check} /> : null}
				{frame < spot - 3 ? (
					<>
						<Big text="WHOSE FAULT WAS IT?" x={960} y={430} size={110} frame={frame} at={4} color={UI.yellow} />
						<Label text='"THEY DRILLED IN THE WRONG PLACE" ... DID THEY?' x={960} y={620} size={50} frame={frame} at={hear + 4} until={report - 4} color={UI.cream} />
						<Label text="OFFICIAL REPORT, 1981: THE EXACT CAUSE IS EXTREMELY DIFFICULT TO FIND" x={960} y={620} size={44} frame={frame} at={report + 4} color={UI.cream} />
					</>
				) : null}
				{frame >= settled - 3 ? (
					<>
						<Big text="SETTLED OUT OF COURT" x={960} y={380} size={96} frame={frame} at={settled} color={UI.yellow} />
						<Label text="1983 · ABOUT $32 MILLION + $12.8 MILLION" x={960} y={560} size={56} frame={frame} at={settled + 14} color={UI.cream} />
					</>
				) : null}
			</Flat>
			<Sound name="pop" at={spot} volume={0.3} />
			<Sound name="thud" at={check} volume={0.5} />
			<Sound name="coins" at={settled + 14} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- after

export const After: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const lake = cue(l0, 'And the lake');
	const hole = cue(l0, 'But where');
	const deepest = cue(l0, "It's the deepest");
	const angles: Angle3[] = [lookFrom([ISLAND[0] + 10, 12.5, ISLAND[2] + 17], [ISLAND[0] + 0.5, 9.2, ISLAND[2] + 16], 40, {ddist: -1.5}), lookFrom([0, 90, 30], [0, 0, 0], 50, {ddist: -8})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, lake - 3]}
				angles={angles}
				light={LIGHT12.day([ISLAND[0], 8, ISLAND[2] + 16])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame} salty={1} />}
				near={
					<group>
						{/* the gate across the mine, with a CLOSED sign */}
						<group position={[ISLAND[0] + 0.5, 7.9, ISLAND[2] + 16]} rotation={[0, Math.PI / 2, 0]}>
							{[-3, -1.5, 0, 1.5, 3].map((x) => (
								<T key={x} shape={{kind: 'box', w: 0.12, h: 2.2, d: 0.12}} color="#8A8E98" position={[x, 1.1, 0]} outline={0.01} />
							))}
							<T shape={{kind: 'box', w: 6.4, h: 0.12, d: 0.12}} color="#8A8E98" position={[0, 2.1, 0]} outline={0.01} />
							<T shape={{kind: 'box', w: 6.4, h: 0.12, d: 0.12}} color="#8A8E98" position={[0, 0.5, 0]} outline={0.01} />
							<T shape={{kind: 'box', w: 2.2, h: 0.9, d: 0.06}} color="#C83A2A" position={[0, 1.4, 0.1]} outline={0.02} />
						</group>
						{/* the deep spot */}
						{frame > lake - 3 ? (
							<mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
								<circleGeometry args={[9, 40]} />
								<meshBasicMaterial color="#14304A" transparent opacity={span(frame, hole, hole + 20) * 0.85} />
							</mesh>
						) : null}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						{frame < lake - 3 ? <div style={{position: 'absolute', left: 960, top: 300, transform: 'translate(-50%,-50%)', fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: 120, color: UI.red, WebkitTextStroke: `12px ${UI.ink}`, paintOrder: 'stroke fill', opacity: span(frame, 6, 14)}}>CLOSED</div> : null}
						<Label text="THE MINE NEVER REOPENS · HUNDREDS LOSE THEIR JOBS" x={960} y={850} size={44} frame={frame} at={8} until={lake - 4} color={UI.cream} />
						<Label text="MOST OF THE LAKE IS SHALLOW AGAIN" x={960} y={850} size={50} frame={frame} at={lake + 4} until={hole - 4} color={UI.cream} />
						<Big text="A HOLE ABOUT 200 FT DEEP" x={960} y={850} size={84} frame={frame} at={hole + 10} until={deepest - 4} color={UI.yellow} />
						<Big text="LOUISIANA'S DEEPEST LAKE" x={960} y={850} size={88} frame={frame} at={deepest + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};

// ---------------------------------------------------------------- real

const NameCard: React.FC<{frame: number; at: number; until?: number; role: string; name: string; note: string}> = ({frame, at, until, role, name, note}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	if (p <= 0.01) {
		return null;
	}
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
	const sup = cue(l0, 'The supervisor');
	const six = cue(l0, 'Six people');
	const fisher = cue(l0, 'And the fisherman');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([40, 10, 46], [-10, 2, 0], 46, {ddist: -6})]}
				light={LIGHT12.dawn([0, 0, 0])}
				bg={BG12.dawn}
				blur={1.5}
				far={<Surface frame={frame} salty={1} />}
				near={null}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE REAL PEOPLE" x={960} y={215} size={50} frame={frame} at={4} color={UI.cream} />
						<NameCard frame={frame} at={6} until={sup - 4} role="MASTER ELECTRICIAN" name="JUNIUS GADDISON" note="RAISED THE ALARM" />
						<NameCard frame={frame} at={sup} until={six - 4} role="SUPERVISOR" name="RANDY LA SALLE" note="DROVE THE FAR TUNNELS" />
						<NameCard frame={frame} at={six} until={fisher - 4} role="5 DAYS LATER" name="6 AWARDS FOR BRAVERY" note="FOR THE CALM, FAST ESCAPE" />
						<NameCard frame={frame} at={fisher} role="THE FISHERMAN" name="LEONCE VIATOR JR." note="REACHED THE SHORE WITH HIS NEPHEW" />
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
	const since = cue(l0, 'Since nineteen');
	const purpose = cue(l0, 'on purpose');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([ISLAND[0] + 30, 18, ISLAND[2] - 44], [ISLAND[0] + 2, 6, ISLAND[2] - 22], 44, {ddist: -5})]}
				light={LIGHT12.day([ISLAND[0], 8, ISLAND[2]])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame} salty={1} />}
				near={<GasPlant3D at={[ISLAND[0] + 2, 6.0, ISLAND[2] - 22]} yaw={0.2} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="TODAY" x={960} y={850} size={100} frame={frame} at={4} until={since - 4} color={UI.yellow} />
						<Label text="SINCE 1994: NATURAL GAS STORED IN CAVES DISSOLVED IN THE SALT" x={960} y={850} size={40} frame={frame} at={since + 4} until={purpose - 4} color={UI.cream} />
						<Big text="ON PURPOSE, THIS TIME" x={960} y={850} size={86} frame={frame} at={purpose + 2} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};

// ---------------------------------------------------------------- outro

export const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const be = cue(l0, 'When the lights');
	const next = cue(l0, 'And next time');
	const angles: Angle3[] = [lookFrom([ISLAND[0] + 7, 9.3, ISLAND[2] + 9], [ISLAND[0] + 16, 8.0, ISLAND[2] + 7.5], 40, {ddist: -1})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={LIGHT12.sunset([ISLAND[0] + 6, 8, ISLAND[2]])}
				bg={BG12.sunset}
				blur={0}
				far={<Surface frame={frame} salty={1} />}
				near={<You position={[ISLAND[0] + 14, 7.2, ISLAND[2] + 8]} turn={-Math.PI / 2 - 0.2} face="smug" lamp={0} armR={[40, 80]} reachR={30} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="THE LIGHTS FLICKER. DO YOU..." x={960} y={230} size={74} frame={frame} at={be} until={next - 4} color={UI.cream} />
						<Choice frame={frame} at={be + 10} until={next - 4} a="FINISH THE JOB" b="DROP EVERYTHING" y={800} />
						<Big text="NEXT TIME: A WAVE SPLASHES 1,720 FT UP A MOUNTAIN" x={960} y={850} size={52} frame={frame} at={next + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={be + 10} volume={0.3} />
		</>
	);
};
