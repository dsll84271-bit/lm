import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, track, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow} from '../../../three/toon';
import {lookFrom, Panel} from '../../ep08/scenes/kit';
import {CoatDiagram, FrostHand, PawDiagram, ThermoF} from './art';
import {Driver, SPEED, STRIDE} from './A';
import {Aurora, BG11, COATS, FarRange, forestAlong, FrostRim, Husky3D, LEAD, LIGHT11, Nome3D, PARKA, Roadhouse3D, SeaIce3D, SleepingHusky, Snowfall, Snowfield, Spruces, Stars11, Stove3D, Team3D, Train3D, TrailHud, type V3} from './kit';

// Part B: you get your team ready, the cold, the dogs, your old lead dog,
// the start at Nenana, the relay, and your race east.

/** Another musher (not a real person): a parka with the hood up. */
export const OTHER = {...PARKA, hoodie: '#2E5A8A', hoodieLight: '#4A7AAA', hoodieDark: '#E8E2D2', emblem: false};
export const OTHER2 = {...PARKA, hoodie: '#3A6A4A', hoodieLight: '#5A8A6A', hoodieDark: '#E8E2D2', emblem: false};
const TOWNS = [
	{...PARKA, hoodie: '#6A4A7A', hoodieLight: '#8A6A9A', emblem: false},
	{...PARKA, hoodie: '#7A6A4A', hoodieLight: '#9A8A6A', emblem: false},
	{...PARKA, hoodie: '#4A5A7A', hoodieLight: '#6A7A9A', emblem: false},
];

/** The relay's progress (hours, miles left) through Part B, by the whole-episode clock. */
export const relayAt = (sec: number) => ({
	hours: track(sec, [
		[190, 0],
		[230, 62],
		[249, 84],
	], (t) => t),
	miles: track(sec, [
		[190, 674],
		[230, 230],
		[249, 169],
	], (t) => t),
});

// ---------------------------------------------------------------- you

