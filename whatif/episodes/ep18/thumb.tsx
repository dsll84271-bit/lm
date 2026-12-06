import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../brand/fonts';
import {UI} from '../../components/ui';
import {Balloon, Basket, Clouds, Fire, Hills, Sheep} from './scenes/art';
import {Crew4} from './scenes/common';

// Ep18 thumbnails, 1280x720. A: you squeezed in the basket with the sheep,
// duck and rooster, fire underneath, "WOULD YOU GET IN?". B: the blue balloon
// high over the fields, the sheep peering over the rim, "1783: SHEEP FIRST".

const Text: React.FC<{lines: Array<[string, string]>; x: number; y: number; size: number; align?: 'left' | 'right'}> = ({lines, x, y, size, align = 'left'}) => (
	<div style={{position: 'absolute', left: align === 'left' ? x : undefined, right: align === 'right' ? x : undefined, top: y, textAlign: align}}>
		{lines.map(([t, c], i) => (
			<div
				key={i}
				style={{
					fontFamily: FONT,
					fontWeight: 700,
					fontSize: size,
					lineHeight: 0.98,
					color: c,
					WebkitTextStroke: `${size * 0.12}px ${UI.ink}`,
					paintOrder: 'stroke fill',
					textShadow: `0 ${size * 0.08}px 0 ${UI.ink}, 0 0 40px rgba(0,0,0,0.6)`,
				}}
			>
				{t}
			</div>
		))}
	</div>
);

export const Thumb18: React.FC<{variant: 'a' | 'b'}> = ({variant}) =>
	variant === 'a' ? (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#F29A4A 0%,#FBE0A8 100%)', overflow: 'hidden'}}>
			<svg width={1280} height={720} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<Balloon x={1170} y={300} h={1300} frame={0} kind="blue" noBasket sway={0} />
				{[-1, -0.4, 0.4, 1].map((f, i) => (
					<path key={i} d={`M ${1170 + f * 250} 310 L ${1170 + f * 470} 760`} stroke="#6E5A3A" strokeWidth={8} />
				))}
				<Fire x={1170} y={560} s={1.5} frame={0} />
				<Crew4 x={1170} y={1150} s={1.0} frame={0} face="scared" look={[0.9, 0]} armL={[30, 100]} armR={[30, 100]} stare sheepLook={-1} />
				<Basket x={1170} y={1150} w={1000} h={320} />
			</svg>
			<Text lines={[['WOULD YOU', UI.cream], ['GET IN?', UI.yellow]]} x={40} y={40} size={118} />
			<div style={{position: 'absolute', left: 48, bottom: 44, fontFamily: FONT, fontWeight: 700, fontSize: 52, color: UI.cream, background: 'rgba(20,10,40,0.82)', padding: '6px 20px', borderRadius: 12, border: `4px solid ${UI.yellow}`}}>
				1783 · NOBODY HAD FLOWN
			</div>
		</AbsoluteFill>
	) : (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#3E8ED6 0%,#CFE8F8 100%)', overflow: 'hidden'}}>
			<svg width={1280} height={720} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<Clouds frame={0} seed={7} n={6} y0={700} y1={1000} />
				<Hills y={1060} seed={3} trees={14} />
				<Balloon x={1330} y={250} h={1100} frame={0} kind="blue" noBasket sway={0} />
				{[-1, -0.4, 0.4, 1].map((f, i) => (
					<path key={i} d={`M ${1330 + f * 210} 260 L ${1330 + f * 420} 700`} stroke="#6E5A3A" strokeWidth={8} />
				))}
				<Sheep x={1240} y={790} s={2.7} frame={0} look={-0.6} />
				<Basket x={1330} y={1010} w={900} h={300} />
			</svg>
			<Text lines={[['SHEEP', UI.cream], ['FIRST?!', UI.yellow]]} x={40} y={60} size={150} />
			<div style={{position: 'absolute', left: 48, bottom: 44, fontFamily: FONT, fontWeight: 700, fontSize: 52, color: UI.cream, background: 'rgba(20,10,40,0.82)', padding: '6px 20px', borderRadius: 12, border: `4px solid ${UI.yellow}`}}>
				1783
			</div>
		</AbsoluteFill>
	);
