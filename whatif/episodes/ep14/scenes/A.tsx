import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, Finish, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {StormMap, Studio} from './art';
import {Anemometer, BG14, Cat, CREW14, HOUSE, LIGHT14, MountainTerrain, MTN_TOP, Room, StageOffice, Summit, WindStreaks, You, type V3} from './kit';

// Part A: the cold open, the stakes, the roadmap, the mountain, why it's so
// windy, the "worst weather" slogan, the building, the crew, the anemometer.

/** The wind's speed through the storm, by the script's clock (for the dial). */
export const clicking = (frame: number, mph: number) => {
	const every = Math.max(2, Math.round(60 - mph * 0.24));
	return frame % every < 2;
};

/** A stopwatch drawn flat, for the overlay. `run` makes the hand sweep. */
export const Stopwatch: React.FC<{frame: number; x: number; y: number; size?: number; run?: boolean; at?: number}> = ({frame, x, y, size = 170, run = true, at = 0}) => {
	const k = span(frame, at, at + 8);
	const a = run ? (frame - at) * 0.21 : 0;
	return k > 0.01 ? (
		<svg width={size * 1.4} height={size * 1.6} style={{position: 'absolute', left: x - size * 0.7, top: y - size * 0.85, transform: `scale(${k})`}} viewBox="-70 -85 140 160">
			<rect x={-9} y={-82} width={18} height={14} rx={3} fill="#B8B8C0" stroke="#0A0614" strokeWidth={4} />
			<circle cx={0} cy={0} r={62} fill="#F4ECD8" stroke="#0A0614" strokeWidth={7} />
			{Array.from({length: 12}, (_, i) => (
				<line key={i} x1={Math.sin((i * Math.PI) / 6) * 50} y1={-Math.cos((i * Math.PI) / 6) * 50} x2={Math.sin((i * Math.PI) / 6) * 56} y2={-Math.cos((i * Math.PI) / 6) * 56} stroke="#0A0614" strokeWidth={4} />
			))}
			<line x1={0} y1={0} x2={Math.sin(a) * 46} y2={-Math.cos(a) * 46} stroke="#C8342A" strokeWidth={6} strokeLinecap="round" />
			<circle cx={0} cy={0} r={6} fill="#0A0614" />
		</svg>
	) : null;
};

/** The five people and the cats in the room. `n` how many crew are shown. */
export const Crew: React.FC<{frame: number; n?: number; night?: boolean; faces?: string}> = ({frame, n = 5, night = false, faces}) => {
	const spots: Array<{p: V3; turn: number; face: string}> = [
		{p: [1.05, 0, -0.85], turn: 0.5, face: 'determined'},
		{p: [2.15, 0, -0.55], turn: -0.5, face: 'neutral'},
		{p: [-0.15, 0, -1.05], turn: 0.2, face: 'happy'},
		{p: [-1.9, 0, 0.35], turn: 0.75, face: 'happy'},
		{p: [2.25, 0, 0.75], turn: -0.85, face: 'smug'},
	];
	return (
		<group>
			{spots.slice(0, n).map((s, i) => (
				<Hero3D key={i} who={CREW14[i]} position={s.p} turn={s.turn} face={(faces ?? s.face) as never} still lite />
			))}
			<Cat at={[-1.6, 0, 1.2]} color="#E8A060" turn={0.6} frame={frame} sleep={night} />
			<Cat at={[0.6, 0, 1.35]} color="#F4F0E8" turn={-0.4} frame={frame} sleep={night} />
		</group>
	);
};

const ROOM_WIDE = lookFrom([0.1, 1.7, 4.9], [0, 1.15, -1], 52);

/** One wide room set, used by several shots. */
export const RoomSet: React.FC<{frame: number; bulge?: number; mph?: number; night?: boolean; lamp?: number; crew?: number; you?: React.ReactNode; rime?: number; faces?: string}> = ({frame, bulge = 0.3, mph = 60, night = false, lamp = 0.3, crew = 5, you, rime = 1, faces}) => (
	<group>
		<Room frame={frame} bulge={bulge} mph={mph} click={clicking(frame, mph)} night={night} lamp={lamp} rime={rime} />
		<Crew frame={frame} n={crew} night={night} faces={faces} />
		{you}
	</group>
);

