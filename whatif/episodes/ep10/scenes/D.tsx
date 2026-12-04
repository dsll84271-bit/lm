import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, lerp, shake, span, talking, track, Sound, type ShotProps} from '../../../components/stage';
import {Big, Label, UI} from '../../../components/ui';
import {Hero3D} from '../../../three/Hero3D';
import {Says, Shot3, Thought, type Angle3} from '../../../three/shot3';
import {lookFrom} from '../../ep08/scenes/kit';
import {handAt, type V3} from '../../ep08/scenes/util';
import {BG10, Choice, Console3D, Hall3D, hallLight, HAND, Note3D, P10, POD, Pod3D, PowerHud, RedPulse, TempGauge, Torch3D, YearHud, YOU} from './kit';

// Part D: the blackout, the fix, the woman in the grey coat, and the
// question.

const CON: V3 = [-3.4, 0, 3.2];
const ME: V3 = [-0.45, 0, 1.75];
const KP: V3 = [0.8, 0, 1.95];
const ME_TURN = 0.5;
const KP_TURN = -0.6;

const PEOPLE = [
	{who: P10.keeper, at: [-3.9, 0, 4.4] as V3, hood: true},
	{who: P10.future1, at: [-2.9, 0, 4.5] as V3, hood: false},
	{who: P10.future2, at: [-3.4, 0, 5.2] as V3, hood: false},
];

/** Torchlight from the people standing round the console. */
const torches = (on: number): NonNullable<ReturnType<typeof hallLight>['points']> => (on > 0 ? PEOPLE.map((p) => ({at: [p.at[0], 1.6, p.at[2] - 0.8] as V3, color: '#FFF4C8', intensity: 2.4 * on, distance: 5})) : []);

// ---------------------------------------------------------------- blackout

