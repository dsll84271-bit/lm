/** Episode 14 thumbnails, from the episode's own 3D scenes: (a) you inside the shaking building, stopwatch in hand; (b) you clinging to a chain outside in the storm. */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {Outside, RoomSet, Stopwatch} from './scenes/A';
import {BG14, LIGHT14, PLATE, Summit, You} from './scenes/kit';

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

export const Thumb14: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	if (variant === 'a') {
		const cam = camOf(lookFrom([-0.2, 1.55, 2.6], [0.75, 1.45, -1.2], 50), 0);
		return (
			<AbsoluteFill style={{background: BG14.room, overflow: 'hidden'}}>
				<Stage3D cam={cam} light={LIGHT14.room([0, 0, 0])} bg={BG14.room} blur={0} far={<group />} near={<RoomSet frame={12} bulge={1} mph={231} lamp={1} crew={3} faces="shocked" you={<You position={[-0.05, 0, 0.75]} turn={0.25} face="shocked" armR={[70, 40]} still />} />} />
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 75% at 40% 50%, rgba(0,0,0,0) 45%, rgba(5,3,12,0.75) 100%)'}} />
				<Stopwatch frame={20} x={690} y={590} size={150} at={0} run={false} />
				<div style={{position: 'absolute', right: 40, top: 40, textAlign: 'right'}}>
					<div style={stroke(200, '#FFD84A')}>231</div>
					<div style={stroke(130, '#FFFFFF')}>MPH</div>
				</div>
			</AbsoluteFill>
		);
	}
	const cam = camOf(lookFrom([4.4, 1.5, 7.6], [0.2, 1.9, 2.6], 52), 0);
	return (
		<AbsoluteFill style={{background: BG14.storm, overflow: 'hidden'}}>
			<Stage3D
				cam={cam}
				light={LIGHT14.storm([0, 0, 3], 60)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={1.2} snow={1} />}
				near={
					<Outside frame={40} rime={1.3} shake={1} wind={3} snow={1.6}>
						<You position={[2.1, 0, 3.7]} turn={-1.1} face="scared" lean={30} armL={[120, 20]} armR={[150, 10]} still />
					</Outside>
				}
			/>
			<div style={{position: 'absolute', left: 40, top: 30}}>
				<div style={stroke(200, '#FFD84A')}>231</div>
				<div style={stroke(120, '#FFFFFF')}>MPH</div>
			</div>
		</AbsoluteFill>
	);
};
