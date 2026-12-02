import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, lerp, span, Sound, track, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {Newspaper} from './art';
import {Driver, Flat, SPEED, STRIDE} from './A';
import {OTHER} from './B';
import {BG11, Blizzard, FarRange, Sled3D, forestAlong, FrostRim, Husky3D, LEAD, LIGHT11, MuseumCase3D, Nome3D, OLD, PARKA, RelayMap, Roadhouse3D, SeaIce3D, Snowfall, Snowfield, Spruces, Stars11, Statue3D, Team3D, Telegram, TrailHud, type V3} from './kit';

// Part D: the storm and the lost medicine, Nome at dawn, frozen solid, the
// second shipment, the statue, the real people, the race today, the question.

const lastAt = (sec: number) => ({
	hours: track(sec, [
		[346, 113],
		[373, 127],
		[378, 127.5],
	], (t) => t),
	miles: track(sec, [
		[346, 78],
		[373, 3],
		[378, 0],
	], (t) => t),
});

/** The fur-wrapped bundle on its own. */
const Bundle: React.FC<{at: V3; rot?: V3; frost?: boolean}> = ({at, rot, frost = false}) => (
	<group position={at} rotation={rot}>
		<T shape={{kind: 'capsule', r: 0.13, len: 0.3}} color={frost ? '#E8F0FA' : '#D8C8A8'} rotation={[Math.PI / 2, 0, 0]} outline={0.01} />
		<T shape={{kind: 'torus', r: 0.135, tube: 0.02}} color="#7A4A2A" position={[0, 0, 0.08]} outline={0} />
		<T shape={{kind: 'torus', r: 0.135, tube: 0.02}} color="#7A4A2A" position={[0, 0, -0.08]} outline={0} />
	</group>
);

// ---------------------------------------------------------------- the storm

