import React from 'react';
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CAM0, Cam, Cue, Fig as FigT, FPS, Layout, P, ShotDef, VH, VW, figGeom, rad} from './m';

// Vertical story engine: one place for figures, camera, captions and the episode runner.
// Every story adds only its own shots (layouts in shots.ts, drawings in views.tsx).

export const CAP = 'Montserrat';
export const HEAD = 'Anton';
export const fonts = Promise.all([
	loadFont({family: CAP, url: staticFile('fonts/Montserrat-800.woff2'), weight: '800'}),
	loadFont({family: HEAD, url: staticFile('fonts/Anton.woff2'), weight: '400'}),
]);

export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<svg viewBox={`0 0 ${VW} ${VH}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', ...style}}>
		{children}
	</svg>
);

/** World group seen through the layout camera. */
export const CamG: React.FC<{cam?: Cam; children: React.ReactNode}> = ({cam = CAM0, children}) => (
	<g transform={`translate(${VW / 2} ${VH / 2}) rotate(${cam.roll ?? 0}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{children}</g>
);

// ---------- figure renderer (geometry from m.ts) ----------

export type Local = Record<'top' | 'head' | 'hipL' | 'hipR' | 'knee0' | 'foot0' | 'knee1' | 'foot1' | 'shL' | 'shR' | 'elL' | 'hdL' | 'elR' | 'hdR', P> & {hip: number};
/** Figure; `front` draws in the figure's own (local, unmirrored) coordinates over the front hand. */
export const Figure: React.FC<{f: FigT; children?: React.ReactNode; front?: (L: Local) => React.ReactNode}> = ({f, children, front}) => {
	const g = figGeom(f) as ReturnType<typeof figGeom> & {local: Local};
	const L = g.local;
	const color = f.color ?? '#07080A';
	const s = f.s ?? 1;
	const sx = f.flip ? -s : s;
	const ln = (a: P, b: P, w: number, k: string, c = color) => <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
	const {top, head, hipL, hipR} = L;
	const tilt = Math.atan2(head[0] - top[0], -(head[1] - top[1]));
	const torso = `M${top[0] - 27} ${top[1] - 2} L${top[0] + 27} ${top[1] - 2} L${hipL[0] + 22} ${L.hip + 6} L${hipR[0] - 22} ${L.hip + 6} Z`;
	const coat = f.coat ? `M${top[0] - 29} ${top[1] - 2} L${top[0] + 29} ${top[1] - 2} L${hipL[0] + 34} ${L.hip + 58} L${hipR[0] - 34} ${L.hip + 58} Z` : null;
	const rim = f.rim;
	const hx = head[0];
	const hy = head[1];
	return (
		<g transform={`translate(${f.x} ${f.y}) rotate(${f.rot ?? 0}) scale(${sx} ${s})`} opacity={f.opacity ?? 1}>
			{/* back limbs */}
			{ln(hipR, L.knee1, 24, 'l1a')}
			{ln(L.knee1, L.foot1, 22, 'l1b')}
			{ln(L.shR, L.elR, 16, 'a1a')}
			{ln(L.elR, L.hdR, 15, 'a1b')}
			{f.hair === 'long' ? <path d={`M${hx - 24} ${hy - 6} q-10 40 -4 62 q14 -6 26 -10 Z`} fill={color} /> : null}
			{coat ? <path d={coat} fill={color} /> : null}
			<path d={torso} fill={color} />
			{ln(hipL, L.knee0, 24, 'l0a')}
			{ln(L.knee0, L.foot0, 22, 'l0b')}
			<rect x={top[0] - 7} y={top[1] - 16} width={14} height={18} fill={color} />
			<ellipse cx={hx} cy={hy} rx={24} ry={26} fill={color} transform={`rotate(${(tilt * 180) / Math.PI} ${hx} ${hy})`} />
			{f.hair === 'side' ? <path d={`M${hx - 26} ${hy - 2} Q${hx - 22} ${hy - 34} ${hx + 6} ${hy - 30} Q${hx + 26} ${hy - 28} ${hx + 24} ${hy - 12} L${hx - 4} ${hy - 22} Z`} fill={color} /> : null}
			{f.hair === 'bun' ? <circle cx={hx - 16} cy={hy - 20} r={11} fill={color} /> : null}
			{f.hair === 'long' ? <path d={`M${hx - 25} ${hy} Q${hx - 20} ${hy - 34} ${hx + 8} ${hy - 30} Q${hx + 22} ${hy - 26} ${hx + 25} ${hy - 8} Q${hx + 4} ${hy - 22} ${hx - 25} ${hy} Z`} fill={color} /> : null}
			{/* nose so a silhouette reads its facing */}
			<path d={`M${hx + 22} ${hy - 4} l9 9 l-9 3 Z`} fill={color} />
			{f.glasses ? <line x1={hx + 6} y1={hy - 4} x2={hx + 24} y2={hy - 4} stroke={rim ?? '#9FB3C8'} strokeWidth={3} opacity={0.9} /> : null}
			{rim ? (
				<g fill="none" stroke={rim} strokeLinecap="round" opacity={0.75}>
					<path d={`M${hx - 20} ${hy - 16} A26 26 0 0 1 ${hx + 18} ${hy - 18}`} strokeWidth={3} />
					<line x1={top[0] + 26} y1={top[1]} x2={(f.coat ? hipL[0] + 32 : hipL[0] + 21)} y2={L.hip + (f.coat ? 54 : 4)} strokeWidth={2.5} />
				</g>
			) : null}
			{f.coat ? <line x1={top[0] + 10} y1={top[1]} x2={hipL[0] + 12} y2={L.hip + 56} stroke={rim ?? '#3A4250'} strokeWidth={2} opacity={0.7} /> : null}
			{children}
			{ln(L.shL, L.elL, 16, 'a0a')}
			{ln(L.elL, L.hdL, 15, 'a0b')}
			{front ? front(L) : null}
		</g>
	);
};

/** Draw every figure of a layout in layer order. */
export const Figs: React.FC<{lay: Layout; only?: (f: FigT) => boolean; fronts?: Record<string, (L: Local) => React.ReactNode>}> = ({lay, only, fronts}) => (
	<>
		{[...lay.figs]
			.filter((f) => (only ? only(f) : true))
			.sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0))
			.map((f) => (
				<Figure key={f.id} f={f} front={fronts?.[f.id]} />
			))}
	</>
);

