import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, Finish, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3} from '../../../three/shot3';
import {lookFrom} from '../../ep08/scenes/kit';
import {clicking, Outside, RoomSet, Stopwatch} from './A';
import {Logbook, PushPanel, RacePanel, Studio, TX} from './art';
import {BG14, CREW14, HOUSE, LIGHT14, Summit, WindDial, You} from './kit';

// Part C: faster clicks, noon, the radio, how hard wind pushes, standing up in
// it, 1:21 p.m., the race, the logbook, and the afternoon after.

const {h, roof} = HOUSE;
const BRIGHT = '#F4F8FF';

/** A close look at the wall dial, big enough to read. */
const DIAL_CLOSE = lookFrom([0.4, 1.82, -0.95], [0.4, 1.8, -1.9], 36, {ddist: -0.1});

// ---------------------------------------------------------------- faster

export const Faster: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fifty = cue(l0, 'A hundred and fifty');
	const sixty = cue(l0, 'A hundred and sixty');
	const every = cue(l0, 'Every time');
	const mph = frame < fifty ? 120 : frame < sixty ? lerp(140, 152, span(frame, fifty, sixty)) : lerp(160, 172, span(frame, sixty, dur));
	const you = <You position={[0.5, 0, 0.5]} turn={0.1} face="happy" armR={[60, 30]} still />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, fifty - 4, every - 4]}
				angles={[lookFrom([0.6, 1.6, 3.4], [0.45, 1.3, -1.2], 48, {ddist: -0.5}), lookFrom([0.4, 1.95, 0.8], [0.4, 1.7, -1.9], 42, {ddist: -0.4}), lookFrom([-1.5, 1.4, 3.0], [1.0, 1.4, -1.2], 50)]}
				light={LIGHT14.room([0, 0, 0])}
				bg={BG14.room}
				blur={0}
				far={<group />}
				near={<RoomSet frame={frame} bulge={0.8} mph={mph} lamp={0.7} crew={4} you={you} faces="happy" />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="BACK INSIDE" x={960} y={160} size={52} frame={frame} at={6} until={fifty - 4} color={UI.cream} />
						<Big text="150 MPH" x={960} y={860} size={130} frame={frame} at={fifty + 4} until={sixty - 2} color={UI.yellow} />
						<Big text="160 MPH" x={960} y={860} size={140} frame={frame} at={sixty + 4} until={every - 4} color={UI.yellow} />
						<Big text="ICE OFF = NUMBER UP" x={960} y={860} size={96} frame={frame} at={every + 10} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			{Array.from({length: Math.floor(dur / 7)}, (_, i) => i * 7 + 4).map((t) => (
				<Sound key={t} name="tick" at={t} volume={0.25} />
			))}
		</>
	);
};

// ---------------------------------------------------------------- noon