export const You: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const team = cue(l0, 'So you');
	const east = cue(l0, 'You drive');
	const go = span(frame, east - 6, east + 20);
	const x = Math.max(0, frame - (east - 6)) * SPEED * go;
	const cuts = [0, team - 3, east - 3];
	const angles: Angle3[] = [lookFrom([-6, 2.4, 4.4], [3, 1.0, 0], 40, {dyaw: 3}), lookFrom([6.3, 1.7, 3.4], [8.8, 1.0, 0.5], 36, {ddist: -0.3}), lookFrom([x - 6, 2.2, 6], [x + 4, 1, 0], 40)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.town([4, 0, 0])}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield trail={false} />
						<group position={[0, 0, 0]}>
							<Nome3D frame={frame} />
						</group>
						<Stars11 frame={frame} />
					</group>
				}
				near={
					<group>
						<Team3D at={[x, 0, 0]} run={frame / STRIDE} speed={go} frame={frame} breath={1}>
							{frame >= east - 6 ? <Driver /> : null}
						</Team3D>
						{frame < east - 6 ? <Hero3D who={PARKA} position={[9.4, 0, 0.9]} turn={-0.9} hood lean={22} armR={[40, 60]} reachR={60} armL={[40, 60]} reachL={60} face="determined" look={[0.3, -0.4]} /> : null}
						{TOWNS.map((w, i) => (
							<Hero3D key={i} who={w} position={[-14 + i * 8, 0, i % 2 ? 5.6 : -5.6]} turn={i % 2 ? Math.PI : 0} hood still={false} face="happy" />
						))}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Snowfall frame={frame} amount={0.6} />
						<Label text="ONE OF THE FASTEST TEAMS IN ALASKA" x={960} y={850} size={48} frame={frame} at={8} until={team - 4} color={UI.cream} icon="🐕" />
						<Big text="DRIVE EAST · MEET IT HALFWAY" x={960} y={850} size={74} frame={frame} at={east + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="steps" at={4} volume={0.2} />
			<Sound name="run" at={east} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- fifty below

export const Cold50: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const breath = cue(l0, 'Your breath');
	const wind = cue(l0, 'With wind');
	const fur = cue(l0, 'So you wear');
	const almost = cue(l0, 'Almost never');
	const cuts = [0, breath - 3, wind - 3, fur - 3];
	const x = frame * SPEED;
	const head: V3 = [x - 1.2, 1.42, 0];
	const angles: Angle3[] = [lookFrom([x + 1.0, 1.65, 1.5], [x - 1.2, 1.35, -0.9], 32, {ddist: -0.2}), lookFrom([x + 0.6, 1.55, 1.1], [x - 1.15, 1.4, 0.1], 30, {ddist: -0.1}), lookFrom([x + 1.0, 1.65, 1.5], [x - 1.2, 1.35, -0.9], 32), lookFrom([x + 3, 1.8, 6.5], [x + 1, 1.0, 0], 38)];
	const crystals = frame >= breath
		? [...Array(18)].map((_, i) => {
				const t = ((frame * 0.02 + i / 18) % 1);
				return <Glow key={i} shape={{kind: 'sphere', r: 0.012, seg: 6}} color="#FFFFFF" position={[head[0] + 0.25 + t * 0.6, head[1] - 0.05 + Math.sin(i * 2.3) * 0.08 + t * 0.15, Math.cos(i * 1.7) * 0.1]} opacity={(1 - t) * 0.9} />;
			})
		: null;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.night([x, 0, 0], 60)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield seed={2} />
						<Spruces spots={forestAlong(-40, 120, 2)} />
						<Stars11 frame={frame} at={[x, 0, 0]} />
					</group>
				}
				near={
					<group>
						<Team3D at={[x, 0, 0]} run={frame / STRIDE} frame={frame} breath={1}>
							<Driver face={frame > wind && frame < fur ? 'scared' : 'determined'} />
						</Team3D>
						{crystals}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<FrostRim amount={0.6} />
						<Panel frame={frame} at={-12} until={breath - 4} x={1400} w={700} h={680}>
							<ThermoF temp={lerp(30, -50, span(frame, 4, 50))} />
						</Panel>
						<Label text="−50°F  =  −46°C" x={600} y={850} size={56} frame={frame} at={30} until={breath - 4} color={UI.cyan} />
						<Label text="YOUR BREATH FREEZES INTO CRYSTALS" x={960} y={850} size={48} frame={frame} at={breath + 8} until={wind - 4} color={UI.cream} />
						<Panel frame={frame} at={wind} until={fur - 4} x={1360} w={720} h={600} title="BARE SKIN + WIND">
							<FrostHand frost={span(frame, wind + 10, fur - 10)} />
						</Panel>
						<Label text="FROSTBITE IN MINUTES" x={600} y={850} size={54} frame={frame} at={wind + 20} until={fur - 4} color={UI.red} icon="⚠️" />
						<Label text="FUR ON TOP OF FUR · MITTENS ON" x={960} y={850} size={50} frame={frame} at={fur + 8} until={almost - 2} color={UI.cream} />
						<Big text="ALMOST NEVER." x={960} y={850} size={90} frame={frame} at={almost + 2} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="sizzle" at={breath + 4} volume={0.2} />
		</>
	);
};

// ---------------------------------------------------------------- the dogs