export const Storm: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const stopMsg = cue(l0, 'The doctor');
	const never = cue(l0, 'It never');
	const flip = cue(l0, 'A gust');
	const dig = cue(l0, 'He digs');
	const last = cue(l0, 'At the last');
	const run25 = cue(l0, 'They run');
	const cuts = [0, stopMsg - 3, flip - 3, dig - 3, last - 3];
	const r = lastAt(346 + frame / 30);
	const flipped = frame >= flip && frame < last - 3;
	const x = flipped || (frame >= dig - 3 && frame < last - 3) ? (flip - 3) * SPEED : frame * SPEED;
	const tip = flipped ? span(frame, flip, flip + 10) : 0;
	const fall = span(frame, flip + 4, flip + 26);
	const found = frame >= dig + 50;
	const bundleAt: V3 = found ? [x - 0.4, 0.5, 1.2] : [lerp(x + 0.05, x + 1.4, fall), lerp(0.86, 0.05, fall), lerp(0, 1.6, fall)];
	const passing = frame >= last - 3;
	const px = (frame - (last - 3)) * SPEED * 1.2;
	const angles: Angle3[] = [
		lookFrom([x + 3, 1.6, 8], [x + 3, 1.0, 0], 38),
		lookFrom([x + 3, 1.6, 8], [x + 3, 1.0, 0], 38, {dyaw: 3}),
		lookFrom([x + 4, 1.6, 6.5], [x + 1, 0.6, 0.6], 36),
		lookFrom([x + 0.9, 1.0, 2.8], [x + 0.4, 0.3, 1.2], 32, {ddist: -0.2}),
		lookFrom([px + 4, 2.2, 9], [px - 2, 1.4, -2], 40),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.storm([passing ? px : x, 0, 0])}
				bg={BG11.storm}
				blur={0}
				far={
					<group>
						<Snowfield seed={23} x0={-80} x1={200} />
						<Spruces spots={forestAlong(-40, 160, 23, 8, 30, 0.5)} />
						{passing ? <Roadhouse3D at={[8, 0, -7]} frame={frame} name="POINT SAFETY" lit={false} /> : null}
					</group>
				}
				near={
					passing ? (
						<Team3D at={[px - 6, 0, 0]} run={frame / STRIDE} frame={frame} breath={1} glow={1}>
							<Hero3D who={OTHER} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood face="determined" armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} />
						</Team3D>
					) : (
						<group>
							<Team3D at={[x, 0, 0]} run={flipped ? 0 : frame / STRIDE} speed={flipped ? 0 : 1} frame={frame} breath={1} sledHidden leadLook={flipped ? 2.4 : 0} />
							<group position={[x, 0, 0]} rotation={[tip * 1.35, 0, 0]}>
								<Sled3D cargo={frame < flip + 4} />
								{frame < flip ? <Hero3D who={OTHER} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood face="determined" armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} /> : null}
							</group>
							{frame >= flip ? <Hero3D who={OTHER} position={[x + 0.2, 0, 1.9]} turn={Math.PI} hood face="scared" lean={frame >= dig ? 38 : 10} armL={frame >= dig ? [30, 20] : [12, 6]} armR={frame >= dig ? [30, 20] : [12, 6]} reachL={frame >= dig ? 60 + Math.sin(frame * 0.5) * 20 : 0} reachR={frame >= dig ? 60 + Math.cos(frame * 0.5) * 20 : 0} /> : null}
							{frame >= flip ? <Bundle at={bundleAt} rot={[fall * 3, fall * 2, 0]} /> : null}
						</group>
					)
				}
				overlay={() => (
					<AbsoluteFill>
						<Blizzard frame={frame} amount={passing ? 0.7 : 0.85} wind={1.7} />
						<FrostRim amount={0.6} />
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} temp={-30} at={0} />
						<Label text="THE WORST STORM YET · GUSTS NEAR 80 MPH" x={960} y={850} size={46} frame={frame} at={6} until={stopMsg - 4} color={UI.cream} />
						<Telegram frame={frame} at={stopMsg + 4} until={flip - 6} lines={['STOP THE RELAY', 'WAIT FOR THE STORM']} y={520} />
						<Big text="IT NEVER ARRIVES" x={960} y={850} size={84} frame={frame} at={never + 4} until={flip - 4} color={UI.red} />
						<Big text="THE MEDICINE IS GONE" x={960} y={245} size={84} frame={frame} at={flip + 20} until={dig - 4} color={UI.red} />
						<Label text="BARE HANDS · IN THE DARK" x={960} y={850} size={54} frame={frame} at={dig + 6} until={last - 4} color={UI.cyan} />
						<Big text="FOUND IT" x={960} y={245} size={100} frame={frame} at={dig + 52} until={last - 4} color={UI.green} />
						<Label text="THE NEXT MUSHER IS ASLEEP" x={960} y={245} size={52} frame={frame} at={last + 10} until={run25 - 4} color={UI.cream} icon="💤" />
						<Big text="THE LAST 25 MILES" x={960} y={850} size={92} frame={frame} at={run25 + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="rain" at={0} volume={0.2} loop={dur} />
			<Sound name="thud" at={flip + 6} volume={0.5} />
			<Sound name="crunch" at={dig + 10} volume={0.3} />
			<Sound name="chime" at={dig + 52} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- Nome at dawn

export const Arrive: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const miles = cue(l0, 'Six hundred');
	const days = cue(l0, 'About five');
	const x = -36 + Math.min(frame, 200) * SPEED * 0.9;
	const slow = frame > 200 ? 0.2 : 1;
	const r = lastAt(373.5 + frame / 30);
	const angles: Angle3[] = [lookFrom([-14, 2.0, 6], [x + 4, 1.2, 0], 40), lookFrom([x + 14, 2.4, 4], [x, 1.2, 0], 38), lookFrom([-36, 6, 0.5], [-4, 1, 0], 40, {ddist: -3})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, miles - 3, days - 3]}
				angles={angles}
				light={LIGHT11.town([x, 0, 0])}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield trail={false} />
						<Nome3D frame={frame} />
						<Stars11 frame={frame} />
					</group>
				}
				near={
					<group>
						<Team3D at={[x, 0, 0]} run={frame / STRIDE} speed={slow} frame={frame} breath={1} glow={1}>
							<Hero3D who={OTHER} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood face="happy" armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} />
						</Team3D>
						{[0, 1, 2, 3].map((i) => (
							<Hero3D key={i} who={{...PARKA, hoodie: ['#6A4A7A', '#7A6A4A', '#4A5A7A', '#8A3A3A'][i], emblem: false}} position={[-8 + i * 6, 0, i % 2 ? 4.8 : -4.8]} turn={i % 2 ? Math.PI : 0} hood face="happy" armR={frame > miles ? [150, 160] : [12, 6]} />
						))}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Snowfall frame={frame} amount={0.8} />
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} at={0} />
						<Label text="NOME · 2 FEBRUARY 1925 · 5:30 AM" x={960} y={245} size={52} frame={frame} at={6} until={miles - 4} color={UI.cream} />
						<Big text="127½ HOURS" x={960} y={850} size={110} frame={frame} at={miles + 10} until={days - 4} color={UI.yellow} />
						<Label text="ABOUT 5½ DAYS · THE MAIL TAKES ABOUT A MONTH" x={960} y={850} size={48} frame={frame} at={days + 6} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crowd" at={miles} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- frozen solid