export const Noon: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const five = cue(l0, 'For five');
	const cat5 = cue(l0, "That's stronger");
	const gusts = cue(l0, 'And some');
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, five - 4, gusts - 4]}
				angles={[lookFrom([-15, 3, 12], [0, 2.6, 0], 46, {ddist: -2, dyaw: 6}), lookFrom([10, 1.6, 10], [0, 2.4, 0], 50, {dyaw: -8}), lookFrom([-7, h + roof + 1.2, 7], [1.5, h + 1, 0], 50, {ddist: -1})]}
				light={LIGHT14.storm([0, 0, 0], 45)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1.4} snow={1} />}
				near={<Outside frame={frame} rime={1.3} shake={1} wind={3} snow={1.6} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="NOON" x={960} y={170} size={120} frame={frame} at={4} until={five - 4} color={BRIGHT} />
						<Label text="155 MILES OF WIND IN ONE HOUR" x={960} y={860} size={60} frame={frame} at={30} until={five - 4} color={UI.yellow} />
						<Count from={150} to={188} x={960} y={420} size={190} frame={frame} at={five + 6} dur={40} suffix=" MPH" color={UI.yellow} />
						<Label text="FOR 5 WHOLE MINUTES" x={960} y={600} size={56} frame={frame} at={five + 16} until={gusts - 4} color={UI.cream} />
						<Big text="STRONGER THAN A CATEGORY 5 HURRICANE" x={960} y={860} size={68} frame={frame} at={cat5 + 6} until={gusts - 4} color={UI.red} />
						<Big text="GUSTS OVER 200" x={960} y={860} size={120} frame={frame} at={gusts + 20} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={4} volume={0.5} />
			<Sound name="boom" at={gusts + 20} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- radio

/** Rings carrying the clicks from the summit to Blue Hill, 142 miles south. */
const RadioMap: React.FC<{frame: number; k: number}> = ({frame, k}) => {
	const a = [1180, 230];
	const b = [1060, 860];
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect width={1920} height={1080} fill="#2E5A8A" />
			<path d="M 700 0 L 1500 0 L 1520 300 L 1460 520 L 1560 640 L 1440 760 L 1320 820 L 1240 980 L 1100 1080 L 700 1080 Z" fill="#5A8A5A" stroke="#0A0614" strokeWidth={8} />
			<line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#F4ECD8" strokeWidth={5} strokeDasharray="18 14" opacity={0.7} />
			{Array.from({length: 5}, (_, i) => {
				const t = ((frame * 0.025 + i / 5) % 1) * k;
				return <circle key={i} cx={lerp(a[0], b[0], t)} cy={lerp(a[1], b[1], t)} r={20 + t * 30} fill="none" stroke={UI.yellow} strokeWidth={8} opacity={(1 - t) * k} />;
			})}
			<path d={`M ${a[0] - 40} ${a[1] + 30} l 40 -70 l 40 70 Z`} fill="#F4F7FF" stroke="#0A0614" strokeWidth={6} />
			<circle cx={b[0]} cy={b[1]} r={22} fill={UI.yellow} stroke="#0A0614" strokeWidth={6} />
			<text x={a[0] + 70} y={a[1] + 20} style={TX(44)} fill={BRIGHT}>MT WASHINGTON</text>
			<text x={b[0] + 50} y={b[1] + 16} style={TX(44)} fill={BRIGHT}>BLUE HILL</text>
		</svg>
	);
};

export const Radio: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const send = cue(l0, 'They send');
	const away = cue(l0, 'A hundred and forty');
	const mile = cue(l0, 'A whole mile');
	const onMap = frame >= away - 4;
	return (
		<>
			{onMap ? (
				<AbsoluteFill>
					<Studio>
						<RadioMap frame={frame} k={span(frame, away - 4, away + 10)} />
						<Big text="142 MILES AWAY" x={560} y={200} size={90} frame={frame} at={away + 4} until={mile - 2} color={UI.yellow} />
						<Stopwatch frame={frame} x={560} y={560} size={200} at={away + 30} />
						<Big text="1 MILE OF WIND IN 17 SECONDS" x={760} y={900} size={74} frame={frame} at={mile + 10} color={UI.yellow} />
					</Studio>
					<Finish />
				</AbsoluteFill>
			) : (
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0, send - 4]}
					angles={[lookFrom([0.1, 1.7, 4.6], [0.3, 1.1, -1], 52, {ddist: -0.5}), lookFrom([1.6, 2.0, 1.3], [1.8, 0.95, -1.7], 44, {ddist: -0.3})]}
					light={LIGHT14.room([1.3, 0, -1.5])}
					bg={BG14.room}
					blur={0}
					far={<group />}
					near={<RoomSet frame={frame} bulge={0.9} mph={185} lamp={0.8} crew={3} you={<You position={[-0.3, 0, 0.3]} turn={0.4} face="shocked" still />} />}
					overlay={() => (
						<AbsoluteFill>
							<Big text="LIVE ON THE RADIO" x={960} y={170} size={96} frame={frame} at={send + 6} color={UI.yellow} />
						</AbsoluteFill>
					)}
				/>
			)}
			{Array.from({length: 18}, (_, i) => send + i * 8).map((t) => (
				<Sound key={t} name="tick" at={t} volume={0.3} />
			))}
			<Sound name="timestop" at={mile + 10} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- push

