import React from 'react';
import * as THREE from 'three';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, Sound, Finish, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Many, type Copy} from '../../../three/many';
import {Shot3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {Choice} from '../../ep10/scenes/kit';
import {clicking, Outside, RoomSet, Stopwatch} from './A';
import {ClicksPanel, Studio} from './art';
import {BG14, HOUSE, LIGHT14, rnd, RimeLine, Summit, You, type V3} from './kit';

// Part B: the old frozen anemometers, how the clicks work, the storm arrives,
// rime, the night, 4 a.m., the choice, the door and the ladder.

const {w, d, h, roof} = HOUSE;
const POST: V3 = [w / 2 - 0.8, h + roof, 0];

/** A plain 1880s cup anemometer: a mast, four arms, four cups. `ice` freezes it into a block; `lost` 0..1 blows the cups away. */
const OldCups: React.FC<{frame: number; ice?: number; lost?: number; spin?: number}> = ({frame, ice = 0, lost = 0, spin = 1}) => {
	const a = frame * 0.5 * spin * (1 - ice);
	return (
		<group>
			<T shape={{kind: 'cyl', r: 0.07, h: 3}} color="#6A5A48" position={[0, 1.5, 0]} outline={0.015} />
			<group position={[0, 3.05, 0]} rotation={[0, a, 0]}>
				{[0, 1, 2, 3].map((i) => {
					const gone = i % 2 === 0 ? lost : 0;
					const t = (i * Math.PI) / 2;
					return (
						<group key={i} rotation={[0, t, 0]}>
							<T shape={{kind: 'box', w: 0.9, h: 0.04, d: 0.04}} color="#4A3E30" position={[0.45, 0, 0]} />
							<group position={[0.9 + gone * 9, gone * 2.5, gone * 4]} rotation={[gone * 6, 0, gone * 4]}>
								<T shape={{kind: 'sphere', r: 0.17}} color="#8A6A40" scale={[1, 1, 0.6]} outline={0.01} />
							</group>
						</group>
					);
				})}
			</group>
			{ice > 0.02 ? <T shape={{kind: 'box', w: 2.3 * ice, h: 1.4 * ice, d: 2.3 * ice, round: 0.2}} color="#EEF6FF" position={[0, 3.0, 0]} opacity={0.75} outline={0.02} /> : null}
		</group>
	);
};

/** Low cloud racing in from the east (+x) and over the summit. `k` 0..1 how far it has come. */
const RacingCloud: React.FC<{frame: number; k: number}> = ({frame, k}) => {
	const items: Copy[] = [];
	for (let i = 0; i < 60; i++) {
		const u = (rnd(i * 1.9) + frame * 0.012) % 1;
		const x = lerp(140, -80, u) + lerp(120, 0, k);
		if (x > 120) continue;
		items.push({p: [x, 5 + rnd(i * 2.7) * 10, (rnd(i * 3.3) - 0.5) * 90], s: [6 + rnd(i) * 8, 3 + rnd(i * 4) * 3, 5 + rnd(i * 5) * 6]});
	}
	return <Many kind="racecloud" geom={() => new THREE.IcosahedronGeometry(1, 1)} items={items} color="#C8CED8" outline={0} opacity={0.9} />;
};

/** Chunks of rime ice flying off the post, blown toward -x. */
const IceChunks: React.FC<{frame: number; at: number; n?: number; from?: V3}> = ({frame, at, n = 14, from = [POST[0], POST[1] + 2.2, 0]}) => {
	const t = (frame - at) / 30;
	if (t < 0 || t > 1.6) return null;
	const items: Copy[] = [];
	for (let i = 0; i < n; i++) {
		const v = 3 + rnd(i * 2.1) * 6;
		items.push({p: [from[0] + 0.2 - t * v, from[1] + rnd(i * 3.1) * 0.6 + t * 1.5 - t * t * 3, from[2] + (rnd(i * 4.7) - 0.5) * 1.5 * t], s: 0.06 + rnd(i) * 0.08, r: [t * 8 + i, t * 5, i]});
	}
	return <Many kind="icechunk" geom={() => new THREE.IcosahedronGeometry(1, 0)} items={items} color="#F4FAFF" outline={0.01} />;
};

// ---------------------------------------------------------------- old

export const Old: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const froze = cue(l0, 'Their wind');
	const blew = cue(l0, 'and sometimes');
	const now = cue(l0, 'This heated');
	const spring = cue(l0, 'Last spring');
	const record = cue(l0, "That's the record");
	const sepia = frame < now - 2;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, blew - 4, now - 2]}
				angles={[lookFrom([-4.5, 3.4, 5.5], [0, 2.7, 0], 44, {ddist: -1}), lookFrom([-5.5, 3.2, -3], [0, 3, 0], 46, {dyaw: -10}), lookFrom([POST[0] - 2.2, POST[1] + 3.6, 2.0], [POST[0], POST[1] + 2.8, 0], 46, {dyaw: 10})]}
				light={sepia ? LIGHT14.sepia([0, 0, 0], 90) : LIGHT14.storm(POST, 70)}
				bg={sepia ? BG14.sepia : BG14.storm}
				blur={0}
				grade={sepia ? 'sepia(0.55) contrast(1.05)' : undefined}
				far={<Summit rime={sepia ? 0.8 : 0.6} snow={0.8} />}
				near={
					sepia ? (
						<group>
							<OldCups frame={frame} ice={span(frame, froze + 10, froze + 40)} lost={0} />
							{frame >= blew - 4 ? (
								<group position={[0, 0, 0.001]}>
									<OldCups frame={frame} ice={0} lost={span(frame, blew + 14, blew + 44)} spin={3} />
								</group>
							) : null}
						</group>
					) : (
						<Outside frame={frame} rime={0.6} shake={0.4} wind={1.6} />
					)
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="ABOUT 50 YEARS EARLIER" x={960} y={170} size={80} frame={frame} at={6} until={now - 4} color={UI.cream} />
						<Label text="FROZE SOLID FOR WEEKS" x={960} y={860} size={56} frame={frame} at={froze + 30} until={blew - 4} color={UI.yellow} />
						<Label text="CUPS BLOWN RIGHT OFF" x={960} y={860} size={56} frame={frame} at={blew + 30} until={now - 4} color={UI.yellow} />
						<Big text="LAST SPRING: 164 MPH" x={960} y={170} size={92} frame={frame} at={spring + 8} color={UI.yellow} />
						<Label text="THE RECORD, FOR NOW" x={960} y={860} size={56} frame={frame} at={record + 6} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={froze + 12} volume={0.35} />
			<Sound name="swish" at={blew + 14} volume={0.45} />
			<Sound name="pop" at={spring + 8} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- clicks

export const Clicks: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const count = cue(l0, 'Count the clicks');
	const slow = cue(l0, 'Slow clicks');
	const fast = cue(l0, 'Fast clicks');
	const k = span(frame, fast - 4, fast + 10);
	return (
		<AbsoluteFill>
			<Studio>
				<ClicksPanel frame={frame} fast={k} />
				<Big text="1 CLICK = A STRETCH OF WIND" x={960} y={170} size={76} frame={frame} at={10} until={count - 2} color={UI.yellow} />
				<Big text="CLICKS ÷ TIME = SPEED" x={960} y={170} size={84} frame={frame} at={count + 6} until={slow - 2} color={UI.yellow} />
				<Big text="SLOW CLICKS · SLOW WIND" x={960} y={170} size={84} frame={frame} at={slow} until={fast - 2} color={UI.cream} />
				<Big text="FAST CLICKS · FAST WIND" x={960} y={170} size={84} frame={frame} at={fast} color={UI.red} />
			</Studio>
			{Array.from({length: 8}, (_, i) => 20 + i * 30)
				.filter((t) => t < fast - 6)
				.map((t) => (
					<Sound key={t} name="tick" at={t} volume={0.35} />
				))}
			{Array.from({length: 12}, (_, i) => fast + i * 9).map((t) => (
				<Sound key={t} name="tick" at={t} volume={0.35} />
			))}
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- storm

export const Storm: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const eleven = cue(l0, 'By eleven');
	const k = span(frame, 0, eleven + 10, (x) => x);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, eleven - 4]}
				angles={[lookFrom([-26, 7, 24], [6, 6, -4], 50, {dyaw: 8, ddist: -4}), lookFrom([-10, 3.2, 9], [0, 2.4, 0], 48, {ddist: -1.5})]}
				light={LIGHT14.storm([0, 0, 0], lerp(220, 90, k))}
				bg={BG14.storm}
				blur={0}
				far={
					<group>
						<Summit rime={0.4} snow={0.8} />
						<RacingCloud frame={frame} k={k} />
					</group>
				}
				near={<Outside frame={frame} rime={0.4} shake={0.3} wind={lerp(0.4, 1.4, k)} />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="APRIL 11 · MORNING" x={960} y={160} size={54} frame={frame} at={6} until={eleven - 4} color={UI.cream} />
						<Label text="11:00 AM" x={960} y={160} size={54} frame={frame} at={eleven} color={UI.cream} />
						<Count from={40} to={80} x={960} y={860} size={140} frame={frame} at={eleven + 4} dur={36} suffix=" MPH" color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={20} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- rime

export const Rime: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const called = cue(l0, "It's called");
	const k = span(frame, 20, dur - 10, (x) => x);
	const win: V3 = [w / 2 + 0.02, 1.6, 0];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([win[0] + 1.9, 1.95, 1.5], [win[0] + 0.2, 1.55, 0], 40, {ddist: -0.5, dyaw: -6})]}
				light={LIGHT14.storm(win, 50)}
				bg={BG14.storm}
				blur={0}
				far={<Summit rime={k} snow={0.8} />}
				near={
					<group>
						<Outside frame={frame} rime={lerp(0.3, 0.9, k)} shake={0.3} wind={1.4} />
						<RimeLine a={[win[0], win[1] + 0.42, -0.47]} b={[win[0], win[1] + 0.42, 0.47]} k={0.7 * k} n={20} seed={41} />
						<RimeLine a={[win[0], win[1] - 0.42, -0.47]} b={[win[0], win[1] - 0.42, 0.47]} k={0.7 * k} n={20} seed={42} />
						<RimeLine a={[win[0], win[1] - 0.42, 0.47]} b={[win[0], win[1] + 0.42, 0.47]} k={0.6 * k} n={14} seed={43} />
						<RimeLine a={[win[0], win[1] - 0.42, -0.47]} b={[win[0], win[1] + 0.42, -0.47]} k={0.6 * k} n={14} seed={44} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<Label text="DROPLETS FREEZE ON CONTACT" x={960} y={160} size={52} frame={frame} at={20} until={called - 2} color={UI.cream} />
						<Big text="RIME" x={960} y={170} size={130} frame={frame} at={called + 4} color={UI.cream} />
						<Label text="IT GROWS INTO THE WIND" x={960} y={860} size={56} frame={frame} at={called + 30} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="crunch" at={called} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- night

/** You lying in the lower bunk, awake. */
const InBunk: React.FC<{face?: string}> = ({face = 'scared'}) => (
	<group position={[-2.35, 0.72, 0.95]} rotation={[-Math.PI / 2, 0, 0]}>
		<You position={[0, -0.9, 0]} turn={0} face={face as never} still lite />
	</group>
);

export const Night: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const shakes = cue(l0, 'The whole building');
	const chains = cue(l0, 'You can hear');
	const hold = cue(l0, 'But they hold');
	const inside = frame >= shakes - 2 && frame < chains - 2;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, shakes - 2, chains - 2]}
				angles={[lookFrom([-14, 4, 13], [0, 2.4, 0], 46, {ddist: -2}), lookFrom([-0.6, 1.3, 2.8], [-2.3, 0.75, 0.6], 46, {ddist: -0.3}), lookFrom([-5, 1.6, d / 2 + 4.2], [-1.2, h + 0.2, 0.4], 46, {dyaw: -6})]}
				light={inside ? LIGHT14.roomNight([0, 0, 0]) : LIGHT14.night([0, 0, 0], 70)}
				bg={inside ? BG14.room : BG14.night}
				blur={0}
				far={inside ? <group /> : <Summit rime={1} snow={0.9} />}
				near={inside ? <RoomSet frame={frame} night bulge={0.9} mph={115} lamp={1} crew={0} you={<InBunk />} /> : <Outside frame={frame} rime={1} shake={1} wind={1.8} smoke={false} />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="107+ MPH ALL NIGHT" x={960} y={170} size={92} frame={frame} at={8} until={shakes - 2} color={UI.yellow} />
						<Label text="THE CHAINS HOLD" x={960} y={860} size={60} frame={frame} at={hold + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="thud" at={shakes + 6} volume={0.35} />
			<Sound name="thud" at={shakes + 26} volume={0.3} />
			<Sound name="squeak" at={chains + 8} volume={0.4} />
			<Sound name="squeak" at={chains + 30} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- fourAM

export const FourAM: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const slow = cue(l0, 'The clicks are');
	const ice = cue(l0, 'Ice has built');
	const outside = frame >= ice - 2;
	const mph = lerp(150, 90, span(frame, slow, ice));
	const you = <You position={[0.35, 0, -0.35]} turn={-0.2} face="shocked" still />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, ice - 2]}
				angles={[lookFrom([0.9, 1.6, 2.4], [0.7, 1.4, -1.6], 48, {ddist: -0.5}), lookFrom([POST[0] - 2.4, POST[1] + 3.4, 2.2], [POST[0], POST[1] + 2.3, 0], 46, {ddist: -0.8})]}
				light={outside ? LIGHT14.night(POST, 45) : LIGHT14.roomNight([0, 0, 0])}
				bg={outside ? BG14.night : BG14.room}
				blur={0}
				far={outside ? <Summit rime={1} snow={0.9} /> : <group />}
				near={outside ? <Outside frame={frame} rime={1.2} shake={1} wind={2} ice={span(frame, ice, ice + 30)} smoke={false} /> : <RoomSet frame={frame} night bulge={1} mph={mph} lamp={1} crew={3} you={you} faces="shocked" />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="4:00 AM" x={960} y={160} size={56} frame={frame} at={6} until={ice - 2} color={UI.cream} />
						<Big text="THE CLICKS ARE SLOWING" x={960} y={860} size={80} frame={frame} at={slow + 6} until={ice - 2} color={UI.yellow} />
						<Big text="ICE IS CHOKING IT" x={960} y={860} size={90} frame={frame} at={ice + 20} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			{[0, 22, 50, 86, 130].map((t, i) => (
				<Sound key={i} name="tick" at={slow + t} volume={0.4} />
			))}
		</>
	);
};

