import React from 'react';
import {AbsoluteFill} from 'remotion';
import * as THREE from 'three';
import {cue, Finish, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Many, type Copy} from '../../../three/many';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow, T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {Aerial, Tag, YourBoat} from './A';
import {SlidePanel, Studio} from './art';
import {Backdrop, BayWave, BG13, LIGHT13, LocalShore, rnd, Rockfall, RUNUP, Runup, Sea13, SPOT, Spray, WaveWall, type V3} from './kit';

// Part B: the earthquake, the rockfall, the run-up splash, the glacier, what
// run-up means, the wave, the stuck anchor and the choice.

/** The bay seen from your boat: the sea, both shores and the mountains. */
export const BoatSet: React.FC<{frame: number; color?: string; bare?: number}> = ({frame, color, bare = 0}) => (
	<group>
		<Sea13 frame={frame} color={color} />
		<LocalShore at={[-330, 0, 0]} rotY={Math.PI / 2} x0={-900} x1={300} seed={3} bare={bare} />
		<LocalShore at={[330, 0, 0]} rotY={-Math.PI / 2} x0={-300} x1={900} seed={5} bare={bare} />
		<Backdrop />
	</group>
);

/** Avalanches pouring down the far mountains (white clouds sliding down). */
const Avalanches: React.FC<{frame: number; k: number}> = ({frame, k}) => {
	if (k <= 0.01) return null;
	const items: Copy[] = [];
	for (let i = 0; i < 14; i++) {
		const x = (rnd(i * 1.7) - 0.5) * 1600;
		const z = -820 - rnd(i * 2.3) * 60;
		const t = ((frame * 0.006 + rnd(i * 3.1)) % 1) * k;
		for (let j = 0; j < 8; j++) items.push({p: [x + j * 10, 380 - t * 330 - j * 22, z + 40 + j * 4], s: 26 + j * 7});
	}
	return <Many kind="avalanche" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={items} color="#F4F4FA" outline={0} />;
};

// ---------------------------------------------------------------- the quake