/** Hand position (world) of a figure: 0 = front hand, 1 = back hand. */
export const hand = (f: FigT, which: 0 | 1 = 0) => figGeom(f).hands[which];

// ---------- light ----------

export const Glow: React.FC<{x: number; y: number; r: number; color: string; a?: number; id: string}> = ({x, y, r, color, a = 0.6, id}) => (
	<g>
		<defs>
			<radialGradient id={id}>
				<stop offset="0" stopColor={color} stopOpacity={a} />
				<stop offset="0.45" stopColor={color} stopOpacity={a * 0.35} />
				<stop offset="1" stopColor={color} stopOpacity={0} />
			</radialGradient>
		</defs>
		<circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
	</g>
);

export const Grade: React.FC<{tint: string; a: number; vig?: number}> = ({tint, a, vig = 0.7}) => (
	<g pointerEvents="none">
		<defs>
			<radialGradient id="vkvig" cx="0.5" cy="0.46" r="0.75">
				<stop offset="0.55" stopColor="#000" stopOpacity={0} />
				<stop offset="1" stopColor="#000" stopOpacity={vig} />
			</radialGradient>
		</defs>
		<rect width={VW} height={VH} fill={tint} opacity={a} style={{mixBlendMode: 'multiply'}} />
		<rect width={VW} height={VH} fill="url(#vkvig)" />
	</g>
);

/** Film grain: cheap noise from a few hashed dots that change every frame. */
export const Grain: React.FC<{frame: number; a?: number}> = ({frame, a = 0.06}) => {
	const dots = [];
	let s = (frame * 7919) % 233280;
	for (let i = 0; i < 160; i++) {
		s = (s * 9301 + 49297) % 233280;
		const x = (s / 233280) * VW;
		s = (s * 9301 + 49297) % 233280;
		const y = (s / 233280) * VH;
		dots.push(<rect key={i} x={x} y={y} width={2} height={2} fill={i % 2 ? '#fff' : '#000'} opacity={a * 2} />);
	}
	return <g pointerEvents="none">{dots}</g>;
};

// ---------- episode runner ----------

type Wd = [number, number, string];
type Timings = {seconds: number; shots: {id: string; start: number}[]};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]/g, '');

