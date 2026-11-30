import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cue, lerp, span, talking, track, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {CanvasPlane} from '../../../three/props3d2';
import {Says, Shot3, type Angle3} from '../../../three/shot3';
import {T} from '../../../three/toon';
import {lookFrom} from '../../ep08/scenes/kit';
import {handAt, type V3} from '../../ep08/scenes/util';
import {SkyChart} from './art';
import {BG10, Clinic3D, Console3D, CutFlash, FrostEdge, Hall3D, hallLight, LIGHT10, Mist, P10, Phone3D, PLATE, POD, Pod3D, PowerHud, RedPulse, TempGauge, Torch3D, YearHud, YOU} from './kit';

// Part A: you wake up in 3026 (the alarm, the three hours), the roadmap,
// then back to New Year's Eve 2026, the lid closing, and the night in 2847
// when the power nearly failed.

const HEAD = POD.base + 1.36; // your head, standing in the pod
const KEEPER: V3 = [0.95, 0, 1.05];
const KEEPER_TURN = Math.atan2(-KEEPER[0], -KEEPER[2]);

/** You in your pod in the hall, with the lid `open`. */
const YouInPod: React.FC<{open: number; frost: number; face?: Parameters<typeof Hero3D>[0]['face']; blink?: number; look?: [number, number]; display?: string; glow?: number}> = ({open, frost, face = 'neutral', blink, look, display = '3026', glow = 1}) => (
	<Pod3D at={[0, 0, 0]} open={open} frost={frost} display={display} glow={glow}>
		<Hero3D who={YOU} position={[0, POD.base, 0]} face={face} blink={blink} look={look} still={blink !== undefined && blink > 0.5} armL={[10, 6]} armR={[10, 6]} />
	</Pod3D>
);

// ---------------------------------------------------------------- cold

export const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const year = cue(l0, 'The year');
	const frozen = cue(l0, "You've been");
	const cuts = [0, frozen - 3];
	const blink = 1 - span(frame, 8, 16);
	const angles: Angle3[] = [
		{at: [0, 2.02, 0], dist: 2.5, yaw: 0, pitch: 3, fov: 34, ddist: -0.35},
		{at: [0, 1.6, -2], dist: 8.5, yaw: 24, pitch: 9, fov: 40, dyaw: 6, ddist: 1.2},
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(0, 0, [{at: [0, 1.6, 1.6], color: '#9FE8FF', intensity: 2.2, distance: 4}])}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={<YouInPod open={0} frost={lerp(0.95, 0.75, span(frame, 4, 40))} face={frame > frozen + 10 ? 'shocked' : 'neutral'} blink={blink} look={frame > year ? [0.2, 0.1] : [0, 0]} />}
				overlay={() => (
					<AbsoluteFill>
						<FrostEdge amount={lerp(0.9, 0.45, span(frame, 0, 60))} />
						<YearHud frame={frame} year={3026} at={year} />
						<Big text="FROZEN FOR 1,000 YEARS" x={960} y={920} size={92} frame={frame} at={frozen + 4} color={UI.cyan} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="timestart" at={2} volume={0.3} />
			<Sound name="pop" at={year + 2} volume={0.25} />
			<Sound name="boom" at={frozen + 4} volume={0.22} />
		</>
	);
};

// ---------------------------------------------------------------- alarm