export const Blackout: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const lights = cue(l0, 'The lights go');
	const every = cue(l0, 'And in every');
	const above = cue(l0, 'If it gets');
	const run = cue(l0, 'The people of');
	const labels = cue(l0, 'But the labels');
	const cant = cue(l0, "They can't");
	const cuts = [0, lights - 3, every - 3, above - 3, run - 3, labels - 3, cant - 3];
	const sec = lerp(1800, 0, span(frame, 0, lights - 4, (t) => t));
	const dark = span(frame, lights, lights + 8);
	const temp = track(frame, [
		[0, -196],
		[every, -194],
		[dur, -152],
	]);
	const atConsole = frame >= run + 30;
	const runP = span(frame, run - 3, run + 30);
	const near = (
		<group>
			<Pod3D at={[0, 0, 0]} open={1} frost={0.1} display={dark > 0.5 ? undefined : '3026'} glow={1 - dark * 0.8} />
			<Console3D at={CON} s={{lit: dark < 0.5}} />
			<Hero3D who={YOU} position={frame < run - 3 ? ME : [-1.4, 0, 5.4]} turn={frame < run - 3 ? ME_TURN : -2.6} face={frame > lights ? 'scared' : 'shocked'} look={frame > labels ? [-0.6, -0.2] : [0, 0.3]} />
			{frame >= run - 3
				? PEOPLE.map((p, i) => {
						const from: V3 = [p.at[0] + 3 + i, 0, p.at[2] + 1.5];
						const pos: V3 = [lerp(from[0], p.at[0], runP), 0, lerp(from[2], p.at[2], runP)];
						return (
							<group key={i}>
								<Hero3D who={p.who} position={pos} turn={atConsole ? Math.PI : -2.2} hood={p.hood} run={!atConsole} walk={atConsole ? undefined : frame / 12 + i * 0.3} face="scared" armR={atConsole ? [60, 100] : undefined} reachR={atConsole ? 40 : 0} look={[0, -0.4]} />
								<Torch3D at={[pos[0] + 0.3, 1.0, pos[2] - 0.35]} rot={[0.4, Math.PI, 0]} />
							</group>
						);
					})
				: null}
		</group>
	);
	const angles: Angle3[] = [
		lookFrom([2.2, 2.6, 5.6], [0, 1.4, -2], 44, {dyaw: -3}),
		lookFrom([1.0, 4.5, -1], [0, 0.8, -22], 50, {ddist: -2}),
		lookFrom([-1.6, 2.0, 3.6], [0, 1.4, -0.4], 40),
		lookFrom([1.2, 1.7, 3.6], [0.2, 1.5, 1.6], 32, {ddist: -0.2}),
		lookFrom([1.6, 2.4, 9.0], [-3.0, 1.2, 4.0], 38, {ddist: -0.6}),
		lookFrom([-3.0, 1.95, 4.6], [-3.1, 1.05, 3.25], 34, {ddist: -0.15}),
		lookFrom([-1.0, 2.0, 7.4], [-3.4, 1.5, 4.4], 32, {ddist: -0.3}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(dark > 0 ? 0.3 : 0.6, dark, torches(frame >= run - 3 ? 1 : 0))}
				bg={dark > 0.5 ? BG10.dark : BG10.hall}
				blur={0}
				far={<Hall3D glow={1 - dark * 0.85} rowsLit={1 - dark} />}
				near={near}
				overlay={(cam) => (
					<AbsoluteFill>
						<PowerHud frame={frame} sec={sec} at={0} />
						<RedPulse frame={frame} amount={0.5} />
						<Big text="BLACKOUT" x={960} y={540} size={150} frame={frame} at={lights + 8} until={every - 2} color={UI.red} />
						<TempGauge frame={frame} at={every + 4} temp={temp} x={1720} y={600} label="ALL 200 PODS" />
						<Label text="ABOVE −130 °C: GLASS → ICE" x={800} y={850} size={50} frame={frame} at={above + 8} until={run - 4} color={UI.red} icon="⚠️" />
						<Big text="THEY CAN'T READ IT" x={900} y={850} size={92} frame={frame} at={cant + 4} color={UI.yellow} />
						{frame >= labels ? <Thought cam={cam} head={[PEOPLE[1].at[0], 1.85, PEOPLE[1].at[2]]} text="??" frame={frame} at={labels + 10} size={40} /> : null}
						{frame >= labels ? <Says cam={cam} head={[PEOPLE[0].at[0], 1.85, PEOPLE[0].at[2]]} text="Hwæt seyth it?" frame={frame} at={labels + 24} size={34} /> : null}
					</AbsoluteFill>
				)}
			/>
			<Sound name="ring" at={0} volume={0.22} loop={lights} />
			<Sound name="timestop" at={lights} volume={0.4} />
			<Sound name="run" at={run} volume={0.35} />
			<Sound name="squeak" at={labels + 10} volume={0.2} />
		</>
	);
};

