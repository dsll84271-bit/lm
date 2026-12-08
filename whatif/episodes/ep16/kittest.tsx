/** Development only: four views of the Episode 16 kit. */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {BG, Dart, Didymos, Dimorphos, Ejecta, Hera, Lander, Licia, SPACE, Stars, Surface, You, look, onRock, orbitAt, Earth, Mars, Deimos, Tail, CRATER_DIR, DIMO_POST, rockPoint} from './scenes/kit';

export const Kit16: React.FC = () => {
	const f = useCurrentFrame();
	const v = f % 8;
	let cam = camOf(look([4, 1.6, 6], [0, 1.0, 0], 40), 0);
	let near: React.ReactNode = null;
	let light = SPACE([0, 0, 0], 20);
	if (v === 0) {
		near = (
			<>
				<Surface big={[[-5, -8, 3], [7, -12, 5]]} />
				<You position={onRock(0, 0)} turn={0.6} face="happy" armR={[140, 20]} />
				<Didymos at={[-300, 500, -1100]} boulders={300} />
			</>
		);
	} else if (v === 1) {
		cam = camOf(look([1500, 500, 1800], [500, 0, 0], 45), 0);
		light = SPACE([0, 0, 0], 1400);
		near = (
			<>
				<Didymos />
				<Dimorphos at={orbitAt(0.3)} />
			</>
		);
	} else if (v === 2) {
		cam = camOf(look([9, 4, 14], [0, 0, 0], 50), 0);
		light = SPACE([0, 0, 0], 12);
		near = (
			<>
				<Dart />
				<Licia at={[-3, 1.5, -2]} s={3} />
			</>
		);
	} else if (v === 3) {
		cam = camOf(look([8, 3, 9], [0, -0.4, -0.6], 45), 0);
		light = SPACE([0, 0, 0], 10);
		near = (
			<Hera lander>
				<Lander>
					<You position={[0, 0.36, 0]} sit face="happy" armR={[150, 20]} />
				</Lander>
			</Hera>
		);
	} else if (v === 4) {
		cam = camOf(look([5, 2.2, 5], [0, 1, 0], 40), 0);
		near = (
			<>
				<Surface />
				<Lander at={onRock(0, 0, 1.0)}>
					<You position={[0, 0.36, 0]} sit face="shocked" />
				</Lander>
			</>
		);
	} else if (v === 5) {
		const p = rockPoint(CRATER_DIR, DIMO_POST);
		cam = camOf(look([330, 160, 330], [0, 0, 0], 45), 0);
		light = SPACE([0, 0, 0], 200);
		near = (
			<>
				<Dimorphos post />
				<Ejecta at={p} dir={CRATER_DIR} t={60} scale={1.6} />
			</>
		);
	} else if (v === 6) {
		cam = camOf(look([0, 0, 9], [0, 0, 0], 40), 0);
		light = SPACE([0, 0, 0], 10);
		near = (
			<>
				<Earth at={[-2.2, 0, 0]} r={1.6} />
				<Mars at={[2.2, 0, 0]} r={1.2} />
				<Deimos at={[2.2, 2, 1]} s={0.06} />
			</>
		);
	} else {
		cam = camOf(look([6000, 2500, 9000], [-6000, 0, -3000], 50), 0);
		light = SPACE([0, 0, 0], 1400);
		near = (
			<>
				<Didymos />
				<Dimorphos at={orbitAt(0.3)} post />
				<Tail at={orbitAt(0.3)} len={14000} w={500} />
			</>
		);
	}
	return (
		<AbsoluteFill style={{background: BG.space}}>
			<Stage3D cam={cam} light={light} bg={BG.space} blur={0} far={<Stars c={cam.pos} />} near={near} />
		</AbsoluteFill>
	);
};
