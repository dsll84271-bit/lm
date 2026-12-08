import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Stick, type StickFace} from '../flat/stick';

const faces: StickFace[] = ['neutral', 'happy', 'shocked', 'scared', 'determined', 'smug', 'sad'];
const Sheet: React.FC = () => (
	<AbsoluteFill style={{background: 'linear-gradient(90deg,#0B0A22 0 60%,#BFE4F7 60% 100%)'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			{faces.map((f, i) => (
				<Stick key={f} x={140 + i * 230} y={500} size={380} face={f} armR={i === 5 ? [150, 160] : undefined} />
			))}
			<Stick x={200} y={1000} size={420} suit face="shocked" />
			<Stick x={500} y={1000} size={420} suit visor sit />
			<Stick x={800} y={1000} size={420} sit face="happy" armR={[150, 170]} />
			<Stick x={1150} y={1000} size={420} walk={0.25} face="determined" />
			<Stick x={1450} y={1000} size={420} color="#1A1424" edge="rgba(255,255,255,0.0)" face="neutral" />
			<Stick x={1750} y={1000} size={420} suit face="happy" />
		</svg>
	</AbsoluteFill>
);
registerRoot(() => <Composition id="StickSheet" component={Sheet} width={1920} height={1080} fps={30} durationInFrames={1} />);
