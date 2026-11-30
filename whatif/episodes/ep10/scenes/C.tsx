import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, lerp, span, talking, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Ground} from '../../../three/giant3d';
import {Hero3D} from '../../../three/Hero3D';
import {Dog3D} from '../../../three/props3d';
import {Desk3, Room3, ROOM3} from '../../../three/sets3d';
import {project} from '../../../three/Stage3D';
import {Says, Shot3, type Angle3} from '../../../three/shot3';
import {Fade} from '../../../three/toon';
import {lookFrom, Panel} from '../../ep08/scenes/kit';
import {handAt, mouthAt, type V3} from '../../ep08/scenes/util';
import {StrangeSign} from './A';
import {BankCard, Body, Cells, Germs, RomanCoin, SkyChart, Wobble} from './art';
import {BG10, Choice, Coil3D, Cup3D, FrostEdge, Hall3D, hallLight, LIGHT10, P10, Phone3D, POD, Pod3D, powerNow, PowerHud, startOf, YearHud, YOU} from './kit';

// Part C: waking up (the coil, the first breath), everyone gone, the germs,
// the glowing cup, the words, the phone, the money and the sky.

const HEAD = POD.base + 1.36;
/** Where you and the keeper stand once you're out of the pod. */
const ME: V3 = [0.2, 0, 1.6];
const KP: V3 = [1.45, 0, 2.5];
const ME_TURN = Math.atan2(KP[0] - ME[0], KP[2] - ME[2]);
const KP_TURN = Math.atan2(ME[0] - KP[0], ME[2] - KP[2]);
const ME_HEAD: V3 = [ME[0], 1.8, ME[2]];
const KP_HEAD: V3 = [KP[0], 1.8, KP[2]];

/** The power clock for a shot in the present. */
const Power: React.FC<{id: string; frame: number}> = ({id, frame}) => <PowerHud frame={frame} sec={powerNow(startOf(id) + frame)} at={0} />;

/** The two of you by the open pod in the hall. */
const Pair: React.FC<{me?: Partial<React.ComponentProps<typeof Hero3D>>; kp?: Partial<React.ComponentProps<typeof Hero3D>>; children?: React.ReactNode}> = ({me = {}, kp = {}, children}) => (
	<group>
		<Pod3D at={[0, 0, 0]} open={1} frost={0.1} display="3026" />
		<Hero3D who={YOU} position={ME} turn={ME_TURN} {...me} />
		<Hero3D who={P10.keeper} position={KP} turn={KP_TURN} hood {...kp} />
		{children}
	</group>
);

const PAIR_ANGLES: Angle3[] = [
	lookFrom([-1.3, 1.75, 4.6], [0.8, 1.35, 2.0], 36, {dyaw: 4}),
	lookFrom([2.7, 1.7, 4.1], [0.4, 1.5, 1.7], 32, {dyaw: -3}),
	lookFrom([-0.6, 1.7, 3.6], [1.3, 1.55, 2.4], 30, {ddist: -0.2}),
	lookFrom([1.6, 1.65, 3.6], [0.25, 1.55, 1.6], 30, {ddist: -0.2}),
];

// ---------------------------------------------------------------- thaw

