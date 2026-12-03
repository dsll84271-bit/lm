/** Episode 13 thumbnails, from the episode's own 3D scenes: (a) your boat climbing the face of the wave; (b) the 1,720 ft splash up the ridge, the Empire State Building beside it for scale. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {Aerial, YourBoat} from './scenes/A';
import {BoatSet, EmpireState} from './scenes/B';
import {BG13, LIGHT13, PLATE, Runup, WaveWall} from './scenes/kit';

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

export const Thumb13: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	if (variant === 'a') {
		const cam = camOf(lookFrom([1.6, 2.4, 8.2], [-0.6, 9, -40], 62), 0);
		return (
			<AbsoluteFill style={{background: BG13.dusk, overflow: 'hidden'}}>
				<Stage3D
					cam={cam}
					light={LIGHT13.dusk([0, 0, 0], 3000)}
					bg={BG13.dusk}
					blur={0}
					far={
						<group>
							<BoatSet frame={30} color="#3A6E98" />
							<WaveWall z={-34} H={32} width={700} frame={30} />
						</group>
					}
					near={<YourBoat frame={30} face="scared" sonFace="scared" turn={0.35} sonTurn={0.5} chain={1} youAt={[0.9, 1.15, 3.9]} sonAt={[-0.6, 1.15, 3.6]} />}
				/>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 75% at 55% 50%, rgba(0,0,0,0) 45%, rgba(5,3,12,0.75) 100%)'}} />
				<div style={{position: 'absolute', right: 40, top: 30, textAlign: 'right'}}>
					<div style={stroke(150, '#FFFFFF')}>THE BIGGEST</div>
					<div style={stroke(150, '#FFD84A')}>WAVE EVER</div>
				</div>
			</AbsoluteFill>
		);
	}
	const cam = camOf(lookFrom([-10, 14, -31], [-44, 10, -62], 38), 0);
	return (
		<AbsoluteFill style={{background: BG13.day, overflow: 'hidden'}}>
			<Stage3D
				cam={cam}
				light={LIGHT13.day([-40, 0, -60], 700)}
				bg={BG13.day}
				blur={0}
				far={<Aerial frame={60} runup={1} boats={false} />}
				near={
					<group>
						<Runup k={1} frame={60} />
						<EmpireState at={[-39.5, 0, -56]} k={1} />
					</group>
				}
			/>
			<div style={{position: 'absolute', left: 40, top: 30}}>
				<div style={stroke(170, '#FFD84A')}>1,720 FT</div>
				<div style={stroke(96, '#FFFFFF')}>SPLASH</div>
			</div>
		</AbsoluteFill>
	);
};
