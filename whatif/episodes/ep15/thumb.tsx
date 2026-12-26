/** Episode 15 thumbnails, from the episode's own 3D scenes: (a) a runner waving from the back of a car as it passes you; (b) you, covered in dust, in the heat. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {Hero3D} from '../../three/Hero3D';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {BG15, Dust, LIGHT15, OldCar, PLATE, RIDER, SUITS, roadY} from './scenes/kit';
import {DUSTY, RoadThermo, RoadWorld, onRoad} from './scenes/sets';

const stroke = (size: number, color: string): React.CSSProperties => ({
	fontFamily: `${PLATE}, ${FONT}`,
	fontWeight: 700,
	fontSize: size,
	lineHeight: 0.95,
	color,
	WebkitTextStroke: `${size * 0.11}px #0A0614`,
	paintOrder: 'stroke fill',
	textShadow: `0 ${size * 0.08}px 0 #0A0614, 0 0 40px ${color}66`,
});

export const Thumb15: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	const z = -80;
	const y = roadY(z);
	if (variant === 'a') {
		const cz = z - 2.2;
		const cam = camOf(lookFrom([2.6, y + 1.5, z - 5.2], [-0.4, y + 1.35, z - 0.6], 50), 0);
		return (
			<AbsoluteFill style={{background: BG15.hot, overflow: 'hidden'}}>
				<Stage3D
					cam={cam}
					light={LIGHT15.hot([0, y, z])}
					bg={BG15.hot}
					blur={0}
					far={<RoadWorld z={z} />}
					near={
						<>
							<Hero3D who={DUSTY} position={[0.9, y, z]} turn={Math.PI - 0.5} face="shocked" walk={0.3} run lean={20} />
							<OldCar at={onRoad(-1.2, cz)} frame={8} color="#2A4A3A">
								<Hero3D who={SUITS[0]} boater position={[-0.35, 1.0, -0.2]} sit turn={Math.PI} face="neutral" lite />
								<Hero3D who={RIDER} position={[0.3, 1.02, 1.25]} sit turn={Math.PI / 2 + 0.6} face="happy" armR={[160, 30]} />
							</OldCar>
							<Dust frame={8} at={[-1.2, 0, cz + 1.6]} len={14} k={0.8} seed={3} />
						</>
					}
				/>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 55%, rgba(0,0,0,0) 50%, rgba(40,20,5,0.55) 100%)'}} />
				<div style={{position: 'absolute', left: 40, top: 30}}>
					<div style={stroke(150, '#FFD84A')}>HE TOOK</div>
					<div style={stroke(150, '#FFFFFF')}>A CAR</div>
				</div>
			</AbsoluteFill>
		);
	}
	const cam = camOf(lookFrom([-1.1, y + 1.2, z - 3.0], [0.5, y + 1.3, z + 0.2], 46), 0);
	return (
		<AbsoluteFill style={{background: BG15.hot, overflow: 'hidden'}}>
			<Stage3D
				cam={cam}
				light={LIGHT15.hot([0, y, z])}
				bg={BG15.hot}
				blur={0}
				far={<RoadWorld z={z} />}
				near={
					<>
						<Hero3D who={DUSTY} position={[0.4, y, z]} turn={Math.PI - 0.35} face="sad" walk={0.6} run lean={22} />
						<RoadThermo at={onRoad(-2.6, z + 2.5)} />
						<Dust frame={20} at={[0.2, 0, z + 2.5]} len={16} k={0.8} seed={4} />
					</>
				}
			/>
			<div style={{position: 'absolute', right: 40, top: 30, textAlign: 'right'}}>
				<div style={stroke(170, '#FF5A3A')}>90°F</div>
				<div style={stroke(110, '#FFFFFF')}>1 DRINK</div>
			</div>
		</AbsoluteFill>
	);
};
