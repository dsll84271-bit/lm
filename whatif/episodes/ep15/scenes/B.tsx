import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {CourseMap, LapCounter, Studio, WhyPanel} from './art';
import {BG15, Dust, LIGHT15, OldCar, RIDER, Runner, RUNNERS, SA, Stadium, SUITS, VEST, landH, roadY, trackAt} from './kit';
import {DogChase, DUSTY, Pack, RoadShot, RoadThermo, onRoad, part} from './sets';

// Part B: the laps, the dust, the heat, the water, why, the car, the choice,
// the runner hurt by the dust, and the dog.

// ---------------------------------------------------------------- laps

export const Laps: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const amazing = cue(l0, 'It feels amazing');
	const out = cue(l0, 'Then, out');
	if (frame < out) {
		const prog = span(frame, 0, out - 6, (x) => x) * 5;
		const pack = Array.from({length: 24}, (_, i) => {
			const t = trackAt(prog + 0.02 - i * 0.0026 - (i % 3) * 0.0008, (i % 4) * 0.9 - 1.2);
			return <Runner key={i} who={RUNNERS[i % RUNNERS.length]} at={t.p} turn={t.turn} frame={frame} seed={i} />;
		});
		const me = trackAt(prog + 0.02 - 6 * 0.0026, 0.3);
		return (
			<>
				<Shot3
					frame={frame}
					dur={out}
					lines={lines}
					cuts={[0, amazing]}
					angles={[
						lookFrom([me.p[0] * 0.45, 13, me.p[2] * 0.45 + (me.p[2] > 0 ? -6 : 6)], [me.p[0], 1, me.p[2]], 44),
						lookFrom([me.p[0] + Math.sin(me.turn) * 8 + Math.cos(me.turn) * 2.6, 2.3, me.p[2] + Math.cos(me.turn) * 8 - Math.sin(me.turn) * 2.6], [me.p[0], 1.1, me.p[2]], 42),
					]}
					light={LIGHT15.stadium([0, 0, 0])}
					bg={BG15.stadium}
					blur={0}
					far={<Stadium frame={frame} cheer={1} />}
					near={
						<>
							{pack}
							<Runner who={VEST} at={me.p} turn={me.turn} frame={frame} face="happy" />
						</>
					}
					overlay={() => <LapCounter frame={frame} at={8} laps={prog} />}
				/>
				<Sound name="crowd" at={4} volume={0.3} />
			</>
		);
	}
	const {f, d} = part(frame, out, dur);
	return (
		<Shot3
			frame={f}
			dur={d}
			lines={lines}
			cuts={[0]}
			angles={[lookFrom([107, 2.2, -7.5], [90, 1.3, 0.5], 48, {dyaw: 6})]}
			light={LIGHT15.stadium([100, 0, 0])}
			bg={BG15.stadium}
			blur={0}
			far={
				<>
					<Stadium frame={frame} cheer={1} />
					<T shape={{kind: 'box', w: 160, h: 0.05, d: 5}} color="#C8A878" position={[180, 0.01, 0]} />
				</>
			}
			near={
				<>
					{Array.from({length: 16}, (_, i) => (
						<Runner key={i} who={RUNNERS[i % RUNNERS.length]} at={[84 + f * 0.12 - i * 1.4, 0, (i % 3) * 1.1 - 1.1]} turn={Math.PI / 2} frame={frame} seed={i} />
					))}
					<Runner who={VEST} at={[84 + f * 0.12 - 6.5, 0, 0.3]} turn={Math.PI / 2} frame={frame} face="determined" />
				</>
			}
			overlay={() => <Label text="OUT ONTO THE COUNTRY ROADS" x={960} y={230} size={56} frame={f} at={8} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- dust

/** Two cars of officials ahead of the runners, throwing dust back over them. */
const DustCars: React.FC<{frame: number; z: number; k?: number}> = ({frame, z, k = 1}) => (
	<>
		{[
			[-0.9, z - 9, '#2A4A3A'],
			[0.8, z - 20, '#4A2A2A'],
		].map(([x, cz, c], i) => (
			<group key={i}>
				<OldCar at={onRoad(x as number, cz as number)} frame={frame} color={c as string}>
					<Hero3D who={SUITS[i]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face="neutral" lite />
					<Hero3D who={SUITS[(i + 1) % 3]} boater position={[0.35, 1.02, 1.25]} sit turn={Math.PI} face="neutral" lite />
				</OldCar>
				<Dust frame={frame} at={[x as number, 0, (cz as number) + 1.6]} len={12} k={k * 0.8} seed={10 + i} width={2.6} />
			</group>
		))}
	</>
);

export const DustShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const cars = cue(l0, 'riding in cars');
	const eyes = cue(l0, 'Your eyes');
	const zy = -300 - frame * 0.1;
	const y = roadY(zy);
	return (
		<>
			<RoadShot
				frame={frame}
				dur={dur}
				lines={lines}
				z={zy}
				cuts={[0, eyes - 4]}
				light={LIGHT15.dust([0, y, zy], 70)}
				bg={BG15.dust}
				angles={[lookFrom([2.8, y + 3.0, zy + 6], [0, y + 1.0, zy - 9], 46), lookFrom([1.4, y + 1.4, zy - 3.0], [0.4, y + 1.15, zy], 38)]}
				near={
					<>
						<DustCars frame={frame} z={zy} />
						<Runner who={DUSTY} at={[0.4, y, zy]} frame={frame} tired={0.5} face="sad" />
						<Pack frame={frame} z={zy + 9} n={3} spread={3} tired={0.6} />
					</>
				}
				overlay={() => (
					<>
						<Label text="CARS FULL OF OFFICIALS" x={960} y={230} size={56} frame={frame} at={cars} until={eyes - 6} color={UI.cream} />
						<Big text="EYES STINGING" x={960} y={820} size={72} frame={frame} at={eyes + 6} color={UI.yellow} />
					</>
				)}
			/>
			<Sound name="crunch" at={eyes + 30} volume={0.2} />
		</>
	);
};

// ---------------------------------------------------------------- heat

export const Heat: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const steep = cue(l0, 'steep');
	const shade = cue(l0, 'no shade');
	const shirt = cue(l0, 'Your shirt');
	const hill = cue(l0, 'every hill');
	const zy = -420 - frame * 0.09;
	const y = roadY(zy);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={zy}
			seed={3}
			cuts={[0, shirt - 4, hill - 4]}
			angles={[
				lookFrom([-2.4, y + 1.0, zy - 5.5], [0.2, y + 1.6, zy + 1], 44, {ddist: -0.6}),
				lookFrom([1.6, y + 1.4, zy - 2.6], [0.4, y + 1.2, zy], 36),
				lookFrom([0.8, y + 1.5, zy + 6], [0, roadY(zy - 40) + 1, zy - 40], 46),
			]}
			near={
				<>
					<Runner who={DUSTY} at={[0.4, y, zy]} frame={frame} tired={0.8} face="sad" speed={0.85} />
					<RoadThermo at={onRoad(3.4, Math.floor(zy / 30) * 30)} />
					<RoadThermo at={onRoad(-3.4, Math.floor(zy / 30) * 30 - 30)} />
				</>
			}
			overlay={() => (
				<>
					<Label text="90°F" x={1560} y={230} size={64} frame={frame} at={6} color={UI.red} />
					<Label text="STEEP, ROCKY HILLS" x={960} y={820} size={56} frame={frame} at={steep} until={shade + 40} color={UI.cream} />
					<Label text="ALMOST NO SHADE" x={960} y={820} size={56} frame={frame} at={shade + 46} until={shirt - 6} color={UI.yellow} />
					<Big text="SO THIRSTY" x={960} y={820} size={78} frame={frame} at={shirt + 40} until={hill - 6} color={UI.cyan} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- water

export const Water: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const one = cue(l0, 'just one well');
	const that = cue(l0, "That's it");
	return (
		<AbsoluteFill>
			<CourseMap frame={frame} draw={1} laps={5} well={span(frame, one, one + 10)} you={0.15} />
			<Label text="WHERE'S THE WATER?" x={960} y={230} size={58} frame={frame} at={4} until={one - 4} color={UI.cream} />
			<Label text="ONE WELL · MILE 12" x={960} y={230} size={62} frame={frame} at={one + 6} color={UI.cyan} />
			<Big text="THAT'S IT." x={960} y={840} size={86} frame={frame} at={that} color={UI.yellow} />
			<Sound name="pop" at={one + 4} volume={0.3} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- why

export const Why: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const called = cue(l0, 'He called it');
	const imagine = cue(l0, 'Imagine');
	const today = cue(l0, 'Today');
	return (
		<Studio>
			<WhyPanel frame={frame} at={4} quote={called + 4} />
			<Label text="TO STUDY WHAT HAPPENS WHEN PEOPLE DON'T DRINK" x={960} y={215} size={46} frame={frame} at={20} until={imagine - 6} color={UI.cream} />
			<Label text="25 MILES · 90°F · ONE DRINK" x={960} y={215} size={56} frame={frame} at={imagine + 6} until={today - 6} color={UI.red} />
			<Label text="TODAY: WATER EVERY FEW MILES" x={960} y={215} size={56} frame={frame} at={today + 6} color={UI.green} />
		</Studio>
	);
};

// ---------------------------------------------------------------- car

export const Car: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const climbs = cue(l0, 'He climbs');
	const passes = cue(l0, 'As he passes');
	const zy = -620 - frame * 0.1;
	const y = roadY(zy);
	const stopZ = zy - 10;
	if (frame < climbs) {
		// he stops ahead of you and waves a car down; the car comes up from behind and stops by him
		const rz = stopZ - Math.max(0, 30 - frame) * 0.1;
		const cz = Math.max(stopZ - 1.2, zy + 14 - frame * 0.22);
		return (
			<RoadShot
				frame={frame}
				dur={climbs}
				lines={lines}
				z={zy}
				seed={4}
				angles={[lookFrom([2.8, y + 2.0, zy + 5], [0, roadY(stopZ) + 1.1, stopZ], 40)]}
				near={
					<>
						<Runner who={DUSTY} at={[0.5, y, zy]} frame={frame} tired={0.6} face="shocked" />
						{frame < 30 ? <Runner who={RIDER} at={onRoad(1.4, rz)} frame={frame} tired={0.4} /> : <Hero3D who={RIDER} position={onRoad(1.6, stopZ)} turn={-Math.PI / 2 - 0.4} face="smug" armR={[170 + Math.sin(frame * 0.4) * 15, 20]} lite />}
						<OldCar at={onRoad(-0.6, cz)} frame={frame} color="#2A4A3A" spin={cz > stopZ - 1.1 ? 1 : 0}>
							<Hero3D who={SUITS[1]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face="neutral" lite />
						</OldCar>
						<Dust frame={frame} at={[-0.6, 0, cz + 1.6]} len={18} k={cz > stopZ - 1.1 ? 0.8 : 0.3} seed={5} />
					</>
				}
				overlay={() => <Label text="MILE 9" x={960} y={230} size={60} frame={frame} at={6} color={UI.yellow} />}
			/>
		);
	}
	const {f, d} = part(frame, climbs, dur);
	const cz = stopZ - 1.2 - Math.max(0, f - 14) * Math.min(0.3, Math.max(0, f - 14) * 0.006);
	const waveCam = frame >= passes;
	return (
		<RoadShot
			frame={f}
			dur={d}
			lines={lines}
			z={zy}
			seed={4}
			angles={[waveCam ? lookFrom([-3.4, roadY(cz) + 2.0, cz + 2.2], [-0.4, roadY(cz) + 1.5, cz + 1.1], 40) : lookFrom([2.8, y + 2.0, zy + 5], [0, roadY(stopZ) + 1.1, stopZ - 4], 42)]}
			near={
				<>
					<Runner who={DUSTY} at={[0.5, y, zy]} frame={frame} tired={0.6} face="sad" />
					<OldCar at={onRoad(-0.6, cz)} frame={frame} color="#2A4A3A" spin={f > 14 ? 1 : 0}>
						<Hero3D who={SUITS[1]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face="neutral" lite />
						<Hero3D who={RIDER} position={[0.3, 1.02, 1.25]} sit turn={waveCam ? -Math.PI / 2 + 0.3 : Math.PI} face="happy" armR={waveCam ? [150 + Math.sin(frame * 0.5) * 18, 30] : undefined} lite />
					</OldCar>
					<Dust frame={frame} at={[-0.6, 0, cz + 1.6]} len={9} k={f > 14 ? 0.8 : 0.2} seed={5} />
				</>
			}
			overlay={() => <Big text="HE'S RIDING IN A CAR" x={960} y={820} size={74} frame={f} at={10} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- choice

export const ChoiceShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const slows = cue(l0, 'A car slows');
	const would = cue(l0, 'Would you');
	const keep = cue(l0, 'You keep running');
	const zy = -700 - frame * 0.09;
	const y = roadY(zy);
	const cz = zy + lerp(12, -0.6, span(frame, slows - 30, slows + 30));
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={zy}
			seed={5}
			angles={[lookFrom([3.0, y + 1.6, zy - 4.8], [-0.2, y + 1.2, zy + 0.6], 46, {ddist: -0.5})]}
			near={
				<>
					<Runner who={DUSTY} at={[0.9, y, zy]} frame={frame} tired={0.7} face={frame > keep ? 'determined' : 'sad'} />
					<OldCar at={onRoad(-1.0, cz)} frame={frame} color="#3A2A4A">
						<Hero3D who={SUITS[2]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI / 2 + 0.6} face="happy" armR={frame > slows ? [140 + Math.sin(frame * 0.3) * 20, 40] : undefined} lite />
					</OldCar>
					<Dust frame={frame} at={[-1.0, 0, cz + 1.6]} len={14} k={0.4} seed={6} />
				</>
			}
			overlay={() => <Choice frame={frame} at={would} a="HOP IN A CAR" b="KEEP RUNNING" pick="b" pickAt={keep} y={760} />}
		/>
	);
};

// ---------------------------------------------------------------- garcia

export const Garcia: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const one = cue(l0, 'One runner');
	const found = cue(l0, "He's found");
	const luckily = cue(l0, 'Luckily');
	const zy = -800;
	const y = roadY(zy);
	const sitZ = zy - 4;
	const help = span(frame, found - 10, found + 40);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={zy}
			seed={6}
			light={LIGHT15.dust([0, y, zy], 90)}
			bg={BG15.dust}
			cuts={[0, found - 6]}
			angles={[lookFrom([4.6, y + 1.8, sitZ + 5], [2.4, roadY(sitZ) + 0.7, sitZ], 40, {ddist: -0.8}), lookFrom([0.3, roadY(sitZ) + 1.3, sitZ + 1.6], [2.6, roadY(sitZ) + 0.75, sitZ - 0.1], 40)]}
			near={
				<>
					<group position={onRoad(2.6, sitZ)}>
						<T shape={{kind: 'box', w: 0.9, h: 0.45, d: 0.7, round: 0.15}} color="#9A9080" position={[0, 0.22, 0]} outline={0.015} />
						<Hero3D who={RUNNERS[2]} position={[0, 0.02, 0.05]} sit turn={-Math.PI / 2 + 0.3} face="sad" lean={20} headUp={-0.3} still lite />
					</group>
					<Hero3D who={SUITS[0]} boater position={onRoad(lerp(-1.5, 3.3, help), sitZ + lerp(-6, 0.9, help))} turn={help < 1 ? 0.2 + Math.PI * 0.85 : Math.PI + 0.5} face="scared" walk={help < 1 ? frame / 8 : undefined} run={help < 1} lite />
					<Hero3D who={SUITS[1]} boater position={onRoad(lerp(-0.8, 2.2, help), sitZ + lerp(-7, -1.2, help))} turn={help < 1 ? Math.PI * 0.85 : 0.4} face="scared" walk={help < 1 ? frame / 8 + 0.4 : undefined} run={help < 1} lite />
					<OldCar at={onRoad(-1.0, sitZ - 9)} frame={0} color="#2A4A3A" spin={0} />
					<Dust frame={frame} at={[-0.5, 0, sitZ - 10]} len={30} k={0.6} seed={8} />
				</>
			}
			overlay={() => (
				<>
					<Label text="THE DUST MADE HIM VERY ILL" x={960} y={230} size={54} frame={frame} at={one + 20} until={luckily - 6} color={UI.cream} />
					<Big text="HE RECOVERED" x={960} y={820} size={78} frame={frame} at={luckily + 20} color={UI.green} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- dog

export const DogShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const dog = cue(l0, 'A dog');
	const mile = cue(l0, 'He has to');
	const ninth = cue(l0, 'still finishes ninth');
	const z = -900;
	const t = Math.max(0, frame - dog + 10);
	const rx = 6 + t * 0.11;
	const rz = z - t * 0.035;
	return (
		<>
			<RoadShot
				frame={frame}
				dur={dur}
				lines={lines}
				z={z}
				seed={7}
				cuts={[0, dog - 4, mile]}
				angles={[
					lookFrom([-2.5, roadY(z) + 1.4, z + 3], [3, roadY(z) + 1.0, z - 1], 46),
					lookFrom([rx - 4.2, landH(rx, rz) + 2.0, rz + 5], [rx - 1.2, landH(rx, rz) + 0.8, rz], 42),
					lookFrom([rx - 9, landH(rx, rz) + 4.5, rz + 10], [rx - 1, landH(rx, rz) + 0.8, rz], 44),
				]}
				near={
					<>
						{frame < dog - 4 ? (
							<Runner who={SA[0]} at={onRoad(1.2, z - 2 - frame * 0.05)} frame={frame} turn={Math.PI - 0.2} face="neutral" />
						) : (
							<DogChase frame={frame} z0={z} t={t} who={SA[0]} />
						)}
						<Pack frame={frame} z={z + 2 - frame * 0.06} n={3} spread={6} />
						<Runner who={DUSTY} at={onRoad(-0.6, z + 4 - frame * 0.06)} frame={frame} tired={0.6} face={frame > dog ? 'shocked' : 'sad'} />
					</>
				}
				overlay={() => (
					<>
						<Label text="CHASED ABOUT A MILE OFF COURSE" x={960} y={230} size={54} frame={frame} at={mile + 10} color={UI.cream} />
						<Big text="STILL FINISHED 9TH" x={960} y={820} size={80} frame={frame} at={ninth + 10} color={UI.yellow} />
					</>
				)}
			/>
			<Sound name="squeak" at={dog} volume={0.25} />
		</>
	);
};
