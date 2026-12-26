/** Case File 004 thumbnail: the real 1941 photo against "the movie", built from original graphics (no film stills). */
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import '../../docs-kit/vox';
import {HOUSE_RED} from '../../docs-kit/series';

const Reel: React.FC = () => (
	<svg width={420} height={420} viewBox="-100 -100 200 200">
		<circle r={96} fill="#1a1d22" stroke="#3b4048" strokeWidth={4} />
		{Array.from({length: 6}).map((_, i) => (
			<circle key={i} cx={58 * Math.cos((i * Math.PI) / 3)} cy={58 * Math.sin((i * Math.PI) / 3)} r={22} fill="#0b0d10" />
		))}
		<circle r={14} fill="#3b4048" />
	</svg>
);

export const Thumb004: React.FC<{variant?: 'a' | 'b'}> = ({variant = 'a'}) => (
	<AbsoluteFill style={{background: '#0b0d10', overflow: 'hidden'}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: 820, height: 720, overflow: 'hidden'}}>
			<Img src={staticFile('case004/img/arizona.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 50%', filter: 'saturate(1.15) contrast(1.12)'}} />
			<AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 70%, rgba(11,13,16,1) 100%)'}} />
		</div>
		<div style={{position: 'absolute', left: 30, top: 26, fontFamily: 'Bebas', fontSize: 92, color: '#F3EEE3', letterSpacing: 4, textShadow: '0 6px 20px rgba(0,0,0,.8)'}}>1941</div>
		<div style={{position: 'absolute', left: 36, bottom: 24, fontFamily: 'Elite', fontSize: 22, letterSpacing: 3, color: '#F3EEE3', background: 'rgba(0,0,0,.55)', padding: '4px 12px'}}>REAL · U.S. NAVY PHOTO</div>
		<div style={{position: 'absolute', right: -90, top: 60, opacity: 0.9}}>
			<Reel />
		</div>
		<div style={{position: 'absolute', right: 40, top: 26, fontFamily: 'Bebas', fontSize: 92, color: '#9CC2E6', letterSpacing: 4}}>2001</div>
		<div style={{position: 'absolute', right: 40, top: 300, width: 520, textAlign: 'right', fontFamily: 'Anton', fontSize: variant === 'a' ? 112 : 104, lineHeight: 0.98, color: '#F3EEE3', textShadow: '0 8px 24px rgba(0,0,0,.7)'}}>
			{variant === 'a' ? (
				<>
					WHAT THE
					<br />
					MOVIE GOT
					<br />
					<span style={{color: '#EDBD2E'}}>WRONG</span>
				</>
			) : (
				<>
					MOVIE
					<br />
					<span style={{color: '#EDBD2E'}}>VS REALITY</span>
				</>
			)}
		</div>
		<div style={{position: 'absolute', left: 600, top: 470, transform: 'rotate(-9deg)', border: `8px solid ${HOUSE_RED}`, color: HOUSE_RED, background: 'rgba(243,238,227,.92)', fontFamily: 'Bebas', fontSize: 96, padding: '0 22px', letterSpacing: 4, boxShadow: '0 8px 24px rgba(0,0,0,.5)'}}>?/10</div>
	</AbsoluteFill>
);
