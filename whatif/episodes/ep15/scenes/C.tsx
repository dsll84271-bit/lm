import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3} from '../../../three/shot3';
import {Glow, T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Warning} from './art';
import {BG15, CUBA, Dust, LEADER, LIGHT15, OldCar, Orchard, RIDER, Runner, RUNNERS, Stadium, SUITS, Well, landH, roadY, type V3} from './kit';
import {Asleep, DUSTY, RoadShot, onRoad, part} from './sets';

// Part C: the peaches, the orchard, fourth place, the well, the leader, what
// his helpers gave him, the car breaking down, and the runner in the car
// crossing the finish line first.

// ---------------------------------------------------------------- peaches

const Peach: React.FC<{at: V3}> = ({at}) => <T shape={{kind: 'sphere', r: 0.12, seg: 16}} color="#F4A050" position={at} outline={0.008} />;

export const Peaches: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const chats = cue(l0, 'He chats');
	const grabs = cue(l0, 'he grabs');
	const forty = cue(l0, 'forty hours');
	const z0 = -1000;
	const cz = z0 + 6 - frame * 0.07;
	const sp: V3 = onRoad(3.0, z0);
	const got = frame >= grabs;
	const run = got ? (frame - grabs) * 0.06 : 0;
	const me: V3 = onRoad(lerp(1.4, 2.1, span(frame, grabs - 30, grabs)), cz - run);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={z0}
			seed={8}
			cuts={[0, grabs - 40]}
			angles={[lookFrom([-2.4, roadY(z0) + 1.8, z0 - 5.5], [2.0, roadY(z0) + 1.1, z0 + 1], 42), lookFrom([-0.6, roadY(z0) + 1.5, z0 - 2.6], [2.6, roadY(z0) + 1.15, z0 + 0.2], 40)]}
			near={
				<>
					<Hero3D who={CUBA} position={me} turn={Math.PI + (got ? 0 : 0.6)} face={got ? 'happy' : 'smug'} walk={frame / 13} run talk={frame > chats && !got ? 1 : 0} look={[0.6, 0]} lite />
					{got ? (
						<>
							<Peach at={[me[0] + 0.2, me[1] + 1.0, me[2] - 0.3]} />
							<Peach at={[me[0] - 0.2, me[1] + 1.0, me[2] - 0.3]} />
						</>
					) : null}
					<Hero3D who={SUITS[1]} boater position={sp} turn={-Math.PI / 2} face={got ? 'shocked' : 'happy'} armR={got ? [60, 20] : [70, 10]} lite />
					{!got ? (
						<>
							<Peach at={[sp[0] - 0.42, sp[1] + 1.02, sp[2] + 0.28]} />
							<Peach at={[sp[0] - 0.42, sp[1] + 1.02, sp[2] + 0.1]} />
						</>
					) : null}
					<Hero3D who={SUITS[0]} boater position={onRoad(3.3, z0 - 1.4)} turn={-Math.PI / 2 - 0.3} face={got ? 'shocked' : 'happy'} still lite />
					<Hero3D who={SUITS[2]} position={onRoad(3.5, z0 + 1.6)} turn={-Math.PI / 2 + 0.3} face="happy" still lite />
				</>
			}
			overlay={() => (
				<>
					<Label text="THE RUNNER FROM CUBA" x={960} y={230} size={54} frame={frame} at={4} until={forty - 6} color={UI.cream} />
					<Label text="NO FOOD FOR ABOUT 40 HOURS" x={960} y={230} size={54} frame={frame} at={forty} color={UI.orange} />
					<Big text="TWO PEACHES. GONE." x={960} y={820} size={78} frame={frame} at={grabs + 20} color={UI.yellow} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- orchard

const ORCH_Z = -1080;
/** The tree he naps under (front row, middle). */
const TREE: V3 = [28, 0, ORCH_Z];

export const OrchardShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const eats = cue(l0, 'eats some');
	const rotten = cue(l0, "They're rotten");
	const cramps = cue(l0, 'cramps');
	const nap = cue(l0, 'takes a nap');
	const middle = cue(l0, 'In the middle');
	const y = landH(TREE[0] + 2.5, TREE[2] + 2.4);
	const spot: V3 = [TREE[0] + 2.5, y, TREE[2] + 2.4];
	const asleep = frame >= nap;
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={ORCH_Z}
			orchard={[18, 0, ORCH_Z]}
			cuts={[0, rotten - 4, nap - 4]}
			angles={[
				lookFrom([spot[0] - 2.4, y + 1.6, spot[2] + 4.6], [spot[0], y + 1.25, spot[2]], 40, {ddist: -0.6}),
				lookFrom([spot[0] - 1.6, y + 1.4, spot[2] + 2.4], [spot[0], y + 1.1, spot[2]], 36),
				lookFrom([spot[0] - 3.4, y + 2.4, spot[2] + 3.4], [spot[0], y + 0.5, spot[2] - 0.6], 40, {ddist: -0.8}),
			]}
			near={
				asleep ? (
					<Asleep frame={frame} at={[spot[0], y + 0.02, spot[2] + 0.2]} who={CUBA} />
				) : (
					<>
						<Hero3D who={CUBA} position={spot} turn={-0.6} face={frame > cramps ? 'sad' : frame > rotten ? 'shocked' : 'happy'} armR={frame < rotten ? [150, 70] : [40, 40]} armL={frame > cramps ? [40, 40] : undefined} lean={frame > cramps ? 26 : 0} still lite />
						{frame < rotten ? <T shape={{kind: 'sphere', r: 0.09, seg: 14}} color="#9A8A3A" position={[spot[0] - 0.3, y + 1.38, spot[2] + 0.25]} outline={0.008} /> : null}
					</>
				)
			}
			overlay={() => (
				<>
					<Label text="AN APPLE ORCHARD" x={960} y={230} size={54} frame={frame} at={eats} until={rotten - 6} color={UI.cream} />
					<Label text="ROTTEN APPLES" x={960} y={230} size={60} frame={frame} at={rotten + 6} until={nap - 6} color={UI.red} />
					<Big text="A NAP. MID-MARATHON." x={960} y={820} size={78} frame={frame} at={middle} color={UI.yellow} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- fourth

export const Fourth: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const keeps = cue(l0, 'keeps running');
	const fourth = cue(l0, 'fourth');
	const y = landH(TREE[0] + 2.5, TREE[2] + 2.4);
	const spot: V3 = [TREE[0] + 2.5, y, TREE[2] + 2.4];
	const up = frame < keeps;
	const t = Math.max(0, frame - keeps);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={ORCH_Z}
			orchard={[18, 0, ORCH_Z]}
			angles={[lookFrom([spot[0] - 3.2, y + 1.7, spot[2] + 4.8], [spot[0] - 1, y + 1.2, spot[2]], 42)]}
			near={
				up ? (
					<Hero3D who={CUBA} position={spot} turn={-0.4} face="happy" armL={[170, 30]} armR={[170, 30]} still lite />
				) : (
					<Hero3D who={CUBA} position={[spot[0] - t * 0.12, y, spot[2] - t * 0.02]} turn={-Math.PI / 2} face="determined" walk={frame / 9} run lite />
				)
			}
			overlay={() => <Big text="STILL FINISHED 4TH" x={960} y={820} size={86} frame={frame} at={fourth} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- well

export const WellShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const pull = cue(l0, 'You pull');
	const splash = cue(l0, 'splash');
	const best = cue(l0, "It's the best");
	const back = cue(l0, "Then it's back");
	const none = cue(l0, 'no more water');
	const wz = -1200;
	const y = roadY(wz);
	const w: V3 = [5.45, y, wz];
	const you: V3 = [4.5, y, wz + 0.9];
	const lift = span(frame, pull, pull + 40);
	const wet = frame >= splash;
	const drops = [];
	if (frame > splash && frame < splash + 40) {
		for (let i = 0; i < 10; i++) {
			const t = (frame - splash) / 40;
			drops.push(<Glow key={i} shape={{kind: 'sphere', r: 0.04}} color="#BFE8FF" position={[you[0] + Math.sin(i * 2.1) * 0.5 * t, you[1] + 1.55 + Math.sin(t * Math.PI) * 0.4 - t * 0.5, you[2] + Math.cos(i * 1.7) * 0.5 * t]} />);
		}
	}
	if (frame >= back) {
		const {f, d} = part(frame, back, dur);
		const zy = wz - 4 - f * 0.1;
		return (
			<RoadShot
				frame={f}
				dur={d}
				lines={lines}
				z={zy}
				angles={[lookFrom([2.4, roadY(zy) + 1.5, zy - 4.5], [0.4, roadY(zy) + 1.1, zy + 1], 44)]}
				near={
					<>
						<Runner who={DUSTY} at={onRoad(0.6, zy)} frame={frame} face="determined" tired={0.3} />
						<Well at={w} bucket={0} />
					</>
				}
				overlay={() => <Label text="NO MORE WATER UNTIL THE FINISH" x={960} y={230} size={54} frame={frame} at={none} color={UI.red} />}
			/>
		);
	}
	return (
		<>
			<RoadShot
				frame={frame}
				dur={back}
				lines={lines}
				z={wz}
				cuts={[0, pull - 4]}
				angles={[lookFrom([1.0, y + 2.0, wz + 7], [4.6, y + 1.1, wz + 0.4], 42, {ddist: -1.5}), lookFrom([5.8, y + 1.6, wz + 3.6], [4.8, y + 1.3, wz + 0.6], 38)]}
				near={
					<>
						<Well at={w} bucket={lift} />
						<Hero3D who={wet ? {...DUSTY, hoodie: '#EEE6D6'} : DUSTY} position={you} turn={Math.PI / 2 - 0.3} face={frame > pull + 40 ? 'happy' : 'sad'} armR={frame > pull ? [150, 50] : undefined} armL={frame > pull + 20 ? [140, 50] : undefined} still lite />
						{drops}
						<Hero3D who={RUNNERS[0]} position={[6.7, y, wz - 1.3]} turn={-Math.PI / 2 + 0.6} face="sad" still lite />
						<Hero3D who={RUNNERS[5]} position={[5.6, y, wz - 1.4]} turn={-0.2} face="happy" armR={[150, 50]} still lite />
					</>
				}
				overlay={() => (
					<>
						<Label text="MILE 12 · THE ONLY WATER" x={960} y={230} size={56} frame={frame} at={6} until={best - 6} color={UI.cyan} />
						<Big text="BEST DRINK EVER" x={960} y={820} size={80} frame={frame} at={best + 10} color={UI.yellow} />
					</>
				)}
			/>
			<Sound name="splash" at={splash} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- the leader

/** The leader staggering along at z, with his helpers' car beside him. `bottle` shows a bottle held out to him. */
const LeaderSet: React.FC<{frame: number; z: number; bottle?: number}> = ({frame, z, bottle = 0}) => {
	const y = roadY(z);
	return (
		<>
			<Hero3D who={LEADER} position={[0.8, y, z]} turn={Math.PI - 0.15} face="sad" walk={frame / 16} lean={20} headUp={-0.25} lite />
			<OldCar at={onRoad(-0.9, z - 0.2)} frame={frame} color="#4A2A2A" spin={0.4}>
				<Hero3D who={SUITS[0]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face="neutral" lite />
				<Hero3D who={SUITS[1]} boater position={[0.35, 1.02, 0.2 + 1.05]} sit turn={Math.PI / 2} face="determined" armR={bottle > 0 ? [100, 30] : [130, 60]} reachR={bottle * 20} lite />
			</OldCar>
			{bottle > 0 ? (
				<group position={[0.0, y + 1.55, z + 1.0]} scale={bottle}>
					<T shape={{kind: 'cyl', r: 0.05, h: 0.18, seg: 12}} color="#5A3A1E" outline={0.006} />
					<T shape={{kind: 'cyl', r: 0.02, h: 0.08, seg: 10}} color="#5A3A1E" position={[0, 0.12, 0]} />
				</group>
			) : null}
			<Dust frame={frame} at={[-0.9, 0, z + 1.4]} len={6} k={0.25} seed={9} />
		</>
	);
};

export const Leader: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const wants = cue(l0, 'He wants');
	const wont = cue(l0, "won't let him");
	const z = -1300 - frame * 0.05;
	const y = roadY(z);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={z}
			seed={9}
			angles={[lookFrom([2.6, y + 1.6, z - 4.6], [0, y + 1.2, z + 0.4], 44, {ddist: -0.8})]}
			near={<LeaderSet frame={frame} z={z} />}
			overlay={() => (
				<>
					<Label text="THE MAN IN THE LEAD" x={960} y={230} size={56} frame={frame} at={6} until={wants - 4} color={UI.cream} />
					<Label text="HE WANTS TO LIE DOWN" x={960} y={230} size={56} frame={frame} at={wants + 4} color={UI.orange} />
					<Big text="“KEEP GOING!”" x={960} y={820} size={80} frame={frame} at={wont + 4} color={UI.yellow} />
				</>
			)}
		/>
	);
};

export const Medicine: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const poison = cue(l0, 'dangerous poison');
	const could = cue(l0, 'It could have');
	const today = cue(l0, 'Today');
	const z = -1320 - frame * 0.05;
	const y = roadY(z);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={z}
			seed={9}
			angles={[lookFrom([3.0, y + 1.6, z - 4.0], [-2.2, y + 1.3, z + 0.6], 44)]}
			near={<LeaderSet frame={frame} z={z} bottle={span(frame, 6, 20)} />}
			overlay={() => (
				<>
					<Warning frame={frame} at={poison} banned={today + 4} />
					<Label text="IT COULD HAVE KILLED HIM" x={960} y={230} size={50} frame={frame} at={could} color={UI.red} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- breakdown

export const Breakdown: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const breaks = cue(l0, 'his car breaks');
	const out = cue(l0, 'So he gets out');
	const z = -1500;
	const stopAt = breaks + 10;
	const cz = z - Math.min(frame, stopAt) * 0.15 + Math.max(0, Math.min(frame, stopAt) - stopAt + 20) * 0.0;
	const stopped = frame >= stopAt;
	const t = Math.max(0, frame - out - 20);
	const y = roadY(cz);
	return (
		<RoadShot
			frame={frame}
			dur={dur}
			lines={lines}
			z={cz}
			seed={10}
			cuts={[0, out - 4]}
			angles={[lookFrom([3.2, y + 2.0, cz - 6], [-0.6, y + 1.2, cz], 42), lookFrom([3.0, y + 1.6, cz - 4.5], [0.2, y + 1.2, cz + 0.6], 42)]}
			near={
				<>
					<OldCar at={onRoad(-0.8, cz)} frame={frame} color="#2A4A3A" spin={stopped ? 0 : 1} steam={stopped ? span(frame, stopAt, stopAt + 20) : 0} bounce={stopped ? 0 : 1}>
						<Hero3D who={SUITS[1]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face={stopped ? 'shocked' : 'neutral'} lite />
						{frame < out ? <Hero3D who={RIDER} position={[0.3, 1.02, 1.25]} sit turn={Math.PI} face={stopped ? 'shocked' : 'happy'} lite /> : null}
					</OldCar>
					{frame >= out ? <Hero3D who={RIDER} position={onRoad(0.9, cz + 0.6 - t * 0.1)} turn={Math.PI} face="smug" walk={t > 0 ? frame / 11 : undefined} run={t > 0} lite /> : null}
					{!stopped ? <Dust frame={frame} at={[-0.8, 0, cz + 1.6]} len={14} k={0.7} seed={11} /> : null}
				</>
			}
			overlay={() => (
				<>
					<Label text="MILE 19" x={960} y={230} size={60} frame={frame} at={6} color={UI.yellow} />
					<Big text="CAR BROKE DOWN" x={960} y={820} size={78} frame={frame} at={stopAt + 6} until={out - 4} color={UI.orange} />
					<Big text="...SO HE RUNS AGAIN" x={960} y={820} size={78} frame={frame} at={out + 20} color={UI.yellow} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- finish

/** A 1904 photographer with a box camera on a tripod; `flash` 0..1. */
export const Photographer: React.FC<{at: V3; turn: number; flash?: number}> = ({at, turn, flash = 0}) => (
	<group position={at} rotation={[0, turn, 0]}>
		<Hero3D who={SUITS[2]} boater position={[0, 0, -0.55]} turn={0} face="happy" armR={[100, 20]} armL={[100, 20]} still lite />
		{[-0.25, 0.25].map((x) => (
			<T key={x} shape={{kind: 'cyl', r: 0.02, h: 1.3}} color="#5A3A1E" position={[x, 0.62, 0.05]} rotation={[0.15, 0, x]} />
		))}
		<T shape={{kind: 'box', w: 0.36, h: 0.32, d: 0.4}} color="#3A2A1E" position={[0, 1.38, 0.05]} outline={0.01} />
		<T shape={{kind: 'cyl', r: 0.08, h: 0.12, seg: 14}} color="#1A1A1E" position={[0, 1.38, 0.3]} rotation={[Math.PI / 2, 0, 0]} />
		{flash > 0 ? <Glow shape={{kind: 'sphere', r: 0.3 + flash * 0.4}} color="#FFFFFF" position={[0.2, 1.75, 0.1]} opacity={flash} /> : null}
	</group>
);

export const Finish: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const crosses = cue(l0, 'crosses the finish');
	const photo = cue(l0, 'photographed');
	const gold = cue(l0, 'gold medal');
	const x = -16 + frame * 0.07;
	const flash = Math.max(0, 1 - Math.abs(frame - photo - 6) / 6);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, photo - 4]}
				angles={[lookFrom([x + 7, 1.7, -39.2], [x, 1.2, -42.4], 44), lookFrom([4.6, 1.5, -38], [1.6, 1.3, -42.2], 42)]}
				light={LIGHT15.stadium([0, 0, -42])}
				bg={BG15.stadium}
				blur={0}
				far={<Stadium frame={frame} cheer={1} />}
				near={
					<>
						<Hero3D who={RIDER} position={[Math.min(x, 1.6), 0, -42.4]} turn={x < 1.6 ? Math.PI / 2 : -0.2} face="happy" walk={x < 1.6 ? frame / 11 : undefined} run={x < 1.6} armR={x >= 1.6 ? [170, 30] : undefined} armL={x >= 1.6 ? [170, 30] : undefined} lite />
						<Photographer at={[4.0, 0, -45.8]} turn={-0.61} flash={flash} />
						<Hero3D who={SUITS[0]} boater position={[1.0, 0, -45.4]} turn={0} face="happy" armR={[160, 30]} still lite />
					</>
				}
				overlay={() => (
					<>
						<Label text="FIRST ACROSS THE LINE" x={960} y={230} size={56} frame={frame} at={crosses} until={photo - 6} color={UI.yellow} />
						<Label text="PHOTOGRAPHED WITH THE PRESIDENT'S DAUGHTER" x={960} y={230} size={46} frame={frame} at={photo + 6} color={UI.cream} />
						<Big text="ABOUT TO GET THE GOLD" x={960} y={820} size={78} frame={frame} at={gold} color={UI.yellow} />
						{flash > 0 ? <AbsoluteFill style={{background: '#FFFFFF', opacity: flash * 0.5}} /> : null}
					</>
				)}
			/>
			<Sound name="crowd" at={crosses} volume={0.4} />
			<Sound name="shutter" at={photo + 6} volume={0.4} />
		</>
	);
};
