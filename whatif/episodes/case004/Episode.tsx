/**
 * Fiction Files · Case File 004: Pearl Harbor (2001), what the movie got wrong.
 * Narration: the Detective (docs/voice/detective_ref.wav), paced by tools/doc_vo.py.
 * One shot per paragraph of docs/case004-pearl-harbor/narration.txt. The series
 * pieces come from docs-kit/series.tsx; this case's world is in ./parts.tsx.
 * Music: public-domain Musopen orchestral recordings (Internet Archive), levelled
 * into beds; the ident and CASE CLOSED stings are tools/case004_music.py.
 */
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile} from 'remotion';
import {Grain} from '../../docs-kit/kit';
import '../../docs-kit/vox';
import {FPS, shotEnd, shotStart, span, TOTAL} from './timeline';
import type {ShotProps} from './timeline';
import * as A from './shotsA';
import * as B from './shotsB';
import * as Cc from './shotsC';

export const CASE004_FRAMES = TOTAL;
const all = {...A, ...B, ...Cc} as Record<string, React.FC<ShotProps>>;
const N = 47;

// beds by paragraph range: [from, to, bed, volume, offset frames]
const BEDS: [number, number, string, number, number][] = [
	[1, 4, 'hook', 0.32, 0],
	[6, 9, 'fiction', 0.26, 0],
	[10, 17, 'exa', 0.26, 24],
	[18, 23, 'exb', 0.24, 24],
	[24, 28, 'attack', 0.3, 0],
	[29, 33, 'exc', 0.26, 24],
	[34, 41, 'exd', 0.3, 24],
	[42, 43, 'raid', 0.24, 0],
	[44, 45, 'verdict', 0.24, 0],
	[47, 47, 'memorial', 0.3, 0],
];

const Bed: React.FC<{src: string; vol: number; d: number}> = ({src, vol, d}) => (
	<Audio
		src={staticFile(`case004/music/bed_${src}.wav`)}
		loop
		volume={(f) => vol * interpolate(f, [0, 24, d - 30, d], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
	/>
);

export const Case004: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		{Array.from({length: N}, (_, i) => i + 1).map((a) => {
			const C = all[`S${String(a).padStart(2, '0')}`];
			const {startF, d, cue} = span(a, a);
			return (
				<Sequence key={a} from={startF} durationInFrames={d} name={`p${a}`}>
					{C ? <C d={d} cue={cue} /> : <AbsoluteFill style={{background: '#333', color: '#fff', fontSize: 60}}>p{a}</AbsoluteFill>}
				</Sequence>
			);
		})}
		<Grain opacity={0.08} />
		<Audio src={staticFile('case004/vo/vo.wav')} />
		{BEDS.map(([a, b, src, vol, off]) => {
			const s = Math.max(0, Math.round(shotStart(a) * FPS) - 15 + off);
			const e = Math.min(TOTAL, Math.round(shotEnd(b) * FPS) + 15);
			return (
				<Sequence key={a} from={s} durationInFrames={e - s} name={`music ${src}`}>
					<Bed src={src} vol={vol} d={e - s} />
				</Sequence>
			);
		})}
	</AbsoluteFill>
);
