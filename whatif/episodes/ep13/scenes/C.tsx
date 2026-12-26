import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow, T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Aerial, SpitTrees, Tag, YourBoat} from './A';
import {BoatSet} from './B';
import {Backdrop, BG13, CREW13, FloatPlane3D, LIGHT13, Logs, MapBoat, Sea13, SPOT, Spray, Troller3D, WaveWall} from './kit';
import {Hero3D} from '../../../three/Hero3D';

// Part C: climbing the wave, riding it, getting out, the boat carried over the
// spit, the rescue, the count, and the geologist the next day.

// ---------------------------------------------------------------- climb

export const Climb: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const point = cue(l0, 'So you point');
	const climbs = cue(l0, 'The boat climbs');
	const bang = cue(l0, 'And then');
	// The wave front reaches you at `climbs`; from then the boat rides up its face
	// and is carried along with it. WaveWall: crest near z, foot of the face at z + 0.42H.
	const H = 30;
	const zw = frame < climbs ? lerp(-120, -0.42 * H, span(frame, 0, climbs)) : -0.42 * H + (frame - climbs) * 0.3;
	const up = span(frame, climbs, bang + 6);
	const over = span(frame, bang + 6, bang + 40);
	// Path up the face (offsets from the crest, in units of H): foot, the steep face, over the lip, down the back.
	const path = (u: number): [number, number] => {
		if (u < 0.65) return [lerp(0.46, 0.35, u / 0.65), lerp(0, 0.74, u / 0.65)];
		if (u < 0.85) return [lerp(0.35, 0.28, (u - 0.65) / 0.2), lerp(0.74, 0.97, (u - 0.65) / 0.2)];
		return [lerp(0.28, 0.0, (u - 0.85) / 0.15), lerp(0.97, 1.04, (u - 0.85) / 0.15)];
	};
	const [po, py] = path(up);
	const off = lerp(po, -0.6, over) * H;
	const y = lerp(py, 0.9, over) * H;
	const bz = frame < climbs ? 0 : zw + off;
	const pitch = (up < 0.85 ? Math.min(1, up * 3) * 0.95 : lerp(0.95, 0.1, (up - 0.85) / 0.15)) * (1 - over) - over * 0.3;
	const snap = frame >= bang + 4 ? 1 : 0;
	const z = zw;
	const angles: Angle3[] = [lookFrom([3, 4.2, 16], [-1, 12, -60], 56), lookFrom([-40, 8 + y * 0.7, bz + 14], [0, y + 4, bz - 4], 48), lookFrom([-16, y + 9, bz - 30], [0, y + 1, bz + 6], 48)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, climbs - 3, bang - 3]}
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
						<YourBoat frame={frame} at={[0, y, bz]} pitch={pitch} face="determined" sonFace="scared" turn={Math.PI} sonTurn={Math.PI} snap={snap} chain={1} />
						<Spray frame={frame} at={[0, y, bz - 6]} k={up * (1 - over)} r={7} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THE WAVE IS FASTER THAN ANY FISHING BOAT" x={960} y={200} size={44} frame={frame} at={6} until={point - 4} color={UI.cream} />
						<Label text="BOW STRAIGHT AT THE WAVE" x={960} y={200} size={52} frame={frame} at={point + 4} until={climbs - 4} color={UI.yellow} />
						<Big text="SNAP!" x={960} y={220} size={150} frame={frame} at={bang + 4} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={climbs - 10} volume={0.6} />
			<Sound name="snap" at={bang + 4} volume={0.8} />
		</>
	);
};

// ---------------------------------------------------------------- ride