export const Quake: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const eq = cue(l0, "It's an earthquake");
	const aval = cue(l0, 'On the mountains');
	const minute = cue(l0, 'It goes on');
	const shake = span(frame, 4, 14) * (1 - span(frame, dur - 30, dur));
	const j = (n: number) => Math.sin(frame * 2.3 + n) * Math.sin(frame * 0.7 + n * 2);
	const angles: Angle3[] = [
		lookFrom([1.8 + j(1) * 0.12 * shake, 3.4 + j(2) * 0.1 * shake, 11.5], [0, 2.4, 3.4], 40),
		lookFrom([30 + j(3) * 0.8 * shake, 8 + j(4) * 0.6 * shake, 40], [0, 60, -600], 40),
		lookFrom([1.8 + j(5) * 0.12 * shake, 3.4, 11.5], [0, 2.4, 3.4], 40),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, aval - 3, minute - 3]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 3000)}
				bg={BG13.dusk}
				blur={0}
				far={
					<group>
						<BoatSet frame={frame} color="#3A6E98" />
						<Avalanches frame={frame} k={span(frame, aval - 20, aval + 20)} />
					</group>
				}
				near={
					<group>
						<YourBoat frame={frame} face="scared" sonFace="scared" chain={0} turn={0.4} sonTurn={-0.2} roll={j(7) * 0.05 * shake} pitch={j(8) * 0.03 * shake} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="10:16 PM" x={960} y={200} size={100} frame={frame} at={4} until={eq - 4} color={UI.red} />
						<Big text="EARTHQUAKE · ABOUT MAGNITUDE 8" x={960} y={200} size={72} frame={frame} at={eq + 4} until={aval - 4} color={UI.yellow} />
						<Label text="AVALANCHES ON EVERY MOUNTAIN" x={960} y={200} size={48} frame={frame} at={aval + 6} until={minute - 4} color={UI.cream} />
						<Label text="AT LEAST A MINUTE OF SHAKING" x={960} y={200} size={48} frame={frame} at={minute + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="boom" at={4} volume={0.45} />
			<Sound name="thud" at={aval} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- the rockfall

export const Fall: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const slab = cue(l0, 'A slab');
	const pyr = cue(l0, "That's about");
	const crash = cue(l0, 'Far away');
	const t = span(frame, slab + 10, pyr - 10, (x) => x * x);
	const angles: Angle3[] = [lookFrom([10, 60, 10], [-30, 4, -62], 44, {ddist: -6}), lookFrom([-8, 18, -48], [-32, 10, -66], 46, {dyaw: -5}), lookFrom([60, 50, 60], [-20, 0, -50], 40)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, slab - 3, crash - 3]}
				angles={angles}
				light={LIGHT13.dusk([-30, 0, -60], 700)}
				bg={BG13.dusk}
				blur={0}
				far={<Aerial frame={frame} runup={t >= 1 ? 0.15 : 0} boats={false} />}
				near={
					<group>
						<Rockfall t={t} />
					</group>
				}
				overlay={(cam) => (
					<AbsoluteFill>
						<Tag cam={cam} p={[-30, 20, -66]} frame={frame} at={8} until={slab - 4} text="GILBERT INLET" color={UI.cyan} />
						<Label text="A SLAB OF MOUNTAIN, HALF A MILE WIDE" x={960} y={200} size={48} frame={frame} at={slab + 4} until={pyr - 4} color={UI.cream} />
						{frame >= pyr ? <Pyramids frame={frame} at={pyr} /> : null}
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={slab + 10} volume={0.4} />
			<Sound name="boom" at={pyr - 10} volume={0.6} />
		</>
	);
};

/** A dozen pyramids pop up in a row: the rock volume. */
const Pyramids: React.FC<{frame: number; at: number}> = ({frame, at}) => (
	<AbsoluteFill>
		<div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', gap: 14}}>
			{Array.from({length: 12}, (_, i) => {
				const k = span(frame, at + i * 3, at + i * 3 + 8);
				return (
					<svg key={i} width={110} height={100} style={{opacity: k, transform: `translateY(${(1 - k) * 40}px)`}}>
						<path d="M 55 6 L 106 96 L 4 96 Z" fill="#E8C878" stroke="#0A0614" strokeWidth={6} />
						<path d="M 55 6 L 70 96 L 106 96 Z" fill="#C8A458" />
					</svg>
				);
			})}
		</div>
		<Big text="ABOUT A DOZEN GREAT PYRAMIDS OF ROCK" x={960} y={870} size={58} frame={frame} at={at + 20} color={UI.yellow} />
	</AbsoluteFill>
);

// ---------------------------------------------------------------- the run-up splash

/** The Empire State Building, as a pale ghost for scale, 1,454 ft to the tip. */
export const EmpireState: React.FC<{at: V3; k: number}> = ({at, k}) => {
	if (k <= 0.01) return null;
	const H = RUNUP * (1454 / 1720);
	return (
		<group position={at} scale={[1, k, 1]}>
			<Glow shape={{kind: 'box', w: 2.4, h: H * 0.58, d: 1.6}} color="#E8ECFF" position={[0, H * 0.29, 0]} opacity={0.85} />
			<Glow shape={{kind: 'box', w: 1.7, h: H * 0.2, d: 1.2}} color="#E8ECFF" position={[0, H * 0.68, 0]} opacity={0.85} />
			<Glow shape={{kind: 'box', w: 1.0, h: H * 0.08, d: 0.8}} color="#E8ECFF" position={[0, H * 0.82, 0]} opacity={0.85} />
			<Glow shape={{kind: 'box', w: 0.2, h: H * 0.14, d: 0.2}} color="#E8ECFF" position={[0, H * 0.93, 0]} opacity={0.85} />
		</group>
	);
};

export const Splash: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const shoots = cue(l0, 'It shoots up');
	const until = cue(l0, "until it's");
	const esb = cue(l0, "That's higher");
	const k = span(frame, shoots - 10, until + 30, (x) => 1 - (1 - x) * (1 - x));
	const angles: Angle3[] = [lookFrom([-14, 12, -40], [-48, 8, -64], 46, {ddist: -3}), lookFrom([-22, 9, -38], [-46, 8, -60], 42)];
	const ft = Math.round(1720 * k);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, esb - 3]}
				angles={angles}
				light={LIGHT13.dusk([-40, 0, -60], 700)}
				bg={BG13.dusk}
				blur={0}
				far={<Aerial frame={frame} runup={k} boats={false} />}
				near={
					<group>
						<Runup k={k} frame={frame} fade={span(frame, esb + 40, dur)} />
						<EmpireState at={[-39.5, 0, -56]} k={span(frame, esb, esb + 20)} />
					</group>
				}
				overlay={(cam) => (
					<AbsoluteFill>
						{frame < esb ? <Count from={0} to={ft} x={960} y={860} size={110} frame={frame} at={0} dur={1} suffix=" FT" color={UI.yellow} /> : null}
						{frame >= esb ? <Big text="1,720 FT" x={960} y={860} size={110} frame={frame} at={esb} color={UI.yellow} /> : null}
						<Tag cam={cam} p={[-39.5, RUNUP * 0.86 + 1.2, -56]} frame={frame} at={esb + 16} text="EMPIRE STATE BUILDING, WITH ITS ANTENNA" color={UI.cream} size={30} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={shoots - 6} volume={0.5} />
			<Sound name="splash" at={shoots} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- the glacier

export const Ice: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const tears = cue(l0, 'and tears');
	const boats = cue(l0, 'From the boats');
	const fall = span(frame, tears, tears + 40, (x) => x * x);
	const angles: Angle3[] = [lookFrom([-30, 7, -58], [-39, 3.5, -75], 46), lookFrom([10, 4, 64], [-38, 10, -80], 30)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, boats - 3]}
				angles={angles}
				light={LIGHT13.dusk([-40, 0, -70], 700)}
				bg={BG13.dusk}
				blur={0}
				far={<Aerial frame={frame} runup={1} boats={false} />}
				near={
					<group>
						{/* the glacier front: a jagged cliff of blue ice; a slice of it breaks away and crashes into the water */}
						{Array.from({length: 12}, (_, i) => {
							const x = -44.2 + i * 1.04;
							const h = 4.2 + rnd(i * 2.3) * 2.2;
							const breaks = i >= 3 && i <= 8;
							const f = breaks ? span(frame, tears + (i - 3) * 3, tears + (i - 3) * 3 + 34, (t) => t * t) : 0;
							if (f >= 1) return null;
							const col = ['#BFE4F4', '#9FD0EC', '#E4F6FF', '#8CC4E6'][i % 4];
							return (
								<group key={i} position={[x, h / 2 - f * 6, -74.4 + (breaks ? 1.2 : 0) + f * 3.5]} rotation={[f * 1.3, 0, (rnd(i * 5.1) - 0.5) * 0.12]}>
									<T shape={{kind: 'box', w: 1.1, h, d: breaks ? 1.2 : 2.4}} color={col} outline={0.04} />
									<T shape={{kind: 'box', w: 0.16, h: h * 0.7, d: 0.05}} color="#5A9AC8" position={[0.2, -h * 0.1, (breaks ? 0.6 : 1.2) + 0.03]} />
								</group>
							);
						})}
						<Spray frame={frame} at={[-38.5, 0.5, -71]} k={span(frame, tears + 20, tears + 34) * (1 - span(frame, tears + 70, tears + 120))} r={7} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE LITUYA GLACIER" x={960} y={200} size={48} frame={frame} at={6} until={tears - 4} color={UI.cream} />
						<Big text="ABOUT 1,300 FT OF ICE, GONE" x={960} y={860} size={76} frame={frame} at={tears + 10} until={boats - 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={tears} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- what run-up means

export const RunupPanel: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const throwIt = cue(l0, 'Throw a bucket');
	const called = cue(l0, "That's called");
	const mtn = cue(l0, 'This time');
	const k1 = span(frame, throwIt + 10, called - 6);
	const k2 = span(frame, mtn + 14, mtn + 50);
	const m = span(frame, mtn, mtn + 12);
	return (
		<AbsoluteFill>
			<Studio>
				<SlidePanel frame={frame >= mtn ? frame - mtn : frame - throwIt} k={frame >= mtn ? k2 : k1} mountain={m} />
				<Big text="NOT A WAVE 1,720 FT TALL" x={960} y={200} size={80} frame={frame} at={4} until={throwIt - 4} color={UI.red} />
				<Big text="RUN-UP" x={960} y={200} size={110} frame={frame} at={called + 4} until={mtn - 4} color={UI.yellow} />
				<Label text="HOW HIGH WATER CLIMBS A SLOPE" x={960} y={330} size={46} frame={frame} at={called + 12} until={mtn - 4} color={UI.cream} />
				<Big text="THE BUCKET WAS A MOUNTAIN" x={960} y={200} size={80} frame={frame} at={mtn + 20} color={UI.yellow} />
			</Studio>
			<Sound name="splash" at={throwIt + 10} volume={0.45} />
			<Sound name="splash" at={mtn + 14} volume={0.55} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- the wave

export const Wave: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fast = cue(l0, "and it's coming");
	const you = cue(l0, 'Straight toward');
	const front = lerp(-50, 22, span(frame, 0, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([0, 70, 80], [0, 0, -20], 42, {ddist: -6}), lookFrom([24, 30, front + 46], [3, 0, front + 4], 42)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, fast - 3]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 700)}
				bg={BG13.dusk}
				blur={0}
				far={<Aerial frame={frame} front={front} runup={1} />}
				near={<BayWave z={front} frame={frame} h={1.0} />}
				overlay={(cam) => (
					<AbsoluteFill>
						<Label text="ABOUT 100 FT TALL" x={960} y={200} size={52} frame={frame} at={6} until={fast - 4} color={UI.cream} />
						<Big text="OVER 100 MPH" x={960} y={200} size={100} frame={frame} at={fast + 4} until={you - 4} color={UI.red} />
						<Tag cam={cam} p={[SPOT.edrie[0], 2.5, SPOT.edrie[2]]} frame={frame} at={you} text="YOU" color={UI.yellow} size={44} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={4} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- the anchor

export const Anchor: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const wont = cue(l0, "It won't");
	const closer = cue(l0, 'And the wave');
	const z = lerp(-900, -600, span(frame, 0, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([4.5, 3.6, -11], [0.2, 2.0, -3.4], 40), lookFrom([-3, 3, 13], [0, 3, -60], 46)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, closer - 3]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 3000)}
				bg={BG13.dusk}
				blur={0}
				far={
					<group>
						<BoatSet frame={frame} color="#3A6E98" />
						<WaveWall z={z} H={30} width={700} frame={frame} />
					</group>
				}
				near={
					<group>
						<YourBoat frame={frame} face="scared" sonFace="scared" chain={1} turn={Math.PI - 0.5} youAt={[0.3, 1.15, -3.3]} sonTurn={Math.PI - 0.2} sonAt={[-1.0, 1.15, -1.6]} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE ANCHOR WON'T COME UP" x={960} y={200} size={52} frame={frame} at={wont + 4} until={closer - 4} color={UI.red} />
						<Label text="THE WAVE IS GETTING CLOSER" x={960} y={200} size={52} frame={frame} at={closer + 4} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="squeak" at={wont} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- the choice

export const ChoiceShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0, l1] = lines;
	const pick = l1 ? l1.a : dur - 40;
	const z = lerp(-520, -420, span(frame, 0, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([2.6, 3.6, 12], [0, 3, -40], 50), lookFrom([1.5, 3.3, 11], [0.3, 2.6, 3.4], 36)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, pick - 3]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 3000)}
				bg={BG13.dusk}
				blur={0}
				far={
					<group>
						<BoatSet frame={frame} color="#3A6E98" />
						<WaveWall z={z} H={30} width={700} frame={frame} />
					</group>
				}
				near={<YourBoat frame={frame} face={frame >= pick ? 'determined' : 'scared'} sonFace="scared" turn={frame >= pick ? 0.25 : Math.PI} sonTurn={-0.3} />}
				overlay={() => (
					<AbsoluteFill>
						<Choice frame={frame} at={cue(l0, 'You could turn')} until={pick + 30} a="RACE FOR THE EXIT" b="FACE THE WAVE" pick="b" pickAt={pick} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={pick} volume={0.4} />
		</>
	);
};