/** The summit outside, in the storm: the rocks, the building, the wind. */
export const Outside: React.FC<{frame: number; rime?: number; shake?: number; wind?: number; snow?: number; ice?: number; door?: number; smoke?: boolean; cut?: boolean; children?: React.ReactNode}> = ({frame, rime = 1, shake = 0.6, wind = 1, snow = 1, ice = 0, door = 0, smoke = true, cut = false, children}) => (
	<group>
		<StageOffice frame={frame} rime={rime} shake={shake} ice={ice} door={door} smoke={smoke} cut={cut} />
		{wind > 0 ? <WindStreaks frame={frame} speed={wind} snow={snow} box={[46, 12, 36]} at={[0, 4, 0]} /> : null}
		{children}
	</group>
);

/** Several little sets in one shot: `parts[i]` runs from cuts[i] to cuts[i+1]. */
const Flashes: React.FC<{frame: number; dur: number; lines: ShotProps['lines']; cuts: number[]; parts: Array<(local: number) => React.ReactNode>}> = ({frame, cuts, parts}) => {
	let i = 0;
	while (i + 1 < cuts.length && frame >= cuts[i + 1]) i++;
	return <>{parts[i](frame - cuts[i])}</>;
};

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const out = cue(l0, 'And outside');
	const walls = cue(l0, 'The walls');
	const mph = lerp(150, 215, span(frame, 0, out, (x) => x));
	const you = <You position={[0.45, 0, 0.55]} turn={0.05} face="scared" armR={[70, 40]} armL={[15, 8]} still />;
	const inside = (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, walls - 2]}
			angles={[lookFrom([0.5, 1.6, 3.4], [0.35, 1.35, -1.2], 48, {ddist: -0.6}), lookFrom([-1.7, 1.25, 2.6], [1.6, 1.55, -1.4], 52, {ddist: -0.5})]}
			light={LIGHT14.room([0, 0, 0])}
			bg={BG14.room}
			blur={0}
			far={<group />}
			near={<RoomSet frame={frame} bulge={1} mph={mph} lamp={1} you={you} faces="scared" />}
			overlay={() => (
				<AbsoluteFill>
					<Label text="1:21 PM" x={960} y={150} size={50} frame={frame} at={6} color={UI.cream} />
					<Stopwatch frame={frame} x={1560} y={780} size={190} at={10} />
					<Big text="THE WALLS ARE BREATHING" x={760} y={900} size={76} frame={frame} at={walls + 6} until={out - 2} color={UI.yellow} />
				</AbsoluteFill>
			)}
		/>
	);
	if (frame < out) return (
		<>
			{inside}
			<Sound name="thud" at={walls + 4} volume={0.35} />
			<Sound name="thud" at={walls + 22} volume={0.3} />
		</>
	);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([15, 3.2, 15], [0, 3, 0], 50, {ddist: -3, dyaw: 6})]}
				light={LIGHT14.storm([0, 0, 0], 80)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1} snow={0.7} />}
				near={<Outside frame={frame} rime={1} shake={1} wind={2.2} />}
				overlay={() => <Big text="FASTER THAN EVER MEASURED" x={960} y={860} size={84} frame={frame} at={out + 8} color={UI.yellow} />}
			/>
			<Sound name="whoosh" at={out} volume={0.6} />
		</>
	);
};

// ---------------------------------------------------------------- stakes

