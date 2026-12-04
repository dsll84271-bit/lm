import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, lerp, span, Sound, Finish, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {Outside} from './A';
import {Hurricane, Studio, USDay, WorldPins} from './art';
import {Anemometer, BG14, CREW14, LIGHT14, PLATE, RimeLine, Summit, WindStreaks, You} from './kit';

// Part D: a day's worth of wind, the retest, the world record, Hurricane
// Melissa, the observatory today, the real people, and the outro.

// ---------------------------------------------------------------- day

export const Day: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const one = cue(l0, 'in one day');
	const like = cue(l0, "That's like");
	return (
		<AbsoluteFill>
			<Studio>
				<USDay frame={frame} k={span(frame, like, like + 60)} />
				<Count from={0} to={3095} x={960} y={190} size={130} frame={frame} at={one} dur={50} color={UI.yellow} />
				<Label text="MILES OF WIND IN ONE DAY" x={960} y={320} size={56} frame={frame} at={one + 10} color={UI.cream} />
				<Big text="COAST TO COAST" x={960} y={900} size={96} frame={frame} at={like + 40} color={UI.yellow} />
			</Studio>
			<Sound name="whoosh" at={like} volume={0.5} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- test

/** A long test tunnel with the anemometer on a stand inside and a fan at the far end. */
const Tunnel: React.FC<{frame: number}> = ({frame}) => (
	<group>
		<T shape={{kind: 'box', w: 40, h: 0.1, d: 16}} color="#5A6070" position={[0, -0.05, 0]} />
		<T shape={{kind: 'box', w: 40, h: 6, d: 0.2}} color="#7A8090" position={[0, 3, -6]} />
		<group position={[0, 1.4, 0]} rotation={[0, 0, Math.PI / 2]}>
			<T shape={{kind: 'cyl', r: 1.3, h: 16, seg: 32}} color="#A8C8E8" opacity={0.22} outline={0.02} />
		</group>
		{[-6, -2, 2, 6].map((x) => (
			<group key={x} position={[x, 1.4, 0]} rotation={[0, 0, Math.PI / 2]}>
				<T shape={{kind: 'torus', r: 1.32, tube: 0.06}} color="#4A5060" />
			</group>
		))}
		{/* the fan at the far end */}
		<group position={[-8.1, 1.4, 0]} rotation={[frame * 0.6, 0, 0]}>
			{[0, 1, 2, 3].map((i) => (
				<group key={i} rotation={[(i * Math.PI) / 2, 0, 0]}>
					<T shape={{kind: 'box', w: 0.08, h: 1.1, d: 0.3}} color="#3A3E48" position={[0, 0.6, 0]} />
				</group>
			))}
		</group>
		<group position={[0, -1.8, 0]}>
			<Anemometer frame={frame} spin={1.4} glow={0.6} />
		</group>
		<WindStreaks frame={frame} speed={1.2} snow={0} n={40} box={[15, 1.6, 1.6]} at={[0, 1.4, 0]} color="#D8ECFF" />
		{/* the test desk */}
		<T shape={{kind: 'box', w: 1.6, h: 0.8, d: 0.7}} color="#6A4A2E" position={[1.4, 0.4, 2.6]} outline={0.015} />
	</group>
);

export const Test: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const back = cue(l0, 'So that June');
	const slow = cue(l0, 'It turned out');
	const faster = cue(l0, 'If anything');
	const coat = {...CREW14[1], hoodie: '#F4F4F0', hoodieLight: '#FFFFFF', hoodieDark: '#C8C8C0'};
	const coat2 = {...CREW14[3], hoodie: '#F4F4F0', hoodieLight: '#FFFFFF', hoodieDark: '#C8C8C0'};
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, slow - 4]}
				angles={[lookFrom([5, 2.6, 7.5], [-1, 1.3, 0], 46, {ddist: -1, dyaw: -6}), lookFrom([1.6, 1.6, 2.6], [0, 1.3, 0], 42, {ddist: -0.4})]}
				light={LIGHT14.lab([0, 0, 0])}
				bg={BG14.lab}
				blur={0}
				far={<group />}
				near={
					<group>
						<Tunnel frame={frame} />
						<Hero3D who={coat} position={[0.8, 0, 3.2]} turn={-2.6} face="neutral" still />
						<Hero3D who={coat2} position={[2.3, 0, 2.2]} turn={-1.9} face={frame >= faster ? 'happy' : 'neutral'} still />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="SOME SCIENTISTS WEREN'T SURE" x={960} y={180} size={76} frame={frame} at={6} until={back - 2} color={UI.cream} />
						<Label text="WASHINGTON, D.C. · JUNE 1934" x={960} y={180} size={54} frame={frame} at={back + 4} until={slow - 4} color={UI.cream} />
						<Label text="IT WAS READING A LITTLE SLOW" x={960} y={860} size={56} frame={frame} at={slow + 10} until={faster - 2} color={UI.yellow} />
						<Big text="THE REAL WIND WAS EVEN FASTER" x={960} y={860} size={80} frame={frame} at={faster + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={back + 4} volume={0.35} />
			<Sound name="chime" at={faster + 6} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- record

export const RecordShot: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const y96 = cue(l0, 'In nineteen');
	const still = cue(l0, 'But two thirty');
	return (
		<AbsoluteFill>
			<Studio>
				<WorldPins frame={frame} second={y96 + 20} />
				<Big text="WORLD RECORD FOR 62 YEARS" x={960} y={880} size={80} frame={frame} at={20} until={y96 - 2} color={UI.yellow} />
				<Label text="AN AUTOMATIC STATION, IN A CYCLONE" x={960} y={880} size={54} frame={frame} at={y96 + 40} until={still - 2} color={UI.cream} />
				<Big text="STILL THE FASTEST EVER MEASURED BY PEOPLE" x={960} y={880} size={66} frame={frame} at={still + 10} color={UI.yellow} />
			</Studio>
			<Sound name="pop" at={20} volume={0.35} />
			<Sound name="pop" at={y96 + 20} volume={0.35} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- melissa

export const Melissa: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const probe = cue(l0, 'a probe');
	const gust = cue(l0, 'measured a gust');
	return (
		<AbsoluteFill>
			<Studio>
				<Hurricane frame={frame} drop={span(frame, probe, gust + 20)} />
				<Big text="HURRICANE MELISSA · 2025" x={960} y={200} size={84} frame={frame} at={6} until={gust - 2} color={UI.cream} />
				<Label text="A PROBE DROPPED FROM A PLANE" x={960} y={920} size={54} frame={frame} at={probe + 6} until={gust - 2} color={UI.yellow} />
				<Big text="252 MPH" x={960} y={230} size={150} frame={frame} at={gust + 10} color={UI.yellow} />
				<Label text="MEASURED HIGH UP IN THE AIR" x={960} y={920} size={54} frame={frame} at={gust + 24} color={UI.cream} />
			</Studio>
			<Sound name="whoosh" at={probe} volume={0.4} />
			<Sound name="pop" at={gust + 10} volume={0.4} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- today

/** A modern concrete summit building with an instrument tower and a railed deck. */
const Modern: React.FC<{frame: number}> = ({frame}) => (
	<group position={[0, 0, -6]}>
		<T shape={{kind: 'box', w: 16, h: 5, d: 9, round: 0.4}} color="#B8B4AC" position={[0, 2.5, 0]} outline={0.03} />
		{Array.from({length: 6}, (_, i) => (
			<T key={i} shape={{kind: 'box', w: 1.6, h: 1.2, d: 0.1}} color="#5A7A9A" position={[-6 + i * 2.4, 3, 4.52]} />
		))}
		<T shape={{kind: 'cyl', r: 2, h: 5, seg: 24}} color="#A8A49C" position={[5, 7.5, -1]} outline={0.03} />
		<T shape={{kind: 'box', w: 6, h: 0.2, d: 6}} color="#8A867E" position={[5, 10.1, -1]} />
		{[-2.6, 2.6].map((dz) => (
			<T key={dz} shape={{kind: 'box', w: 6, h: 0.9, d: 0.06}} color="#5A5A62" position={[5, 10.6, -1 + dz]} />
		))}
		<group position={[6.2, 10.2, -1]}>
			<T shape={{kind: 'cyl', r: 0.08, h: 2.4}} color="#6A6A72" position={[0, 1.2, 0]} />
			<T shape={{kind: 'box', w: 0.6, h: 0.3, d: 0.3}} color="#E8E8F0" position={[0, 2.5, 0]} />
			<RimeLine a={[0, 0.4, 0]} b={[0, 2.4, 0]} k={0.5} n={14} seed={71} />
		</group>
		<RimeLine a={[8, 5, 4.5]} b={[8, 0.2, 4.5]} k={0.9} n={18} seed={72} />
		<RimeLine a={[7, 12.5, 1]} b={[7, 10.2, 1]} k={0.6} n={10} seed={73} />
	</group>
);

export const TodayShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const made = cue(l0, 'in a building');
	const still = cue(l0, 'And this winter');
	const chip = Math.max(0, Math.sin(frame * 0.5));
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, still - 4]}
				angles={[lookFrom([-22, 7, 20], [0, 5, -6], 46, {dyaw: 10, ddist: -4}), lookFrom([2.0, 11.8, -2.4], [5.8, 11.1, -7.1], 46, {ddist: -0.8})]}
				light={LIGHT14.storm([0, 0, -6], 90)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1} snow={1} />}
				near={
					<group>
						<Modern frame={frame} />
						<Hero3D who={{...CREW14[2], hoodie: '#FF6A20', hoodieLight: '#FF9A50', hoodieDark: '#C04A10'}} position={[5.3, 10.2, -6.6]} turn={1.2} face="determined" armR={[lerp(80, 150, chip), 30]} armL={[70, 20]} still />
						<WindStreaks frame={frame} speed={1.4} snow={1} box={[46, 14, 36]} at={[0, 8, 0]} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="TODAY" x={960} y={170} size={110} frame={frame} at={6} until={still - 4} color={UI.cream} />
						<Label text="BUILT FOR 300 MPH WINDS" x={960} y={860} size={58} frame={frame} at={made + 10} until={still - 4} color={UI.yellow} />
						<Big text="STILL KNOCKING THE ICE OFF" x={960} y={860} size={92} frame={frame} at={still + 16} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={still + 20} volume={0.35} />
			<Sound name="crunch" at={still + 32} volume={0.35} />
		</>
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
	const friends = cue(l0, 'Their friends');
	const brooks = cue(l0, 'And at Blue Hill');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([lerp(-16, -8, span(frame, 0, dur)), 5, 18], [0, 2.6, 0], 44, {ddist: -2})]}
				light={LIGHT14.sunset([0, 0, 0], 300)}
				bg={BG14.sunset}
				blur={1.5}
				far={<Summit rime={1.2} snow={1} />}
				near={<Outside frame={frame} rime={1.4} shake={0} wind={0} />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE REAL PEOPLE" x={960} y={215} size={50} frame={frame} at={4} color={UI.cream} />
						<NameCard frame={frame} at={6} until={friends - 4} role="THE OBSERVERS WHO TIMED THE GUST" name="SAL PAGLIUCA · ALEX McKENZIE · WENDELL STEPHENSON" note="STEPHENSON WENT OUT WITH THE CLUB AT 4 AM" />
						<NameCard frame={frame} at={friends} until={brooks - 4} role="THEIR FRIENDS ON THE SUMMIT" name="ARTHUR GRIFFIN · GEORGE LESLIE" note="GRIFFIN WAS A PHOTOGRAPHER" />
						<NameCard frame={frame} at={brooks} role="TIMED THE CLICKS ON THE RADIO" name="CHARLES BROOKS" note="BLUE HILL OBSERVATORY, 142 MILES AWAY" />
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
	const next = cue(l0, 'And next time');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([3.2, 1.9, 9.6], [0.4, 1.6, 5.2], 40, {ddist: -0.6})]}
				light={LIGHT14.sunset([0, 0, 4], 300)}
				bg={BG14.sunset}
				blur={0}
				far={<Summit rime={1.2} snow={1} />}
				near={
					<Outside frame={frame} rime={1.2} shake={0} wind={0.6} snow={0.3}>
						<You position={[0.4, 0, 5.2]} turn={0.4} face="smug" armR={[150, 30]} still />
					</Outside>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="4 AM. THE WIND IS TRYING TO RIP THE DOOR OFF..." x={960} y={230} size={62} frame={frame} at={be} until={next - 4} color={UI.cream} />
						<Choice frame={frame} at={be + 10} until={next - 4} a="GO OUT WITH THE CLUB" b="STAY BY THE STOVE" y={800} />
						<Big text="NEXT TIME: THE STRANGEST OLYMPIC MARATHON EVER" x={960} y={850} size={60} frame={frame} at={next + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={be + 10} volume={0.3} />
		</>
	);
};
