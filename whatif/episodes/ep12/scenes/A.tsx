import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, Finish, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Shot3, type Angle3} from '../../../three/shot3';
import {lookFrom} from '../../ep08/scenes/kit';
import {CutFlash} from '../../ep10/scenes/kit';
import {DomeSection} from './art';
import {Barge3D, BG12, Blackout, CanalFall, CREW, Cypress, flicker, Gush, Island3D, ISLAND, Lake3D, LIGHT12, Loader3D, MineHud, P, Rig3D, Rubble, SaltMine, shoreTrees, Skiff3D, Tug3D, You, type V3} from './kit';

// Part A: the cold open in the salt mine, the stakes, the roadmap, the salt
// dome, the mine, the lake, and the oil rig.

/** A full-frame 2D picture with the house bars. */
export const Flat: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#0E0C14'}) => (
	<AbsoluteFill style={{background: bg}}>
		{children}
		<Finish />
	</AbsoluteFill>
);

/** The mine level: pillars, rubble, and an optional gush of lake water. */
export const MineSet: React.FC<{frame: number; gush?: number; pool?: number; gushAt?: V3; x0?: number; x1?: number; seed?: number}> = ({frame, gush = 0, pool = 0, gushAt = [P - 4, 0, -7.9], x0 = -80, x1 = 140, seed = 1}) => (
	<group>
		<SaltMine x0={x0} x1={x1} seed={seed} />
		<Rubble x0={x0} x1={x1} seed={seed} />
		{gush > 0 ? <Gush at={gushAt} frame={frame} amount={gush} pool={pool} w={11} /> : null}
	</group>
);

/** The barges and tug moored round the rig. */
export const BARGES: Array<{p: V3; yaw: number; c: string}> = [
	{p: [14, 0.2, 4], yaw: 0.2, c: '#8A3A2A'},
	{p: [13, 0.2, -6], yaw: -0.3, c: '#6A4A3A'},
	{p: [-12, 0.2, 8], yaw: 0.9, c: '#8A3A2A'},
	{p: [-14, 0.2, -5], yaw: -0.8, c: '#5A5A6A'},
	{p: [2, 0.2, 14], yaw: 1.6, c: '#7A4A2A'},
	{p: [-2, 0.2, -15], yaw: 1.4, c: '#8A3A2A'},
	{p: [24, 0.2, -1], yaw: 0.1, c: '#5A5A6A'},
	{p: [22, 0.2, 12], yaw: 0.6, c: '#8A3A2A'},
	{p: [-23, 0.2, 2], yaw: -0.2, c: '#6A4A3A'},
	{p: [10, 0.2, -18], yaw: -0.9, c: '#7A4A2A'},
	{p: [-8, 0.2, 20], yaw: 1.1, c: '#5A5A6A'},
];

/** Barge `i` dragged round and into the whirlpool: `t` 0 = moored, 1 = gone. */
export const bargeAt = (i: number, t: number): {p: V3; yaw: number; roll: number} => {
	const b = BARGES[i];
	const r0 = Math.hypot(b.p[0], b.p[2]);
	const a0 = Math.atan2(b.p[2], b.p[0]);
	const e = Math.min(1, Math.max(0, t));
	const r = r0 * (1 - e * 0.95);
	const a = a0 + e * 2.4;
	const y = b.p[1] - Math.max(0, e - 0.55) * 30;
	return {p: [Math.cos(a) * r, y, Math.sin(a) * r], yaw: b.yaw - e * 2.4, roll: Math.max(0, e - 0.4) * 1.2};
};

export const Barges: React.FC<{t?: (i: number) => number; skip?: number[]}> = ({t = () => 0, skip = []}) => (
	<group>
		{BARGES.map((b, i) => {
			if (skip.includes(i)) {
				return null;
			}
			const s = bargeAt(i, t(i));
			return s.p[1] > -12 ? <Barge3D key={i} at={s.p} yaw={s.yaw} roll={s.roll} color={b.c} /> : null;
		})}
	</group>
);

/** The whole surface: the lake, the island, the trees round the shore. */
export const Surface: React.FC<{frame: number; level?: number; whirl?: number; crater?: number; salty?: number; canal?: number; trees?: boolean}> = ({frame, level, whirl, crater, salty, canal, trees = true}) => (
	<group>
		<Lake3D frame={frame} level={level} whirl={whirl} crater={crater} salty={salty} canal={canal} />
		<Island3D />
		{trees ? <Cypress spots={shoreTrees(3)} /> : null}
	</group>
);

