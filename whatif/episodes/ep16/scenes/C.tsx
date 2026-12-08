import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Many, type Copy} from '../../../three/many';
import {Glow, T} from '../../../three/toon';
import {Choice} from '../../ep10/scenes/kit';
import {ScalePanel, Studio, TX} from './art';
import {HeraYou} from './B';
import {BOULDER_GEOMS, Didymos, Dimorphos, DustPuff, Hera, Lander, You, add, look, onRock, orbitAt, rnd, type V3} from './kit';
import {SpaceShot, SurfShot, part} from './sets';

// Part C: the tumble, the boulders, your choice, letting go of Hera,
// touching down, the scale, and the glove that takes four minutes to fall.

// ---------------------------------------------------------------- tumble

export const Tumble: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const before = cue(l0, 'Before the crash');
	const now = cue(l0, "Now it's tumbling");
	const nobody = cue(l0, 'nobody fully');
	if (frame < now) {
		const {f, d} = part(frame, 0, now);
		const a = 0.3 + f * 0.006;
		const dimo = orbitAt(a);
		const mark = add(dimo, [-Math.cos(a), 0, Math.sin(a)], 100);
		return (
			<SpaceShot
				frame={f}
				dur={d}
				lines={lines}
				size={1500}
				angles={[look([900, 2300, 2600], [350, 0, -250], 50)]}
				near={
					<>
						<Didymos spin={f * 0.01} />
						<Dimorphos at={dimo} spin={[0, a, 0]} />
						<Glow shape={{kind: 'sphere', r: 26, seg: 16}} color="#FFD84A" position={mark} />
						<Glow shape={{kind: 'sphere', r: 70, seg: 16}} color="#FFD84A" position={mark} opacity={0.25} />
					</>
				}
				overlay={() => <Label text="BEFORE: SAME SIDE ALWAYS FACING DIDYMOS" x={960} y={820} size={46} frame={frame} at={before + 10} color={UI.yellow} />}
			/>
		);
	}
	const {f, d} = part(frame, now, dur);
	return (
		<>
			<SpaceShot
				frame={f}
				dur={d}
				lines={lines}
				size={200}
				angles={[look([-240, 100, 300], [0, 0, 0], 40)]}
				near={<Dimorphos post spin={[Math.sin(f * 0.02) * 0.6 + f * 0.004, f * 0.011, Math.cos(f * 0.015) * 0.4]} />}
				overlay={() => (
					<>
						<Big text="NOW: TUMBLING" x={960} y={230} size={92} frame={f} at={6} color={UI.orange} />
						<Label text="NOBODY FULLY UNDERSTANDS IT YET" x={960} y={820} size={48} frame={frame} at={nobody} color={UI.cream} />
					</>
				)}
			/>
			<Sound name="whoosh" at={now} volume={0.2} />
		</>
	);
};

// ---------------------------------------------------------------- boulders

/** Loose boulders drifting round the pair. */
export const Drifters: React.FC<{frame: number; n?: number; c: V3; spread?: number; smin?: number}> = ({frame, n = 260, c, spread = 700, smin = 3}) => {
	const items = useMemo(() => Array.from({length: n}, (_, i) => i), [n]);
	const out: Copy[][] = [[], [], []];
	items.forEach((i) => {
		const a = rnd(i * 1.7) * Math.PI * 2;
		const r = 140 + Math.pow(rnd(i * 2.3), 0.7) * spread;
		const y = (rnd(i * 3.1) - 0.5) * spread * 0.35;
		const w = 0.0008 + rnd(i * 4.4) * 0.0012;
		const aa = a + frame * w;
		const s = smin * (1 + Math.pow(rnd(i * 5.9), 3) * 3);
		out[i % 3].push({p: [c[0] + Math.cos(aa) * r, c[1] + y, c[2] - Math.sin(aa) * r], s: [s, s * 0.7, s * 0.85], r: [frame * 0.01 * rnd(i), i, frame * 0.007], c: ['#8E8880', '#7A746E', '#9C968C'][i % 3]});
	});
	return (
		<>
			{out.map((it, j) => (
				<Many key={j} kind={`drift${j}-${it.length}`} geom={BOULDER_GEOMS[j]} items={it} color="#FFFFFF" outline={0.3} />
			))}
		</>
	);
};

