import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {ShotProps} from '../../../components/stage';
import {Shot3} from '../../../three/shot3';
import {lookFrom} from '../../ep08/scenes/kit';
import {BG15, Country, Dust, Fair, HotSun, LIGHT15, OldCar, RIDER, Runner, RUNNERS, Stadium, SUITS, VEST, roadY, trackAt} from './kit';
import {Hero3D} from '../../../three/Hero3D';

export const TestRoad: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const z = -40 - frame * 0.1;
	const cz = z - 8 + frame * 0.02;
	return (
		<Shot3 frame={frame} dur={dur} lines={lines} cuts={[0]} angles={[lookFrom([3.5, roadY(z) + 1.6, z + 6], [0, roadY(z) + 1.1, z - 2], 45)]} light={LIGHT15.hot([0, 0, z])} bg={BG15.hot} blur={0}
			far={<><Country well={-120} orchard={[18, 0, -90]} /><HotSun at={[80, 120, -300]} /></>}
			near={<>
				<Runner who={VEST} at={[0.3, roadY(z), z]} frame={frame} tired={0.6} face="sad" />
				<OldCar at={[-0.9, roadY(cz), cz]} frame={frame}>
					<Hero3D who={RIDER} position={[0.3, 1.05, 1.25]} sit turn={0} face="happy" armR={[150, 20]} lite />
					<Hero3D who={SUITS[0]} position={[-0.35, 1.0, -0.2]} sit turn={0} face="neutral" lite />
				</OldCar>
				<Dust frame={frame} at={[-0.9, 0, cz + 1.5]} />
			</>} />
	);
};
export const TestStadium: React.FC<ShotProps> = ({frame, dur, lines}) => (
	<Shot3 frame={frame} dur={dur} lines={lines} cuts={[0]} angles={[lookFrom([-20, 14, -10], [0, 2, -40], 45)]} light={LIGHT15.stadium()} bg={BG15.stadium} blur={0}
		far={<Stadium frame={frame} />}
		near={<>{RUNNERS.map((w, i) => { const t = trackAt(0.02 + i * 0.004 + frame * 0.0006, (i % 3) * 0.8); return <Runner key={i} who={w} at={t.p} turn={t.turn} frame={frame} seed={i} />; })}</>} />
);
export const TestFair: React.FC<ShotProps> = ({frame, dur, lines}) => (
	<Shot3 frame={frame} dur={dur} lines={lines} cuts={[0]} angles={[lookFrom([0, 16, 80], [0, 12, -60], 50)]} light={LIGHT15.stadium([0, 0, 0], 700)} bg={BG15.stadium} blur={0} far={<Fair frame={frame} />} near={<group />} />
);
export const Blank: React.FC<ShotProps> = () => <AbsoluteFill />;