/** The old panel's labelled switch, drawn big: the label plate and the toggle flipping to ON. */
const SwitchCard: React.FC<{frame: number; at: number; until: number; label: string; onAt: number}> = ({frame, at, until, label, onAt}) => {
	const p = span(frame, at, at + 8) * (1 - span(frame, until, until + 8));
	if (p <= 0.01) {
		return null;
	}
	const on = span(frame, onAt, onAt + 4);
	return (
		<div style={{position: 'absolute', left: 560, top: 520, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * p})`, opacity: p, width: 620, padding: 30, background: '#1C2230', border: '6px solid #4A5266', borderRadius: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', textAlign: 'center'}}>
			<div style={{background: '#E8E2C8', color: '#141414', fontFamily: 'Oswald', fontWeight: 700, fontSize: 56, letterSpacing: 2, padding: '8px 0', borderRadius: 6}}>{label}</div>
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, marginTop: 30}}>
				<div style={{position: 'relative', width: 90, height: 150, background: '#0E0E16', borderRadius: 14}}>
					<div style={{position: 'absolute', left: 37, top: on > 0.5 ? 10 : 70, width: 16, height: 70, background: '#C9D2DC', borderRadius: 8}} />
				</div>
				<div style={{width: 60, height: 60, borderRadius: 30, background: on > 0.5 ? '#4CFF7A' : '#5A1A1A', boxShadow: on > 0.5 ? '0 0 30px #4CFF7A' : 'none'}} />
				<div style={{fontFamily: 'Oswald', fontWeight: 700, fontSize: 56, color: on > 0.5 ? '#4CFF7A' : '#9AA4B8'}}>{on > 0.5 ? 'ON' : 'OFF'}</div>
			</div>
		</div>
	);
};

// ---------------------------------------------------------------- fix

export const Fix: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const can = cue(l0, 'But you can');
	const gen = cue(l0, 'Backup generator');
	const on = cue(l0, 'On.');
	const nitro = cue(l0, 'Nitrogen reserve');
	const open = cue(l0, 'Open.');
	const pull = cue(l0, 'You pull');
	const rumble = cue(l0, 'and something');
	const back = cue(l0, 'The lights come');
	const stop = cue(l0, 'The temperatures');
	const two = cue(l0, 'Two hundred');
	const cuts = [0, gen - 3, nitro - 3, pull - 3, rumble - 3, back - 3, stop - 3, two - 3];
	const lever = span(frame, pull + 10, pull + 22);
	const lit = span(frame, back, back + 70, (t) => t);
	const temp = track(frame, [
		[0, -152],
		[stop, -141],
		[stop + 20, -140],
		[dur, -188],
	]);
	const power = frame < back ? 0 : lerp(0, 259200, span(frame, back, back + 40));
	const atLever = frame >= pull - 3;
	const MY: V3 = atLever ? [CON[0] + 1.62, 0, CON[2] + 1.35] : [CON[0] - 0.15 + (frame >= nitro - 3 ? 0.6 : 0), 0, CON[2] + 0.95];
	const arm: [number, number] = atLever ? [lerp(160, 95, lever), lerp(165, 105, lever)] : [55, 70];
	const s = shake(frame, rumble, 0.06, 30);
	const near = (
		<group>
			<Pod3D at={[0, 0, 0]} open={1} frost={0.1} display={lit > 0.1 ? '3026' : undefined} glow={0.2 + lit * 0.8} />
			<Console3D at={CON} s={{gen: frame >= on, nitro: frame >= open, lever, lit: frame >= on}} />
			<Hero3D who={YOU} position={MY} turn={Math.PI} face={frame > two ? 'happy' : 'determined'} armR={arm} reachR={atLever ? 60 : 60} armL={[12, 6]} reachL={0} lean={atLever ? 0 : 12} look={[0, -0.4]} />
			{PEOPLE.map((p, i) => (
				<group key={i}>
					<Hero3D who={p.who} position={[p.at[0] - 0.6 + i * 0.1, 0, p.at[2] + 0.8]} turn={Math.PI - 0.3} hood={p.hood} face={frame > back ? 'happy' : 'scared'} look={[0.3, -0.2]} />
					<Torch3D at={[p.at[0] - 0.3 + i * 0.1, 1.0, p.at[2] + 0.45]} rot={[0.4, Math.PI - 0.3, 0]} on={frame < back + 40} />
				</group>
			))}
		</group>
	);
	const angles: Angle3[] = [
		lookFrom([-0.2, 3.0, 8.6], [-3.2, 1.3, 3.9], 34, {dyaw: 3}),
		lookFrom([-1.2, 2.6, 7.6], [-3.4, 1.3, 3.9], 30, {dyaw: -3}),
		lookFrom([-5.6, 2.6, 7.6], [-3.2, 1.3, 3.9], 30, {dyaw: 3}),
		lookFrom([-0.3, 1.55, 3.0], [-1.9, 1.45, 3.9], 36, {ddist: -0.2}),
		lookFrom([0.4, 2.2, 6.2], [-2.2, 1.4, 3.6], 36),
		lookFrom([1.0, 3.6, -0.2], [0, 1.0, -26], 50, {ddist: -3}),
		lookFrom([1.3, 1.7, 2.6], [0, 1.5, 0], 34),
		lookFrom([2.6, 3.8, 6.4], [0, 1.2, -6], 46, {ddist: 1}),
	];
	const cam0 = angles;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={cam0.map((a) => ({...a, at: [a.at[0] + s.x, a.at[1] + s.y, a.at[2]] as V3}))}
				light={hallLight(0, 1 - lit, torches(frame < back + 40 ? 1 : 0))}
				bg={lit > 0.5 ? BG10.hall : BG10.dark}
				blur={0}
				far={<Hall3D glow={0.15 + lit * 0.85} rowsLit={lit} />}
				near={near}
				overlay={() => (
					<AbsoluteFill>
						<PowerHud frame={frame} sec={power} at={0} />
						<Big text="BUT YOU CAN." x={960} y={245} size={110} frame={frame} at={can + 2} until={gen - 4} color={UI.cyan} />
						<SwitchCard frame={frame} at={gen - 2} until={nitro - 4} label="BACKUP GENERATOR" onAt={on} />
						<SwitchCard frame={frame} at={nitro - 2} until={pull - 4} label="NITROGEN RESERVE" onAt={open} />
						<TempGauge frame={frame} at={back - 10} temp={temp} x={1720} y={600} label="ALL 200 PODS" />
						<Big text="72 HOURS OF POWER" x={900} y={850} size={80} frame={frame} at={back + 44} until={two - 4} color={UI.green} />
						<Big text="200 PEOPLE · STILL SAFE" x={960} y={850} size={84} frame={frame} at={two + 6} color={UI.cyan} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="snap" at={on} volume={0.4} />
			<Sound name="snap" at={open} volume={0.4} />
			<Sound name="thud" at={pull + 20} volume={0.5} />
			<Sound name="boom" at={rumble + 2} volume={0.35} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<Sound key={i} name="tick" at={back + i * 12} volume={0.25} />
			))}
			<Sound name="chime" at={two + 6} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- twist

/** The family line: from the woman in 2847 down to the woman in front of you. */
const FamilyLine: React.FC<{frame: number; at: number; until?: number}> = ({frame, at, until}) => {
	const p = span(frame, at, at + 12) * (until === undefined ? 1 : 1 - span(frame, until, until + 10));
	if (p <= 0.01) {
		return null;
	}
	const gens = [2847, 2872, 2898, 2924, 2950, 2975, 3001, 3026];
	return (
		<div style={{position: 'absolute', left: 960, top: 830, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * p})`, opacity: p, display: 'flex', alignItems: 'center', gap: 0, padding: '18px 30px', background: 'rgba(14,8,34,0.9)', border: `3px solid ${UI.yellow}`, borderRadius: 24, fontFamily: FONT, fontWeight: 700}}>
			{gens.map((g, i) => {
				const lit = span(frame, at + 8 + i * 8, at + 14 + i * 8);
				return (
					<React.Fragment key={g}>
						{i > 0 ? <div style={{width: 40, height: 5, background: UI.yellow, opacity: lit}} /> : null}
						<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.3 + 0.7 * lit}}>
							<div style={{width: 64, height: 64, borderRadius: 32, background: i === 0 || i === gens.length - 1 ? '#E8BC94' : '#8A7AA8', border: `4px solid ${UI.cream}`}} />
							<div style={{color: UI.cream, fontSize: 26, marginTop: 6}}>{i === 0 ? '2847' : i === gens.length - 1 ? 'HER' : '·'}</div>
						</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

export const Twist: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const hood = cue(l0, 'lowers her hood');
	const hands = cue(l0, 'She hands');
	const yours = cue(l0, "It's your handwriting");
	const wrote = cue(l0, 'You wrote');
	const says = cue(l0, 'And then she says');
	const fam = cue(l0, 'Her family');
	const start = cue(l0, 'Starting with');
	const cuts = [0, hood + 8, hands - 3, yours - 3, says - 3, fam - 3, start - 3];
	const hoodDown = frame >= hood + 12;
	const give = span(frame, hands + 10, hands + 40);
	const kArm: [number, number] = [45, 90];
	const kHand = handAt(KP, KP_TURN, kArm, 55, 1);
	const mArm: [number, number] = [45, 90];
	const mHand = handAt(ME, ME_TURN, mArm, 55, 1);
	const noteAt: V3 = [lerp(kHand[0], mHand[0], give), lerp(kHand[1], mHand[1], give) + 0.12, lerp(kHand[2], mHand[2], give)];
	const flashback = frame >= start - 3;
	const noteCard = frame >= yours - 3 && frame < says - 3;
	if (flashback) {
		const REST: V3 = [0.95, 0, 0.85];
		return (
			<>
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0]}
					angles={[lookFrom([0.9, 1.65, 3.6], [0.5, 1.5, 0.6], 32, {ddist: -0.3})]}
					light={hallLight(0.6, 0.6, [{at: [0.8, 1.8, 2.2], color: '#FFF4C8', intensity: 2.2, distance: 4}])}
					bg={BG10.dark}
					blur={0}
					far={<Hall3D glow={0.5} rowsLit={0.15} />}
					near={
						<group>
							<Pod3D at={[0, 0, 0]} frost={0.8} display="2847" glow={0.5}>
								<Hero3D who={YOU} position={[0, POD.base, 0]} blink={1} still armL={[10, 6]} armR={[10, 6]} />
							</Pod3D>
							<Hero3D who={P10.ancestor} position={REST} turn={-0.25} face="happy" armL={[40, 60]} reachL={10} />
						</group>
					}
					grade="sepia(0.45) contrast(1.05)"
					overlay={() => (
						<AbsoluteFill>
							<YearHud frame={frame} year={2847} at={2} />
							<Big text="SAME FACE." x={960} y={850} size={110} frame={frame} at={18} color={UI.yellow} />
						</AbsoluteFill>
					)}
				/>
				<Sound name="chime" at={start} volume={0.3} />
			</>
		);
	}
	const angles: Angle3[] = [
		lookFrom([-0.7, 1.6, 3.9], [0.8, 1.45, 1.95], 28, {ddist: -0.3}),
		lookFrom([-0.5, 1.6, 3.6], [0.8, 1.45, 1.95], 22, {ddist: -0.15}),
		lookFrom([0.15, 1.65, 5.0], [0.15, 1.35, 1.8], 36, {dyaw: 3}),
		lookFrom([0.2, 1.6, 3.4], [0.1, 1.3, 1.9], 30),
		lookFrom([-0.5, 1.6, 3.6], [0.8, 1.45, 1.95], 26, {ddist: -0.2}),
		lookFrom([0.15, 1.65, 5.0], [0.15, 1.35, 1.8], 34, {ddist: -0.3}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight(0, 0, [{at: [1.0, 2.0, 3.6], color: '#FFE8C8', intensity: 1.6, distance: 4}])}
				bg={BG10.hall}
				blur={0}
				far={<Hall3D />}
				near={
					<group>
						<Pod3D at={[0, 0, 0]} open={1} frost={0.1} display="3026" />
						<Hero3D who={YOU} position={ME} turn={ME_TURN} face={frame > fam ? 'happy' : frame > says ? 'shocked' : 'neutral'} armR={give > 0.9 ? mArm : [12, 6]} reachR={give > 0.9 ? 55 : 0} look={frame > yours - 3 && frame < says ? [0.2, -0.6] : [0.5, 0]} />
						<Hero3D who={P10.keeper} position={KP} turn={KP_TURN} hood={!hoodDown} face={hoodDown ? 'happy' : 'neutral'} armR={give < 0.9 && frame >= hands ? kArm : frame >= hood && frame < hood + 14 ? [150, 170] : [12, 6]} reachR={give < 0.9 && frame >= hands ? 55 : 0} talk={talking(frame, says + 8, fam - 4)} look={[-0.5, 0]} />
						{frame >= hands ? <Note3D at={noteAt} rot={[-0.6, ME_TURN + Math.PI, 0]} s={0.8} /> : null}
					</group>
				}
				overlay={(cam) => (
					<AbsoluteFill>
						{noteCard ? (
							<div style={{position: 'absolute', left: 960, top: 520, width: 640, height: 780, transform: `translate(-50%, -50%) rotate(-3deg) scale(${0.9 + 0.1 * span(frame, yours - 3, yours + 8)})`, opacity: span(frame, yours - 3, yours + 6), background: 'linear-gradient(170deg, #EEDDB0, #D8C08A)', border: '14px solid rgba(220,240,255,0.55)', borderRadius: 14, boxShadow: '0 30px 80px rgba(0,0,0,0.7)', fontFamily: HAND, fontWeight: 700, color: '#2A2A6A', textAlign: 'center', paddingTop: 110}}>
								<div style={{fontSize: 96, lineHeight: 1.1}}>To whoever</div>
								<div style={{fontSize: 96, lineHeight: 1.1}}>wakes me</div>
								<div style={{fontSize: 56, marginTop: 50}}>thank you.</div>
								<div style={{fontSize: 46, marginTop: 70, opacity: span(frame, wrote, wrote + 10)}}>31 Dec 2026</div>
							</div>
						) : null}
						{frame >= says ? <Says cam={cam} head={[KP[0], 1.85, KP[2]]} text="…(your family name)" frame={frame} at={says + 8} until={fam - 2} size={36} /> : null}
						<Label text="Her family looked after you for 1,000 years" x={860} y={300} size={48} frame={frame} at={fam + 4} color={UI.cream} icon="💛" />
						<FamilyLine frame={frame} at={fam + 10} />
						<PowerHud frame={frame} sec={259200} at={0} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="swish" at={hood + 10} volume={0.3} />
			<Sound name="shutter" at={yours - 3} volume={0.25} />
			<Sound name="chime" at={says + 30} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- outro

export const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const a = cue(l0, 'A, freeze');
	const b = cue(l0, 'Or B');
	const tell = cue(l0, 'Tell me');
	const next = cue(l0, 'And next time');
	const cuts = [0, next - 3];
	const teaser = frame >= next - 3;
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={[lookFrom([0.15, 1.8, 5.6], [0.15, 1.3, 1.4], 40, {ddist: -0.4}), lookFrom([0.5, 3.0, 2.0], [0, 1.0, -24], 48, {ddist: -2})]}
				light={teaser ? hallLight(0, 0.85) : hallLight()}
				bg={teaser ? BG10.dark : BG10.hall}
				blur={0}
				far={<Hall3D glow={teaser ? 0 : 1} rowsLit={teaser ? 0 : 1} />}
				near={
					teaser ? null : (
						<group>
							<Pod3D at={[0, 0, 0]} open={1} frost={0.1} display="3026" />
							<Hero3D who={YOU} position={ME} turn={0.3} face="smug" armR={frame > a ? [150, 160] : [12, 6]} look={[0, 0]} />
							<Hero3D who={P10.keeper} position={KP} turn={-0.3} face="happy" look={[0, 0]} />
						</group>
					)
				}
				grade={teaser ? 'saturate(0.4)' : undefined}
				overlay={() => (
					<AbsoluteFill>
						{teaser ? null : <Big text="WOULD YOU PRESS THE FREEZE BUTTON?" x={960} y={245} size={74} frame={frame} at={4} color={UI.cyan} />}
						{teaser ? null : <Choice frame={frame} at={a - 4} a="FREEZE ME" b="NO WAY" />}
						<Label text="Comment A or B 👇" x={960} y={700} size={52} frame={frame} at={tell + 4} until={next - 4} color={UI.yellow} />
						<Label text="NEXT TIME" x={960} y={380} size={56} frame={frame} at={next + 2} color={UI.cream} />
						<Big text="NOBODY LEFT AT ALL" x={960} y={540} size={120} frame={frame} at={next + 30} color={UI.red} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="pop" at={a} volume={0.25} />
			<Sound name="pop" at={b} volume={0.25} />
			<Sound name="boom" at={next + 30} volume={0.3} />
		</>
	);
};