/** The rig crew on the platform (generic workers). */
export const RigCrew: React.FC<{frame: number; scared?: boolean; n?: number}> = ({frame, scared = false, n = 4}) => (
	<group>
		{CREW.slice(0, n).map((c, i) => (
			<Hero3D key={i} who={c.who} hardHat={c.hat} position={[-3 + i * 2.1, 3.4, 2.6 - (i % 2) * 1.5]} turn={i % 2 ? 2.4 : -0.6} height={0.95} face={scared ? 'scared' : 'neutral'} walk={scared ? frame / 9 + i : undefined} run={scared} lite />
		))}
	</group>
);

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const flick = cue(l0, 'flickered');
	const signal = cue(l0, "That's");
	const lake = cue(l0, 'Because');
	const dark = flicker(frame, flick, 3, 12);
	const angles: Angle3[] = [lookFrom([-3.6, 1.2, 4.4], [3.2, 3.1, -2.5], 58, {ddist: -0.6}), lookFrom([6, 1.6, 5], [P - 4, 4.5, -8], 46, {ddist: -3})];
	const lamp: V3 = [0.1, 1.9, 0.35];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, lake - 2]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0])}
				bg={BG12.mine}
				blur={0}
				far={<MineSet frame={frame} gush={frame >= lake - 2 ? 1 : 0.6} pool={0.3 + span(frame, lake, dur) * 0.5} />}
				near={<You position={[0, 0, 0]} turn={frame < lake ? -0.7 : 1.2} face={frame > flick ? 'scared' : 'neutral'} headUp={frame > flick && frame < lake ? 22 : 0} look={frame > flick ? [0.2, 0.5] : [0, 0]} />}
				overlay={(cam) => (
					<AbsoluteFill>
						<Blackout k={dark} cam={cam} lamps={[lamp]} />
						<MineHud frame={frame} clock="8:10 AM" depth={1500} warn={frame > flick} />
						<Big text="1,500 FT UNDERGROUND" x={860} y={260} size={92} frame={frame} at={6} until={flick - 4} color={UI.cream} />
						<Big text="GET OUT. NOW." x={860} y={260} size={110} frame={frame} at={signal + 2} until={lake - 4} color={UI.red} />
						<Big text="THE LAKE IS POURING IN" x={860} y={260} size={92} frame={frame} at={lake + 10} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			{[0, 1, 2].map((i) => (
				<Sound key={i} name="tick" at={flick + i * 24} volume={0.5} />
			))}
			<Sound name="rain" at={lake - 2} volume={0.45} />
			<Sound name="whoosh" at={lake - 2} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- stakes

export const Stakes: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const about = cue(l0, 'About fifty');
	const lift = cue(l0, "There's only");
	const three = cue(l0, 'And in about');
	return (
		<>
			<Flat bg="#1E2A5A">
				<DomeSection frame={frame} levels={1} lake={1} you={span(frame, about, about + 10)} flood={span(frame, three + 20, three + 90) * 0.6} />
				<Big text="LOUISIANA · 1980" x={960} y={215} size={84} frame={frame} at={4} until={about - 4} color={UI.cream} />
				<Label text="ABOUT 50 PEOPLE UNDERGROUND" x={960} y={215} size={52} frame={frame} at={about + 4} until={lift - 4} color={UI.yellow} />
				<Label text="ONLY 1 LIFT TO THE SURFACE" x={960} y={215} size={52} frame={frame} at={lift + 4} until={three - 4} color={UI.yellow} />
				<Label text="ABOUT 3 BILLION GALLONS · ABOUT 3 HOURS" x={960} y={215} size={52} frame={frame} at={three + 8} color={UI.red} />
			</Flat>
			<Sound name="pop" at={about + 4} volume={0.3} />
			<Sound name="pop" at={lift + 4} volume={0.3} />
			<Sound name="boom" at={three + 8} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- roadmap

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const barges = cue(l0, 'eleven');
	const river = cue(l0, 'and a river');
	const seg = frame < barges - 3 ? 0 : frame < river - 3 ? 1 : 2;
	const flashes = [barges - 3, river - 3];
	let body: React.ReactNode;
	if (seg === 0) {
		const t = span(frame, 0, barges - 3);
		body = (
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([30, 10, 34], [0, 6, 0], 40, {ddist: -6})]}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame + 300} whirl={0.7} level={-0.4} />}
				near={<Rig3D at={[0, -1.5, 0]} tilt={0.25 + t * 0.5} sink={t * 10} />}
				overlay={() => <Big text="AN OIL RIG, SWALLOWED" x={960} y={850} size={88} frame={frame} at={4} color={UI.yellow} />}
			/>
		);
	} else if (seg === 1) {
		const t = span(frame, barges - 3, river - 3, (x) => x);
		body = (
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([20, 22, 40], [0, 0, 0], 44)]}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={frame + 300} whirl={0.9} level={-0.6} />}
				near={<Barges t={(i) => t * 1.6 - i * 0.05} />}
				overlay={() => <Big text="11 BARGES VANISH" x={960} y={850} size={88} frame={frame} at={barges} color={UI.yellow} />}
			/>
		);
	} else {
		body = (
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([-58, 5, 34], [0, 17, 0], 48, {ddist: -6})]}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<CanalFall frame={frame} H={30} />}
				near={null}
				overlay={() => <Big text="A RIVER RUNS BACKWARDS" x={960} y={850} size={88} frame={frame} at={river} color={UI.yellow} />}
			/>
		);
	}
	return (
		<>
			{body}
			<CutFlash frame={frame} at={flashes} />
			<Sound name="whoosh" at={barges - 3} volume={0.3} />
			<Sound name="whoosh" at={river - 3} volume={0.3} />
			<Sound name="rain" at={river - 3} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- dome

export const Dome: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const deep = cue(l0, 'Deep under');
	const salt = cue(l0, 'Salt is lighter');
	const squeeze = cue(l0, 'So it squeezes');
	const called = cue(l0, "That's called");
	const hill = cue(l0, 'And where');
	const island = cue(l0, 'This one');
	const rise = span(frame, squeeze - 10, called + 10, (x) => x) * 0.85 + span(frame, hill, island + 20) * 0.15;
	return (
		<>
			<Flat bg="#1E2A5A">
				<DomeSection frame={frame} rise={Math.max(0.0, rise)} hill={span(frame, hill, island + 20)} />
				<Big text="HOW IS THERE A SALT MINE UNDER A LAKE?" x={960} y={215} size={60} frame={frame} at={4} until={deep - 4} color={UI.cream} />
				<Label text="AN ANCIENT LAYER OF SALT, LEFT BY OLD SEAS" x={960} y={215} size={46} frame={frame} at={deep + 6} until={salt - 4} color={UI.cream} />
				<Label text="SALT IS LIGHTER THAN ROCK, AND CAN SLOWLY FLOW" x={960} y={215} size={46} frame={frame} at={salt + 4} until={called - 4} color={UI.cream} />
				<Big text="A SALT DOME" x={960} y={215} size={88} frame={frame} at={called + 4} until={island - 4} color={UI.yellow} />
				<Label text="MORE THAN A MILE WIDE" x={960} y={860} size={46} frame={frame} at={called + 20} until={island - 4} color={UI.cyan} />
				<Big text="JEFFERSON ISLAND" x={960} y={215} size={84} frame={frame} at={island + 4} color={UI.yellow} />
			</Flat>
			<Sound name="swish" at={deep} volume={0.25} />
			<Sound name="whoosh" at={squeeze} volume={0.3} />
			<Sound name="pop" at={called + 4} volume={0.3} />
			<Sound name="pop" at={island + 4} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- mine

export const Mine: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const huge = cue(l0, 'The rooms are huge');
	const pillars = cue(l0, 'Giant blocks');
	const levels = cue(l0, 'The mine has levels');
	const deepest = cue(l0, 'And you work');
	if (frame >= levels - 3 && frame < deepest - 3) {
		return (
			<>
				<Flat bg="#1E2A5A">
					<DomeSection frame={frame} levels={span(frame, levels, levels + 50, (x) => x)} lake={0} />
					<Label text="LEVELS AT 800, 1,000, 1,300 AND 1,500 FT" x={960} y={215} size={48} frame={frame} at={levels + 6} color={UI.yellow} />
				</Flat>
				<Sound name="swish" at={levels - 3} volume={0.25} />
			</>
		);
	}
	const x = frame * 0.03;
	const angles: Angle3[] = [lookFrom([-10, 2.2, 7], [10, 6, -3], 56, {ddist: -2}), lookFrom([-8, 1.0, 2], [16, 9, -8], 60), lookFrom([-6, 2.4, 6], [0.4, 1.4, 0], 40, {ddist: -1.5})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, pillars - 3, deepest - 3]}
				angles={angles}
				light={LIGHT12.mine([0, 0, 0])}
				bg={BG12.mine}
				blur={0}
				far={<MineSet frame={frame} />}
				near={
					<group>
						<Loader3D at={[9, 0, -2.5]} yaw={Math.PI} frame={frame} on={1} />
						<You position={[x, 0, 1.5]} turn={Math.PI / 2 - 0.4} walk={frame < deepest ? frame / 16 : undefined} face="happy" />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<MineHud frame={frame} clock="NOV 1980" depth={1500} />
						<Label text="DIAMOND CRYSTAL SALT MINE · SINCE 1919" x={960} y={850} size={46} frame={frame} at={6} until={huge - 4} color={UI.cream} />
						<Big text="ROOMS ABOUT 80 FT HIGH" x={960} y={850} size={80} frame={frame} at={huge + 6} until={pillars - 4} color={UI.yellow} />
						<Label text="PILLARS OF SALT HOLD UP THE ROOF" x={960} y={850} size={50} frame={frame} at={pillars + 4} until={levels - 4} color={UI.cream} />
						<Big text="YOUR LEVEL: 1,500 FT" x={960} y={850} size={86} frame={frame} at={deepest + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={huge + 6} volume={0.25} />
			<Sound name="pop" at={deepest + 6} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- lake

export const LakeShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const shallow = cue(l0, 'Only about');
	const fish = cue(l0, 'People fish');
	const hill = cue(l0, 'On the hill');
	const angles: Angle3[] = [lookFrom([40, 14, 46], [-10, 0, 0], 46, {ddist: -8}), lookFrom([12, 3, 20], [4, 1, 6], 38), lookFrom([-28, 14, 26], [ISLAND[0], 8, ISLAND[2] - 3], 40, {ddist: -4})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, fish - 3, hill - 3]}
				angles={angles}
				light={LIGHT12.dawn([0, 0, 0])}
				bg={BG12.dawn}
				blur={0}
				far={<Surface frame={frame} />}
				near={<Skiff3D at={[4 + frame * 0.01, 0.1, 6]} yaw={0.4} frame={frame} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="LAKE PEIGNEUR" x={960} y={850} size={96} frame={frame} at={4} until={shallow - 4} color={UI.yellow} />
						<Label text="ONLY ABOUT 10 FT DEEP · ABOUT 1.5 MILES ACROSS" x={960} y={850} size={46} frame={frame} at={shallow + 4} until={fish - 4} color={UI.cream} />
						<Label text="FISHING AND BOATING" x={960} y={850} size={50} frame={frame} at={fish + 4} until={hill - 4} color={UI.cream} />
						<Label text="THE 1870 HOUSE AND ITS GARDENS" x={960} y={850} size={50} frame={frame} at={hill + 6} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="splash" at={fish} volume={0.15} />
		</>
	);
};

// ---------------------------------------------------------------- rig

export const RigShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const drilling = cue(l0, "It's drilling");
	const seven = cue(l0, 'Seven men');
	const angles: Angle3[] = [lookFrom([34, 9, 38], [0, 9, 0], 42, {ddist: -6}), lookFrom([12, 6, 18], [0, 4, 0], 40, {ddist: -2})];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, seven - 3]}
				angles={angles}
				light={LIGHT12.dawn([0, 0, 0])}
				bg={BG12.dawn}
				blur={0}
				far={<Surface frame={frame} />}
				near={
					<group>
						<Rig3D at={[0, 0, 0]} />
						<RigCrew frame={frame} />
						<Barges />
						<Tug3D at={[-6, 0.1, 18]} yaw={0.4} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="20 NOVEMBER 1980" x={960} y={850} size={90} frame={frame} at={4} until={drilling - 4} color={UI.yellow} />
						<Label text="AN OIL RIG DRILLING FOR TEXACO" x={960} y={850} size={50} frame={frame} at={drilling + 4} until={seven - 4} color={UI.cream} />
						<Label text="A CREW OF 7" x={960} y={850} size={54} frame={frame} at={seven + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};
