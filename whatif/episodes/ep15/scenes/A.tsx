import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3} from '../../../three/shot3';
import {Glow} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {ClockHeat, CourseMap, Flashback, StakesPanel, Studio} from './art';
import {BG15, CUBA, Dust, Fair, LEADER, LIGHT15, OldCar, RIDER, Runner, RUNNERS, SA, Stadium, SUITS, VEST, You, landH, roadY, type V3} from './kit';
import {Asleep, DogChase, DUSTY, HeldUp, Pack, RoadShot, onRoad, part} from './sets';
import {Orchard} from './kit';

// Part A: the cold open, the stakes, the roadmap, the World's Fair, the
// marathon, the runners, the man from Cuba, the two runners from South
// Africa, and the start.

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const ninety = cue(l0, 'ninety');
	const dust = cue(l0, 'dust');
	const drink = cue(l0, 'drink');
	const car = cue(l0, 'And a runner');
	const waving = cue(l0, 'waving');
	const zy = -80 - frame * 0.11;
	const y = roadY(zy);
	const you = <Runner who={DUSTY} at={[0.6, y, zy]} frame={frame} tired={0.7} face="sad" />;
	if (frame < car) {
		return (
			<RoadShot
				frame={frame}
				dur={car}
				lines={lines}
				z={zy}
				angles={[lookFrom([2.2, y + 1.35, zy - 4.2], [0.4, y + 1.05, zy + 0.5], 44, {ddist: -0.8})]}
				near={
					<>
						{you}
						<Pack frame={frame} z={zy + 28} n={3} spread={6} tired={0.8} />
						<OldCar at={onRoad(-0.8, zy - 30 - frame * 0.06)} frame={frame} color="#3A2A4A" />
						<Dust frame={frame} at={[-0.8, 0, zy - 28.5 - frame * 0.06]} len={30} k={1} seed={2} />
					</>
				}
				overlay={() => (
					<>
						<Label text="90°F" x={1560} y={230} size={64} frame={frame} at={ninety} color={UI.red} />
						<Label text="DUST" x={1560} y={340} size={52} frame={frame} at={dust + 4} color={UI.cream} />
						<Label text="NO WATER FOR MILES" x={1460} y={450} size={48} frame={frame} at={drink} color={UI.cyan} />
					</>
				)}
			/>
		);
	}
	const {f, d} = part(frame, car, dur);
	const cz = zy + 12 - f * 0.14;
	const passed = cz < zy - 1;
	return (
		<>
			<RoadShot
				frame={f}
				dur={d}
				lines={lines}
				z={zy}
				angles={[lookFrom([3.4, y + 2.0, zy - 9], [-0.2, y + 1.1, zy + 2], 40)]}
				near={
					<>
						<Runner who={DUSTY} at={[0.6, y, zy]} frame={frame} tired={0.7} face={passed ? 'shocked' : 'sad'} />
						<OldCar at={onRoad(-1.3, cz)} frame={frame} color="#2A4A3A">
							<Hero3D who={SUITS[0]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face="neutral" lite />
							<Hero3D who={RIDER} position={[0.3, 1.02, 1.25]} sit turn={Math.PI / 2 + 0.3} face="happy" armR={[150 + Math.sin(frame * 0.5) * 18, 30]} lite />
						</OldCar>
						<Dust frame={frame} at={[-1.3, 0, cz + 1.6]} len={26} k={0.9} seed={3} />
					</>
				}
				overlay={() => <Big text="...IN THE BACK OF A CAR?!" x={960} y={850} size={84} frame={frame} at={waving} color={UI.yellow} />}
			/>
			<Sound name="whoosh" at={car + 40} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- stakes

export const Stakes: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const thirty = cue(l0, 'Thirty two');
	const heat = cue(l0, 'in the heat');
	const one = cue(l0, 'just one');
	const fewer = cue(l0, 'Fewer than half');
	return (
		<Studio>
			<Big text="1904" x={960} y={215} size={130} frame={frame} at={4} color={UI.yellow} />
			<Label text="32 RUNNERS" x={420} y={335} size={54} frame={frame} at={thirty} color={UI.cream} />
			<Label text="90°F" x={820} y={335} size={54} frame={frame} at={heat} color={UI.red} />
			<Label text="1 PLACE TO DRINK" x={1300} y={335} size={54} frame={frame} at={one + 6} color={UI.cyan} />
			<StakesPanel frame={frame} at={thirty} cut={fewer + 10} />
			<Big text="ONLY 14 FINISHED" x={960} y={860} size={78} frame={frame} at={fewer + 40} color={UI.orange} />
			<Sound name="pop" at={thirty} volume={0.25} />
			<Sound name="thud" at={fewer + 12} volume={0.3} />
		</Studio>
	);
};

// ---------------------------------------------------------------- roadmap

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const nap = cue(l0, 'another');
	const win = cue(l0, 'and the winner');
	if (frame < nap) {
		const {f, d} = part(frame, 0, nap);
		const z = -140;
		return (
			<RoadShot
				frame={f}
				dur={d}
				lines={lines}
				z={z}
				seed={2}
				angles={[lookFrom([4.2 + (f + 20) * 0.11, landH(6 + (f + 20) * 0.11, z) + 2.0, z - (f + 20) * 0.035 + 5.2], [5.0 + (f + 20) * 0.11, landH(6 + (f + 20) * 0.11, z) + 0.8, z - (f + 20) * 0.035], 42)]}
				near={<DogChase frame={frame} z0={z} t={f + 20} who={SA[0]} />}
				overlay={() => <Label text="CHASED BY A DOG" x={960} y={850} size={60} frame={f} at={6} color={UI.yellow} />}
			/>
		);
	}
	if (frame < win) {
		const {f, d} = part(frame, nap, win);
		const z = -200;
		const at: V3 = [24.5, 0, z - 2.5];
		return (
			<RoadShot
				frame={f}
				dur={d}
				lines={lines}
				z={z}
				angles={[lookFrom([at[0] + 3.2, roadY(z) + 2.6, at[2] + 3.6], [at[0], roadY(z) + 0.6, at[2] - 0.3], 42, {ddist: -0.8})]}
				near={
					<>
						<Orchard at={[18, 0, z]} />
						<Asleep frame={frame} at={[at[0], roadY(z) + 0.02, at[2]]} who={CUBA} />
					</>
				}
				overlay={() => <Label text="A NAP. IN THE OLYMPICS." x={960} y={850} size={60} frame={f} at={6} color={UI.yellow} />}
			/>
		);
	}
	const {f, d} = part(frame, win, dur);
	return (
		<Shot3
			frame={f}
			dur={d}
			lines={lines}
			cuts={[0]}
			angles={[lookFrom([4.5 + f * 0.012, 1.5, -41.2], [-3 + f * 0.012, 1.15, -42.5], 40, {ddist: -1})]}
			light={LIGHT15.stadium([0, 0, -42])}
			bg={BG15.stadium}
			blur={0}
			far={<Stadium frame={frame} cheer={1} />}
			near={<HeldUp frame={frame} at={[-3 + f * 0.012, 0, -42.5]} turn={Math.PI / 2} who={LEADER} />}
			overlay={() => <Label text="THE WINNER CAN BARELY STAND" x={960} y={850} size={60} frame={f} at={6} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- fair

export const FairShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fair = cue(l0, 'giant World');
	const games = cue(l0, 'the Olympic Games');
	const air = cue(l0, "There's no air");
	if (frame < air) {
		return (
			<Shot3
				frame={frame}
				dur={air}
				lines={lines}
				cuts={[0, games - 10]}
				angles={[lookFrom([0, 30, 120], [0, 10, -60], 48, {ddist: -40}), lookFrom([-14, 4, 60], [10, 6, 0], 52, {dyaw: -14})]}
				light={LIGHT15.stadium([0, 0, 0], 800)}
				bg={BG15.stadium}
				blur={0}
				far={<Fair frame={frame} />}
				near={<group />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="ST. LOUIS · 1904" x={960} y={220} size={60} frame={frame} at={8} until={games - 14} color={UI.cream} />
						<Label text="THE WORLD'S FAIR" x={960} y={850} size={60} frame={frame} at={fair} until={games - 14} color={UI.yellow} />
						<Big text="THE FIRST OLYMPICS IN AMERICA" x={960} y={850} size={76} frame={frame} at={games + 20} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
		);
	}
	const {f, d} = part(frame, air, dur);
	return (
		<Shot3
			frame={f}
			dur={d}
			lines={lines}
			cuts={[0]}
			angles={[lookFrom([-21.5, 1.7, 31], [-17.2, 1.4, 24], 42, {ddist: -0.8})]}
			light={LIGHT15.hot([0, 0, 24], 400)}
			bg={BG15.hot}
			blur={0}
			far={<Fair frame={frame} crowd />}
			near={<You who={VEST} position={[-17.2, 0, 24]} turn={-0.4} face="sad" armR={[150, 60]} reachR={30} still />}
			overlay={() => (
				<>
					<Label text="NO AIR CONDITIONING" x={1400} y={300} size={52} frame={f} at={6} color={UI.cream} />
					<Label text="NO SPORTS DRINKS" x={1400} y={400} size={52} frame={f} at={cue(l0, 'sports drink') - air} color={UI.cyan} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- marathon

export const Marathon: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const miles = cue(l0, 'twenty five');
	const laps = cue(l0, 'five laps');
	const out = cue(l0, 'then head out');
	const back = cue(l0, 'all the way back');
	const noone = cue(l0, 'No one here');
	const first = cue(l0, 'The very first');
	const draw = span(frame, out, back + 30, (x) => x);
	return (
		<AbsoluteFill>
			<CourseMap frame={frame} draw={draw} laps={lerp(0, 5, span(frame, laps, out, (x) => x))} you={frame > laps ? (frame < out ? 0 : draw) : -1} />
			<Label text="40 KM · ABOUT 25 MILES" x={960} y={210} size={60} frame={frame} at={miles} until={noone - 4} color={UI.yellow} />
			<Label text="5 LAPS OF THE STADIUM" x={420} y={950} size={46} frame={frame} at={laps + 6} until={noone - 4} color={UI.orange} />
			<Label text="NOBODY HAS RUN ONE IN HEAT LIKE THIS" x={960} y={210} size={52} frame={frame} at={noone} until={first - 4} color={UI.red} />
			<Big text="FIRST OLYMPIC MARATHON: 1896" x={960} y={220} size={72} frame={frame} at={first + 10} color={UI.yellow} />
			<Sound name="swish" at={out} volume={0.25} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- the start line

/** 32 runners on the start line (in front of the grandstand), facing +x. You in the front row. */
export const StartLine: React.FC<{frame: number; go?: number; face?: string; skip?: number[]}> = ({frame, go = -1, face = 'determined', skip = []}) => {
	const t = go >= 0 ? Math.max(0, frame - go) : 0;
	const moved = (x: number) => x + t * t * 0.0015 + t * 0.05;
	const spots: React.ReactNode[] = [];
	for (let i = 0; i < 32; i++) {
		if (skip.includes(i)) continue;
		const row = Math.floor(i / 6);
		const col = i % 6;
		const x = -row * 1.15 - (col % 2) * 0.3;
		const z = -40.6 - col * 0.8;
		const who = i === 2 ? CUBA : i === 4 ? SA[0] : i === 5 ? SA[1] : i === 1 ? LEADER : i === 3 ? RIDER : RUNNERS[(i * 5) % RUNNERS.length];
		spots.push(
			go >= 0 && frame >= go ? (
				<Runner key={i} who={who} at={[moved(x), 0, z]} turn={Math.PI / 2} frame={frame} seed={i} />
			) : (
				<Hero3D key={i} who={who} position={[x, 0, z]} turn={Math.PI / 2 + Math.sin(i) * 0.15} face={face as never} still={i % 3 === 0} lite />
			),
		);
	}
	const yz = -42.2;
	return (
		<group>
			{spots}
			{go >= 0 && frame >= go ? <Runner who={VEST} at={[moved(0.4), 0, yz]} turn={Math.PI / 2} frame={frame} /> : <Hero3D who={VEST} position={[0.4, 0, yz]} turn={Math.PI / 2 - 0.2} face="determined" still />}
		</group>
	);
};
export const YOU_START: V3 = [0.4, 0, -42.2];

export const Runners: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const thirty = cue(l0, 'Thirty two');
	const some = cue(l0, 'Some are');
	const never = cue(l0, 'Some have never');
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, some, never]}
			angles={[
				lookFrom([4.5, 1.5, -36], [-1.5, 1.0, -42.5], 46, {dyaw: -10}),
				lookFrom([2.4, 1.3, -40.8], [-0.6, 1.25, -41.4], 36, {ddist: -0.6}),
				lookFrom([1.6, 1.3, -45.5], [-2.8, 1.15, -43.2], 38, {dyaw: 8}),
			]}
			light={LIGHT15.stadium([0, 0, -42])}
			bg={BG15.stadium}
			blur={0}
			far={<Stadium frame={frame} cheer={0.6} />}
			near={<StartLine frame={frame} />}
			overlay={() => (
				<AbsoluteFill>
					<Label text="32 RUNNERS · 7 COUNTRIES" x={960} y={220} size={58} frame={frame} at={thirty} until={some - 4} color={UI.yellow} />
					<Label text="TOP ATHLETES" x={960} y={850} size={56} frame={frame} at={some + 10} until={never - 4} color={UI.cream} />
					<Label text="FIRST MARATHON EVER" x={960} y={850} size={56} frame={frame} at={never + 10} color={UI.orange} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- cuba

export const Cuba: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const lost = cue(l0, 'he lost');
	const hitch = cue(l0, 'hitchhike');
	const clothes = cue(l0, 'everyday clothes');
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, clothes - 6]}
			angles={[lookFrom([1.6, 1.35, -43.6], [-0.75, 1.3, -41.5], 34, {ddist: -0.3}), lookFrom([2.2, 0.7, -39.6], [-0.75, 0.75, -41.6], 40, {dyaw: 6})]}
			light={LIGHT15.stadium([0, 0, -42])}
			bg={BG15.stadium}
			blur={0}
			far={<Stadium frame={frame} cheer={0.4} />}
			near={
				<>
					<Hero3D who={CUBA} position={[-0.75, 0, -41.4]} turn={Math.PI / 2 + 0.5} face={frame < hitch ? 'smug' : 'happy'} talk={frame > lost ? 1 : 0} still />
					<Hero3D who={VEST} position={[-0.2, 0, -42.9]} turn={0.9} face="shocked" still />
				</>
			}
			overlay={() => (
				<>
					<Label text="A MAILMAN FROM CUBA" x={520} y={220} size={54} frame={frame} at={6} until={clothes - 8} color={UI.yellow} />
					<Flashback frame={frame} at={lost} thumb={span(frame, hitch - 4, hitch + 8)} />
					<Label text="TROUSERS CUT OFF SHORT" x={960} y={850} size={58} frame={frame} at={clothes + 10} color={UI.cream} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- africa

export const Africa: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const exhibit = cue(l0, 'exhibit');
	const home = cue(l0, 'Back home');
	const today = cue(l0, 'Today');
	const first = cue(l0, 'the first Black');
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, home - 4, today]}
			angles={[
				lookFrom([3.6, 1.6, -45.6], [-0.6, 1.15, -44.4], 38, {dyaw: -6}),
				lookFrom([-6, 2.2, -46], [-1.2, 1.1, -44.2], 44, {ddist: -1}),
				lookFrom([1.8, 1.25, -46.8], [-0.95, 1.3, -44.4], 32, {ddist: -0.4}),
			]}
			light={LIGHT15.stadium([0, 0, -42])}
			bg={BG15.stadium}
			blur={0}
			far={<Stadium frame={frame} cheer={0.4} />}
			near={
				<>
					<StartLine frame={frame} skip={[4, 5]} />
					<Hero3D who={SA[0]} position={[-0.9, 0, -44.0]} turn={Math.PI / 2 + 0.35} face="determined" still />
					<Hero3D who={SA[1]} position={[-1.0, 0, -45.0]} turn={Math.PI / 2 + 0.2} face="neutral" still />
				</>
			}
			overlay={() => (
				<AbsoluteFill>
					<Label text="TWO RUNNERS FROM SOUTH AFRICA" x={960} y={220} size={54} frame={frame} at={6} until={home - 6} color={UI.cream} />
					<Label text="PART OF A WORLD'S FAIR EXHIBIT" x={960} y={850} size={50} frame={frame} at={exhibit} until={home - 6} color={UI.yellow} />
					<Label text="MESSAGE RUNNERS BACK HOME" x={960} y={850} size={54} frame={frame} at={home + 10} until={today - 6} color={UI.cyan} />
					<Big text="THE FIRST BLACK OLYMPIANS" x={960} y={850} size={80} frame={frame} at={first + 16} color={UI.yellow} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- start

export const Start: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const ninety = cue(l0, 'Ninety');
	const gun = cue(l0, 'The gun');
	const fire = gun + 14;
	const flash = Math.max(0, 1 - Math.abs(frame - fire) / 5);
	const starter: V3 = [3.5, 0, -38.6];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, fire - 2]}
				angles={[lookFrom([6.5, 1.8, -34.5], [1.5, 1.6, -40.5], 42, {ddist: -0.8}), lookFrom([9, 1.0, -43.5], [0, 1.0, -42.4], 44, {ddist: 2})]}
				light={LIGHT15.stadium([0, 0, -42])}
				bg={BG15.stadium}
				blur={0}
				far={<Stadium frame={frame} cheer={frame > fire ? 1 : 0.3} />}
				near={
					<>
						<StartLine frame={frame} go={fire} />
						<Hero3D who={SUITS[2]} boater position={starter} turn={-Math.PI / 2 + 0.6} face="determined" armR={[170, 10]} still />
						{flash > 0 ? <Glow shape={{kind: 'sphere', r: 0.25 + flash * 0.3}} color="#FFF4C0" position={[starter[0] + 0.1, 2.75, starter[2]]} opacity={flash} /> : null}
					</>
				}
				overlay={() => <ClockHeat frame={frame} at={6} fill={span(frame, ninety, ninety + 20)} />}
			/>
			<Sound name="boom" at={fire} volume={0.45} />
			<Sound name="crowd" at={fire + 2} volume={0.3} />
		</>
	);
};