export const Boulders: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const hundreds = cue(l0, 'Hundreds');
	const dimo = orbitAt(1.0);
	return (
		<SpaceShot
			frame={frame}
			dur={dur}
			lines={lines}
			size={1500}
			angles={[look(add(dimo, [700, 260, 900]), add(dimo, [-300, -80, -200]), 46, {dyaw: 5})]}
			near={
				<>
					<Didymos />
					<Dimorphos at={dimo} post spin={[0.3, frame * 0.004, 0.1]} />
					<Drifters frame={frame} c={dimo} />
				</>
			}
			overlay={() => <Big text="HUNDREDS OF BOULDERS" x={960} y={830} size={80} frame={frame} at={hundreds} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- choice

export const ChoiceShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const a = cue(l0, 'Stay safely');
	const b = cue(l0, 'Or climb');
	const go = cue(l0, 'You go for it');
	return (
		<>
			<SpaceShot
				frame={frame}
				dur={dur}
				lines={lines}
				size={40}
				angles={[look([9.5, 3.5, 10.5], [0, -2.2, 0], 50, {dyaw: 6})]}
				near={
					<>
						<HeraYou frame={frame} s={2} rot={[0, 0.75 + Math.PI, 0]} wave={frame > go} />
						<group position={[0, -170, 0]}>
							<Dimorphos post spin={[0.4, frame * 0.002, 0.2]} />
						</group>
					</>
				}
				overlay={() => <Choice frame={frame} at={a} a="STAY IN ORBIT" b="LAND ON IT" pick="b" pickAt={go} y={800} />}
			/>
			<Sound name="pop" at={a} volume={0.25} />
			<Sound name="pop" at={b} volume={0.25} />
			<Sound name="chime" at={go} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- release

const HERA_UP = 26;

export const Release: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const few = cue(l0, 'Only a few');
	const any = cue(l0, 'Any faster');
	const t = span(frame, 20, dur, (x) => x);
	const ly = HERA_UP - 3.2 - t * 4;
	return (
		<SurfShot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={[look([11, HERA_UP - 4, 15], [0, HERA_UP - 4.5, 0], 50, {ddist: -1})]}
			near={
				<>
					<Hera at={[0, HERA_UP, 0]} s={1.8} rot={[0, 0.6, 0]} />
					<Lander at={[0, ly, 0]} rot={[0, 0.5, 0]} legs={span(frame, 30, 90)}>
						<You position={[0, 0.36, 0]} sit face={frame > any ? 'scared' : 'determined'} />
					</Lander>
				</>
			}
			overlay={() => (
				<>
					<Label text="A FEW CENTIMETRES A SECOND" x={960} y={820} size={54} frame={frame} at={few} until={any - 4} color={UI.cyan} />
					<Label text="TOO FAST = LOST IN SPACE" x={960} y={820} size={54} frame={frame} at={any + 6} color={UI.red} />
				</>
			)}
		/>
	);
};

// ---------------------------------------------------------------- touchdown

/** The lander's bounce: height of its feet off the ground over the shot. */
const bounceY = (frame: number, down: number) => {
	if (frame < down) return lerp(3.2, 0, span(frame, 0, down, (t) => t));
	const t = frame - down;
	const hop = 150;
	if (t < hop) return 1.3 * Math.sin((t / hop) * Math.PI);
	const t2 = t - hop;
	if (t2 < 90) return 0.35 * Math.sin((t2 / 90) * Math.PI);
	return 0;
};

export const Touchdown: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const down = cue(l0, 'You touch down');
	const bounce = cue(l0, 'And you bounce');
	const nothing = cue(l0, 'almost nothing');
	const y = bounceY(frame, down + 8);
	return (
		<>
			<SurfShot
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				big={[[-5, -6, 2.4], [6, -9, 3.5]]}
				angles={[look([6.5, 1.4, 8.5], [0, 1.3, 0], 46, {ddist: -1})]}
				near={
					<>
						<Lander at={onRock(0, 0, 0.98 + y)} rot={[Math.sin(frame * 0.02) * 0.04, 0.5, 0]}>
							<You position={[0, 0.36, 0]} sit face={frame > bounce ? 'happy' : 'determined'} armL={frame > bounce ? [140, 30] : undefined} armR={frame > bounce ? [140, 30] : undefined} />
						</Lander>
						<DustPuff at={onRock(0, 0)} t={frame - down - 8} n={60} r={3} seed={2} />
						<DustPuff at={onRock(0, 0)} t={frame - down - 158} n={40} r={2} seed={3} />
					</>
				}
				overlay={() => (
					<>
						<Label text="TOUCHDOWN" x={960} y={230} size={54} frame={frame} at={down + 8} until={bounce} color={UI.green} />
						<Big text="BOING… SLOWLY" x={960} y={230} size={84} frame={frame} at={bounce + 6} color={UI.yellow} />
						<Label text="ALMOST NO GRAVITY" x={960} y={820} size={52} frame={frame} at={nothing} color={UI.cream} />
					</>
				)}
			/>
			<Sound name="thud" at={down + 8} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- gravity

export const Gravity: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const scale = cue(l0, 'On a scale');
	const clip = cue(l0, 'less than a paperclip');
	return (
		<Studio>
			<Big text="200,000× WEAKER GRAVITY" x={960} y={170} size={86} frame={frame} at={6} color={UI.yellow} />
			<ScalePanel frame={frame} at={scale} clip={clip} />
			<Label text="YOU, ON DIMORPHOS" x={560} y={900} size={42} frame={frame} at={scale + 6} color={UI.cream} />
			<Label text="A PAPERCLIP, ON EARTH" x={1360} y={900} size={42} frame={frame} at={clip + 6} color={UI.cream} />
			<Sound name="pop" at={scale} volume={0.2} />
			<Sound name="pop" at={clip} volume={0.2} />
		</Studio>
	);
};

// ---------------------------------------------------------------- drop

/** A spacesuit glove. */
const Glove: React.FC<{at: V3; rot?: V3}> = ({at, rot = [0, 0, 0]}) => (
	<group position={at} rotation={rot}>
		<T shape={{kind: 'box', w: 0.13, h: 0.16, d: 0.07, round: 0.03}} color="#D8DEE8" outline={0.008} />
		<T shape={{kind: 'cyl', r: 0.07, h: 0.08, seg: 16}} color="#FF8A2A" position={[0, -0.11, 0]} outline={0.006} />
		{[-0.045, -0.015, 0.015, 0.045].map((x) => (
			<T key={x} shape={{kind: 'capsule', r: 0.016, len: 0.06}} color="#D8DEE8" position={[x, 0.11, 0]} outline={0.005} />
		))}
		<T shape={{kind: 'capsule', r: 0.018, len: 0.05}} color="#D8DEE8" position={[0.08, 0.02, 0]} rotation={[0, 0, -0.8]} outline={0.005} />
	</group>
);

const G = 9.81 / 200000;
const H0 = 1.45;
const T_LAND = Math.sqrt((2 * H0) / G);

export const Drop: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const go = cue(l0, 'If you let go') + 24;
	const four = cue(l0, 'about four minutes');
	const earth = cue(l0, 'On Earth');
	const speed = T_LAND / Math.max(1, (earth - 10 - go) / 30);
	const T = Math.max(0, ((frame - go) / 30) * speed);
	const landed = T >= T_LAND;
	const gy = landed ? 0.04 : H0 - 0.5 * G * T * T;
	const gp: V3 = add(onRock(0.62, -0.15), [0, gy, 0]);
	const mm = Math.floor(Math.min(T, T_LAND) / 60);
	const ss = Math.floor(Math.min(T, T_LAND) % 60);
	return (
		<>
			<SurfShot
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				big={[[-3.5, -5, 2.2]]}
				angles={[look([2.7, 1.2, 2.9], [0.2, 0.9, -0.1], 40, {ddist: -0.3})]}
				near={
					<>
						<You position={onRock(0, 0)} turn={0.35} face={landed ? 'happy' : 'shocked'} armR={frame < go ? [80, 10] : [40, 10]} look={[0.2, 0.4]} headUp={-10} />
						<group scale={1}><Glove at={gp} rot={[0.3, 0.4 + T * 0.004, landed ? 1.4 : T * 0.003]} /></group>
						<Lander at={onRock(-3.2, -3.4, 0.98)} rot={[0, 0.8, 0]} />
					</>
				}
				overlay={() =>
					frame >= go ? (
						<AbsoluteFill>
							<div style={{position: 'absolute', left: 1520, top: 300, transform: 'translate(-50%, -50%)', background: 'rgba(10,6,24,0.88)', border: `4px solid ${landed ? UI.green : UI.cyan}`, borderRadius: 22, padding: '14px 30px', textAlign: 'center'}}>
								<div style={TX(30, UI.cream)}>{landed ? 'LANDED' : 'FALLING…'}</div>
								<div style={{...TX(84, landed ? UI.green : UI.cyan), marginTop: 6}}>
									{mm}:{String(ss).padStart(2, '0')}
								</div>
								<div style={{...TX(26, UI.yellow), marginTop: 6}}>SPED UP ×{Math.round(speed)}</div>
							</div>
							<Label text="ABOUT 4 MINUTES TO LAND" x={760} y={820} size={50} frame={frame} at={four} until={earth - 4} color={UI.yellow} />
							<Label text="ON EARTH: ½ A SECOND" x={760} y={820} size={50} frame={frame} at={earth + 4} color={UI.orange} />
						</AbsoluteFill>
					) : null
				}
			/>
			<Sound name="tick" at={go} volume={0.2} />
		</>
	);
};

export {Glove};