export const Ride: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const back = cue(l0, 'then back');
	const around = cue(l0, 'All around');
	const still = cue(l0, 'But your boat');
	const x = lerp(0, 45, span(frame, 0, back)) - lerp(0, 45, span(frame, back, around));
	const y = Math.max(0, Math.sin(frame * 0.12)) * 2.5 * (1 - span(frame, around, still));
	const angles: Angle3[] = [lookFrom([x - 16, 7, 22], [x + 2, 1.5, 0], 46), lookFrom([24, 6, 26], [x, 2, 0], 44), lookFrom([2, 3.6, 12], [x, 2.5, 3.4], 38)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, around - 3, still - 3]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 3000)}
				bg={BG13.dusk}
				blur={0}
				far={<BoatSet frame={frame} color="#3A6E98" bare={1} />}
				near={
					<group>
						<YourBoat frame={frame} at={[x, y, 0]} pitch={Math.sin(frame * 0.2) * 0.18} roll={Math.sin(frame * 0.15) * 0.16} face={frame >= still ? 'happy' : 'scared'} sonFace="scared" turn={0.3} sonTurn={-0.3} chain={0} />
						<Logs frame={frame} n={60} spread={90} />
						<Spray frame={frame} at={[x, y, -5]} k={0.5 * (1 - span(frame, around, still))} r={8} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="TOWARD THE SHORE... THEN BACK OUT" x={960} y={200} size={48} frame={frame} at={6} until={around - 4} color={UI.cream} />
						<Label text="WATER SLOSHING EVERYWHERE, FULL OF BROKEN TREES" x={960} y={200} size={42} frame={frame} at={around + 4} until={still - 4} color={UI.cream} />
						<Big text="STILL FLOATING" x={960} y={200} size={100} frame={frame} at={still + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="splash" at={4} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- out

export const Out: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const steer = cue(l0, 'You steer');
	const ok = cue(l0, 'But');
	const zz = lerp(0, 120, span(frame, steer, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([30, 14, 40], [0, 2, 10], 44), lookFrom([10, 8, 34 + zz], [0, 2, zz], 42), lookFrom([1.5, 3.4, 11.5 + zz], [0, 2.4, 3.4 + zz], 36)];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, steer - 3, ok - 3]}
			angles={angles}
			light={LIGHT13.dusk([0, 0, zz], 3000)}
			bg={BG13.dusk}
			blur={0}
			far={<BoatSet frame={frame} color="#3A6E98" bare={1} />}
			near={
				<group>
					<YourBoat frame={frame} at={[0, Math.sin(frame * 0.18) * 1.2, zz]} yaw={Math.PI} pitch={Math.sin(frame * 0.18 + 1) * 0.12} face={frame >= ok ? 'happy' : 'determined'} sonFace={frame >= ok ? 'happy' : 'scared'} turn={Math.PI + 0.2} sonTurn={Math.PI - 0.4} chain={0} youAt={[0.5, 1.15, 3.4]} sonAt={[-0.1, 1.15, 3.2]} />
					<Logs frame={frame} n={50} spread={100} at={[0, 0, 20]} />
				</group>
			}
			overlay={() => (
				<AbsoluteFill>
					<Label text="SMALLER WAVES FOR ABOUT HALF AN HOUR" x={960} y={200} size={46} frame={frame} at={6} until={steer - 4} color={UI.cream} />
					<Label text="OUT TO THE OPEN SEA" x={960} y={200} size={50} frame={frame} at={steer + 4} until={ok - 4} color={UI.cream} />
					<Big text="SHAKEN, BUT OK" x={960} y={200} size={100} frame={frame} at={ok + 6} color={UI.yellow} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- spit

export const Spit: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const carries = cue(l0, 'and carries');
	const over = cue(l0, 'right over');
	// The bay is at -z, the open sea at +z; the spit runs along x at z = 0.
	// Stern first: the boat's bow (-z) stays pointing back into the bay.
	const H = 34;
	// the wave front reaches the trees (z = -9) as the narrator says "right over"
	const wz = frame < over ? lerp(-80, -23, span(frame, carries - 20, over, (t) => t)) : lerp(-23, -2, span(frame, over, dur, (t) => t));
	const lift = Math.min(1, Math.max(0, (wz + 0.42 * H + 28) / (0.47 * H)));
	const bz = lerp(-28, wz - 0.03 * H, lift) + Math.max(0, frame - over) * 0.12;
	const by = lift * 1.07 * H;
	const angles: Angle3[] = [lookFrom([-50, 18 + span(frame, 0, dur) * 5, 66], [0, 22, -10], 46)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 3000)}
				bg={BG13.dusk}
				blur={0}
				far={
					<group>
						<Sea13 frame={frame} color="#3A6E98" />
						<Backdrop />
						<SpitTrees />
					</group>
				}
				near={
					<group>
						<WaveWall z={wz} H={H} width={600} frame={frame} />
						{/* the other boat, carried backwards (stern first) over the trees */}
						<Troller3D at={[0, by, bz]} yaw={0} pitch={-0.2 * lift} roll={Math.sin(frame * 0.2) * 0.08 * lift} hull="#3A6AA8" />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="NEAR THE ENTRANCE: ANOTHER FISHING BOAT" x={960} y={200} size={46} frame={frame} at={6} until={over - 4} color={UI.cream} />
						<Big text="OVER THE TREETOPS" x={960} y={860} size={96} frame={frame} at={over + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={carries} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- skiff

export const Skiff: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const climb = cue(l0, 'But the couple');
	const found = cue(l0, 'and about two');
	const sink = span(frame, 0, climb + 20);
	const rescue = lerp(-70, -6, span(frame, found - 10, dur - 10));
	const angles: Angle3[] = [lookFrom([13, 4.5, 15], [0, 0.6, 0], 40), lookFrom([15, 5, 15], [-4, 1, -4], 44)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, found - 3]}
				angles={angles}
				light={LIGHT13.dusk([0, 0, 0], 3000)}
				bg={BG13.dusk}
				blur={0}
				far={
					<group>
						<Sea13 frame={frame} color="#34668E" />
						<Backdrop />
					</group>
				}
				near={
					<group>
						{sink < 1 ? <Troller3D at={[-6, -sink * 5, -4]} yaw={0.8} pitch={sink * 0.5} roll={sink * 0.3} hull="#3A6AA8" /> : null}
						{/* the little skiff and the couple (generic people) */}
						<group position={[4, Math.sin(frame * 0.2) * 0.1, 3]} rotation={[0, 0.4, Math.sin(frame * 0.15) * 0.05]}>
							<T shape={{kind: 'box', w: 1.6, h: 0.55, d: 3.6, round: 0.2}} color="#B8BCC8" position={[0, 0.15, 0]} outline={0.03} />
							<Hero3D who={CREW13[0]} position={[0, 0.2, -0.8]} turn={0.4} sit height={1.5} still lite face={frame > found ? 'happy' : 'scared'} />
							<Hero3D who={CREW13[1]} position={[0, 0.2, 0.8]} turn={0.4} sit height={1.4} still lite face={frame > found ? 'happy' : 'scared'} />
						</group>
						<Troller3D at={[rescue, 0, -9]} yaw={-Math.PI / 2} hull="#8A5A3A" />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="THEIR BOAT SINKS" x={960} y={200} size={50} frame={frame} at={6} until={climb - 4} color={UI.red} />
						<Label text="INTO THEIR LITTLE SKIFF" x={960} y={200} size={50} frame={frame} at={climb + 4} until={found - 4} color={UI.cream} />
						<Big text="RESCUED ABOUT 2 HOURS LATER" x={960} y={200} size={72} frame={frame} at={found + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="bubbles" at={6} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- count

export const CountShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const couple = cue(l0, 'The couple');
	const six = cue(l0, 'Of the six');
	const out = span(frame, six, dur);
	const angles: Angle3[] = [lookFrom([0, 60, 110], [0, 0, 44], 40, {ddist: -6})];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={angles}
			light={LIGHT13.dusk([0, 0, 40], 600)}
			bg={BG13.dusk}
			blur={0}
			far={<Aerial frame={frame} front={999} runup={1} boats={false} />}
			near={
				<group>
					<MapBoat at={[SPOT.edrie[0] - out * 8, 0, SPOT.edrie[2] + out * 40]} color="#2F6B4F" yaw={0} s={1.3} />
					<MapBoat at={[2, 0, 82 + out * 10]} color="#8A5A3A" yaw={0} s={1.3} />
					{/* where the third boat was anchored: a small, soft light */}
					<Glow shape={{kind: 'sphere', r: 1.6}} color="#FFE8A0" position={[SPOT.sunmore[0], 0.6, SPOT.sunmore[2]]} opacity={0.5 + 0.2 * Math.sin(frame * 0.08)} />
				</group>
			}
			overlay={() => (
				<AbsoluteFill>
					<Label text="THE THIRD BOAT WAS NEVER FOUND" x={960} y={200} size={50} frame={frame} at={6} until={six - 4} color={UI.cream} />
					<Big text="4 OF THE 6 PEOPLE SURVIVED" x={960} y={200} size={80} frame={frame} at={six + 6} color={UI.yellow} />
				</AbsoluteFill>
			)}
		/>
	);
};

// ---------------------------------------------------------------- the geologist

export const Miller: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const four = cue(l0, 'He found');
	const scar = cue(l0, 'and the scar');
	const doubt = cue(l0, 'At first');
	const px = lerp(-60, 60, span(frame, 0, dur, (x) => x));
	const angles: Angle3[] = [lookFrom([px * 0.4 - 18, 46, 92], [px * 0.4 + 4, 30, 40], 46), lookFrom([0, 110, 90], [0, 0, -10], 42, {ddist: -8}), lookFrom([-14, 14, -36], [-46, 8, -62], 44)];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, four - 3, scar - 3]}
				angles={angles}
				light={LIGHT13.day([0, 0, 0], 700)}
				bg={BG13.day}
				blur={0}
				far={<Aerial frame={frame} front={999} runup={1} boats={false} />}
				near={<FloatPlane3D at={[px * 0.4, 40, 72]} yaw={-Math.PI / 2} bank={0.1} frame={frame} />}
				overlay={(cam) => (
					<AbsoluteFill>
						<Label text="THE NEXT DAY" x={960} y={200} size={52} frame={frame} at={6} until={four - 4} color={UI.cream} />
						<Big text="ABOUT 4 SQUARE MILES OF FOREST, GONE" x={960} y={860} size={66} frame={frame} at={four + 4} until={scar - 4} color={UI.yellow} />
						<Tag cam={cam} p={[-50, 15, -62]} frame={frame} at={scar + 6} until={doubt - 4} text="1,720 FT" color={UI.yellow} size={52} />
						<Label text="MANY SCIENTISTS DOUBTED HIM" x={960} y={860} size={50} frame={frame} at={doubt + 4} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={6} volume={0.3} />
		</>
	);
};