export const Push: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const twice = cue(l0, 'When wind goes');
	const ten = cue(l0, 'So this wind');
	const big = span(frame, ten + 10, ten + 40);
	return (
		<AbsoluteFill>
			<Studio>
				<PushPanel frame={frame} big={big} />
				<Big text="2× THE SPEED = 4× THE PUSH" x={960} y={180} size={84} frame={frame} at={twice + 10} until={ten - 2} color={UI.yellow} />
				<Label text="HURRICANE · 74 MPH" x={520} y={960} size={52} frame={frame} at={6} color={UI.cream} />
				<Label text="231 MPH" x={1400} y={960} size={52} frame={frame} at={ten + 10} color={UI.yellow} />
				<Big text="ABOUT 10× THE PUSH" x={960} y={180} size={100} frame={frame} at={ten + 40} color={UI.red} />
			</Studio>
			<Sound name="whoosh" at={ten + 10} volume={0.55} />
			<Sound name="thud" at={ten + 40} volume={0.5} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- stand

export const Stand: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const trick = cue(l0, 'The trick');
	const today = cue(l0, "Today's observers");
	const filmed = cue(l0, 'One of them');
	const modern = frame >= today - 4;
	const blown = span(frame, filmed + 30, filmed + 50);
	const crouch = span(frame, trick, trick + 20);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, trick - 4, today - 4]}
				angles={[lookFrom([-1.5, 1.4, 9.5], [-1.2, 1.0, 5.5], 46, {ddist: -0.6}), lookFrom([1.6, 1.2, 8.8], [-1.2, 0.8, 5.5], 46, {dyaw: 6}), lookFrom([-1.5, 1.5, 10.5], [-1.4, 1.0, 5.5], 48, {ddist: -0.5})]}
				light={modern ? LIGHT14.storm([0, 0, 5], 70) : LIGHT14.storm([0, 0, 5], 50)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1} snow={1} />}
				near={
					<Outside frame={frame} rime={1} shake={0.5} wind={modern ? 1.5 : 2.6} smoke={!modern}>
						{modern ? (
							<Hero3D who={{...CREW14[4], hoodie: '#FFB020', hoodieLight: '#FFD060', hoodieDark: '#C07A10'}} position={[-1.2 - blown * 2.2, blown * 0.25, 5.5]} turn={0.5} face={frame >= filmed + 30 ? 'shocked' : 'happy'} lean={lerp(20, -70, blown)} armL={[lerp(20, 150, blown), 30]} armR={[lerp(20, 150, blown), 30]} still />
						) : (
							<You position={[-1.2, -crouch * 0.25, 5.5]} turn={lerp(0.2, 1.5, crouch)} face="determined" lean={lerp(-10, 25, crouch)} armL={[lerp(150, 40, crouch), lerp(30, 50, crouch)]} armR={[lerp(150, 40, crouch), lerp(30, 50, crouch)]} still />
						)}
					</Outside>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="CAN YOU EVEN STAND UP?" x={960} y={170} size={92} frame={frame} at={6} until={trick - 4} color={UI.yellow} />
						<Label text="CROUCH LOW · FEET WIDE · SIDE TO THE WIND" x={960} y={860} size={56} frame={frame} at={trick + 10} until={today - 4} color={UI.yellow} />
						<Label text="TODAY · THE 100 MPH WALK" x={960} y={160} size={56} frame={frame} at={today + 4} until={filmed + 20} color={UI.cream} />
						<Big text="BLOWN OFF HIS FEET AT 109 MPH" x={960} y={860} size={76} frame={frame} at={filmed + 30} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={filmed + 28} volume={0.55} />
			<Sound name="thud" at={filmed + 50} volume={0.45} />
		</>
	);
};

// ---------------------------------------------------------------- peak

export const Peak: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const time = cue(l0, 'You time');
	const another = cue(l0, 'Then another');
	const both = cue(l0, 'Both times');
	const number = cue(l0, 'Two hundred');
	const mph = lerp(190, 231, span(frame, 0, number));
	const you = <You position={[0.55, 0, -0.55]} turn={0.25} face={frame >= number ? 'shocked' : 'determined'} armR={[80, 30]} still />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, time - 4, number - 6]}
				angles={[lookFrom([0.7, 1.5, 3.0], [0.5, 1.4, -1.3], 46, {ddist: -0.6}), DIAL_CLOSE, lookFrom([0.6, 1.55, 2.0], [0.55, 1.45, -0.6], 40, {ddist: -0.4})]}
				light={LIGHT14.room([0, 0, 0])}
				bg={BG14.room}
				blur={0}
				far={<group />}
				near={<RoomSet frame={frame} bulge={1} mph={mph} lamp={1} crew={3} you={you} faces="shocked" />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="1:21 PM" x={960} y={160} size={56} frame={frame} at={4} until={number - 6} color={UI.cream} />
						<Stopwatch frame={frame} x={1560} y={760} size={190} at={time} run={frame < both} />
						<Label text="GUST 1" x={420} y={860} size={56} frame={frame} at={time + 10} until={number - 6} color={UI.yellow} />
						<Label text="GUST 2" x={760} y={860} size={56} frame={frame} at={another + 6} until={number - 6} color={UI.yellow} />
						<Big text="231 MPH" x={960} y={480} size={260} frame={frame} at={number + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			{Array.from({length: Math.floor(number / 4)}, (_, i) => i * 4 + 2).map((t) => (
				<Sound key={t} name="tick" at={t} volume={0.22} />
			))}
			<Sound name="timestop" at={both} volume={0.45} />
			<Sound name="boom" at={number + 4} volume={0.55} />
		</>
	);
};

