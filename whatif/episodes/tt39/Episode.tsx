import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import timings from './voiceover/timings.json';
import words from './voiceover/words.json';
import {CAP, C} from './kit';
import {SCENES} from './scenes';

export const FPS = 30;
type Wd = [number, number, string];
const W = words as Wd[];
export const TT39_FRAMES = Math.ceil(timings.seconds * FPS);

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

export type ShotP = {frame: number; dur: number; cue: (phrase: string) => number};

/** Shot-local frame where `phrase` starts being spoken (throws if absent, so typos surface). */
const makeCue = (start: number, end: number, id: string) => (phrase: string) => {
	const want = phrase.split(/\s+/).map(norm);
	const ws = W.filter((w) => w[0] >= start - 0.05 && w[0] < end);
	for (let i = 0; i + want.length <= ws.length; i++) {
		if (want.every((t, k) => norm(ws[i + k][2]) === t)) return Math.round((ws[i][0] - start) * FPS);
	}
	throw new Error(`cue "${phrase}" not in shot ${id}`);
};

const SH = timings.shots.map((s, i) => {
	const from = Math.round(s.start * FPS);
	const next = i + 1 < timings.shots.length ? Math.round(timings.shots[i + 1].start * FPS) : TT39_FRAMES;
	const end = i + 1 < timings.shots.length ? timings.shots[i + 1].start : timings.seconds;
	return {id: s.id, from, dur: next - from, cue: makeCue(s.start, end, s.id)};
});

const Run: React.FC<{Scene: React.FC<ShotP>; dur: number; cue: ShotP['cue']}> = ({Scene, dur, cue}) => {
	const frame = useCurrentFrame();
	return <Scene frame={frame} dur={dur} cue={cue} />;
};

// Captions: 1-3 word groups, centred low; the word being spoken is yellow.
type Group = {a: number; b: number; w: Wd[]};
const GROUPS: Group[] = (() => {
	const g: Group[] = [];
	let cur: Wd[] = [];
	const flush = () => {
		if (cur.length) g.push({a: cur[0][0], b: cur[cur.length - 1][1], w: cur});
		cur = [];
	};
	W.forEach((w, i) => {
		const prev = W[i - 1];
		if (cur.length && (cur.length >= 3 || (prev && w[0] - prev[1] > 0.3))) flush();
		cur.push(w);
		if (/[.,!?]$/.test(w[2])) flush();
	});
	flush();
	return g;
})();

const Captions: React.FC = () => {
	const frame = useCurrentFrame();
	const t = frame / FPS;
	let gi = -1;
	for (let i = 0; i < GROUPS.length; i++) if (GROUPS[i].a <= t + 0.02) gi = i;
	if (gi < 0) return null;
	const g = GROUPS[gi];
	const nextA = gi + 1 < GROUPS.length ? GROUPS[gi + 1].a : g.b + 0.6;
	const until = nextA - g.b < 0.5 ? nextA : g.b + 0.35;
	if (t > until) return null;
	const pop = Math.min(1, ((t - g.a) * FPS) / 4);
	let act = 0;
	g.w.forEach((w, k) => {
		if (w[0] <= t + 0.02) act = k;
	});
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{position: 'absolute', left: 40, right: 40, top: 1452, display: 'flex', justifyContent: 'center'}}>
				<div
					style={{
						fontFamily: CAP,
						fontWeight: 800,
						fontSize: 64,
						color: '#FFFFFF',
						textShadow: '0 4px 14px rgba(0,0,0,0.85), 0 2px 0 rgba(0,0,0,0.6)',
						transform: `scale(${0.9 + 0.1 * pop})`,
						whiteSpace: 'nowrap',
					}}
				>
					{g.w.map((w, k) => (
						<span key={k} style={{color: k === act ? C.yellow : '#FFFFFF'}}>
							{w[2].replace(/^"|"$/g, '')}
							{k < g.w.length - 1 ? ' ' : ''}
						</span>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};

const Missing: React.FC<{id: string}> = ({id}) => (
	<AbsoluteFill style={{background: '#1A1240', color: '#fff', fontFamily: CAP, fontSize: 80, alignItems: 'center', justifyContent: 'center'}}>{id}</AbsoluteFill>
);

export const EpisodeTT39: React.FC = () => (
	<AbsoluteFill style={{background: C.bg}}>
		{SH.map((s) => {
			const Scene = SCENES[s.id];
			return (
				<Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={s.id}>
					{Scene ? <Run Scene={Scene} dur={s.dur} cue={s.cue} /> : <Missing id={s.id} />}
				</Sequence>
			);
		})}
		<Captions />
		<Audio src={staticFile('tt39-voiceover/voiceover.wav')} />
		<Audio src={staticFile('tt39/music.mp3')} volume={1} />
	</AbsoluteFill>
);