const Bottle: React.FC<{at: V3; frost: number}> = ({at, frost}) => (
	<group position={at}>
		<T shape={{kind: 'cyl', r: 0.05, h: 0.18, seg: 14}} color={frost > 0.5 ? '#E8F4FF' : '#BFE0F0'} outline={0.006} opacity={0.85} />
		<T shape={{kind: 'cyl', r: 0.03, h: 0.05, seg: 10}} color="#8A3A3A" position={[0, 0.11, 0]} outline={0.004} />
	</group>
);

export const Frozen: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const would = cue(l0, 'Would it');
	const thaw = cue(l0, 'They let');
	const none = cue(l0, 'And not one');
	const within = cue(l0, 'Within a day');
	const frost = 1 - span(frame, thaw, none);
	const hour = lerp(5.5, 12, span(frame, thaw, none));
	const bottles: V3[] = [];
	for (let i = 0; i < 4; i++) {
		for (let j = 0; j < 3; j++) {
			bottles.push([-0.2 + i * 0.13, 0.86, -0.12 + j * 0.13]);
		}
	}
	const angles: Angle3[] = [lookFrom([1.2, 1.6, 1.6], [0, 0.9, 0], 32, {ddist: -0.3}), lookFrom([0.6, 1.25, 0.8], [0, 0.9, 0], 28), lookFrom([2.5, 2.0, 3], [0, 1.0, -0.5], 36)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, would - 3, none - 3, within - 3]}
				angles={angles}
				light={LIGHT11.room}
				bg={BG11.room}
				blur={0}
				far={
					<group>
						<mesh position={[0, -0.05, 0]}>
							<boxGeometry args={[8, 0.1, 6]} />
							<meshToonMaterial color="#6A5040" />
						</mesh>
						<mesh position={[0, 2, -1.6]}>
							<boxGeometry args={[8, 4, 0.2]} />
							<meshToonMaterial color="#D8D0BC" />
						</mesh>
					</group>
				}
				near={
					<group>
						<mesh position={[0, 0.78, 0]}>
							<boxGeometry args={[1.6, 0.06, 0.9]} />
							<meshToonMaterial color="#8A6A48" />
						</mesh>
						{[-0.7, 0.7].map((x) => [-0.35, 0.35].map((z) => (
							<mesh key={`${x}${z}`} position={[x, 0.38, z]}>
								<boxGeometry args={[0.06, 0.76, 0.06]} />
								<meshToonMaterial color="#6A4A30" />
							</mesh>
						)))}
						<T shape={{kind: 'cyl', r: 0.32, h: 0.06, seg: 20}} color="#8A8A92" position={[0.05, 0.84, 0]} outline={0.01} />
						{bottles.map((b, i) => (
							<Bottle key={i} at={b} frost={frost} />
						))}
						<T shape={{kind: 'cyl', r: 0.16, h: 0.34, seg: 20}} color="#9A9AA2" position={[0.6, 0.98, 0.15]} rotation={[0, 0, 1.4]} outline={0.008} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						{frost > 0.3 ? <FrostRim amount={frost * 0.6} /> : null}
						<Big text="FROZEN SOLID" x={960} y={245} size={100} frame={frame} at={6} until={thaw - 4} color={UI.cyan} />
						<Big text="WOULD IT STILL WORK?" x={960} y={850} size={84} frame={frame} at={would + 4} until={thaw - 4} color={UI.cream} />
						<div style={{position: 'absolute', left: 1650, top: 300, transform: 'translate(-50%, -50%)', opacity: span(frame, thaw - 4, thaw + 6), fontFamily: FONT, fontWeight: 700, fontSize: 64, color: UI.cream, background: 'rgba(8,10,22,0.85)', border: `3px solid ${UI.cream}`, borderRadius: 16, padding: '6px 22px'}}>
							{Math.floor(hour)}:{String(Math.round((hour % 1) * 60)).padStart(2, '0')}
						</div>
						<Big text="NOT ONE BOTTLE BROKEN" x={960} y={850} size={86} frame={frame} at={none + 4} until={within - 4} color={UI.green} />
						<Big text="THE SICKNESS: UNDER CONTROL" x={960} y={850} size={78} frame={frame} at={within + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="tick" at={thaw} volume={0.3} />
			<Sound name="chime" at={none + 4} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- the second shipment

export const Second: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const plane = cue(l0, 'A plan');
	return (
		<>
			<Flat bg="#1A3A5A">
				<RelayMap frame={frame} p={span(frame, 6, plane, (t) => t)} />
				<Label text="1,100,000 MORE UNITS · BY DOG RELAY AGAIN" x={1100} y={245} size={46} frame={frame} at={6} color={UI.yellow} icon="🐕" />
				<Label text="REACHED NOME: 15 FEBRUARY" x={1100} y={790} size={46} frame={frame} at={30} color={UI.cream} />
				<Big text="THE PLANE WOULDN'T START" x={1050} y={890} size={74} frame={frame} at={plane + 6} color={UI.red} />
			</Flat>
			<Sound name="thud" at={plane + 6} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- fame

export const Fame: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const statue = cue(l0, 'That December');
	const last = cue(l0, "It's the dog");
	const yours = cue(l0, 'Your old');
	if (frame < statue - 3) {
		return (
			<Flat bg="#2A2018">
				<div style={{position: 'absolute', left: 960, top: 540, width: 1100, height: 780, transform: `translate(-50%, -50%) rotate(${-3 + span(frame, 0, 20) * 2}deg) scale(${0.85 + span(frame, 0, 20) * 0.15})`}}>
					<Newspaper w={900} h={640} />
				</div>
			</Flat>
		);
	}
	const angles: Angle3[] = [lookFrom([-4, 2.2, 6], [0.5, 1.6, 0], 38, {dyaw: 4}), lookFrom([2.6, 1.6, 2.6], [0.5, 1.8, 0], 32), lookFrom([-1.0, 0.9, 2.6], [-1.6, 0.8, 0.8], 30, {ddist: -0.2})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, last - 3, yours - 3]}
				angles={angles}
				light={LIGHT11.day([0, 0, 0])}
				bg={BG11.day}
				blur={0}
				far={
					<group>
						<Snowfield trail={false} seed={30} />
						<Spruces spots={forestAlong(-30, 30, 30, 6, 20)} />
						{[-6, 6].map((lx) => (
							<group key={lx} position={[lx, 0, -3]}>
								<T shape={{kind: 'cyl', r: 0.06, h: 3, seg: 8}} color="#2A2A30" position={[0, 1.5, 0]} outline={0.006} />
								<T shape={{kind: 'sphere', r: 0.2}} color="#FFF4C8" position={[0, 3.1, 0]} outline={0.006} />
							</group>
						))}
					</group>
				}
				near={
					<group>
						<Statue3D at={[0.5, 0, 0]} />
						<Husky3D at={[-1.6, 0, 0.8]} rot={-0.5} coat={LEAD} speed={0} frame={frame} breath={1} look={-0.4} s={1.08} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Snowfall frame={frame} amount={0.5} />
						<Label text="CENTRAL PARK, NEW YORK · 17 DECEMBER 1925" x={960} y={245} size={48} frame={frame} at={statue + 6} until={yours - 4} color={UI.cream} icon="🗽" />
						<Label text="THE DOG FROM THE LAST LEG" x={960} y={850} size={52} frame={frame} at={last + 6} until={yours - 4} color={UI.cream} />
						<Big text="HARDLY A MENTION" x={960} y={850} size={90} frame={frame} at={yours + 30} color={UI.orange} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};

// ---------------------------------------------------------------- the real people

const Card: React.FC<{frame: number; at: number; until?: number; children: React.ReactNode; y?: number}> = ({frame, at, until, children, y = 540}) => {
	const p = span(frame, at, at + 10) * (until === undefined ? 1 : 1 - span(frame, until, until + 8));
	return p > 0.01 ? (
		<div style={{position: 'absolute', left: 960, top: y, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * p})`, opacity: p, padding: '26px 54px', background: 'linear-gradient(170deg, #F2E6C2, #E2D2A2)', border: '5px solid #6A5030', borderRadius: 12, boxShadow: '0 24px 60px rgba(0,0,0,0.55)', textAlign: 'center', fontFamily: `${OLD}, serif`, fontWeight: 700, color: '#2A2016'}}>
			{children}
		</div>
	) : null;
};

export const Real: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const said = cue(l0, 'Years later');
	const sept = cue(l0, 'And this September');
	const museum = frame >= sept - 3;
	const angles: Angle3[] = museum ? [lookFrom([1.6, 1.9, 4.2], [0, 1.2, 0], 36, {ddist: -0.8})] : [lookFrom([3, 1.8, 9], [3, 1.0, 0], 38, {dyaw: 3})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={museum ? LIGHT11.room : LIGHT11.dusk([0, 0, 0])}
				bg={museum ? '#14100C' : BG11.dusk}
				blur={museum ? 0 : 3}
				far={
					museum ? (
						<group>
							<mesh position={[0, -0.05, 0]}>
								<boxGeometry args={[12, 0.1, 10]} />
								<meshToonMaterial color="#3A3028" />
							</mesh>
							<mesh position={[0, 3, -3]}>
								<boxGeometry args={[12, 6, 0.2]} />
								<meshToonMaterial color="#2A2620" />
							</mesh>
						</group>
					) : (
						<group>
							<Snowfield seed={31} />
							<FarRange z={-120} />
						</group>
					)
				}
				near={
					museum ? (
						<MuseumCase3D at={[0, 0, 0]} frame={frame} />
					) : (
						<Team3D at={[0, 0, 0]} run={0} speed={0} frame={frame} breath={1}>
							<Driver face="happy" />
						</Team3D>
					)
				}
				overlay={() => (
					<AbsoluteFill>
						{museum ? null : <AbsoluteFill style={{background: 'rgba(20,10,30,0.35)'}} />}
						<Card frame={frame} at={6} until={said - 4} y={500}>
							<div style={{fontSize: 34, letterSpacing: 3, color: '#6A5030'}}>IN REAL LIFE</div>
							<div style={{fontSize: 58, marginTop: 10}}>The musher: Leonhard Seppala</div>
							<div style={{fontSize: 58}}>The lead dog: Togo · 261 miles</div>
						</Card>
						<Card frame={frame} at={said + 6} until={sept - 4} y={500}>
							<div style={{fontSize: 64, fontStyle: 'italic'}}>“I never had a better dog than Togo.”</div>
							<div style={{fontSize: 34, marginTop: 14, color: '#6A5030'}}>Leonhard Seppala, 1960</div>
						</Card>
						<Label text="TOGO'S SKELETON · MUSEUM OF THE NORTH, FAIRBANKS" x={960} y={245} size={44} frame={frame} at={sept + 10} color={UI.cream} />
						<Big text="HOME · SEPTEMBER 2026" x={960} y={850} size={86} frame={frame} at={sept + 40} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="chime" at={sept + 40} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the race today

export const Legacy: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const x = frame * SPEED;
	const fans = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
		who: {...PARKA, hoodie: ['#E8453C', '#2E8AE8', '#3AB87A', '#FFB020', '#8A5AE8', '#E87A3C', '#2EC8C8', '#E8E2D2'][i], emblem: false},
		at: [-6 + i * 3.2, 0, -4.2 - (i % 2) * 0.8] as V3,
	}));
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([x + 2, 2.0, 9], [x + 3, 1.0, -1], 40, {dyaw: 3})]}
				light={LIGHT11.day([x, 0, 0])}
				bg={BG11.day}
				blur={0}
				far={
					<group>
						<Snowfield seed={33} />
						<Spruces spots={forestAlong(-30, 120, 33, 10, 30)} />
						<FarRange z={-140} />
						{[...Array(16)].map((_, i) => (
							<T key={i} shape={{kind: 'box', w: 0.08, h: 1.0, d: 0.08}} color="#E8453C" position={[-10 + i * 2.5, 0.5, -3]} outline={0.004} />
						))}
						<mesh position={[5, 0.9, -3]}>
							<boxGeometry args={[40, 0.06, 0.04]} />
							<meshBasicMaterial color="#E8453C" />
						</mesh>
					</group>
				}
				near={
					<group>
						<Team3D at={[x, 0, 0]} run={frame / STRIDE} frame={frame} breath={1}>
							<Hero3D who={{...OTHER, hoodie: '#E8453C', hoodieLight: '#FF6A5A'}} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood face="happy" armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} />
						</Team3D>
						{fans.map((f, i) => (
							<Hero3D key={i} who={f.who} position={f.at} turn={0.1} hood face="happy" armR={[150 + Math.sin(frame * 0.3 + i) * 15, 165]} />
						))}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="TODAY: THE IDITAROD · ABOUT 1,000 MILES" x={960} y={245} size={50} frame={frame} at={6} color={UI.cream} icon="🏁" />
						<Big text="IT HONOURS THE SERUM RUN" x={960} y={850} size={80} frame={frame} at={90} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crowd" at={4} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- the question

export const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const a = cue(l0, 'A, across');
	const tell = cue(l0, 'Tell me');
	const next = cue(l0, 'And next time');
	if (frame >= next - 3) {
		const f = frame - next;
		return (
			<>
				<Flat bg="radial-gradient(ellipse at center, #1E3A5A 0%, #05030C 75%)">
					<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
						{[...Array(9)].map((_, i) => (
							<ellipse key={i} cx={960} cy={560} rx={80 + i * 70} ry={30 + i * 26} fill="none" stroke="#7FC8E8" strokeWidth={6} opacity={0.55 - i * 0.05} strokeDasharray={`${40 + i * 10} 30`} strokeDashoffset={-f * (10 - i)} transform={`rotate(${f * (2 + i * 0.3)} 960 560)`} />
						))}
					</svg>
					<Label text="NEXT TIME" x={960} y={330} size={56} frame={frame} at={next + 2} color={UI.cream} />
					<Big text="A LAKE DISAPPEARS IN 3 HOURS" x={960} y={760} size={84} frame={frame} at={next + 20} color={UI.yellow} />
				</Flat>
				<Sound name="whoosh" at={next} volume={0.3} />
			</>
		);
	}
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([-4.5, 2.1, 8.5], [-1.5, 1.0, 0], 40, {dyaw: 3})]}
				light={LIGHT11.dusk([0, 0, 0])}
				bg={BG11.dusk}
				blur={0}
				far={
					<group>
						<group position={[-60, 0, 0]}>
							<Snowfield seed={35} x0={-80} x1={62} />
						</group>
						<SeaIce3D frame={frame} breakX={60} apart={0.8} x0={4} x1={120} />
					</group>
				}
				near={
					<Team3D at={[-6, 0, 0]} run={0} speed={0} frame={frame} breath={1}>
						<Driver face="smug" look={[0.4, 0]} />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="WOULD YOU TAKE THE SHORTCUT?" x={960} y={245} size={80} frame={frame} at={4} color={UI.cyan} />
						<Choice frame={frame} at={a - 4} a="ACROSS THE ICE" b="THE LONG WAY ROUND" />
						<Label text="Comment A or B 👇" x={960} y={630} size={52} frame={frame} at={tell + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={a} volume={0.25} />
		</>
	);
};

export {Stars11};