// ---------------------------------------------------------------- compare

export const Compare: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const race = cue(l0, "It's about");
	const field = cue(l0, 'Every single');
	const k = span(frame, 20, field - 10, (x) => x);
	return (
		<AbsoluteFill>
			<Studio>
				{frame < field - 4 ? (
					<>
						<RacePanel frame={frame} k={k} show={4} />
						<Big text="3× A CHEETAH" x={960} y={210} size={80} frame={frame} at={14} until={race - 2} color={UI.yellow} />
						<Big text="ABOUT AS FAST AS AN INDY CAR" x={960} y={210} size={76} frame={frame} at={race + 6} until={field - 4} color={UI.yellow} />
					</>
				) : (
					<>
						<svg width={1920} height={1080} style={{position: 'absolute'}}>
							<rect x={260} y={380} width={1400} height={560} rx={20} fill="#3E8A46" stroke="#F4F8FF" strokeWidth={10} />
							<line x1={960} y1={380} x2={960} y2={940} stroke="#F4F8FF" strokeWidth={8} />
							<circle cx={960} cy={660} r={90} fill="none" stroke="#F4F8FF" strokeWidth={8} />
							{Array.from({length: 7}, (_, i) => {
								const x = lerp(220, 1700, span(frame, field + 10, field + 40, (t) => t));
								return <line key={i} x1={x - 160 - i * 20} y1={430 + i * 75} x2={x} y2={430 + i * 75} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.85} />;
							})}
						</svg>
						<Big text="EVERY SECOND: A WHOLE SOCCER FIELD" x={960} y={220} size={76} frame={frame} at={field + 4} color={UI.yellow} />
					</>
				)}
			</Studio>
			<Sound name="whoosh" at={20} volume={0.45} />
			<Sound name="whoosh" at={field + 10} volume={0.55} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- logbook

export const LogbookShot: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const q = cue(l0, 'and then');
	return (
		<AbsoluteFill>
			<Studio tint="#3A2A1E">
				<Logbook frame={frame} at={q + 6} text="Will they believe it?" />
			</Studio>
			<Sound name="swish" at={q + 6} volume={0.3} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- after

export const After: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const evening = cue(l0, 'By evening');
	const nobody = cue(l0, 'But nobody');
	const inside = frame >= nobody - 4;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, evening - 4, nobody - 4]}
				angles={[lookFrom([-14, 4, 13], [0, 2.4, 0], 46, {ddist: -2}), lookFrom([9, 2.6, 7], [1.6, 2.2, 0], 46, {dyaw: -6}), lookFrom([-0.65, 0.95, 0.2], [-1.25, 0.25, -1.4], 42, {ddist: -0.2})]}
				light={inside ? LIGHT14.roomNight([0, 0, 0]) : LIGHT14.night([0, 0, 0], 70)}
				bg={inside ? BG14.room : BG14.night}
				blur={0}
				far={inside ? <group /> : <Summit rime={1.6} snow={1} />}
				near={inside ? <RoomSet frame={frame} night bulge={0} mph={20} lamp={0} crew={0} /> : <Outside frame={frame} rime={lerp(1.2, 1.8, span(frame, 0, nobody))} shake={0} wind={0.25} snow={3} />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE WIND DROPS · SNOW" x={960} y={160} size={56} frame={frame} at={6} until={evening - 4} color={UI.cream} />
						<Big text="ICE 3 FEET THICK" x={960} y={860} size={110} frame={frame} at={evening + 8} until={nobody - 4} color={BRIGHT} />
						<Big text="NOBODY HURT" x={960} y={170} size={110} frame={frame} at={nobody + 4} color={UI.yellow} />
						<Label text="THE CHAINS HELD" x={960} y={860} size={60} frame={frame} at={nobody + 24} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="chime" at={nobody + 4} volume={0.35} />
		</>
	);
};

export {clicking, WindDial};
