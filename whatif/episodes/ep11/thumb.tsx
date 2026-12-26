/** Episode 11 thumbnails, from the episode's own 3D scene: (a) you on the sled at night with the sea ice breaking open behind; (b) close on your frosted face, "−50°F". */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {Hero3D} from '../../three/Hero3D';
import {camOf} from '../../three/shot3';
import {Stage3D} from '../../three/Stage3D';
import {lookFrom} from '../ep08/scenes/kit';
import {Aurora, BG11, FrostRim, LIGHT11, MUSHER, PARKA, PLATE, SeaIce3D, Stars11, Team3D} from './scenes/kit';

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

export const Thumb11: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => {
	const team = (face: 'scared' | 'determined') => (
		<Team3D at={[0, 0.1, 0]} run={0.3} frame={20} breath={1} glow={1}>
			<Hero3D who={PARKA} position={MUSHER} turn={Math.PI / 2 - 0.5} hood face={face} look={[-0.6, 0.1]} armL={[25, 40]} armR={[25, 40]} reachL={55} reachR={55} still />
		</Team3D>
	);
	if (variant === 'a') {
		const cam = camOf(lookFrom([0.9, 1.85, 3.6], [-2.2, 1.05, -0.9], 42), 0);
		return (
			<AbsoluteFill style={{background: BG11.night, overflow: 'hidden'}}>
				<Stage3D
					cam={cam}
					light={LIGHT11.night([0, 0, 0], 60)}
					bg={BG11.night}
					blur={0}
					far={
						<group>
							<SeaIce3D frame={20} breakX={-4} apart={0.75} x0={-60} x1={80} />
							<Stars11 frame={20} />
							<Aurora frame={20} amount={0.9} />
						</group>
					}
					near={team('scared')}
				/>
				<FrostRim amount={0.45} />
				<div style={{position: 'absolute', right: 40, top: 40, textAlign: 'right'}}>
					<div style={{...stroke(170, '#FFD84A'), fontFamily: `${PLATE}, ${FONT}`}}>674</div>
					<div style={stroke(96, '#FFFFFF')}>MILES</div>
				</div>
			</AbsoluteFill>
		);
	}
	const cam = camOf(lookFrom([1.1, 1.75, 1.6], [-1.15, 1.38, -0.5], 34), 0);
	return (
		<AbsoluteFill style={{background: BG11.night, overflow: 'hidden'}}>
			<Stage3D cam={cam} light={LIGHT11.night([0, 0, 0], 60)} bg={BG11.night} blur={0} far={<group><SeaIce3D frame={20} breakX={-6} apart={0.6} x0={-60} x1={60} /><Stars11 frame={20} /><Aurora frame={20} /></group>} near={team('determined')} />
			<FrostRim amount={0.8} />
			<div style={{position: 'absolute', right: 50, bottom: 60, textAlign: 'right'}}>
				<div style={{...stroke(200, '#7FE0FF'), fontFamily: `${PLATE}, ${FONT}`}}>−50°F</div>
			</div>
		</AbsoluteFill>
	);
};