export const Stakes: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const year = cue(l0, 'nineteen');
	const five = cue(l0, 'five people');
	const cats = cue(l0, 'a family');
	const watch = cue(l0, 'one stopwatch');
	const rec = cue(l0, 'sixty two');
	const you = <You position={[-0.7, 0, 0.3]} turn={0.15} face="happy" still />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, cats - 2, rec - 20]}
				angles={[ROOM_WIDE, lookFrom([-0.3, 0.85, -0.3], [-1.25, 0.25, -1.45], 44, {ddist: -0.15}), lookFrom([12, 3.5, 16], [0, 2.6, 0], 46, {ddist: -2})]}
				light={frame >= rec - 20 ? LIGHT14.storm([0, 0, 0], 90) : LIGHT14.room([0, 0, 0])}
				bg={frame >= rec - 20 ? BG14.storm : BG14.room}
				blur={0}
				far={frame >= rec - 20 ? <Summit rime={0.6} snow={0.7} /> : <group />}
				near={frame >= rec - 20 ? <Outside frame={frame} rime={0.6} shake={0.4} wind={1.4} /> : <RoomSet frame={frame} bulge={0.2} mph={40} you={you} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="1934" x={960} y={170} size={110} frame={frame} at={year} until={rec - 22} color={UI.cream} />
						<Label text="5 PEOPLE" x={420} y={330} size={58} frame={frame} at={five} until={cats - 2} color={UI.yellow} />
						<Label text="A FAMILY OF CATS" x={960} y={330} size={58} frame={frame} at={cats} until={rec - 22} color={UI.yellow} />
						<Label text="1 STOPWATCH" x={1500} y={330} size={58} frame={frame} at={watch} until={rec - 22} color={UI.yellow} />
						<Stopwatch frame={frame} x={1500} y={560} size={150} at={watch + 4} />
						<Big text="A RECORD FOR 62 YEARS" x={960} y={860} size={92} frame={frame} at={rec} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={five} volume={0.4} />
			<Sound name="pop" at={cats} volume={0.4} />
			<Sound name="tick" at={watch} volume={0.5} />
			<Sound name="boom" at={rec} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- roadmap

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const flat = cue(l0, "you'll be knocked");
	const radio = cue(l0, 'the wind itself');
	const gust = cue(l0, "and you'll help");
	const parts = [
		(f: number) => (
			<Shot3
				frame={f}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([2.6, 1.5, 6.6], [0.1, 0.9, 2.9], 44, {ddist: -0.6})]}
				light={LIGHT14.storm([0, 0, 2], 50)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1} snow={0.8} />}
				near={
					<Outside frame={frame} rime={1} shake={1} wind={2.4} door={1} smoke={false}>
						<You position={[0.3, 0.25, lerp(2.6, 3.4, span(f, 0, 14))]} turn={0} face="shocked" lean={-lerp(0, 60, span(f, 0, 14))} armL={[150, 30]} armR={[150, 30]} still />
					</Outside>
				}
				overlay={() => <Big text="KNOCKED FLAT" x={960} y={860} size={96} frame={f} at={4} color={UI.yellow} />}
			/>
		),
		(f: number) => (
			<Shot3
				frame={f}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([1.7, 1.45, 0.3], [1.75, 0.95, -1.7], 44, {ddist: -0.3})]}
				light={LIGHT14.room([1.3, 0, -1.5])}
				bg={BG14.room}
				blur={0}
				far={<group />}
				near={<RoomSet frame={frame} bulge={0.8} mph={190} crew={2} />}
				overlay={() => <Big text="HEARD LIVE ON THE RADIO" x={960} y={860} size={84} frame={f} at={4} color={UI.yellow} />}
			/>
		),
		(f: number) => (
			<Studio>
				<Count from={150} to={231} x={960} y={500} size={260} frame={f} at={2} dur={Math.max(10, dur - gust - 30)} suffix=" MPH" color={UI.yellow} />
				<Stopwatch frame={f} x={960} y={250} size={150} at={0} />
				<Label text="AS FAST AS A RACE CAR" x={960} y={780} size={64} frame={f} at={10} color={UI.cream} />
				<Finish />
			</Studio>
		),
	];
	return (
		<>
			<Flashes frame={frame} dur={dur} lines={lines} cuts={[0, radio - 2, gust - 2]} parts={[(f) => parts[0](f + flat * 0), parts[1], parts[2]]} />
			<Sound name="whoosh" at={2} volume={0.6} />
			<Sound name="thud" at={10} volume={0.5} />
			<Sound name="tick" at={radio} volume={0.5} />
			<Sound name="timestop" at={gust + 20} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- mountain

export const Mountain: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const tall = cue(l0, "It's six");
	const windy = cue(l0, 'And it is');
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, windy - 4]}
			angles={[lookFrom([-250, 130, 250], [0, MTN_TOP * 0.8, 0], 42, {ddist: -90, dyaw: 10}), lookFrom([-70, MTN_TOP + 14, 60], [0, MTN_TOP - 2, 0], 40, {ddist: -20, dyaw: 12})]}
			light={LIGHT14.day([0, 0, 0], 2000)}
			bg={BG14.day}
			blur={0}
			far={<MountainTerrain snow={1} />}
			near={<group />}
			overlay={() => (
				<AbsoluteFill>
					<Big text="MOUNT WASHINGTON" x={960} y={180} size={100} frame={frame} at={8} until={windy - 4} color={UI.cream} />
					<Label text="NEW HAMPSHIRE, USA" x={960} y={300} size={52} frame={frame} at={20} until={windy - 4} color={UI.yellow} />
					<Big text="6,288 FT" x={960} y={860} size={110} frame={frame} at={tall + 6} until={windy - 4} color={UI.yellow} />
					<Big text="ONE OF THE WINDIEST PLACES ON EARTH" x={960} y={860} size={72} frame={frame} at={windy + 6} color={UI.yellow} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- why

export const Why: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const storms = cue(l0, 'Storms from');
	const funnel = cue(l0, 'And the mountains');
	const nothing = cue(l0, 'Nothing nearby');
	const hose = cue(l0, "It's like");
	return (
		<AbsoluteFill>
			<Studio>
				<StormMap frame={frame} tracks={storms} funnel={funnel + 10} />
				<Big text="STORMS MEET HERE" x={560} y={210} size={80} frame={frame} at={storms + 20} until={funnel} color={UI.yellow} />
				<Big text="A GIANT FUNNEL" x={560} y={210} size={90} frame={frame} at={funnel + 14} until={hose - 2} color={UI.yellow} />
				<Label text="NOTHING NEARBY IS TALLER" x={560} y={330} size={50} frame={frame} at={nothing + 6} until={hose - 2} color={UI.cream} />
				<Big text="LIKE PINCHING A HOSE" x={560} y={210} size={84} frame={frame} at={hose + 6} color={UI.yellow} />
			</Studio>
			<Sound name="whoosh" at={storms} volume={0.45} />
			<Sound name="whoosh" at={funnel + 10} volume={0.5} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- worst

export const Worst: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const even = cue(l0, 'Even the man');
	const days = cue(l0, 'But the summit');
	const cold = cue(l0, 'And this winter');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, days - 4, cold - 4]}
				angles={[lookFrom([-14, 2.4, 13], [0, 2.4, 0], 46, {ddist: -2}), lookFrom([18, 6, -6], [0, 2, 0], 48, {dyaw: -8}), lookFrom([5, 1.4, 9], [-0.5, 2.0, 0], 44, {ddist: -1.5})]}
				light={LIGHT14.storm([0, 0, 0], 70)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1} snow={0.8} />}
				near={<Outside frame={frame} rime={0.9} shake={0.5} wind={1.8} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="“HOME OF THE WORLD'S WORST WEATHER”" x={960} y={170} size={70} frame={frame} at={6} until={days - 4} color={UI.cream} />
						<Label text="EVEN ITS INVENTOR DOUBTED IT" x={960} y={860} size={56} frame={frame} at={even + 10} until={days - 4} color={UI.yellow} />
						<Count from={0} to={100} x={960} y={420} size={190} frame={frame} at={days + 10} dur={40} suffix="+" color={UI.yellow} />
						<Label text="DAYS A YEAR WITH HURRICANE-FORCE WIND" x={960} y={600} size={52} frame={frame} at={days + 20} until={cold - 4} color={UI.cream} />
						<Big text="−47°F" x={960} y={860} size={150} frame={frame} at={cold + 20} color="#9AD8FF" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={days + 10} volume={0.35} />
			<Sound name="crunch" at={cold + 20} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- building

export const Building: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const friends = cue(l0, 'A few friends');
	const chains = cue(l0, 'The building is');
	const {h, roof, d} = HOUSE;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, chains - 4]}
				angles={[lookFrom([-16, 5, 14], [0, 2.4, 0], 44, {dyaw: 24, ddist: -3}), lookFrom([-2.2, h + roof + 1.4, d / 2 + 3.4], [0.4, h + 0.6, 0], 50, {ddist: -0.8})]}
				light={LIGHT14.storm([0, 0, 0], 110)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={0.6} snow={0.8} />}
				near={<Outside frame={frame} rime={0.5} shake={0.2} wind={0.9} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="THE OBSERVATORY" x={960} y={170} size={96} frame={frame} at={8} until={chains - 4} color={UI.cream} />
						<Label text="STARTED 18 MONTHS AGO" x={960} y={860} size={56} frame={frame} at={friends + 6} until={chains - 4} color={UI.yellow} />
						<Big text="CHAINED DOWN" x={960} y={860} size={110} frame={frame} at={chains + 30} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="snap" at={chains + 30} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- crew

export const CrewShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const three = cue(l0, 'Three weather');
	const two = cue(l0, 'two visiting');
	const you = cue(l0, 'and you');
	const cats = cue(l0, 'There are three');
	const box = cue(l0, 'And in a box');
	const youNode = <You position={frame >= box ? [-1.95, 0, -0.65] : [-0.75, 0, -0.55]} turn={frame >= box ? 1.9 : -0.4} face="happy" sit={frame >= box} lean={frame >= box ? 25 : 0} still />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, box - 4]}
				angles={[lookFrom([0.1, 1.8, 5.2], [0, 1.1, -0.8], 54, {ddist: -0.6}), lookFrom([-0.1, 1.0, 0.1], [-1.45, 0.35, -1.15], 44, {ddist: -0.2})]}
				light={LIGHT14.room([0, 0, 0])}
				bg={BG14.room}
				blur={0}
				far={<group />}
				near={<RoomSet frame={frame} bulge={0.25} mph={70} you={youNode} />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="3 OBSERVERS" x={520} y={160} size={56} frame={frame} at={three} until={box - 4} color={UI.yellow} />
						<Label text="2 VISITORS" x={960} y={160} size={56} frame={frame} at={two} until={box - 4} color={UI.yellow} />
						<Label text="+ YOU" x={1400} y={160} size={56} frame={frame} at={you} until={box - 4} color={UI.cream} />
						<Label text="3 CATS" x={960} y={880} size={56} frame={frame} at={cats} until={box - 4} color={UI.yellow} />
						<Big text="5 KITTENS · UNDER A WEEK OLD" x={960} y={880} size={76} frame={frame} at={box + 16} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={three} volume={0.3} />
			<Sound name="pop" at={two} volume={0.3} />
			<Sound name="squeak" at={box + 16} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- anemometer

export const AnemometerShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const called = cue(l0, "It's called");
	const ice = cue(l0, 'Up here');
	const heat = cue(l0, 'So this one');
	const {w, h, roof} = HOUSE;
	const top: V3 = [w / 2 - 0.8, h + roof, 0];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, heat - 2]}
				angles={[lookFrom([top[0] - 2.2, top[1] + 3.7, top[2] + 2.0], [top[0], top[1] + 2.75, top[2]], 46, {dyaw: 14, ddist: -1.0}), lookFrom([top[0] - 0.8, top[1] + 3.25, top[2] + 0.75], [top[0], top[1] + 2.95, top[2]], 40, {dyaw: 12})]}
				light={LIGHT14.storm(top, 70)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={0.8} snow={0.8} />}
				near={<Outside frame={frame} rime={0.6} shake={0.3} wind={1.2} cut={frame >= heat - 2} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="ANEMOMETER" x={960} y={170} size={100} frame={frame} at={called + 6} until={heat - 2} color={UI.cream} />
						<Label text="IT MEASURES THE WIND" x={960} y={290} size={52} frame={frame} at={called + 16} until={heat - 2} color={UI.yellow} />
						<Label text="ICE FREEZES NORMAL ONES SOLID" x={960} y={860} size={52} frame={frame} at={ice + 6} until={heat - 2} color={UI.cream} />
						<Big text="HEATED · LIKE A SPINNING TOASTER" x={960} y={860} size={76} frame={frame} at={heat + 30} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="sizzle" at={heat + 10} volume={0.3} />
		</>
	);
};

// Rotor colour reference for the cutaway, kept here so later parts can reuse it.
export const COIL = '#FF8A30';
export const Coil: React.FC<{at: V3}> = ({at}) => <T shape={{kind: 'torus', r: 0.12, tube: 0.02}} color={COIL} emissive="#FF6A10" emissiveIntensity={1.4} position={at} rotation={[Math.PI / 2, 0, 0]} />;