export const Alarm: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const sounds = cue(l0, 'It sounds');
	const word = cue(l0, 'You understand');
	const alarm = cue(l0, 'Then the alarms');
	const power = cue(l0, 'The power');
	const hours = cue(l0, 'There are three');
	const others = cue(l0, 'And two hundred');
	const cuts = [0, sounds - 3, alarm - 3, hours - 3, others - 3];
	const open = span(frame, 4, 40);
	const red = span(frame, alarm, alarm + 6);
	const lean = 18 * (1 - span(frame, alarm, alarm + 20));
	const keeperHead: V3 = [KEEPER[0] - 0.25, 1.55, KEEPER[2] - 0.3];
	const near = (
		<group>
			<YouInPod open={open} frost={lerp(0.75, 0.3, open)} face={frame > alarm + 4 ? 'scared' : frame > word ? 'shocked' : 'neutral'} look={frame < alarm ? [0.6, 0] : [-0.3, 0.2]} />
			<Hero3D who={P10.keeper} position={KEEPER} turn={KEEPER_TURN} hood lean={lean} talk={frame < alarm ? talking(frame, 10, word + 30) : 0} armR={frame < alarm ? [40, 70] : [12, 6]} face={frame > alarm ? 'scared' : 'neutral'} />
		</group>
	);
	const angles: Angle3[] = [
		lookFrom([-1.6, 1.9, 3.6], [0.25, 1.45, 0.4], 36, {dyaw: -4}),
		lookFrom([2.6, 1.7, 2.2], [0.2, 1.5, 0.3], 32, {dyaw: 4}),
		lookFrom([-3.2, 4.2, 5.5], [0, 1.4, -3], 44, {ddist: -1}),
		lookFrom([1.3, 1.75, 2.6], [0, 1.55, 0], 34, {ddist: -0.3}),
		lookFrom([1.1, 3.6, -0.6], [0, 0.8, -26], 50, {ddist: -3, dy: -0.3}),
	];
	const left = 10800 - Math.max(0, frame - hours) / 30;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(red * (0.6 + 0.4 * Math.max(0, Math.sin(frame * 0.25))))}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={near}
				overlay={(cam) => (
					<AbsoluteFill>
						<Mist frame={frame} amount={span(frame, 6, 30) * (1 - span(frame, alarm, alarm + 60) * 0.6)} />
						{frame < alarm ? <Says cam={cam} head={keeperHead} text="Yu ar wæken, frend? Sæf nu…" frame={frame} at={14} until={alarm - 4} size={34} /> : null}
						<Label text="You catch one word: “FRIEND?”" x={960} y={930} size={46} frame={frame} at={word + 10} until={alarm - 4} color={UI.cream} />
						<RedPulse frame={frame} amount={red * 0.8} />
						<Big text="THE POWER IS FAILING" x={960} y={540} size={96} frame={frame} at={power + 2} until={hours - 4} color={UI.red} />
						<PowerHud frame={frame} sec={left} at={hours + 4} />
						<Big text="200 PEOPLE STILL FROZEN" x={960} y={900} size={84} frame={frame} at={others + 12} color={UI.cyan} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={4} volume={0.3} />
			<Sound name="ring" at={alarm + 2} volume={0.3} loop={hours - alarm} />
			<Sound name="thud" at={power + 2} volume={0.35} />
			<Sound name="tick" at={hours + 4} volume={0.3} />
			<Sound name="swish" at={others - 2} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- roadmap

/** The strange sign on the hall wall (also used later). */
export const StrangeSign: React.FC<{at: V3; rot?: V3; w?: number}> = ({at, rot, w = 3.2}) => (
	<group position={at} rotation={rot}>
		<T shape={{kind: 'box', w: w + 0.12, h: w * 0.42 + 0.12, d: 0.06}} color="#2A3048" outline={0.01} />
		<CanvasPlane
			w={w}
			h={w * 0.42}
			px={900}
			dep="sign"
			position={[0, 0, 0.04]}
			draw={(ctx, W, H) => {
				ctx.fillStyle = '#0E1424';
				ctx.fillRect(0, 0, W, H);
				ctx.textAlign = 'center';
				ctx.textBaseline = 'middle';
				ctx.fillStyle = '#9FE8FF';
				ctx.font = `700 ${Math.round(H * 0.2)}px ${PLATE}`;
				ctx.fillText('KRAIO HÓL · SLÍPAZ', W / 2, H * 0.28);
				ctx.font = `700 ${Math.round(H * 0.14)}px ${PLATE}`;
				ctx.fillStyle = '#FFD84A';
				ctx.fillText('DU NÁHT TUTSH · NÓ LÆT', W / 2, H * 0.55);
				ctx.fillStyle = '#7A8AB0';
				ctx.font = `700 ${Math.round(H * 0.11)}px ${PLATE}`;
				ctx.fillText('Ʒ Æ Ð Þ · 3 0 2 6', W / 2, H * 0.78);
			}}
		/>
	</group>
);

export const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const phone = cue(l0, 'your phone');
	const lang = cue(l0, 'your language');
	const sky = cue(l0, 'the sky');
	const nobody = cue(l0, 'And why nobody');
	const you = cue(l0, 'Except you');
	const cuts = [0, phone - 3, lang - 3, sky - 3, nobody - 3, you - 3];
	const inSky = frame >= sky - 3 && frame < nobody - 3;
	const dark = frame >= nobody - 3 ? 1 : 0;
	const pull = span(frame, you + 2, you + 14);
	const OUT: V3 = [0, 0, 1.5];
	const armR: [number, number] = [70, 120];
	const hand = handAt(OUT, 0, armR, 50, 1);
	const CON: V3 = [-3.4, 0, 3.2];
	const people = [
		{who: P10.keeper, at: [-3.9, 0, 4.6] as V3},
		{who: P10.future1, at: [-2.7, 0, 4.7] as V3},
		{who: P10.future2, at: [-3.3, 0, 5.3] as V3},
	];
	const near =
		frame < nobody - 3 ? (
			<group>
				<Pod3D at={[0, 0, 0]} open={1} frost={0.2} display="3026" />
				<Hero3D who={YOU} position={OUT} face={frame > phone ? 'shocked' : 'determined'} armR={frame >= phone - 3 ? armR : [12, 6]} reachR={frame >= phone - 3 ? 50 : 0} look={frame >= phone - 3 ? [0.4, -0.5] : [0, 0]} />
				{frame >= phone - 3 ? <Phone3D at={[hand[0] - 0.02, hand[1] + 0.06, hand[2] + 0.02]} rot={[-0.6, 0.3, 0]} swell={1} /> : null}
				<StrangeSign at={[-6.1, 3.2, -1]} rot={[0, Math.PI / 2, 0]} />
			</group>
		) : (
			<group>
				<Console3D at={CON} rot={Math.PI} s={{lit: false, lever: frame >= you ? pull : 0}} />
				{frame < you - 3
					? people.map((p, i) => <Hero3D key={i} who={p.who} position={p.at} turn={Math.PI} hood={i === 0} face="scared" armR={[60, 100]} reachR={40} look={[0, -0.3]} />)
					: <Hero3D who={YOU} position={[CON[0] + 1.45, 0, CON[2] + 1.2]} turn={Math.PI} face="determined" armR={[lerp(150, 110, pull), lerp(150, 110, pull)]} reachR={20} />}
				{frame < you - 3 ? people.map((p, i) => <Torch3D key={`t${i}`} at={[p.at[0] + 0.3, 1.0, p.at[2] - 0.35]} rot={[0.4, Math.PI, 0]} />) : null}
			</group>
		);
	const angles: Angle3[] = [
		lookFrom([1.8, 2.0, 5.4], [0, 1.5, 0.6], 38, {dyaw: 5}),
		lookFrom([0.5, 1.55, 2.4], [0.25, 1.25, 1.6], 30, {ddist: -0.2}),
		lookFrom([-3.6, 3.1, 0.5], [-6.1, 3.2, -1], 40, {ddist: -0.4}),
		lookFrom([0, 1, 0], [0, 1, -1], 40),
		lookFrom([-1.0, 2.2, 8.5], [-3.4, 1.2, 3.6], 34, {ddist: -0.5}),
		lookFrom([-0.6, 1.8, 5.8], [-2.0, 1.35, 3.6], 30, {ddist: -0.3}),
	];
	return (
		<>
			{inSky ? (
				<AbsoluteFill style={{background: '#05030C'}}>
					<SkyChart frame={frame - (sky - 3)} shift={span(frame, sky + 6, sky + 40)} />
				</AbsoluteFill>
			) : (
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={cuts}
					angles={angles}
					light={dark ? hallLight(0, 1, people.map((p) => ({at: [p.at[0], 1.4, p.at[2] - 1] as V3, color: '#FFF4C8', intensity: 2.5, distance: 5}))) : hallLight(0.4)}
					bg={dark ? BG10.dark : BG10.hall}
					blur={0}
					far={<Hall3D glow={dark ? 0.25 : 1} rowsLit={dark ? 0 : 1} />}
					near={near}
					grade="saturate(1.1) contrast(1.05)"
					overlay={() => null}
				/>
			)}
			<AbsoluteFill>
				<Label text="BEFORE THE POWER RUNS OUT…" x={960} y={930} size={52} frame={frame} at={8} until={phone - 6} color={UI.cream} />
				<Big text="YOUR PHONE" x={960} y={170} size={84} frame={frame} at={phone} until={lang - 4} color={UI.yellow} />
				<Big text="YOUR LANGUAGE" x={960} y={930} size={84} frame={frame} at={lang} until={sky - 4} color={UI.yellow} />
				<Big text="THE SKY" x={960} y={930} size={84} frame={frame} at={sky} until={nobody - 4} color={UI.yellow} />
				<Big text="NOBODY CAN SAVE THEM…" x={960} y={170} size={80} frame={frame} at={nobody + 4} until={you - 4} color={UI.red} />
				<Big text="EXCEPT YOU." x={960} y={170} size={110} frame={frame} at={you + 2} color={UI.cyan} />
				<PowerHud frame={frame} sec={10790 - frame / 30} at={0} until={nobody - 4} />
				<CutFlash frame={frame} at={cuts.slice(1)} />
			</AbsoluteFill>
			{cuts.slice(1).map((c, i) => (
				<Sound key={i} name="whoosh" at={c} volume={0.22} />
			))}
			<Sound name="thud" at={you + 10} volume={0.4} />
		</>
	);
};

// ---------------------------------------------------------------- eve

const CL_POD: V3 = [1.6, 0, -2.4];
const SITTER: V3 = [-1.3, 0.5, -0.45];
const DOC: V3 = [0.15, 0, 0.55];
const DOC_TURN = Math.atan2(SITTER[0] - DOC[0], SITTER[2] - DOC[2]);

export const Eve: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const nye = cue(l0, "It's New Year");
	const sit = cue(l0, "You're sitting");
	const few = cue(l0, 'In a few');
	const cant = cue(l0, "But you can't");
	const cuts = [0, nye - 3, sit - 3, few - 3, cant - 3];
	const rewind = frame < nye - 3;
	const year = rewind ? lerp(3026, 2026, span(frame, 6, nye - 12)) : 2026;
	const docHand = handAt(DOC, DOC_TURN, [50, 95], 50, 1);
	const near = (
		<group>
			<Pod3D at={CL_POD} rot={-0.35} open={1} frost={0} display="2026" displayColor="#7FE0FF" />
			<Hero3D who={YOU} position={SITTER} sit face={frame > cant ? 'scared' : frame > few ? 'shocked' : 'happy'} look={frame > sit && frame < few ? [0.8, 0.3] : [0.5, 0]} armL={[20, 30]} armR={[20, 30]} />
			<Hero3D who={P10.doctor} position={DOC} turn={DOC_TURN} armR={[50, 95]} reachR={50} face="neutral" />
			<T shape={{kind: 'box', w: 0.26, h: 0.34, d: 0.02}} color="#C8A070" position={[docHand[0], docHand[1] + 0.12, docHand[2]]} rotation={[-0.5, DOC_TURN, 0]} outline={0.006} />
		</group>
	);
	const angles: Angle3[] = [
		lookFrom([0.8, 2.3, 5.2], [-0.2, 1.3, -1], 42, {dyaw: -6}),
		lookFrom([1.6, 1.9, 4.6], [-0.5, 1.6, -2], 42, {dyaw: 5}),
		lookFrom([0.4, 1.4, 2.6], [-1.1, 1.1, -0.6], 36, {ddist: -0.3}),
		lookFrom([-2.6, 1.5, 2.2], [0.8, 1.3, -1.5], 38, {dyaw: 4}),
		lookFrom([-0.6, 1.25, 1.4], [-1.3, 1.15, -0.4], 30, {ddist: -0.25}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT10.clinic}
				bg={BG10.clinic}
				blur={0}
				far={<Clinic3D frame={frame} fw={sit} />}
				near={near}
				grade={rewind ? `sepia(${0.5 * (1 - span(frame, nye - 20, nye - 3))}) contrast(1.05)` : undefined}
				overlay={() => (
					<AbsoluteFill>
						{rewind ? <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 3px, transparent 3px 9px)'}} /> : null}
						<YearHud frame={frame} year={year} at={2} spin={rewind && frame > 6} />
						<Big text="◀◀ 1,000 YEARS EARLIER" x={960} y={930} size={78} frame={frame} at={6} until={nye - 6} color={UI.cyan} />
						<Label text="NEW YEAR'S EVE · 11:55 PM" x={960} y={930} size={54} frame={frame} at={nye + 6} until={few - 6} color={UI.yellow} />
						<Label text="Soon: −196 °C" x={960} y={930} size={58} frame={frame} at={few + 20} until={cant - 4} color={UI.cyan} icon="❄️" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="timestop" at={4} volume={0.3} />
			<Sound name="boom" at={sit + 8} volume={0.12} />
			<Sound name="boom" at={sit + 40} volume={0.1} />
		</>
	);
};

// ---------------------------------------------------------------- until

export const Until: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const you = cue(l0, 'Until you');
	const lid = cue(l0, 'The lid');
	const mid = cue(l0, 'Midnight');
	const happy = cue(l0, 'Happy');
	const cuts = [0, lid - 3, happy - 3];
	const open = 1 - span(frame, lid, lid + 24);
	const frost = span(frame, mid, mid + 30) * 0.85;
	const blink = span(frame, happy, happy + 20);
	const near = (
		<Pod3D at={CL_POD} rot={-0.35} open={open} frost={frost} display="2026" displayColor="#7FE0FF">
			<Hero3D who={YOU} position={[0, POD.base, 0]} face={frame > you ? 'determined' : 'neutral'} blink={blink} still={blink > 0.5} armL={[10, 6]} armR={[10, 6]} />
		</Pod3D>
	);
	const angles: Angle3[] = [
		lookFrom([0.6, 1.75, 0.2], [CL_POD[0], 1.6, CL_POD[2]], 34, {ddist: -0.3}),
		lookFrom([-1.0, 1.8, 1.4], [CL_POD[0], 1.5, CL_POD[2]], 40, {ddist: 0.4}),
		lookFrom([-3.4, 2.1, 2.6], [0.6, 1.8, -3.6], 46, {ddist: 0.6}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT10.clinic}
				bg={BG10.clinic}
				blur={0}
				far={<Clinic3D frame={frame} fw={happy - 6} />}
				near={near}
				overlay={() => (
					<AbsoluteFill>
						<Mist frame={frame} amount={frost * 0.8} y={760} />
						<YearHud frame={frame} year={2026} at={0} />
						<Big text="UNTIL YOU." x={960} y={900} size={110} frame={frame} at={you + 2} until={lid - 4} color={UI.cyan} />
						<Big text="HAPPY NEW YEAR" x={960} y={180} size={96} frame={frame} at={happy + 4} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="whoosh" at={lid} volume={0.3} />
			<Sound name="sizzle" at={mid} volume={0.25} />
			<Sound name="boom" at={happy} volume={0.18} />
		</>
	);
};

// ---------------------------------------------------------------- close (2847)

const RUN_FROM: V3 = [-1.2, 0, -16];
const LEVER_AT: V3 = [-1.4, 0, 0.6];
const REST: V3 = [0.25, 0, 1.0];

/** A wall lever box on a post, near your pod. */
const PostLever: React.FC<{at: V3; pull: number}> = ({at, pull}) => (
	<group position={at}>
		<T shape={{kind: 'box', w: 0.2, h: 1.3, d: 0.2}} color="#3A4258" position={[0, 0.65, 0]} outline={0.01} />
		<T shape={{kind: 'box', w: 0.34, h: 0.4, d: 0.26}} color="#E8D24A" position={[0, 1.4, 0]} outline={0.01} />
		<group position={[0, 1.4, 0.14]} rotation={[lerp(-0.8, 0.8, pull), 0, 0]}>
			<T shape={{kind: 'cyl', r: 0.03, h: 0.45, seg: 10}} color="#C9D2DC" position={[0, 0.22, 0]} outline={0.006} />
			<T shape={{kind: 'sphere', r: 0.07}} color="#E8303A" position={[0, 0.46, 0]} outline={0.008} />
		</group>
	</group>
);

export const Close: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const fails = cue(l0, 'the power nearly');
	const warm = cue(l0, 'Your pod starts');
	const glass = cue(l0, 'If the glass');
	const runs = cue(l0, 'Someone runs');
	const saves = cue(l0, 'and saves');
	const never = cue(l0, "You'll never");
	const will = cue(l0, 'Or will you');
	const cuts = [0, warm - 3, glass - 3, runs - 3, saves - 3, never - 3];
	const year = lerp(2600, 2847, span(frame, 0, fails + 10));
	const pull = span(frame, saves, saves + 10);
	const temp = track(frame, [
		[0, -196],
		[warm, -192],
		[saves, -139],
		[saves + 40, -145],
		[dur, -186],
	]);
	// Her path: run up the aisle to the lever, then to your pod.
	const runP = span(frame, runs - 6, saves - 4);
	const atLever = frame >= saves - 4 && frame < never - 3;
	const her: V3 = frame < saves - 4 ? [lerp(RUN_FROM[0], LEVER_AT[0] + 0.1, runP), 0, lerp(RUN_FROM[2], LEVER_AT[2] - 0.55, runP)] : frame < never - 3 ? [LEVER_AT[0] + 0.1, 0, LEVER_AT[2] - 0.55] : REST;
	const herTurn = frame < saves - 4 ? 0 : atLever ? 0 : Math.atan2(-REST[0], -REST[2]);
	const dark = 0.65;
	const near = (
		<group>
			<YouInPod open={0} frost={0.8} blink={1} display={String(Math.round(year))} glow={0.5} />
			<PostLever at={LEVER_AT} pull={pull} />
			{frame >= runs - 6 ? (
				<group>
					<Hero3D who={P10.ancestor} position={her} turn={herTurn} hood run={frame < saves - 4} walk={frame < saves - 4 ? frame / 14 : undefined} face={frame >= never ? 'happy' : 'determined'} armR={atLever ? [lerp(150, 100, pull), lerp(160, 110, pull)] : frame >= never - 3 ? [60, 80] : undefined} reachR={atLever ? 30 : frame >= never - 3 ? 60 : 0} />
					{frame < saves - 4 ? <Torch3D at={[her[0] - 0.3, 1.0, her[2] + 0.3]} rot={[0.2, 0, 0]} /> : null}
				</group>
			) : null}
		</group>
	);
	const angles: Angle3[] = [
		lookFrom([2.4, 3.4, 6.5], [0, 1.4, -2], 42, {dyaw: -5}),
		lookFrom([0.4, 1.8, 2.0], [0, 1.55, 0], 32, {ddist: -0.3}),
		lookFrom([-1.4, 1.9, 2.8], [0, 1.4, -0.2], 36, {dyaw: 5}),
		lookFrom([1.4, 1.7, 4.2], [-1.0, 1.1, -8], 40, {ddist: -0.5}),
		lookFrom([0.6, 1.8, 2.6], [-1.3, 1.4, 0.2], 36),
		lookFrom([1.4, 1.65, 2.6], [0.2, 1.5, 0.8], 30, {ddist: -0.25}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(frame >= fails ? 0.9 * (0.6 + 0.4 * Math.max(0, Math.sin(frame * 0.22))) : 0, dark, frame >= runs - 6 ? [{at: [her[0], 1.6, her[2] + 0.6], color: '#FFF4C8', intensity: 2.6, distance: 5}] : [])}
				bg={BG10.dark}
				blur={0}
				far={<Hall3D glow={0.5} rowsLit={0.15} />}
				near={near}
				overlay={() => (
					<AbsoluteFill>
						<YearHud frame={frame} year={year} at={0} spin={frame < fails} />
						<RedPulse frame={frame} amount={frame >= fails && frame < never ? 0.6 : 0} />
						<TempGauge frame={frame} at={warm + 4} until={never - 6} temp={temp} x={1700} y={520} label="YOUR POD" />
						<Label text="−130 °C: GLASS TURNS BACK TO ICE" x={820} y={930} size={48} frame={frame} at={glass + 8} until={runs - 4} color={UI.red} icon="⚠️" />
						<Big text="SAVED." x={960} y={180} size={100} frame={frame} at={saves + 14} until={never - 4} color={UI.green} />
						<Big text="WHO WAS SHE?" x={960} y={930} size={90} frame={frame} at={will} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="ring" at={fails} volume={0.22} loop={saves - fails} />
			<Sound name="run" at={runs - 6} volume={0.35} />
			<Sound name="thud" at={saves + 6} volume={0.45} />
			<Sound name="chime" at={will} volume={0.25} />
		</>
	);
};