export const Dogs: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const coats = cue(l0, 'They have two');
	const toes = cue(l0, 'Fur between');
	const paw = cue(l0, 'Inside each');
	const sleep = cue(l0, 'And when they');
	const eat = cue(l0, 'And they eat');
	const four = cue(l0, "That's about");
	const cuts = [0, coats - 3, toes - 3, paw - 3, sleep - 3, eat - 3];
	const panel = frame >= coats - 3 && frame < sleep - 3;
	const sleeping = frame >= sleep - 3 && frame < eat - 3;
	const angles: Angle3[] = [
		lookFrom([2.4, 1.3, 3.4], [0.2, 0.65, 0], 32, {dyaw: 6}),
		lookFrom([2.4, 1.3, 3.4], [0.2, 0.65, 0], 32),
		lookFrom([2.0, 0.9, 2.6], [0.3, 0.4, 0], 32),
		lookFrom([2.4, 1.3, 3.4], [0.2, 0.65, 0], 32),
		lookFrom([1.6, 1.6, 3.4], [0.1, 0.2, -0.3], 34, {ddist: -0.3}),
		lookFrom([-1.5, 1.5, 4.5], [1.5, 0.6, 0], 36),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.day([0, 0, 0])}
				bg={BG11.day}
				far={
					<group>
						<Snowfield trail={false} seed={8} />
						<Spruces spots={forestAlong(-30, 30, 8, 5, 30)} />
						<FarRange z={-120} />
					</group>
				}
				near={
					sleeping ? (
						<group>
							<SleepingHusky at={[0, 0, 0]} frame={frame} coat={COATS[3]} />
							<SleepingHusky at={[1.4, 0, -0.8]} frame={frame} coat={COATS[1]} rot={1.2} />
							<SleepingHusky at={[-1.3, 0, -0.6]} frame={frame} coat={COATS[0]} rot={-0.8} />
						</group>
					) : frame >= eat - 3 ? (
						<group>
							{[0, 1, 2, 3].map((i) => (
								<Husky3D key={i} at={[i * 1.2 - 0.5, 0, (i % 2) * -0.8]} coat={COATS[i]} speed={0} frame={frame} breath={1} look={Math.sin(frame * 0.05 + i) * 0.3} />
							))}
						</group>
					) : (
						<Husky3D at={[0, 0, 0]} rot={0.3} coat={COATS[3]} speed={0} frame={frame} breath={1} look={Math.sin(frame * 0.04) * 0.25} />
					)
				}
				grade={panel ? 'brightness(0.5) blur(2px)' : undefined}
				overlay={() => (
					<AbsoluteFill>
						<Label text="BUILT FOR THE COLD" x={960} y={850} size={56} frame={frame} at={6} until={coats - 4} color={UI.cream} icon="🐺" />
						<Panel frame={frame} at={coats - 2} until={paw - 4} x={960} y={540} w={1060} h={680} title={frame < toes ? 'TWO COATS OF FUR' : 'FUR BETWEEN THE TOES TOO'}>
							<CoatDiagram frame={frame} p={span(frame, coats + 10, coats + 60)} />
						</Panel>
						<Panel frame={frame} at={paw - 2} until={sleep - 4} x={960} y={540} w={1060} h={680} title="INSIDE A PAW">
							<PawDiagram frame={frame} p={span(frame, paw + 6, paw + 90)} />
						</Panel>
						<Label text="TAIL OVER THE NOSE, LIKE A SCARF" x={960} y={850} size={50} frame={frame} at={sleep + 12} until={eat - 4} color={UI.cream} icon="💤" />
						<Big text="10,000 CALORIES A DAY" x={960} y={245} size={84} frame={frame} at={eat + 20} color={UI.yellow} />
						<Label text="about 4× a grown-up · racing sled dogs today" x={960} y={850} size={46} frame={frame} at={four + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={coats} volume={0.2} />
			<Sound name="pop" at={paw} volume={0.2} />
			<Sound name="pop" at={eat + 20} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- the lead dog

export const Lead: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const old = cue(l0, "He's small");
	const trail = cue(l0, 'But he can');
	const all = cue(l0, 'Everything');
	const cuts = [0, old - 3, trail - 3, all - 3];
	const LX = 9.0;
	const angles: Angle3[] = [
		lookFrom([LX + 2.6, 1.2, 2.6], [LX, 0.8, 0], 32, {dyaw: 4}),
		lookFrom([LX + 1.6, 1.0, 1.2], [LX + 0.2, 0.9, 0], 28, {ddist: -0.2}),
		lookFrom([LX - 3, 1.6, 3.5], [LX + 0.5, 0.8, 0], 36),
		lookFrom([LX + 1.2, 1.0, 0.6], [LX + 0.3, 0.95, 0], 24, {ddist: -0.3}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT11.night([LX, 0, 0], 60)}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield seed={3} />
						<Spruces spots={forestAlong(-30, 60, 3)} />
						<Stars11 frame={frame} at={[LX, 0, 0]} />
						<Aurora frame={frame} at={[LX, 0, 0]} />
					</group>
				}
				near={
					<Team3D at={[0, 0, 0]} run={0} speed={0} frame={frame} breath={1} leadLook={frame < trail ? -1.2 : 0}>
						<Driver face="happy" />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="YOUR LEAD DOG" x={960} y={850} size={56} frame={frame} at={8} until={old - 4} color={UI.yellow} icon="⭐" />
						<Label text="ABOUT 12 YEARS OLD · ABOUT 22 KG" x={960} y={850} size={50} frame={frame} at={old + 6} until={trail - 4} color={UI.cream} />
						<Label text="FINDS THE TRAIL IN THE DARK" x={960} y={850} size={50} frame={frame} at={trail + 6} until={all - 4} color={UI.cyan} />
						<Big text="EVERYTHING DEPENDS ON HIM" x={960} y={245} size={78} frame={frame} at={all + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};

// ---------------------------------------------------------------- the start, Nenana

export const Start: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const first = cue(l0, 'The first');
	const begins = cue(l0, 'and the relay');
	const go = span(frame, begins, begins + 20);
	const tx = Math.max(0, frame - begins) * SPEED * go;
	const angles: Angle3[] = [lookFrom([-14, 3.5, 12], [-4, 1.6, 0], 42, {dyaw: 3}), lookFrom([2.2, 1.6, 6.5], [0.5, 0.9, 3.2], 36), lookFrom([tx - 4, 2.2, 9], [tx + 4, 1, 3.2], 40)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, first - 3, begins - 3]}
				angles={angles}
				light={LIGHT11.town([0, 0, 0])}
				bg={BG11.night}
				blur={0}
				far={
					<group>
						<Snowfield trail={false} seed={9} />
						<Spruces spots={forestAlong(-60, 80, 9, 12, 40)} />
						<Train3D at={[-4, 0, -2]} frame={frame} />
						<Stars11 frame={frame} />
					</group>
				}
				near={
					<Team3D at={[tx, 0, 3.2]} run={frame / STRIDE} speed={go} frame={frame} breath={1} pairs={4}>
						<Hero3D who={OTHER} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood still face="determined" armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						<Snowfall frame={frame} amount={0.4} />
						<Label text="NENANA · 27 JANUARY 1925 · LATE AT NIGHT" x={960} y={850} size={48} frame={frame} at={6} until={first - 4} color={UI.cream} icon="🚂" />
						<TrailHud frame={frame} hours={0} miles={674} temp={-50} at={begins} />
						<Big text="THE RELAY BEGINS" x={960} y={850} size={92} frame={frame} at={begins + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="ring" at={4} volume={0.12} />
			<Sound name="run" at={begins} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the relay montage

export const Relay: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const sixty = cue(l0, 'On some');
	const warm = cue(l0, 'At every');
	const hands = cue(l0, "One musher's");
	const native = cue(l0, 'For about');
	const papers = cue(l0, 'Back then');
	const cuts = [0, sixty - 3, warm - 3, hands - 3, native - 3];
	const sec = 202.1 + frame / 30;
	const r = relayAt(sec);
	const x = frame * SPEED;
	const inside = frame >= warm - 3 && frame < hands - 3;
	const who = frame < sixty - 3 ? OTHER : frame < warm - 3 ? OTHER2 : OTHER;
	const angles: Angle3[] = [
		lookFrom([x + 4, 2.0, 9], [x + 3, 1.0, 0], 40, {dyaw: -3}),
		lookFrom([x - 5, 1.6, 4], [x + 3, 1.0, 0], 40),
		lookFrom([1.8, 1.7, 2.4], [0, 1.0, 0], 36, {ddist: -0.3}),
		lookFrom([x + 0.4, 1.3, 1.6], [x - 1.05, 0.95, 0], 30),
		lookFrom([x + 6, 3, 12], [x + 3, 1, 0], 42, {dyaw: 3}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={inside ? LIGHT11.room : LIGHT11.night([x, 0, 0], 70)}
				bg={inside ? BG11.room : BG11.night}
				blur={0}
				far={
					inside ? (
						<group>
							<mesh position={[0, -0.05, 0]}>
								<boxGeometry args={[8, 0.1, 6]} />
								<meshToonMaterial color="#6A4A30" />
							</mesh>
							<mesh position={[0, 2, -2.5]}>
								<boxGeometry args={[8, 4, 0.2]} />
								<meshToonMaterial color="#7A5A3A" />
							</mesh>
						</group>
					) : (
						<group>
							<Snowfield seed={frame < sixty ? 11 : 12} />
							<Spruces spots={forestAlong(-40, 160, frame < sixty ? 11 : 12)} />
							<FarRange />
							<Stars11 frame={frame} at={[x, 0, 0]} />
							<Aurora frame={frame} at={[x, 0, 0]} amount={frame < sixty ? 1 : 0.5} />
							{frame >= native - 3 ? <Roadhouse3D at={[x + 18, 0, -8]} frame={frame} /> : null}
						</group>
					)
				}
				near={
					inside ? (
						<group>
							<Stove3D at={[-1, 0, -1.6]} frame={frame} />
							<mesh position={[1.0, 0.75, -1.2]}>
								<boxGeometry args={[1.6, 0.08, 0.9]} />
								<meshToonMaterial color="#8A6A48" />
							</mesh>
							<group position={[1.0, 0.92, -1.2]}>
								<mesh rotation={[Math.PI / 2, 0, 0]}>
									<capsuleGeometry args={[0.13, 0.3, 6, 14]} />
									<meshToonMaterial color="#D8C8A8" />
								</mesh>
								<Glow shape={{kind: 'sphere', r: 0.3, seg: 14}} color="#FF9A4A" opacity={0.25} />
							</group>
							<Hero3D who={who} position={[0.3, 0, 0]} turn={Math.PI} still hood armR={[40, 80]} reachR={50} />
						</group>
					) : (
						<Team3D at={[x, 0, 0]} run={frame / STRIDE} frame={frame} breath={1} pairs={frame < sixty ? 4 : 3}>
							<Hero3D who={who} position={[-1.2, 0.06, 0]} turn={Math.PI / 2} hood face="determined" armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} />
						</Team3D>
					)
				}
				overlay={() => (
					<AbsoluteFill>
						{inside ? null : <FrostRim amount={0.5} />}
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} temp={frame >= sixty && frame < warm ? -62 : -50} at={0} />
						<Label text="TEAM AFTER TEAM · ROADHOUSE AFTER ROADHOUSE" x={960} y={850} size={44} frame={frame} at={6} until={sixty - 4} color={UI.cream} />
						<Big text="−62°F" x={960} y={850} size={120} frame={frame} at={sixty + 6} until={warm - 4} color={UI.cyan} />
						<Label text="WARMED BY THE STOVE AT EVERY STOP" x={960} y={850} size={48} frame={frame} at={warm + 6} until={hands - 4} color={UI.orange} icon="🔥" />
						<Label text="HANDS FROZEN TO THE SLED · FREED WITH HOT WATER" x={960} y={850} size={44} frame={frame} at={hands + 6} until={native - 4} color={UI.cream} />
						<Label text="ATHABASCAN & IÑUPIAT MUSHERS: ABOUT 2/3 OF THE WAY" x={960} y={850} size={44} frame={frame} at={native + 6} color={UI.yellow} />
						<Label text="…and the newspapers barely mentioned them" x={960} y={245} size={44} frame={frame} at={papers + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="run" at={2} volume={0.25} />
			<Sound name="sizzle" at={warm + 4} volume={0.2} />
		</>
	);
};

// ---------------------------------------------------------------- your race east

export const East: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const sun = cue(l0, 'In late');
	const far = cue(l0, 'One hundred');
	const past = cue(l0, 'And you nearly');
	const cuts = [0, sun - 3, far - 3, past - 3];
	const sec = 230.4 + frame / 30;
	const r = relayAt(sec);
	const x = -frame * SPEED;
	const dusk = frame < far - 3;
	const angles: Angle3[] = [
		lookFrom([x - 3, 1.8, 8], [x - 3, 1.0, 0], 38, {dyaw: 3}),
		lookFrom([x + 8, 6, 18], [x - 4, 1, -6], 44),
		lookFrom([x - 1.0, 1.65, 1.5], [x + 1.2, 1.35, 0], 32, {ddist: -0.2}),
		lookFrom([x - 12, 1.4, 1.5], [x, 1.2, 0], 32, {ddist: -1}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={dusk ? LIGHT11.dusk([x, 0, 0]) : LIGHT11.storm([x, 0, 0])}
				bg={dusk ? BG11.dusk : BG11.storm}
				blur={0}
				far={
					<group>
						<Snowfield seed={14} x0={-300} x1={100} />
						<group position={[0, 0, -40]}>
							<SeaIce3D frame={frame} x0={-300} x1={100} />
						</group>
						<FarRange z={120} x0={-350} x1={150} />
						{dusk ? null : <Stars11 frame={frame} at={[x, 0, 0]} moon={false} />}
					</group>
				}
				near={
					<Team3D at={[x, 0, 0]} rot={Math.PI} run={frame / STRIDE} frame={frame} breath={1}>
						<Driver face={frame > past ? 'shocked' : 'determined'} look={frame > far ? [0.6, 0] : [0, 0]} />
					</Team3D>
				}
				overlay={() => (
					<AbsoluteFill>
						{dusk ? null : <AbsoluteFill style={{background: '#C8D4E8', opacity: 0.18}} />}
						<TrailHud frame={frame} hours={r.hours} miles={r.miles} at={0} />
						<Label text="DAYLIGHT: ABOUT 6½ HOURS" x={960} y={850} size={50} frame={frame} at={sun + 6} until={far - 4} color={UI.yellow} icon="☀️" />
						<Label text="170 MILES FROM HOME" x={960} y={850} size={54} frame={frame} at={far + 6} until={past - 4} color={UI.cream} />
						<Big text="WHERE IS IT?" x={960} y={245} size={90} frame={frame} at={past + 8} color={UI.orange} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={past + 6} volume={0.25} />
		</>
	);
};