export const Thaw: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const wake = cue(l0, 'Waking you');
	const slow = cue(l0, 'Warm you too');
	const outside = cue(l0, 'Warm your outside');
	const so = cue(l0, 'So they warm');
	const tiny = cue(l0, 'With tiny');
	const inside = cue(l0, 'From the inside');
	const cuts = [0, wake - 3, slow - 3, outside - 3, so - 3, tiny - 3, inside - 3];
	const year = lerp(2846, 3026, span(frame, 0, 40));
	const coilY = POD.base + 0.2 + (Math.sin(frame * 0.08) * 0.5 + 0.5) * 1.6;
	const glow = frame >= tiny - 6 ? 1 : frame >= so ? 0.4 : 0;
	const ghost = lerp(0.85, 0, span(frame, inside, inside + 40));
	const panel = frame >= slow - 3 && frame < so - 3;
	const angles: Angle3[] = [
		lookFrom([2.2, 2.6, 5.6], [0, 1.4, -1], 42, {dyaw: -4}),
		lookFrom([1.0, 1.9, 3.0], [0, 1.5, 0], 36, {ddist: -0.3}),
		lookFrom([-2.4, 2.0, 4.6], [0, 1.4, 0], 40),
		lookFrom([-2.4, 2.0, 4.6], [0, 1.4, 0], 40),
		lookFrom([-1.8, 2.3, 3.6], [0, 1.4, 0], 40, {dyaw: 5}),
		lookFrom([0.8, 1.2, 2.4], [0, 1.2, 0], 36, {dy: 0.3}),
		lookFrom([0.3, 1.8, 2.4], [0, 1.55, 0], 32, {ddist: -0.3}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(0, 0, glow > 0 ? [{at: [0, coilY, 1.0], color: '#FFD84A', intensity: 3 * glow, distance: 4}] : [])}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<group>
						<Pod3D at={[0, 0, 0]} open={span(frame, 6, 36)} frost={0.3} display="3026">
							<Hero3D who={YOU} position={[0, POD.base, 0]} blink={1} still ghost={ghost} shimmer={false} aura={frame > inside + 20 ? '#FFD84A' : undefined} armL={[10, 6]} armR={[10, 6]} />
						</Pod3D>
						{frame >= so - 3 ? <Coil3D at={[0, coilY, 0]} r={0.9} glow={glow} frame={frame} /> : null}
					</group>
				}
				grade={panel ? 'brightness(0.45) blur(3px)' : undefined}
				overlay={() => (
					<AbsoluteFill>
						<YearHud frame={frame} year={year} at={0} spin={frame < 40} />
						<Power id="thaw" frame={frame} />
						<Big text="THE HARDEST PART" x={960} y={930} size={88} frame={frame} at={wake + 6} until={slow - 4} color={UI.yellow} />
						<Panel frame={frame} at={slow - 2} until={outside - 4} x={960} y={560} w={1000} h={640} title="TOO SLOW → ICE COMES BACK">
							<Cells frame={frame} ice={span(frame, slow + 10, outside - 10)} tear={0} w={1000} h={576} />
						</Panel>
						<Panel frame={frame} at={outside - 2} until={so - 4} x={960} y={560} w={760} h={700} title="OUTSIDE FIRST → CRACK">
							<div style={{position: 'absolute', left: 180, top: 0, width: 400, height: 636}}>
								<Body frame={frame} glass={1} warm={span(frame, outside + 6, outside + 30)} even={false} crack={span(frame, outside + 30, outside + 50)} w={400} h={640} />
							</div>
						</Panel>
						<Label text="Like the rat kidneys: particles + a magnet" x={960} y={940} size={46} frame={frame} at={tiny + 4} until={inside - 4} color={UI.yellow} icon="🧲" />
						<Big text="INSIDE OUT · ALL AT ONCE" x={960} y={940} size={84} frame={frame} at={inside + 6} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="timestart" at={2} volume={0.25} />
			<Sound name="crunch" at={slow + 20} volume={0.25} />
			<Sound name="snap" at={outside + 30} volume={0.35} />
			<Sound name="sizzle" at={tiny} volume={0.3} loop={dur - tiny} />
			<Sound name="chime" at={inside + 30} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- breath

/** A heart monitor line along the bottom. */
const Ecg: React.FC<{frame: number; at: number; rate: number}> = ({frame, at, rate}) => {
	if (frame < at) {
		return null;
	}
	const pts: string[] = [];
	const f = frame - at;
	for (let x = 0; x <= 700; x += 6) {
		const t = (x + f * 8) % (rate * 8);
		const y = t > 40 && t < 50 ? -70 : t > 50 && t < 58 ? 40 : t > 58 && t < 64 ? -10 : 0;
		pts.push(`${x},${y}`);
	}
	return (
		<div style={{position: 'absolute', left: 1520, top: 950, transform: 'translate(-50%, -50%)', width: 720, height: 170, background: 'rgba(4,16,10,0.85)', border: `3px solid ${UI.green}`, borderRadius: 18, opacity: span(frame, at, at + 10)}}>
			<svg viewBox="-10 -90 720 170" width={720} height={170}>
				<polyline points={pts.join(' ')} fill="none" stroke={UI.green} strokeWidth={5} />
			</svg>
		</div>
	);
};

export const Breath: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const lungs = cue(l0, 'Your lungs');
	const body = cue(l0, 'And your body');
	const frozen = cue(l0, 'Frozen, nothing');
	const exact = cue(l0, "You're exactly");
	const cuts = [0, lungs - 3, body - 3, frozen - 3, exact - 3];
	const blink = 1 - span(frame, lungs + 6, lungs + 14);
	const puff = span(frame, lungs + 8, lungs + 40);
	const angles: Angle3[] = [
		lookFrom([0.15, HEAD + 0.05, 1.25], [0, HEAD, 0], 30, {ddist: -0.1}),
		lookFrom([0.5, HEAD, 1.4], [0, HEAD - 0.05, 0], 30),
		lookFrom([-1.2, 1.7, 3.0], [0.1, 1.3, 0.2], 36, {dyaw: 4}),
		lookFrom([1.6, 1.6, 3.4], [0, 1.3, 0.2], 38),
		lookFrom([0.2, HEAD + 0.05, 1.5], [0, HEAD, 0], 30, {ddist: -0.15}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(0, 0, [{at: [0.3, 1.8, 1.2], color: '#FFE8C8', intensity: 1.8, distance: 3}])}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<Pod3D at={[0, 0, 0]} open={1} frost={0.1} display="3026">
						<Hero3D who={YOU} position={[0, POD.base, 0]} blink={blink} face={frame > exact ? 'happy' : frame > body ? 'neutral' : 'shocked'} armL={frame > body ? [20, 40] : [10, 6]} armR={frame > body ? [20, 40] : [10, 6]} talk={frame > lungs + 8 && frame < lungs + 30 ? 0.8 : 0} />
					</Pod3D>
				}
				overlay={(cam) => {
					const [mx, my] = project(cam, [0.05, HEAD - 0.1, 0.4]);
					return (
						<AbsoluteFill>
							<FrostEdge amount={lerp(0.85, 0, span(frame, 0, body))} />
							{puff > 0 && puff < 1 ? <div style={{position: 'absolute', left: mx + puff * 80, top: my - puff * 40, width: 140 + puff * 160, height: 90 + puff * 90, transform: 'translate(-50%, -50%)', borderRadius: '50%', background: 'radial-gradient(#FFFFFF, rgba(255,255,255,0))', opacity: 0.8 * (1 - puff)}} /> : null}
							<Ecg frame={frame} at={2} rate={frame < lungs ? 26 : 18} />
							<Power id="breath" frame={frame} />
							<Label text="AGED WHILE FROZEN: 0 DAYS" x={960} y={140} size={56} frame={frame} at={frozen + 6} until={exact - 4} color={UI.cyan} icon="🧊" />
							<Big text="STILL THE AGE YOU WERE IN 2026" x={760} y={160} size={72} frame={frame} at={exact + 30} color={UI.yellow} />
						</AbsoluteFill>
					);
				}}
			/>
			<Sound name="heart" at={4} volume={0.45} />
			<Sound name="whoosh" at={lungs + 8} volume={0.3} />
			<Sound name="heart" at={body} volume={0.35} />
		</>
	);
};

