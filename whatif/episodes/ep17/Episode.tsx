import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../brand/fonts';
import type {ShotProps} from '../../components/stage';
import {Captions, type Word} from '../../flat/captions';
import {SCENES} from './scenes';
import words from './voiceover/words.json';
import {SHOTS, TOTAL} from './timeline';

export const EP17_FRAMES = TOTAL;

const Missing: React.FC<{id: string}> = ({id}) => (
	<AbsoluteFill style={{background: '#1A1240', color: '#fff', fontFamily: FONT, fontSize: 80, alignItems: 'center', justifyContent: 'center'}}>{id}</AbsoluteFill>
);

const Run: React.FC<{Scene: React.FC<ShotProps>; dur: number; lines: ShotProps['lines']}> = ({Scene, dur, lines}) => {
	const frame = useCurrentFrame();
	return <Scene frame={frame} dur={dur} lines={lines} />;
};

/**
 * Music: one score built by tools/ep17_music.py from public-domain Musopen
 * recordings (see tools/ep17_music.py), each piece placed under
 * the shots it scores and ducked under the narration.
 */
export const Episode17: React.FC = () => (
	<AbsoluteFill style={{background: '#05030C'}}>
		{SHOTS.map((s) => {
			const Scene = SCENES[s.id];
			return (
				<Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={s.id}>
					{Scene ? <Run Scene={Scene} dur={s.dur} lines={s.lines} /> : <Missing id={s.id} />}
				</Sequence>
			);
		})}
		<Captions words={words as Word[]} />
		<Audio src={staticFile('ep17-voiceover/voiceover.wav')} />
		<Audio src={staticFile('ep17/music.mp3')} volume={0.85} />
	</AbsoluteFill>
);
