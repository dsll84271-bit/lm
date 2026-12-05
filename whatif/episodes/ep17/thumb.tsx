import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from '../../brand/fonts';
import {Hero} from '../../characters/Hero';
import {UI} from '../../components/ui';
import {Helmet, SUIT} from '../../flat/kit';

// Ep17 thumbnails, 1280x720. A: you at the window, the real Earthrise behind,
// "BEHIND THE MOON". B: the real photo big, you small and amazed, "FIRST TO SEE THIS".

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

export const Thumb17: React.FC<{variant: 'a' | 'b'}> = ({variant}) =>
	variant === 'a' ? (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<Img src={staticFile('ep17/photos/earthrise.jpg')} style={{position: 'absolute', left: -297, top: -172, width: 1100, height: 1100}} />
			<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.5) 100%)'}} />
			<svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
				<Hero who={SUIT} x={1010} y={1060} size={900} face="shocked" look={[-0.9, -0.3]} still blink={0} />
				<Helmet x={1010} y={1060} size={900} />
			</svg>
			<Text lines={[['BEHIND', UI.cream], ['THE MOON', UI.yellow]]} x={40} y={30} size={112} />
			<div style={{position: 'absolute', left: 44, bottom: 40, fontFamily: '"DejaVu Sans Mono", monospace', fontWeight: 700, fontSize: 40, color: UI.red, background: 'rgba(0,0,0,0.75)', padding: '6px 16px', borderRadius: 8, border: `3px solid ${UI.red}`}}>
				RADIO: NO SIGNAL
			</div>
		</AbsoluteFill>
	) : (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<Img src={staticFile('ep17/photos/earthrise.jpg')} style={{position: 'absolute', left: -551, top: -866, width: 2300, height: 2300}} />
			<svg width={1280} height={720} viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
				<Hero who={SUIT} x={1100} y={1000} size={780} face="shocked" look={[-0.9, -0.4]} armL={[150, 160]} still blink={0} />
				<Helmet x={1100} y={1000} size={780} />
			</svg>
			<Text lines={[['FIRST TO', UI.cream], ['SEE THIS', UI.yellow]]} x={40} y={420} size={118} />
		</AbsoluteFill>
	);

