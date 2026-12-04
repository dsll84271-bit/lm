/** Episode 10 thumbnails, rendered from the 3D hero: (a) your face behind frosted pod glass, the display reading 3026; (b) stepping out holding a dead phone. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {Hero3D} from '../../three/Hero3D';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {handAt} from '../ep08/scenes/util';
import {BG10, FrostEdge, Hall3D, hallLight, Phone3D, PLATE, POD, Pod3D, YOU} from './scenes/kit';

const stroke = (size: number, color: string): React.CSSProperties => ({
	fontFamily: FONT,
	fontWeight: 700,
	fontSize: size,
	lineHeight: 0.95,
	color,
	WebkitTextStroke: `${size * 0.11}px #0A0614`,
	paintOrder: 'stroke fill',
	textShadow: `0 ${size * 0.08}px 0 #0A0614, 0 0 40px ${color}66`,
});

export const Thumb10: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	if (variant === 'a') {
		const cam = camOf(lookFrom([0.75, 2.25, 3.0], [0.62, 2.1, 0.3], 38), 0);
		return (
			<AbsoluteFill style={{background: BG10.hall, overflow: 'hidden'}}>
				<Stage3D
					cam={cam}
					light={hallLight(0.35, 0, [{at: [0, 1.7, 1.4], color: '#9FE8FF', intensity: 2.6, distance: 4}])}
					bg={BG10.hall}
					blur={0}
					far={<Hall3D />}
					near={
						<Pod3D at={[0, 0, 0]} frost={0.9} display="3026">
							<Hero3D who={YOU} position={[0, POD.base, 0]} face="shocked" blink={0} look={[-0.35, 0.05]} still armL={[10, 6]} armR={[10, 6]} />
						</Pod3D>
					}
				/>
				<FrostEdge amount={0.55} />
				<div style={{position: 'absolute', right: 40, top: 70, textAlign: 'right'}}>
					<div style={stroke(150, '#7FE0FF')}>FROZEN</div>
					<div style={{...stroke(118, '#FFD84A'), marginTop: 12}}>1,000</div>
					<div style={{...stroke(118, '#FFD84A')}}>YEARS</div>
				</div>
			</AbsoluteFill>
		);
	}
	const ME: [number, number, number] = [0.1, 0, 1.4];
	const armR: [number, number] = [60, 115];
	const h = handAt(ME, -0.3, armR, 55, 1);
	const cam = camOf(lookFrom([-0.5, 1.75, 3.7], [0.55, 1.5, 1.4], 34), 0);
	return (
		<AbsoluteFill style={{background: BG10.hall, overflow: 'hidden'}}>
			<Stage3D
				cam={cam}
				light={hallLight(0.7, 0, [{at: [0.6, 1.8, 2.8], color: '#FFE8C8', intensity: 2.2, distance: 4}])}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<group>
						<Pod3D at={[0, 0, 0]} open={1} frost={0.2} display="3026" />
						<Hero3D who={YOU} position={ME} turn={-0.3} face="shocked" look={[0.6, -0.4]} armR={armR} reachR={55} still />
						<group position={[h[0], h[1] + 0.12, h[2] + 0.05]} scale={2.4}>
							<Phone3D at={[0, 0, 0]} rot={[-0.3, -0.3, 0.25]} swell={1} />
						</group>
						{[...Array(7)].map((_, i) => (
							<mesh key={i} position={[h[0] - 0.05 + (i % 3) * 0.06, h[1] - 0.12 - i * 0.07, h[2] + 0.08]} rotation={[i, i * 2, i * 0.5]}>
								<boxGeometry args={[0.035, 0.03, 0.01]} />
								<meshToonMaterial color={i % 2 ? '#2A2A36' : '#4A4A5A'} />
							</mesh>
						))}
					</group>
				}
			/>
			<div style={{position: 'absolute', left: 40, top: 40}}>
				<div style={stroke(70, '#FFFFFF')}>YEAR</div>
				<div style={{...stroke(190, '#FF4A4A'), fontFamily: `${PLATE}, ${FONT}`}}>3026</div>
			</div>
		</AbsoluteFill>
	);
};
