/** Episode 12 thumbnails, from the episode's own 3D scenes: (a) close on your scared face in the white salt cave, lake water pouring down behind; (b) the whirlpool swallowing the oil rig. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {Barges, MineSet, Surface} from './scenes/A';
import {BG12, LIGHT12, PLATE, Rig3D, You} from './scenes/kit';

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

export const Thumb12: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	if (variant === 'a') {
		const cam = camOf(lookFrom([-2.0, 1.5, 2.6], [2.6, 2.3, -6], 50), 0);
		return (
			<AbsoluteFill style={{background: BG12.mine, overflow: 'hidden'}}>
				<Stage3D
					cam={cam}
					light={LIGHT12.mine([0, 0, 0])}
					bg={BG12.mine}
					blur={0}
					far={<MineSet frame={40} gush={1} pool={0.35} gushAt={[4, 0, -7.9]} />}
					near={<You position={[-0.6, 0, 0.4]} turn={-0.75} face="scared" look={[0.6, 0.1]} />}
				/>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 35% 55%, rgba(0,0,0,0) 40%, rgba(5,3,12,0.8) 100%)'}} />
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 75% at 40% 55%, rgba(255,40,30,0) 45%, rgba(220,30,25,0.55) 100%)', mixBlendMode: 'screen'}} />
				<div style={{position: 'absolute', right: 40, top: 40, textAlign: 'right'}}>
					<div style={stroke(170, '#FFD84A')}>1,500 FT</div>
					<div style={stroke(100, '#FFFFFF')}>UNDER A LAKE</div>
				</div>
			</AbsoluteFill>
		);
	}
	const cam = camOf(lookFrom([21, 15, 27], [-1, -3, 0], 46), 0);
	return (
		<AbsoluteFill style={{background: BG12.day, overflow: 'hidden'}}>
			<Stage3D
				cam={cam}
				light={LIGHT12.day([0, 0, 0])}
				bg={BG12.day}
				blur={0}
				far={<Surface frame={900} whirl={0.9} level={-0.8} />}
				near={
					<group>
						<Rig3D at={[0, -1.5, 0]} tilt={0.45} sink={4} />
						<Barges t={(i) => 0.06 + (i % 3) * 0.07} />
					</group>
				}
			/>
			<div style={{position: 'absolute', left: 40, top: 30}}>
				<div style={stroke(150, '#FFFFFF')}>LAKE GONE</div>
				<div style={stroke(110, '#FFD84A')}>IN 3 HOURS</div>
			</div>
		</AbsoluteFill>
	);
};