// ---------------------------------------------------------------- gone

export const Gone: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fam = cue(l0, 'Your family');
	const old = cue(l0, 'They got old');
	const thou = cue(l0, 'In a thousand');
	const think = cue(l0, 'Or so you');
	const cuts = [0, fam - 3, old - 3, thou - 3, think - 3];
	const back = frame >= think - 3;
	const o = (i: number) => 1 - span(frame, old + i * 14, old + i * 14 + 18);
	const MUM: V3 = [-0.9, 0, -1.0];
	const FRIEND: V3 = [0.6, 0, -0.9];
	if (back) {
		return (
			<>
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0]}
					angles={[lookFrom([0.9, 1.65, 4.4], [1.45, 1.55, 2.5], 26, {ddist: -0.3})]}
					light={hallLight()}
					bg={BG10.hall}
					blur={0}
					far={<Hall3D />}
					near={<Pair me={{face: 'sad', look: [0.6, 0]}} kp={{face: 'happy', look: [-0.6, 0]}} />}
					overlay={() => (
						<AbsoluteFill>
							<Power id="gone" frame={frame} />
						</AbsoluteFill>
					)}
				/>
				<Sound name="chime" at={think} volume={0.25} />
			</>
		);
	}
	const angles: Angle3[] = [
		lookFrom([0.4, 1.8, 3.8], [0, 1.0, -1], 40, {dyaw: -4}),
		lookFrom([-0.6, 1.5, 2.2], [-0.9, 1.1, -1], 34, {ddist: -0.2}),
		lookFrom([0.2, 1.8, 3.8], [0, 1.0, -1], 40, {dyaw: 5}),
		lookFrom([0.2, 2.0, 4.6], [0, 1.0, -1], 42, {ddist: 0.6}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT10.memory}
				bg={BG10.memory}
				far={<Room3 look={ROOM3.kitchen} w={10} d={7} window={{x: 2.5}} />}
				near={
					<group>
						<Desk3 at={[-0.1, 0, -1.6]} w={2.0} d={0.9} color="#C98A5A" />
						<Hero3D who={P10.mum} position={MUM} face="happy" opacity={o(0)} look={[0.3, 0]} armR={[40, 80]} reachR={30} />
						<Hero3D who={P10.friend} position={FRIEND} turn={-0.3} face="happy" opacity={o(1)} talk={talking(frame, 0, fam)} armL={[60, 120]} />
						<Fade.Provider value={{fill: o(2), line: o(2), shadow: o(2) > 0.5}}>
							<Dog3D at={[0, 0, 0.2]} rot={0.4} frame={frame} />
						</Fade.Provider>
					</group>
				}
				grade={`sepia(0.55) saturate(0.8) blur(${frame > thou ? 2 : 1}px) brightness(1.05)`}
				overlay={() => (
					<AbsoluteFill>
						<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 45%, rgba(40,24,10,0.75) 100%)'}} />
						<Big text="1,000 YEARS" x={960} y={930} size={110} frame={frame} at={old + 4} color={UI.cream} />
						<Label text="Nobody alive has heard of you" x={960} y={150} size={52} frame={frame} at={thou + 10} color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="vanish" at={old} volume={0.2} />
			<Sound name="vanish" at={old + 14} volume={0.2} />
			<Sound name="vanish" at={old + 28} volume={0.2} />
		</>
	);
};

