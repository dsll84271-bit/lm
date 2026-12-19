import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Hero3D} from '../../three/Hero3D';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {Aurora, BG11, FarRange, forestAlong, LIGHT11, MUSHER, PARKA, RelayMap, Roadhouse3D, SeaIce3D, Snowfield, Spruces, Stars11, Team3D} from './scenes/kit';

/** A check of the Episode 11 props: variant picks the set. */
export const Test11: React.FC<{v?: number}> = ({v = 0}) => {
	const frame = useCurrentFrame();
	const x = frame * 0.12;
	const team = (
		<Team3D at={[x, 0, 0]} run={frame / 9} frame={frame} breath={1}>
			<Hero3D who={PARKA} position={MUSHER} turn={Math.PI / 2} hood armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} face="determined" />
		</Team3D>
	);
	if (v === 3) {
		return (
			<AbsoluteFill>
				<RelayMap frame={frame} p={0.6} highlight={[570, 620]} />
			</AbsoluteFill>
		);
	}
	const cams = [lookFrom([x + 2, 1.6, 7.5], [x + 3, 0.8, 0], 38), lookFrom([x - 4, 1.8, 3], [x + 2, 0.9, 0], 40), lookFrom([x + 10, 3, 12], [x + 2, 1, -2], 40)];
	const sets = [
		<group key="a"><Snowfield /><Spruces spots={forestAlong(-60, 200)} /><FarRange /><Stars11 frame={frame} at={[x, 0, 0]} /><Aurora frame={frame} at={[x, 0, 0]} /></group>,
		<group key="b"><SeaIce3D frame={frame} breakX={x - 6} apart={0.6} /><Stars11 frame={frame} at={[x, 0, 0]} /></group>,
		<group key="c"><Snowfield /><Spruces spots={forestAlong(-60, 200, 4)} /><FarRange /><Roadhouse3D at={[x + 4, 0, -7]} frame={frame} /></group>,
	];
	return (
		<AbsoluteFill>
			<Stage3D cam={camOf(cams[v], 0)} light={v === 2 ? LIGHT11.dusk([x, 0, 0]) : LIGHT11.night([x, 0, 0])} bg={v === 2 ? BG11.dusk : BG11.night} blur={0} far={sets[v]} near={team} />
		</AbsoluteFill>
	);
};