export const makeCue = (W: Wd[], start: number, end: number, id: string): Cue => (phrase: string) => {
	const want = phrase.split(/\s+/).map(norm);
	const ws = W.filter((w) => w[0] >= start - 0.05 && w[0] < end);
	for (let i = 0; i + want.length <= ws.length; i++) {
		if (want.every((t, k) => norm(ws[i + k][2]) === t)) return Math.round((ws[i][0] - start) * FPS);
	}
	throw new Error(`cue "${phrase}" not in shot ${id}`);
};

export const shotTable = (timings: Timings, W: Wd[], tail = 0) => {
	const total = Math.ceil((timings.seconds + tail) * FPS);
	return {
		total,
		shots: timings.shots.map((s, i) => {
			const from = Math.round(s.start * FPS);
			const next = i + 1 < timings.shots.length ? Math.round(timings.shots[i + 1].start * FPS) : total;
			const end = i + 1 < timings.shots.length ? timings.shots[i + 1].start : timings.seconds + tail;
			return {id: s.id, from, dur: next - from, cue: makeCue(W, s.start, end, s.id)};
		}),
	};
};

export type ViewP = {frame: number; dur: number; cue: Cue; lay: Layout};
export type View = React.FC<ViewP>;

const Run: React.FC<{def: ShotDef; View: View; dur: number; cue: Cue}> = ({def, View, dur, cue}) => {
	const frame = useCurrentFrame();
	const lay = def.layout(frame, dur, cue);
	return <View frame={frame} dur={dur} cue={cue} lay={lay} />;
};

// Captions: 1-3 word groups in the caption band; the word being spoken is yellow.
type Group = {a: number; b: number; w: Wd[]};
const groups = (W: Wd[]): Group[] => {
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
};

export const CAPTION_TOP = 1450;
const Captions: React.FC<{W: Wd[]; hide?: (t: number) => boolean}> = ({W, hide}) => {
	const G = React.useMemo(() => groups(W), [W]);
	const frame = useCurrentFrame();
	const t = frame / FPS;
	if (hide?.(t)) return null;
	let gi = -1;
	for (let i = 0; i < G.length; i++) if (G[i].a <= t + 0.02) gi = i;
	if (gi < 0) return null;
	const g = G[gi];
	const nextA = gi + 1 < G.length ? G[gi + 1].a : g.b + 0.6;
	const until = nextA - g.b < 0.5 ? nextA : g.b + 0.35;
	if (t > until) return null;
	const pop = Math.min(1, ((t - g.a) * FPS) / 4);
	let act = 0;
	g.w.forEach((w, k) => {
		if (w[0] <= t + 0.02) act = k;
	});
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{position: 'absolute', left: 60, right: 60, top: CAPTION_TOP, display: 'flex', justifyContent: 'center'}}>
				<div
					style={{
						fontFamily: CAP,
						fontWeight: 800,
						fontSize: 66,
						lineHeight: 1.05,
						textAlign: 'center',
						color: '#fff',
						textTransform: 'uppercase',
						letterSpacing: 0.5,
						WebkitTextStroke: '10px #000',
						paintOrder: 'stroke fill',
						textShadow: '0 6px 18px rgba(0,0,0,0.6)',
						transform: `scale(${0.86 + 0.14 * pop})`,
					}}
				>
					{g.w.map((w, k) => (
						<span key={k} style={{color: k === act ? '#F7B731' : '#fff'}}>
							{w[2].replace(/[.,!?]$/, '')}
							{k < g.w.length - 1 ? ' ' : ''}
						</span>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const makeEpisode = (o: {timings: Timings; words: Wd[]; defs: ShotDef[]; views: Record<string, View>; voice: string; music?: string; tail?: number; hideCaps?: (t: number) => boolean}) => {
	const T = shotTable(o.timings, o.words, o.tail ?? 0);
	const byId = Object.fromEntries(o.defs.map((d) => [d.id, d]));
	const Ep: React.FC = () => (
		<AbsoluteFill style={{background: '#000'}}>
			{T.shots.map((s) => {
				const def = byId[s.id];
				const V = o.views[s.id];
				if (!def || !V) throw new Error(`shot ${s.id} missing layout or view`);
				return (
					<Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={s.id}>
						<Run def={def} View={V} dur={s.dur} cue={s.cue} />
					</Sequence>
				);
			})}
			<Captions W={o.words} hide={o.hideCaps} />
			<Audio src={staticFile(o.voice)} />
			{o.music ? <Audio src={staticFile(o.music)} /> : null}
		</AbsoluteFill>
	);
	return {Ep, frames: T.total, table: T};
};

export {rad};
