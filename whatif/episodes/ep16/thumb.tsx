/** Episode 16 thumbnails, from the episode's own 3D scenes: (a) you holding on to a boulder under Didymos; (b) you floating off the asteroid. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {HOLD_BIG, Holding} from './scenes/A';
import {BG, Didymos, PLATE, SPACE, Stars, Surface, You, look, onRock} from './scenes/kit';
import {DSKY} from './scenes/sets';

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

export const Thumb16: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	const a = variant === 'a';
	const cam = a ? camOf(look([1.5, 0.95, 2.6], [-0.75, 1.75, -0.3], 58), 0) : camOf(look([2.3, 0.8, 3.4], [-0.3, 2.5, 0], 58), 0);
	return (
		<AbsoluteFill style={{background: BG.space, overflow: 'hidden'}}>
			<Stage3D
				cam={cam}
				light={SPACE([0, 0, 0], 18)}
				bg={BG.space}
				blur={0}
				far={<Stars />}
				near={
					<>
						<Surface big={a ? HOLD_BIG.slice(1) : [[-3, -4, 1.8], [4, -7, 2.6]]} seed={a ? 3 : 1} />
						<Didymos at={a ? [-560, 560, -760] : DSKY} boulders={500} />
						{a ? <Holding frame={0} face="shocked" /> : <You position={onRock(0, 0, 1.6)} turn={0.5} face="scared" armL={[160, 40]} armR={[150, 50]} walk={0.3} tilt={8} />}
					</>
				}
			/>
			<div style={{position: 'absolute', right: 40, ...(a ? {top: 30} : {bottom: 34}), textAlign: 'right'}}>
				{a ? (
					<>
						<div style={stroke(118, '#FFFFFF')}>NASA HIT IT</div>
						<div style={stroke(150, '#FFD84A')}>ON PURPOSE</div>
					</>
				) : (
					<>
						<div style={stroke(130, '#FFFFFF')}>1 HOP =</div>
						<div style={stroke(150, '#FF8A3D')}>GONE</div>
					</>
				)}
			</div>
		</AbsoluteFill>
	);
};