// ---------------------------------------------------------------- choice

export const ChoiceShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const would = cue(l0, 'Would you go');
	const grab = cue(l0, 'You grab');
	const you = <You position={[0.2, 0, 0.6]} turn={0.1} face={frame >= grab ? 'determined' : 'scared'} armR={frame >= grab ? [150, 20] : [12, 6]} still />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[lookFrom([0.3, 1.5, 3.6], [0.2, 1.25, -1], 46, {ddist: -0.6})]}
				light={LIGHT14.roomNight([0, 0, 0])}
				bg={BG14.room}
				blur={0}
				far={<group />}
				near={<RoomSet frame={frame} night bulge={1} mph={120} lamp={1} crew={3} you={you} faces="scared" />}
				overlay={() => (
					<AbsoluteFill>
						<Big text="SOMEONE HAS TO GO OUT" x={960} y={170} size={84} frame={frame} at={8} until={would - 2} color={UI.yellow} />
						<Choice frame={frame} at={would} until={dur - 6} a="GO OUT WITH THE CLUB" b="STAY BY THE STOVE" pick="a" pickAt={grab} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={would} volume={0.4} />
			<Sound name="pop" at={would + 6} volume={0.4} />
			<Sound name="chime" at={grab} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- door

export const Door: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const crawl = cue(l0, 'You crawl');
	const turn = cue(l0, 'Then you turn');
	const fall = span(frame, 6, 18);
	let you: React.ReactNode;
	if (frame < crawl - 2) {
		you = <You position={[0.2, 0, lerp(2.6, 3.3, fall)]} turn={0} face="shocked" sit={fall > 0.5} lean={-lerp(0, 40, fall)} armL={[lerp(20, 150, fall), 30]} armR={[lerp(20, 150, fall), 30]} still />;
	} else if (frame < turn - 2) {
		const k = span(frame, crawl, turn - 2, (x) => x);
		you = <You position={[0.2 + k * 0.6, 0.25, 3.5 + k * 0.9]} turn={0.6} face="determined" sit lean={70} armL={[100, 10]} armR={[100, 10]} still />;
	} else {
		const k = span(frame, turn, dur, (x) => x);
		you = <You position={[0.8 - k * 4.5, 0.25, 4.4]} turn={-Math.PI / 2} face="determined" sit lean={70} armL={[100, 10]} armR={[100, 10]} still />;
	}
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, crawl - 2]}
				angles={[lookFrom([3.4, 1.2, 4.9], [0.2, 0.7, 3.1], 46, {ddist: -0.5}), lookFrom([-0.6, 1.5, 7.6], [-0.9, 0.4, 4.3], 48, {dyaw: 8})]}
				light={LIGHT14.night([0, 0, 3], 45)}
				bg={BG14.night}
				blur={0}
				far={<Summit rime={1} snow={0.9} />}
				near={
					<Outside frame={frame} rime={1.2} shake={1} wind={2.6} door={1} smoke={false}>
						{you}
					</Outside>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="KNOCKED OFF YOUR FEET" x={960} y={860} size={84} frame={frame} at={14} until={crawl - 2} color={UI.yellow} />
						<Label text="WIND AT YOUR BACK" x={960} y={860} size={58} frame={frame} at={turn + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={2} volume={0.7} />
			<Sound name="thud" at={16} volume={0.6} />
		</>
	);
};