// ---------------------------------------------------------------- germs

export const GermsShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const change = cue(l0, 'Germs change');
	const flu = cue(l0, 'Flu viruses');
	const jab = cue(l0, "That's why");
	const missed = cue(l0, "You've missed");
	const never = cue(l0, 'Your body has never');
	const cuts = [0, flu - 3, missed - 3, never - 3];
	const fut = span(frame, missed, missed + 20);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={[lookFrom([-1.6, 1.7, 3.6], [0.6, 1.4, 1.8], 36, {dyaw: 3}), lookFrom([1.2, 1.7, 3.4], [0.2, 1.5, 1.6], 30), lookFrom([-0.8, 1.6, 3.4], [0.6, 1.4, 2.0], 34), lookFrom([0.9, 1.7, 3.1], [0.2, 1.55, 1.6], 28, {ddist: -0.2})]}
				light={hallLight()}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={<Pair me={{face: frame > never ? 'scared' : 'neutral', look: [0.6, 0]}} kp={{face: 'neutral', look: [-0.6, 0]}} />}
				grade="brightness(0.55)"
				overlay={() => (
					<AbsoluteFill>
						<Panel frame={frame} at={change - 6} x={960} y={530} w={1060} h={720} title={frame < missed ? 'GERMS FROM 2026' : 'GERMS FROM 3026'}>
							<Germs frame={frame} future={fut} confused={span(frame, never, never + 12)} w={1060} h={656} />
						</Panel>
						<Label text="FLU CHANGES EVERY YEAR" x={960} y={980} size={52} frame={frame} at={flu + 6} until={missed - 4} color={UI.yellow} icon="💉" />
						<Big text="1,000 YEARS OF CHANGES" x={960} y={980} size={74} frame={frame} at={missed + 20} until={never - 4} color={UI.orange} />
						<Big text="YOUR BODY: “WHAT IS THAT?”" x={960} y={980} size={70} frame={frame} at={never + 14} color={UI.red} />
						<Power id="germs" frame={frame} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="squeak" at={missed + 10} volume={0.25} />
			<Sound name="pop" at={never + 14} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- the cup

export const Cup: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0, l1] = lines;
	const refuse = cue(l0, 'You could refuse');
	const dont = cue(l0, "You don't even");
	const trust = cue(l0, 'Or you could');
	const drink = l1.a;
	const vacc = cue(l1, "It's a thousand");
	const catchup = cue(l1, 'Your body has');
	const cuts = [0, refuse - 3, trust - 3, drink - 3, vacc - 3];
	const kArm: [number, number] = [40, 80];
	const kHand = handAt(KP, KP_TURN, kArm, 60, 1);
	const drinking = frame >= drink;
	const raise = span(frame, drink, drink + 16);
	const myArm: [number, number] = [lerp(40, 70, raise), lerp(80, 155, raise)];
	const myHand = handAt(ME, ME_TURN, myArm, lerp(55, 45, raise), 1);
	const mouth = mouthAt(ME, ME_TURN);
	const cupAt: V3 = drinking ? [lerp(myHand[0], mouth[0], raise * 0.7), lerp(myHand[1], mouth[1], raise * 0.7) + 0.05, lerp(myHand[2], mouth[2], raise * 0.7)] : [kHand[0], kHand[1] + 0.05, kHand[2]];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={[PAIR_ANGLES[0], lookFrom([0.4, 1.6, 3.2], [1.0, 1.3, 2.2], 30, {ddist: -0.2}), PAIR_ANGLES[3], lookFrom([1.3, 1.7, 3.3], [0.25, 1.55, 1.6], 30, {ddist: -0.2}), PAIR_ANGLES[1]]}
				light={hallLight(0, 0, [{at: [cupAt[0], cupAt[1] + 0.3, cupAt[2] + 0.3], color: '#FFD84A', intensity: 1.6, distance: 2.5}])}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<Pair
						me={{face: frame > vacc ? 'happy' : drinking ? 'determined' : frame > dont ? 'scared' : 'neutral', look: [0.5, -0.2], armR: drinking ? myArm : [12, 6], reachR: drinking ? lerp(55, 45, raise) : 0, aura: frame > vacc ? '#FFD84A' : undefined}}
						kp={{face: 'happy', armR: drinking ? [12, 6] : kArm, reachR: drinking ? 0 : 60, look: [-0.5, -0.2]}}
					>
						{frame < catchup + 30 ? <Cup3D at={cupAt} frame={frame} glow={drinking && raise > 0.95 ? 0.3 : 1} /> : null}
					</Pair>
				}
				overlay={() => (
					<AbsoluteFill>
						<Choice frame={frame} at={refuse + 4} until={drink + 30} a="DRINK IT" b="REFUSE" pick="a" pickAt={drink} />
						<Label text="What would YOU do?" x={960} y={140} size={56} frame={frame} at={trust + 10} until={drink} color={UI.yellow} />
						<Big text="1,000 YEARS OF VACCINES" x={960} y={180} size={92} frame={frame} at={vacc + 6} color={UI.yellow} />
						<Power id="cup" frame={frame} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={refuse + 4} volume={0.25} />
			<Sound name="tick" at={l0.b + 4} volume={0.3} />
			<Sound name="bubbles" at={drink + 10} volume={0.3} />
			<Sound name="appear" at={vacc + 4} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the words

export const Words: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const catchW = cue(l0, 'You catch');
	const you = cue(l0, 'You. Safe');
	const safe = cue(l0, 'Safe. Hurry');
	const hurry = cue(l0, 'Hurry.');
	const eng = cue(l0, "It's English");
	const study = cue(l0, "You'd need");
	const cuts = [0, catchW - 3, eng - 3, study - 3];
	const pill = (t: string, x: number, at: number) => <Big key={t} text={t} x={x} y={900} size={96} frame={frame} at={at} until={eng - 4} color={UI.yellow} />;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={[PAIR_ANGLES[2], PAIR_ANGLES[1], lookFrom([-3.6, 2.6, 2.8], [-6.1, 3.0, -0.6], 40, {ddist: -0.3}), PAIR_ANGLES[3]]}
				light={hallLight()}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<Pair me={{face: frame > study ? 'determined' : 'shocked', look: [0.5, 0]}} kp={{face: 'neutral', talk: talking(frame, 4, eng), armR: [40, 90], reachR: 30, look: [-0.5, 0]}}>
						<StrangeSign at={[-6.1, 3.2, -1]} rot={[0, Math.PI / 2, 0]} />
						<StrangeSign at={[6.1, 3.2, -5]} rot={[0, -Math.PI / 2, 0]} />
					</Pair>
				}
				overlay={(cam) => (
					<AbsoluteFill>
						<Says cam={cam} head={KP_HEAD} text="Yu… sæf… hari, hari!" frame={frame} at={6} until={eng - 6} size={36} />
						{pill('YOU', 560, you)}
						{pill('SAFE', 960, safe)}
						{pill('HURRY', 1380, hurry)}
						<Label text="Like reading English from the year 1000" x={960} y={930} size={50} frame={frame} at={eng + 8} color={UI.cream} icon="📜" />
						<Power id="words" frame={frame} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={you} volume={0.25} />
			<Sound name="pop" at={safe} volume={0.25} />
			<Sound name="pop" at={hurry} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the phone

export const PhoneShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const dead = cue(l0, 'Of course');
	const even = cue(l0, 'And even if');
	const turns = cue(l0, 'The person in the grey');
	const cuts = [0, dead - 3, even - 3, turns - 3];
	const given = frame >= turns - 3;
	const myArm: [number, number] = [55, 110];
	const myHand = handAt(ME, ME_TURN, myArm, 50, 1);
	const kArm: [number, number] = [45, 95];
	const kHand = handAt(KP, KP_TURN, kArm, 55, 1);
	const phoneAt: V3 = given ? [kHand[0], kHand[1] + 0.07, kHand[2]] : [myHand[0], myHand[1] + 0.07, myHand[2]];
	const spin = given ? (frame - turns) * 0.08 : 0;
	const press = frame > 20 && frame < dead && Math.floor(frame / 10) % 2 === 0;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={[lookFrom([0.4, 1.75, 2.6], [0.4, 1.3, 1.9], 34, {ddist: -0.2}), lookFrom([0.55, 1.45, 2.35], [0.45, 1.2, 1.95], 26, {ddist: -0.1}), PAIR_ANGLES[0], lookFrom([1.0, 1.6, 3.4], [1.2, 1.35, 2.3], 28, {ddist: -0.2})]}
				light={hallLight()}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<Pair me={{face: frame > even ? 'sad' : frame > dead ? 'shocked' : 'neutral', look: given ? [0.5, 0] : [0.3, -0.6], armR: given ? [12, 6] : myArm, reachR: given ? 0 : 50}} kp={{face: given ? 'shocked' : 'neutral', look: given ? [-0.2, -0.5] : [-0.5, 0], armR: given ? kArm : [12, 6], reachR: given ? 55 : 0}}>
						<Phone3D at={phoneAt} rot={given ? [-0.4, spin, spin * 0.5] : [-0.6, ME_TURN, 0]} swell={1} screen={press ? 0.15 : 0} />
					</Pair>
				}
				overlay={() => (
					<AbsoluteFill>
						<Big text="DEAD." x={960} y={200} size={120} frame={frame} at={dead + 6} until={even - 4} color={UI.red} />
						<Label text="NO NETWORK · NO APPS · NO MESSAGES" x={960} y={930} size={52} frame={frame} at={even + 6} until={turns - 4} color={UI.cream} icon="📵" />
						<Big text="A FOSSIL" x={960} y={200} size={110} frame={frame} at={turns + 40} color={UI.yellow} />
						<Power id="phone" frame={frame} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="tick" at={24} volume={0.3} />
			<Sound name="tick" at={44} volume={0.3} />
			<Sound name="thud" at={dead + 6} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- money

export const Money: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const like = cue(l0, "It's like");
	const notm = cue(l0, "It's not money");
	const hist = cue(l0, "You're history");
	const cuts = [0, like - 3, hist - 3];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={[PAIR_ANGLES[1], PAIR_ANGLES[0], PAIR_ANGLES[3]]}
				light={hallLight()}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={<Pair me={{face: frame > hist ? 'sad' : 'smug', armR: frame < hist ? [55, 110] : [12, 6], reachR: frame < hist ? 50 : 0, look: [0.5, 0]}} kp={{face: 'happy', look: [-0.5, 0]}} />}
				grade={frame >= like - 3 && frame < hist - 3 ? 'brightness(0.5)' : undefined}
				overlay={() => (
					<AbsoluteFill>
						<Panel frame={frame} at={4} until={hist - 4} x={960} y={520} w={1200} h={620} title={frame < like ? 'YOUR MONEY' : 'MONEY FROM ANCIENT ROME'} dark={frame < like}>
							<svg viewBox="0 0 1200 556" width="100%" height="100%">
								<BankCard x={frame < like ? 600 : 340} y={260} rot={-6} s={frame < like ? 1.3 : 0.9} />
								{frame >= like ? <RomanCoin x={850} y={240} s={1.2} /> : null}
								{frame >= like ? (
									<text x={850} y={470} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, fill: '#3A2A1A'}}>
										Museum: SILVER COIN, ROME
									</text>
								) : null}
								{frame >= notm ? <line x1={180} y1={140} x2={500} y2={380} stroke={UI.red} strokeWidth={18} strokeLinecap="round" opacity={span(frame, notm, notm + 8)} /> : null}
							</svg>
						</Panel>
						<Big text="NOT MONEY. HISTORY." x={960} y={930} size={84} frame={frame} at={notm + 6} until={hist - 4} color={UI.yellow} />
						<Big text="YOU'RE HISTORY." x={960} y={190} size={110} frame={frame} at={hist + 4} color={UI.cyan} />
						<Power id="money" frame={frame} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="coins" at={like} volume={0.3} />
			<Sound name="thud" at={hist + 4} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- the sky

export const Sky: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const look = cue(l0, 'They look');
	const wob = cue(l0, 'Earth wobbles');
	const yours = cue(l0, 'In your time');
	const now = cue(l0, 'Now true');
	const even = cue(l0, 'Even the sky');
	const chart = frame >= look - 3 && frame < even - 3;
	if (chart) {
		return (
			<>
				<AbsoluteFill style={{background: '#05030C'}}>
					<SkyChart frame={frame} shift={span(frame, now + 6, now + 50)} />
					{frame >= wob - 3 && frame < yours - 3 ? (
						<div style={{position: 'absolute', left: 1500, top: 600, width: 440, height: 440, transform: 'translate(-50%, -50%)', background: 'rgba(8,10,22,0.85)', border: `4px solid ${UI.cyan}`, borderRadius: 30, opacity: span(frame, wob - 3, wob + 6)}}>
							<Wobble frame={frame} />
						</div>
					) : null}
					<Label text="EARTH WOBBLES LIKE A TOP" x={960} y={980} size={50} frame={frame} at={wob + 6} until={yours - 4} color={UI.cyan} />
					<Label text="2026: NORTH STAR = POLARIS" x={960} y={980} size={50} frame={frame} at={yours + 6} until={now - 4} color={UI.yellow} />
					<Big text="3026: HALFWAY TO ERRAI" x={960} y={980} size={74} frame={frame} at={now + 30} color={UI.cyan} />
					<PowerHud frame={frame} sec={powerNow(startOf('sky') + frame)} at={0} />
				</AbsoluteFill>
				<Sound name="whoosh" at={now + 6} volume={0.25} />
			</>
		);
	}
	const after = frame >= even - 3;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={[0]}
				angles={[after ? lookFrom([0.9, 1.3, 3.0], [0.2, 1.55, 1.6], 30, {ddist: -0.2}) : lookFrom([0.8, 0.9, 3.2], [0.2, 1.9, 1.6], 34, {dy: 0.1})]}
				light={hallLight()}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={<Pair me={{face: after ? 'sad' : 'shocked', look: after ? [0, -0.2] : [0, 1], headUp: after ? 0 : 25}} kp={{face: 'neutral', look: [-0.4, 0.5]}} />}
				overlay={() => (
					<AbsoluteFill>
						<Label text="A window in the roof…" x={960} y={930} size={50} frame={frame} at={6} until={look - 4} color={UI.cream} icon="✨" />
						<Big text="EVEN THE SKY MOVED ON" x={960} y={180} size={88} frame={frame} at={even + 10} color={UI.yellow} />
						<Power id="sky" frame={frame} />
					</AbsoluteFill>
				)}
			/>
		</>
	);
};
