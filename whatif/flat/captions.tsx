import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT} from '../brand/fonts';
import {UI} from '../components/ui';

// One word at a time, in the bottom letterbox bar, so captions never cover the
// picture. Words come from a Whisper pass over the finished narration
// ([start s, end s, word]). A word stays up until the next one starts, unless
// there's a real pause, so nothing flickers.

export type Word = [number, number, string];

const KEY = /\d|^(no|never|first|nobody|fastest|scary|fireball|splash|earthrise|alive|pitchforks|smacks|sheep|duck|rooster)$/i;

export const Captions: React.FC<{words: Word[]; fps?: number; bar?: number}> = ({words, fps = 30, bar = 138}) => {
	const frame = useCurrentFrame();
	const t = frame / fps;
	// The last word that has started.
	let lo = 0;
	let hi = words.length - 1;
	let i = -1;
	while (lo <= hi) {
		const m = (lo + hi) >> 1;
		if (words[m][0] <= t + 0.02) {
			i = m;
			lo = m + 1;
		} else {
			hi = m - 1;
		}
	}
	if (i < 0) return null;
	const [a, b, raw] = words[i];
	const next = i + 1 < words.length ? words[i + 1][0] : b + 0.4;
	const until = next - b < 0.45 ? next : b + 0.25;
	if (t > until) return null;
	const text = raw.replace(/^[^\w\d]+|[.,!;:"]+$/g, '');
	const pop = Math.min(1, (t - a) * fps / 3);
	const key = KEY.test(text);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<div
					style={{
						fontFamily: FONT,
						fontWeight: 700,
						fontSize: 74,
						letterSpacing: 1,
						color: key ? UI.yellow : UI.cream,
						transform: `scale(${0.86 + 0.14 * pop})`,
						opacity: 0.4 + 0.6 * pop,
					}}
				>
					{text.toUpperCase()}
				</div>
			</div>
		</AbsoluteFill>
	);
};