// ---------------------------------------------------------------- ladder

export const Ladder: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const whack = cue(l0, 'and you whack');
	const climb = span(frame, 0, whack - 4, (x) => x);
	const hits = [whack + 4, whack + 18, whack + 32, whack + 46];
	const swing = hits.reduce((m, t) => Math.max(m, 1 - Math.min(1, Math.abs(frame - t) / 7)), 0);
	const done = hits.filter((t) => frame >= t).length;
	const onRoof = frame >= whack - 4;
	const you = onRoof ? (
		<You position={[POST[0] + 0.7, h + roof * (1 - 0.75 / (d / 2)), 0.75]} turn={-1.8} face="determined" armR={[lerp(170, 60, swing), 20]} armL={[60, 20]} lean={swing * 20} still />
	) : (
		<You position={[w / 2 + 0.6, lerp(0, h - 0.6, climb), -0.9]} turn={-Math.PI / 2} face="determined" armL={[150, 10]} armR={[lerp(130, 160, (frame % 16) / 16), 10]} still />
	);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0, whack - 4]}
				angles={[lookFrom([w / 2 + 5, lerp(1.6, h + 1.2, climb), 2.8], [w / 2 + 0.4, lerp(1.2, h + 0.3, climb), -0.7], 50), lookFrom([POST[0] - 3.6, POST[1] + 1.3, 2.3], [POST[0] + 0.4, POST[1] + 1.05, 0.35], 56, {dyaw: 6})]}
				light={LIGHT14.night(POST, 45)}
				bg={BG14.night}
				blur={0}
				far={<Summit rime={1} snow={0.9} />}
				near={
					<Outside frame={frame} rime={1.2} shake={1} wind={2.4} ice={1 - done * 0.25} smoke={false}>
						{you}
						{hits.map((t) => (
							<IceChunks key={t} frame={frame} at={t} />
						))}
					</Outside>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="WHACK!" x={1300} y={300} size={120} frame={frame} at={hits[0]} until={hits[0] + 10} color={UI.yellow} rotate={-8} />
						<Big text="WHACK!" x={640} y={360} size={120} frame={frame} at={hits[1]} until={hits[1] + 10} color={UI.yellow} rotate={6} />
						<Big text="WHACK!" x={1240} y={420} size={130} frame={frame} at={hits[2]} until={hits[2] + 10} color={UI.yellow} rotate={-4} />
					</AbsoluteFill>
				)}
			/>
			{hits.map((t) => (
				<Sound key={t} name="crunch" at={t} volume={0.55} />
			))}
		</>
	);
};

export {clicking, Stopwatch};
