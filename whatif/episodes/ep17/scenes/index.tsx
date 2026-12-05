import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {Stick, type Limb, type StickFace} from '../../../flat/stick';
import {type Angle, Cam, cameraFor, cue, cutsFor, Finish, lerp, pop, shake, Sound, span, Svg, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Card, Choice, Credit, Dial, Dip, Earth2D, Hud, Moon2D, MoonHorizon, Photo, rand, SpaceBg, Stars} from '../../../flat/kit';
import {BigWindow, BrokenLander, Cabin, Calendar, Csm, Dsky, Fireball, MapShot, PadScene, SaturnV, Splash, SvgBox, Telegram, Tv1968} from './art';

// Ep17: What If YOU Were on Apollo 8? The faster 2D format: flat scenes,
// the hero in a white suit, one real NASA photo (Earthrise), about 6 minutes.
// Crew members other than you only appear in helmets with gold visors down.

const L = (lines: ShotProps['lines']) => lines[0];

// ---------------------------------------------------------------- helpers

/** The camera, cut on the narration's sentences, over a world, with the letterbox finish. */
const Shot: React.FC<{frame: number; dur: number; lines: ShotProps['lines']; angles: Angle[]; world: React.ReactNode; over?: React.ReactNode; bg?: React.ReactNode; longest?: number; cuts?: number[]; shakeAt?: number}> = ({
	frame,
	dur,
	lines,
	angles,
	world,
	over,
	bg,
	longest = 90,
	cuts,
	shakeAt,
}) => {
	const c = cuts ?? cutsFor(lines, dur, longest);
	const cam = cameraFor(frame, c, dur, angles);
	const sh = shakeAt === undefined ? {x: 0, y: 0} : shake(frame, shakeAt, 18, 20);
	return (
		<AbsoluteFill style={{background: '#03020A', overflow: 'hidden'}}>
			{bg}
			<Cam x={cam.x + sh.x} y={cam.y + sh.y} zoom={cam.zoom} rot={cam.rot}>
				{world}
			</Cam>
			{over}
			<Finish />
		</AbsoluteFill>
	);
};

const W = (x = 960, y = 540, zoom = 1, more: Partial<Angle> = {}): Angle => ({x, y, zoom, ...more});

/** You: the stick figure, in a space suit with a bubble helmet. */
const You: React.FC<{x: number; y: number; size: number; face?: StickFace; armL?: Limb; armR?: Limb; look?: [number, number]; sit?: boolean; squash?: number; flip?: boolean; hop?: number; tilt?: number; thinking?: boolean; fists?: boolean}> = ({tilt: _t, fists: _f, ...p}) => <Stick suit {...p} />;

/** A crew member: same figure, gold visor down, so no real person is shown. */
const Crew: React.FC<{x: number; y: number; size: number; sit?: boolean; armL?: Limb; armR?: Limb}> = (p) => <Stick suit visor still {...p} />;

const Studio: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 45%, #3A2E80 0%, #1A1240 80%)'}} />;

// ---------------------------------------------------------------- shots

const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const nobody = cue(l, 'Nobody');
	const far = cue(l, 'And no human');
	return (
		<>
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				angles={[W(960, 560, 1.0, {push: 0.05}), W(1380, 420, 1.7, {push: 0.08}), W(900, 520, 1.25, {pan: [-60, 0]})]}
				world={
					<>
						<BigWindow>
							<Stars frame={frame} seed={3} n={200} />
							<Earth2D x={560} y={300} r={34} frame={frame} id="cold" />
							<MoonHorizon frame={frame} y={640} speed={2.6} />
						</BigWindow>
						<Svg>
							<You x={1560} y={1320} size={1150} face={frame > far ? 'scared' : 'shocked'} look={[-0.8, -0.3]} armL={[40, 120]} />
						</Svg>
					</>
				}
				over={
					<>
						<Hud text="RADIO: NO SIGNAL" x={960} y={200} frame={frame} at={6} color={UI.red} blink align="center" size={48} />
						<Label text="NOBODY CAN HEAR YOU" x={960} y={860} frame={frame} at={nobody} until={far - 4} size={50} />
						<Label text="FARTHEST HUMANS HAVE EVER BEEN" x={960} y={860} frame={frame} at={far} size={50} color={UI.yellow} />
					</>
				}
			/>
			<Dip frame={frame} dur={dur} inn={10} />
		</>
	);
};

const Stakes: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const seats = cue(l, 'In real life');
	const four = cue(l, 'fourth');
	const yours = cue(l, 'yours');
	return (
		<AbsoluteFill>
			{frame < seats - 6 ? <Photo src="ep17/photos/earthrise.jpg" aspect={1} frame={frame} dur={dur} from={[0.56, 0.62, 1.0]} to={[0.56, 0.6, 1.12]} /> : <Studio />}
			{frame < seats - 6 ? <AbsoluteFill style={{background: 'rgba(5,3,20,0.35)'}} /> : null}
			{frame < seats - 6 ? (
				<Card frame={frame} at={6} y={520} lines={[{text: 'APOLLO 8', size: 150, color: UI.yellow}, {text: 'DECEMBER 1968', size: 70}, {text: 'FIRST HUMANS TO THE MOON', size: 62, color: UI.cyan}]} />
			) : (
				<SvgBox>
					{[0, 1, 2, 3].map((i) => {
						const p = pop(frame, (i < 3 ? seats : four) + i * 4, 240);
						const mine = i === 3;
						const x = 420 + i * 360;
						return (
							<g key={i} transform={`translate(${x} 500) scale(${p * 1.35})`}>
								<path d="M -110 120 L -80 -80 L 80 -80 L 110 120 Z" fill={mine ? UI.orange : '#4E5563'} stroke={UI.ink} strokeWidth={10} />
								<text y={220} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={mine ? UI.yellow : UI.cream} stroke={UI.ink} strokeWidth={8} paintOrder="stroke">
									{mine ? (frame > yours ? 'YOU' : '?') : `SEAT ${i + 1}`}
								</text>
							</g>
						);
					})}
				</SvgBox>
			)}
			{frame < seats - 6 ? <Credit /> : null}
			<Finish />
			<Sound name="whoosh" at={seats - 4} volume={0.3} />
			<Sound name="pop" at={four} volume={0.4} />
		</AbsoluteFill>
	);
};

const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const b = cue(l, 'see something');
	const c = cue(l, 'and be there');
	const part = frame < b - 3 ? 0 : frame < c - 3 ? 1 : 2;
	return (
		<AbsoluteFill>
			{part === 0 ? (
				<>
					<PadScene frame={frame} burn={span(frame, 0, 20)} lift={span(frame, 10, b, (t) => t * t) * 500} shakeX={Math.sin(frame * 2.3) * 6} />
					<Big text="FASTEST EVER" x={960} y={760} size={110} frame={frame} at={14} />
				</>
			) : part === 1 ? (
				<>
					<SpaceBg frame={frame} seed={5} />
					<SvgBox>
						<Moon2D x={960} y={560} r={330} id="rm" light={160} dark={0.6} />
					</SvgBox>
					<Big text="NEVER SEEN BEFORE" x={960} y={830} size={96} frame={frame} at={b + 4} color={UI.cyan} />
				</>
			) : (
				<>
					<BigWindow>
						<Stars frame={frame} seed={8} />
						<Earth2D x={960} y={lerp(760, 470, span(frame, c, c + 60))} r={120} frame={frame} id="rme" light={-90} />
						<MoonHorizon frame={frame} y={700} speed={1.2} />
					</BigWindow>
					<Big text="THE PHOTO" x={960} y={830} size={110} frame={frame} at={c + 10} />
				</>
			)}
			<Finish />
			<Sound name="boom" at={2} volume={0.35} />
			<Sound name="whoosh" at={b - 3} volume={0.35} />
			<Sound name="whoosh" at={c - 3} volume={0.35} />
			<Sound name="shutter" at={c + 40} volume={0.5} />
		</AbsoluteFill>
	);
};

const Plan: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const lander = cue(l, 'with a moon landing');
	const problems = cue(l, 'more than a hundred');
	const aug = cue(l, 'So in August');
	const leave = cue(l, 'Leave the lander');
	const dec = cue(l, 'In December');
	const four = cue(l, 'four months');
	const landerOut = span(frame, leave, leave + 20);
	const arc = span(frame, leave + 10, dec);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Studio />}
			angles={[W(960, 560, 1.0), W(760, 560, 1.3), W(960, 540, 1.05), W(1100, 560, 1.15), W(960, 540, 1.0)]}
			world={
				<SvgBox>
					<g opacity={1 - landerOut} transform={`translate(${-landerOut * 300} 0)`}>
						<BrokenLander frame={frame} at={problems} x={720} y={600} s={1.1} />
					</g>
					{frame > leave ? (
						<g>
							<Earth2D x={360} y={650} r={110} frame={frame} id="pl" />
							<Moon2D x={1600} y={420} r={90} id="pl" dark={0.5} />
							<path d={`M 460 600 Q 1000 ${200} 1520 420`} stroke={UI.yellow} strokeWidth={10} fill="none" strokeDasharray="1600" strokeDashoffset={1600 * (1 - arc)} strokeLinecap="round" />
						</g>
					) : null}
					{frame > aug - 6 ? <Calendar frame={frame} at={aug} months={['AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER']} x={frame > leave ? 1560 : 1420} y={frame > leave ? 820 : 560} every={Math.max(6, Math.floor((dec - aug) / 5))} /> : null}
				</SvgBox>
			}
			over={
				<>
					<Label text="TEST CLOSE TO EARTH" x={960} y={200} frame={frame} at={6} until={lander - 4} />
					<Label text="MOON LANDING CRAFT" x={720} y={200} frame={frame} at={lander} until={problems - 4} />
					<Big text="100+ PROBLEMS" x={720} y={880} size={100} frame={frame} at={problems + 6} until={aug - 4} color={UI.red} />
					<Big text="GO TO THE MOON" x={960} y={220} size={96} frame={frame} at={leave + 10} until={four - 4} />
					<Big text="4 MONTHS TO GET READY" x={900} y={880} size={100} frame={frame} at={four} />
				</>
			}
		/>
	);
};

const Rocket: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const tall = cue(l, "It's three hundred");
	const never = cue(l, 'never carried');
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, tall - 3, never - 3]}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(980, 860, 4.2, {pan: [0, -40], push: 0.1}), W(960, 300, 1.6, {pan: [0, 260], push: -0.2})]}
			world={
				<>
					<PadScene frame={frame} burn={0} lift={0} />
					<Svg>
						{/* you, to scale: a person is about 6 feet, so about 13 pixels here */}
						<You x={1000} y={880} size={14} face="shocked" look={[0, -1]} />
						<g transform="translate(1040 880)">
							<path d="M 0 0 L 0 -40 L 30 -62 L 60 -40 L 60 0 Z" fill="#E8D9B8" stroke={UI.ink} strokeWidth={2} />
						</g>
					</Svg>
				</>
			}
			over={
				<>
					<Big text="363 FEET" x={1420} y={380} size={130} frame={frame} at={tall + 8} />
					<Label text="YOU ↓  A HOUSE ↓" x={960} y={760} frame={frame} at={tall + 4} until={never - 4} size={44} />
					<Label text="FIRST TIME WITH PEOPLE ON BOARD" x={960} y={860} frame={frame} at={never + 4} size={50} color={UI.yellow} />
				</>
			}
		/>
	);
};

const Suitup: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const cramped = cue(l, 'very cramped');
	const thumbs = span(frame, 30, 44);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 560, 1.0), W(1320, 560, 1.6)]}
			world={
				<>
					<Cabin frame={frame} view={<rect x={1200} y={150} width={500} height={450} fill="url(#dawn)" />} />
					<SvgBox>
						<defs>
							<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#2A3C8C" />
								<stop offset="100%" stopColor="#FFB27A" />
							</linearGradient>
						</defs>
						<Crew x={300} y={960} size={560} sit />
						<Crew x={760} y={960} size={560} sit />
						<Crew x={1220} y={960} size={560} sit />
						<You x={1560} y={990} size={560} sit face="happy" armR={[lerp(20, 150, thumbs), lerp(10, 170, thumbs)]} fists look={[-0.3, 0]} />
					</SvgBox>
				</>
			}
			over={
				<>
					<Label text="4 PEOPLE · 6 DAYS" x={960} y={900} frame={frame} at={cramped} size={52} color={UI.yellow} />
				</>
			}
		/>
	);
};

/** The rocket climbing through a darkening sky; the first stage drops away at `sep`. */
const Climb: React.FC<{frame: number; sep: number}> = ({frame, sep}) => {
	const dark = span(frame, 0, sep + 60);
	const after = frame > sep;
	const fall = Math.max(0, frame - sep);
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, rgb(${lerp(60, 3, dark)},${lerp(110, 4, dark)},${lerp(200, 20, dark)}) 0%, rgb(${lerp(150, 10, dark)},${lerp(200, 20, dark)},${lerp(255, 60, dark)}) 100%)`}}>
			<SvgBox>
				<Stars frame={frame} seed={11} n={Math.round(200 * dark)} drift={[0, 1.2]} />
				{Array.from({length: 10}, (_, i) => (
					<ellipse key={i} cx={(rand(i) * 1920 + 300) % 1920} cy={((rand(i + 4) * 1400 + frame * 9) % 1400) - 200} rx={180} ry={40} fill="#fff" opacity={0.25 * (1 - dark)} />
				))}
				<SaturnV x={960} y={after ? 640 : 900} h={after ? 420 : 700} burn={1} frame={frame} stages={after ? 2 : 3} />
				{after ? (
					<g transform={`translate(${960 + fall * 0.6} ${700 + fall * 3.2}) rotate(${fall * 0.8})`} opacity={1 - span(frame, sep + 30, sep + 70)}>
						<rect x={-38} y={0} width={76} height={160} fill="#F4F5F8" stroke={UI.ink} strokeWidth={3} />
						<rect x={-38} y={40} width={38} height={40} fill="#1D1C26" />
					</g>
				) : null}
			</SvgBox>
		</AbsoluteFill>
	);
};

const Launch: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const engines = cue(l, 'Five giant');
	const force = cue(l, 'seven and a half');
	const rattle = cue(l, 'The whole capsule');
	const burn = cue(l, 'And for two');
	const away = cue(l, 'falls away');
	const part = frame < rattle - 3 ? 0 : frame < burn - 3 ? 1 : 2;
	const sh = part === 1 ? {x: Math.sin(frame * 3.1) * 9, y: Math.cos(frame * 2.7) * 9} : {x: 0, y: 0};
	return (
		<AbsoluteFill>
			{part === 0 ? (
				<PadScene frame={frame} burn={span(frame, engines, engines + 20)} lift={span(frame, force, rattle + 20, (t) => t * t) * 260} shakeX={frame > engines ? Math.sin(frame * 2.3) * 5 : 0} />
			) : part === 1 ? (
				<>
					<Cabin frame={frame} shake={sh} view={<rect x={1200} y={150} width={500} height={450} fill="#6FA3E6" />} />
					<Svg>
						<g transform={`translate(${sh.x} ${sh.y})`}>
							<Crew x={300} y={960} size={560} sit />
							<Crew x={760} y={960} size={560} sit />
							<Crew x={1220} y={960} size={560} sit />
							<You x={1560} y={990} size={560} sit face="shocked" armL={[30, 50]} armR={[30, 50]} />
						</g>
					</Svg>
				</>
			) : (
				<Climb frame={frame - burn} sep={away - burn} />
			)}
			<Hud text="7:51 AM · 21 DEC 1968" x={960} y={200} frame={frame} at={4} until={engines - 2} align="center" color={UI.yellow} size={44} />
			<Label text="7.5 MILLION POUNDS OF THRUST" x={960} y={860} frame={frame} at={force} until={rattle - 4} size={50} color={UI.yellow} />
			{part === 2 ? <Count from={0} to={150} x={960} y={230} size={90} frame={frame} at={burn} dur={Math.max(20, away - burn - 10)} suffix=" SECONDS" /> : null}
			<Finish />
			<Sound name="boom" at={engines} volume={0.6} />
			<Sound name={"amb_storm" as never} at={engines + 4} volume={0.3} loop={Math.max(1, away - engines)} />
			<Sound name="thud" at={away} volume={0.5} />
		</AbsoluteFill>
	);
};

const Orbit: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const big = cue(l, 'Because next');
	const a = frame * 0.004;
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<SpaceBg frame={frame} seed={12} />}
			angles={[W(960, 560, 1.0), W(1200, 420, 1.5)]}
			world={
				<SvgBox>
					<Earth2D x={760} y={1500} r={1100} frame={frame} id="orb" spin={0.05} light={-70} />
					<Csm x={600 + ((frame * 2.4) % 1100)} y={330 - Math.sin(a) * 20} len={220} rot={2} frame={frame} />
				</SvgBox>
			}
			over={
				<>
					<Label text="CHECKING EVERYTHING · ABOUT 2½ HOURS" x={960} y={860} frame={frame} at={10} until={big - 4} size={48} />
					<Big text="NEXT: THE BIG ONE" x={960} y={860} size={90} frame={frame} at={big + 4} />
				</>
			}
		/>
	);
};

const Tli: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const moon = cue(l, 'That means');
	const fires = cue(l, 'The last part');
	const speed = cue(l, 'twenty four thousand');
	const faster = cue(l, 'Faster than');
	const v = Math.round(lerp(17500, 24200, span(frame, fires + 10, speed + 30)) / 100) * 100;
	return (
		<AbsoluteFill>
			{frame < fires - 3 ? (
				<>
					<AbsoluteFill style={{background: '#06100A'}} />
					<Hud text={'MISSION CONTROL:\n"YOU ARE GO FOR TLI"'} x={960} y={460} frame={frame} at={4} align="center" size={64} />
					<Label text="TLI = GO FOR THE MOON" x={960} y={760} frame={frame} at={moon} size={56} color={UI.yellow} />
				</>
			) : (
				<>
					<SpaceBg frame={frame} seed={13} drift={[-3, 0]} />
					<SvgBox>
						<Earth2D x={260} y={1200} r={700} frame={frame} id="tli" spin={0.05} />
						<g transform="translate(860 520) rotate(90)">
							<SaturnV x={0} y={0} h={900} stages={1} burn={1} frame={frame} />
						</g>
					</SvgBox>
					<Dial x={1500} y={560} r={250} frac={(v - 17500) / 7500} value={`${v.toLocaleString('en-US')}`} label="MILES PER HOUR" frame={frame} at={fires + 6} />
					<Big text="FASTEST HUMANS EVER" x={760} y={860} size={96} frame={frame} at={faster} />
				</>
			)}
			<Finish />
			<Sound name="ring" at={2} volume={0.3} />
			<Sound name="boom" at={fires} volume={0.45} />
		</AbsoluteFill>
	);
};

const WholeEarth: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const there = cue(l, "And there's");
	const nobody = cue(l, 'Nobody had');
	const r = lerp(300, 230, span(frame, 0, dur));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(820, 520, 1.5), W(960, 540, 1.1)]}
			world={
				<>
					<BigWindow>
						<Stars frame={frame} seed={14} />
						<Earth2D x={820} y={520} r={r} frame={frame} id="we" light={-20} spin={0.25} />
					</BigWindow>
					<Svg>
						<You x={1640} y={1280} size={1050} face={frame > there ? 'happy' : 'neutral'} look={[-0.9, -0.2]} />
					</Svg>
				</>
			}
			over={
				<>
					<Label text="THE WHOLE EARTH, ALL AT ONCE" x={900} y={200} frame={frame} at={there + 6} size={50} />
					<Big text="FIRST HUMANS TO SEE IT" x={860} y={880} size={84} frame={frame} at={nobody} />
				</>
			}
		/>
	);
};

const Sick: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const crew = cue(l, 'one of the crew');
	const doc = cue(l, 'Doctors');
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 560, 1.0), W(520, 600, 1.5), W(960, 540, 1.1)]}
			world={
				<>
					<Cabin frame={frame} view={<Earth2D x={1460} y={380} r={90} frame={frame} id="sk" />} />
					<Svg>
						<Crew x={300} y={960} size={560} sit />
						<Crew x={760} y={960} size={560} sit />
						<Crew x={1220} y={960} size={560} sit />
						<You x={1560} y={990} size={560} sit face={frame > crew ? 'scared' : 'shocked'} look={[-0.8, 0]} armL={[60, 90]} />
						{/* the sick bag */}
						<g transform={`translate(420 ${560 + Math.sin(frame * 0.07) * 14}) rotate(${Math.sin(frame * 0.05) * 10})`} opacity={span(frame, crew - 10, crew + 6)}>
							<path d="M -40 -60 L 40 -60 L 50 60 L -50 60 Z" fill="#F2F4F8" stroke={UI.ink} strokeWidth={6} />
							<text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill={UI.ink}>
								BAG
							</text>
						</g>
						{[0, 1, 2, 3, 4].map((i) => {
							const x = 300 + i * 280 + Math.sin(frame * 0.03 + i) * 40;
							const y = 600 + Math.cos(frame * 0.025 + i * 2) * 60;
							const r = (frame * (0.3 + i * 0.1) * 3) % 360;
							return (
								<g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
									{i % 3 === 0 ? <rect x={-40} y={-55} width={80} height={110} rx={8} fill="#F2F4F8" stroke={UI.ink} strokeWidth={6} /> : null}
									{i % 3 === 0 ? <rect x={-25} y={-66} width={50} height={20} rx={5} fill="#9AA1AE" stroke={UI.ink} strokeWidth={4} /> : null}
									{i % 3 === 1 ? <rect x={-60} y={-8} width={120} height={16} rx={8} fill={UI.cyan} stroke={UI.ink} strokeWidth={5} /> : null}
									{i % 3 === 2 ? <rect x={-30} y={-45} width={60} height={90} rx={14} fill={UI.orange} stroke={UI.ink} strokeWidth={6} /> : null}
								</g>
							);
						})}
					</Svg>
				</>
			}
			over={
				<>
					<Label text="EVERYTHING FLOATS" x={960} y={200} frame={frame} at={6} until={crew - 4} size={50} />
					<Big text="SPACE SICKNESS" x={960} y={880} size={100} frame={frame} at={doc} color={UI.green} />
				</>
			}
		/>
	);
};

const Coast: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const t = lerp(0.02, 0.4, span(frame, 6, dur - 10, (x) => x));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 540, 1.0, {push: 0.03}), W(900, 500, 1.2)]}
			world={<MapShot frame={frame} t={t} signal={1} />}
			over={
				<>
					<Count from={0} to={68} x={960} y={220} size={100} frame={frame} at={8} dur={dur - 30} suffix=" HOURS" />
					<Label text="NEARLY 3 DAYS OF COASTING" x={960} y={880} frame={frame} at={20} size={48} />
				</>
			}
		/>
	);
};

const Behind: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const cut = cue(l, 'And the radio');
	const first = cue(l, 'For the first');
	const quote = cue(l, 'One of the crew');
	const glimpse = cue(l, 'Ten minutes');
	const t = lerp(0.4, 0.47, span(frame, 0, cut + 20));
	const lost = frame > cut;
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, cut - 3, quote - 3, glimpse - 3]}
			angles={[W(1300, 520, 1.6, {push: 0.05}), W(960, 540, 1.0), W(1400, 520, 2.0), W(960, 540, 1.0, {push: 0.05})]}
			world={
				frame < glimpse - 3 ? (
					<MapShot frame={frame} t={t} signal={1} lost={lost} labels={false} />
				) : (
					<>
						<BigWindow>
							<Stars frame={frame} seed={37} />
							<g opacity={span(frame, glimpse, glimpse + 40)}>
								<MoonHorizon frame={frame} y={640} speed={1.6} seed={12} />
							</g>
						</BigWindow>
						<Svg>
							<You x={1620} y={1260} size={980} face="shocked" look={[-0.9, 0.3]} />
						</Svg>
					</>
				)
			}
			over={
				<>
					<Label text="CHRISTMAS EVE, 1968" x={960} y={200} frame={frame} at={6} until={cut - 4} size={48} />
					<Hud text="LOSS OF SIGNAL" x={960} y={200} frame={frame} at={cut} color={UI.red} blink align="center" size={56} />
					<Big text="NO CONTACT WITH EARTH" x={960} y={880} size={84} frame={frame} at={first} until={quote - 4} color={UI.red} />
					<Label text={'"WE\'LL SEE YOU ON THE OTHER SIDE"'} x={960} y={880} frame={frame} at={quote + 6} until={glimpse - 4} size={52} color={UI.cyan} />
					<Label text="FIRST LOOK AT THE MOON" x={900} y={200} frame={frame} at={glimpse + 10} size={50} color={UI.yellow} />
					<Hud text="BURN IN 10:00" x={900} y={880} frame={frame} at={glimpse + 30} color={UI.red} align="center" size={48} />
				</>
			}
		/>
	);
};

const Burn: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const engine = cue(l, 'your engine');
	const fail = cue(l, "If it doesn't");
	const nobody = cue(l, 'And nobody');
	const sec = Math.round(lerp(0, 247, span(frame, engine, dur - 10, (x) => x)));
	const fire = span(frame, engine, engine + 8);
	const red = span(frame, fail, fail + 10) * (0.6 + 0.4 * Math.sin(frame * 0.3));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<SpaceBg frame={frame} seed={15} />}
			angles={[W(960, 540, 1.0), W(760, 470, 1.7), W(960, 560, 1.15)]}
			world={
				<SvgBox>
					<Moon2D x={1380} y={760} r={560} id="burn" light={200} dark={0.92} />
					<Csm x={760} y={460} len={460} rot={180} fire={fire} frame={frame} />
				</SvgBox>
			}
			over={
				<>
					<Big text={`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`} x={960} y={230} size={130} frame={frame} at={engine} color={fire > 0.5 ? UI.cyan : UI.cream} />
					<Label text="NO HELP FROM EARTH" x={960} y={880} frame={frame} at={8} until={fail - 4} size={52} color={UI.red} />
					<Big text="IT HAS TO WORK" x={960} y={880} size={96} frame={frame} at={fail} until={nobody - 4} color={UI.red} />
					<Label text="EARTH WON'T KNOW UNTIL YOU COME BACK ROUND" x={960} y={880} frame={frame} at={nobody + 4} size={44} />
					{red > 0 ? <AbsoluteFill style={{background: `rgba(255,30,30,${0.12 * red})`}} /> : null}
				</>
			}
		/>
	);
};

const FarSide: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const far = cue(l, 'The far side');
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 700, 1.6, {pan: [80, 0]})]}
			world={
				<>
					<BigWindow>
						<Stars frame={frame} seed={16} />
						<MoonHorizon frame={frame} y={470} speed={3.4} seed={9} />
					</BigWindow>
					<Svg>
						<You x={1620} y={1260} size={980} face="shocked" look={[-0.9, 0.3]} />
					</Svg>
				</>
			}
			over={
				<>
					<Big text="IT WORKS" x={960} y={220} size={100} frame={frame} at={4} until={far - 10} color={UI.green} />
					<Big text="THE FAR SIDE OF THE MOON" x={900} y={880} size={86} frame={frame} at={far} />
				</>
			}
		/>
	);
};

const Orbits: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const t = lerp(0.42, 0.58, span(frame, 0, dur - 6, (x) => x));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0]}
			angles={[W(1520, 520, 2.2, {push: 0.06})]}
			world={<MapShot frame={frame} t={t} laps={10} signal={0} trail={false} ring labels={false} />}
			over={
				<>
					<Label text="69 MILES UP" x={960} y={200} frame={frame} at={6} size={52} />
					<Count from={1} to={10} x={960} y={880} size={110} frame={frame} at={20} dur={dur - 40} suffix=" ORBITS" />
				</>
			}
		/>
	);
};

const EarthriseShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const earth = cue(l, "It's the Earth");
	const shout = cue(l, 'One of the crew');
	const film = cue(l, 'And everyone');
	const rise = span(frame, earth - 60, earth + 60);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 540, 1.0, {push: 0.03}), W(820, 520, 1.6), W(1100, 560, 1.2), W(960, 540, 1.05)]}
			world={
				<>
					<BigWindow>
						<Stars frame={frame} seed={17} />
						<Earth2D x={820} y={lerp(700, 430, rise)} r={110} frame={frame} id="er" light={180} />
						<MoonHorizon frame={frame} y={640} speed={0.8} seed={12} />
					</BigWindow>
					<Svg>
						<You x={1640} y={1260} size={1020} face={frame > shout ? 'shocked' : 'neutral'} look={[-0.9, -0.3]} armR={frame > shout ? [150, 160] : undefined} hop={frame > shout ? span(frame, shout, shout + 6) * (1 - span(frame, shout + 8, shout + 16)) : 0} />
					</Svg>
				</>
			}
			over={
				<>
					<Label text="4TH TIME ROUND" x={960} y={200} frame={frame} at={6} until={shout - 4} size={48} />
					<Big text={'"LOOK AT THAT!"'} x={860} y={250} size={110} frame={frame} at={shout + 4} rotate={-3} />
					<Label text="COLOUR FILM, QUICK!" x={860} y={880} frame={frame} at={film} size={56} color={UI.yellow} />
				</>
			}
		/>
	);
};

const PhotoShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const named = cue(l, 'It was named');
	const day = cue(l, 'helped inspire');
	return (
		<AbsoluteFill>
			<Photo src="ep17/photos/earthrise.jpg" aspect={1} frame={frame} dur={dur} from={[0.56, 0.62, 1.0]} to={[0.57, 0.6, 1.25]} />
			{frame < 10 ? <AbsoluteFill style={{background: '#fff', opacity: 1 - frame / 10}} /> : null}
			<Label text="EARTHRISE · 24 DEC 1968" x={960} y={200} frame={frame} at={8} until={named - 4} size={52} />
			<Label text="100 PHOTOS THAT CHANGED THE WORLD" x={960} y={860} frame={frame} at={named + 4} until={day - 4} size={50} color={UI.yellow} />
			<Label text="HELPED INSPIRE THE FIRST EARTH DAY · 1970" x={960} y={860} frame={frame} at={day + 4} size={46} color={UI.green} />
			<Credit />
			<Finish />
			<Sound name="shutter" at={0} volume={0.6} />
		</AbsoluteFill>
	);
};

const Christmas: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const read = cue(l, 'They read');
	const quarter = cue(l, "It's thought");
	const most = cue(l, 'At the time');
	const ends = cue(l, 'Good night');
	const world = frame >= quarter - 3 && frame < ends - 3;
	const quote = frame >= ends - 3;
	return (
		<AbsoluteFill>
			{!world && !quote ? (
				<Shot
					frame={frame}
					dur={dur}
					lines={lines}
					angles={[W(960, 560, 1.0), W(900, 500, 1.6)]}
					bg={<AbsoluteFill style={{background: 'linear-gradient(180deg,#3B2A4A 0%,#2A1E36 65%,#4A2E22 65%,#3A2418 100%)'}} />}
					world={
						<SvgBox>
							{/* wallpaper stripes */}
							{Array.from({length: 24}, (_, i) => (
								<rect key={i} x={i * 80} y={0} width={30} height={700} fill="#fff" opacity={0.03} />
							))}
							{/* a little Christmas tree */}
							<g transform="translate(1500 700)">
								<rect x={-20} y={0} width={40} height={50} fill="#6B4226" />
								{[0, 1, 2].map((i) => (
									<path key={i} d={`M ${-170 + i * 40} ${-i * 120} L 0 ${-180 - i * 120} L ${170 - i * 40} ${-i * 120} Z`} fill="#2F8A4A" stroke={UI.ink} strokeWidth={6} />
								))}
								{Array.from({length: 14}, (_, i) => (
									<circle key={`b${i}`} cx={(rand(i) - 0.5) * 220 * (1 - rand(i + 3) * 0.6)} cy={-rand(i + 3) * 380} r={11} fill={[UI.red, UI.yellow, UI.cyan][i % 3]} opacity={0.6 + 0.4 * Math.sin(frame * 0.2 + i)} />
								))}
								<path d="M 0 -440 l 12 26 l 28 4 l -20 20 l 5 28 l -25 -13 l -25 13 l 5 -28 l -20 -20 l 28 -4 Z" fill={UI.yellow} />
							</g>
							<Tv1968 frame={frame} x={820} y={600} s={1.1} />
						</SvgBox>
					}
					over={
						<>
							<Label text="LIVE FROM THE MOON · 9TH ORBIT" x={960} y={200} frame={frame} at={6} until={read - 4} size={48} />
							<Label text="THE FIRST 10 VERSES OF GENESIS" x={960} y={880} frame={frame} at={read + 4} size={50} color={UI.yellow} />
						</>
					}
				/>
			) : world ? (
				<>
					<SpaceBg frame={frame} seed={18} />
					<SvgBox>
						<Earth2D x={960} y={560} r={330} frame={frame} id="xm" light={-20} spin={0.1} />
						{Array.from({length: 70}, (_, i) => {
							const a = rand(i + 5) * Math.PI * 2;
							const d = Math.sqrt(rand(i + 9)) * 300;
							const p = pop(frame, quarter + (i % 35) * 2, 260);
							return <rect key={i} x={960 + Math.cos(a) * d - 9} y={560 + Math.sin(a) * d - 7} width={18 * p} height={14 * p} rx={3} fill={UI.yellow} stroke={UI.ink} strokeWidth={2} opacity={0.95} />;
						})}
					</SvgBox>
					<Big text="¼ OF EVERYONE ALIVE" x={960} y={200} size={96} frame={frame} at={quarter + 4} />
					<Label text="MOST WATCHED TV SHOW EVER (AT THE TIME)" x={960} y={890} frame={frame} at={most} size={46} color={UI.cyan} />
					<Finish />
				</>
			) : (
				<>
					<Photo src="ep17/photos/earthrise.jpg" aspect={1} frame={frame - ends} dur={dur - ends} from={[0.56, 0.6, 1.05]} to={[0.56, 0.58, 1.15]} grade="contrast(1.05) saturate(1.05) brightness(0.6)" />
					<Card frame={frame} at={ends} step={18} lines={[{text: '"GOOD NIGHT, GOOD LUCK,', size: 66}, {text: 'A MERRY CHRISTMAS,', size: 66, color: UI.yellow}, {text: 'AND GOD BLESS ALL OF YOU,', size: 66}, {text: 'ALL OF YOU ON THE GOOD EARTH."', size: 66, color: UI.cyan}]} />
					<Credit />
					<Finish />
				</>
			)}
			<Sound name="chime" at={quarter - 3} volume={0.3} />
		</AbsoluteFill>
	);
};

const Home: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const again = cue(l, 'And again');
	const works = cue(l, 'It works');
	const t = lerp(0.55, 0.7, span(frame, again, dur - 6));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(1300, 520, 1.5), W(960, 540, 1.0, {push: 0.03})]}
			world={<MapShot frame={frame} t={t} signal={frame > works ? 1 : 0.6} lost={frame < works} />}
			over={
				<>
					<Label text="CHRISTMAS DAY" x={960} y={200} frame={frame} at={6} until={again - 4} size={52} color={UI.yellow} />
					<Hud text="ENGINE BURN · BEHIND THE MOON" x={960} y={200} frame={frame} at={again} until={works - 4} color={UI.red} align="center" size={44} />
					<Big text="IT WORKS. HEADING HOME" x={960} y={880} size={90} frame={frame} at={works} color={UI.green} />
				</>
			}
		/>
	);
};

const Oops: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const wipe = cue(l, 'accidentally wipes');
	const old = cue(l, 'So he does');
	const stars = cue(l, 'Rigel');
	const aim = span(frame, stars, stars + 40);
	return (
		<AbsoluteFill>
			{frame < old - 3 ? (
				<Shot
					frame={frame}
					dur={dur}
					lines={lines}
					bg={<Studio />}
					angles={[W(960, 540, 1.0), W(700, 400, 1.6)]}
					world={
						<SvgBox>
							<Dsky frame={frame} wipe={span(frame, wipe, wipe + 30)} x={700} y={560} />
							<You x={1500} y={1000} size={640} face={frame > wipe + 10 ? 'shocked' : 'neutral'} look={[-0.8, 0]} />
						</SvgBox>
					}
					over={<Label text="PART OF THE MEMORY: GONE" x={960} y={880} frame={frame} at={wipe + 20} size={52} color={UI.red} />}
				/>
			) : (
				<Shot
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0]}
					angles={[W(960, 540, 1.0, {push: 0.08})]}
					world={
						<>
							<BigWindow>
								<Stars frame={frame} seed={19} n={260} />
								{[
									[700, 420, 'RIGEL', UI.cyan],
									[1240, 600, 'SIRIUS', UI.cream],
								].map(([x, y, n, c], i) => (
									<g key={i} opacity={pop(frame, stars + i * 14, 200)}>
										<circle cx={x as number} cy={y as number} r={16} fill="#fff" />
										<circle cx={x as number} cy={y as number} r={44} fill={c as string} opacity={0.35} />
										<circle cx={x as number} cy={y as number} r={70 - aim * 20} fill="none" stroke={UI.yellow} strokeWidth={5} strokeDasharray="14 10" />
										<text x={(x as number) + 80} y={(y as number) + 14} fontFamily={FONT} fontWeight={700} fontSize={48} fill={c as string} stroke={UI.ink} strokeWidth={8} paintOrder="stroke">
											{n}
										</text>
									</g>
								))}
							</BigWindow>
							<Svg>
								<You x={1660} y={1280} size={960} face={frame > stars ? 'happy' : 'determined'} look={[-0.9, -0.3]} thinking={frame < stars} />
							</Svg>
						</>
					}
					over={<Label text="NAVIGATING BY THE STARS" x={960} y={880} frame={frame} at={old + 6} size={52} color={UI.yellow} />}
				/>
			)}
			<Sound name="vanish" at={wipe} volume={0.4} />
			<Sound name="chime" at={stars} volume={0.3} />
		</AbsoluteFill>
	);
};

const Reentry: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const hit = cue(l, 'Then you hit');
	const squash = cue(l, "you're squashed");
	const skip = cue(l, 'For a moment');
	const thirty = cue(l, 'At thirty');
	const ten = cue(l, 'At ten');
	const part = frame < hit - 3 ? -1 : frame < squash - 3 ? 0 : frame < thirty - 3 ? 1 : 2;
	const rise = span(frame, 10, hit - 10);
	const sh = part === 1 ? {x: Math.sin(frame * 3.3) * 10, y: Math.cos(frame * 2.9) * 10} : {x: 0, y: 0};
	return (
		<AbsoluteFill>
			{part === -1 ? (
				<AbsoluteFill style={{background: '#03020A'}}>
					<SvgBox>
						<Stars frame={frame} seed={21} n={200} />
						<Moon2D x={1180} y={lerp(900, 330, rise)} r={70} id="re" dark={0.4} />
						<Earth2D x={960} y={2150} r={1500} frame={frame} id="re" spin={0.03} light={-90} />
					</SvgBox>
					<Label text="THE MOON RISES · RIGHT ON TIME" x={960} y={200} frame={frame} at={20} size={50} color={UI.yellow} />
				</AbsoluteFill>
			) : part === 0 ? (
				<AbsoluteFill style={{background: 'linear-gradient(180deg,#03030E 0%,#14123A 50%,#3A2A5A 100%)'}}>
					<SvgBox>
						<Stars frame={frame} seed={20} n={140} />
						<Fireball frame={frame} x={lerp(500, 1400, span(frame, hit, squash, (x) => x))} y={lerp(300, 620, span(frame, hit, squash, (x) => x))} s={1.1} />
					</SvgBox>
				</AbsoluteFill>
			) : part === 1 ? (
				<>
					<Cabin frame={frame} shake={sh} red={0.6} view={<rect x={1200} y={150} width={500} height={450} fill="#FF8A2A" />} />
					<Svg>
						<g transform={`translate(${sh.x} ${sh.y})`}>
							<Crew x={300} y={960} size={560} sit />
							<Crew x={760} y={960} size={560} sit />
							<Crew x={1220} y={960} size={560} sit />
							<You x={1560} y={990} size={560} sit face="scared" squash={0.86} armL={[10, 10]} armR={[10, 10]} />
						</g>
					</Svg>
					<Big text="6 G" x={960} y={240} size={170} frame={frame} at={squash + 2} color={UI.orange} />
					<Label text="6 TIMES YOUR WEIGHT" x={960} y={880} frame={frame} at={squash + 10} until={skip - 4} size={52} />
					<Label text="IT SKIPS LIKE A STONE" x={960} y={880} frame={frame} at={skip + 4} size={52} color={UI.yellow} />
				</>
			) : (
				<AbsoluteFill style={{background: 'linear-gradient(180deg,#5FA8E8 0%,#BFE4F7 100%)'}}>
					<SvgBox>
						{Array.from({length: 8}, (_, i) => (
							<ellipse key={i} cx={(rand(i + 30) * 2200) - 140} cy={1200 - ((rand(i + 40) * 1400 + (frame - thirty) * 4) % 1400)} rx={220} ry={60} fill="#fff" opacity={0.7} />
						))}
						<g transform={`translate(960 ${780 + Math.sin(frame * 0.08) * 10}) rotate(${Math.sin(frame * 0.05) * 4})`}>
							{(frame < ten ? [-60, 60] : [-200, 0, 200]).map((px) => {
								const big = frame >= ten;
								const o = pop(frame, big ? ten : thirty, 120);
								const w = (big ? 150 : 60) * o;
								const cy = big ? -400 : -300;
								return (
									<g key={px}>
										<path d={`M ${px - w} ${cy} Q ${px} ${cy - w * 1.1} ${px + w} ${cy} Z`} fill={px === 0 || !big ? '#fff' : '#E8523A'} stroke={UI.ink} strokeWidth={6} />
										<path d={`M ${px - w} ${cy} L 0 -80 M ${px + w} ${cy} L 0 -80`} stroke="#eee" strokeWidth={3} />
									</g>
								);
							})}
							<path d="M -110 60 L -60 -80 L 60 -80 L 110 60 Q 0 90 -110 60 Z" fill="#C9CED8" stroke={UI.ink} strokeWidth={8} />
							<path d="M -110 60 Q 0 90 110 60 L 100 80 Q 0 108 -100 80 Z" fill="#6A4A2A" stroke={UI.ink} strokeWidth={6} />
							<rect x={-40} y={-60} width={30} height={30} rx={6} fill="#253458" />
						</g>
					</SvgBox>
				</AbsoluteFill>
			)}
			{part === 2 ? (
				<>
					<Label text="30,000 FT: SMALL CHUTES" x={960} y={200} frame={frame} at={thirty + 4} until={ten - 4} size={50} />
					<Label text="10,000 FT: THREE BIG ONES" x={960} y={200} frame={frame} at={ten + 4} size={50} color={UI.yellow} />
				</>
			) : null}
			<Finish />
			<Sound name={"amb_storm" as never} at={hit} volume={0.4} loop={Math.max(1, thirty - hit)} />
			<Sound name="whoosh" at={thirty} volume={0.4} />
		</AbsoluteFill>
	);
};

const SplashShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const hit = cue(l, 'Splash') + 6;
	const flips = cue(l, 'flips upside');
	const bags = cue(l, 'three big balloons');
	const waves = cue(l, 'Ten foot');
	const diver = cue(l, 'A navy diver');
	const ship = cue(l, 'and soon');
	const six = cue(l, 'Six days');
	return (
		<AbsoluteFill>
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				angles={[W(960, 560, 1.0), W(960, 600, 1.5), W(1200, 540, 1.1), W(960, 540, 1.0)]}
				world={<Splash frame={frame} hit={hit} flip={span(frame, flips, flips + 20)} bags={frame > bags ? 1 : 0} right={span(frame, bags + 30, bags + 60)} ship={span(frame, ship, ship + 60)} />}
				over={
					<>
						<Label text="THE PACIFIC OCEAN" x={960} y={200} frame={frame} at={hit + 4} until={waves - 4} size={50} />
						<Label text="10 FT WAVES" x={960} y={200} frame={frame} at={waves + 4} until={diver - 4} size={50} />
						<Label text="NAVY DIVER: 43 MINUTES" x={960} y={200} frame={frame} at={diver + 4} until={six - 4} size={50} color={UI.cyan} />
						<Label text="USS YORKTOWN" x={1500} y={400} frame={frame} at={ship + 20} until={six - 4} size={44} color={UI.yellow} />
						<Big text="6 DAYS" x={960} y={220} size={110} frame={frame} at={six} />
						<Count from={0} to={234474} x={960} y={880} size={90} frame={frame} at={six + 14} dur={50} suffix=" MILES OUT" color={UI.yellow} />
					</>
				}
			/>
			<Sound name="splash" at={hit} volume={0.7} />
		</AbsoluteFill>
	);
};

const Saved: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const tele = cue(l, 'And after');
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 50%, #3A2A1A 0%, #120A06 85%)'}}>
			{frame < tele - 3 ? <Card frame={frame} at={6} lines={[{text: '1968', size: 220, color: UI.cream}, {text: 'A REALLY HARD YEAR', size: 70, color: UI.orange}]} /> : <Telegram frame={frame} at={tele} lines={['THANK YOU APOLLO 8.', 'YOU SAVED 1968.']} />}
			<Finish />
			<Sound name="tick" at={tele + 14} volume={0.3} />
		</AbsoluteFill>
	);
};

const Real: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const names = [cue(l, 'Frank'), cue(l, 'Jim'), cue(l, 'Bill')];
	const eleven = cue(l, 'Seven months');
	const cards = ['FRANK BORMAN · COMMANDER', 'JIM LOVELL · NAVIGATOR', 'BILL ANDERS · TOOK EARTHRISE'];
	return (
		<AbsoluteFill>
			<Photo src="ep17/photos/earthrise.jpg" aspect={1} frame={frame} dur={dur} from={[0.56, 0.62, 1.0]} to={[0.56, 0.6, 1.1]} grade="brightness(0.45) saturate(0.9)" />
			<Label text="IN REAL LIFE" x={960} y={210} frame={frame} at={4} size={56} color={UI.yellow} />
			{cards.map((c, i) => (
				<Label key={c} text={c} x={960} y={380 + i * 130} frame={frame} at={names[i]} until={eleven - 4} size={54} />
			))}
			<Big text="APOLLO 11 · JULY 1969" x={960} y={560} size={100} frame={frame} at={eleven + 6} />
			<Credit />
			<Finish />
		</AbsoluteFill>
	);
};

const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const ab = cue(l, 'Would you go');
	const next = cue(l, 'And next time');
	return (
		<AbsoluteFill>
			{frame < ab - 3 ? (
				<Shot
					frame={frame}
					dur={dur}
					lines={lines}
					angles={[W(960, 540, 1.0, {push: 0.05}), W(1300, 500, 1.4)]}
					world={
						<>
							<BigWindow>
								<Stars frame={frame} seed={21} />
								<Earth2D x={760} y={420} r={120} frame={frame} id="out" light={180} />
								<MoonHorizon frame={frame} y={660} speed={0.8} seed={12} />
							</BigWindow>
							<Svg>
								<You x={1600} y={1260} size={1000} face="smug" look={[-0.5, -0.2]} />
							</Svg>
						</>
					}
				/>
			) : frame < next - 3 ? (
				<>
					<Studio />
					<Choice frame={frame} at={ab} a="GO AROUND THE MOON" b="STAY ON EARTH AND WATCH" />
					<Label text="TELL ME IN THE COMMENTS" x={960} y={820} frame={frame} at={ab + 30} size={52} color={UI.yellow} />
					<Finish />
				</>
			) : (
				<>
					<Studio />
					<SvgBox>
						<g transform={`translate(960 ${lerp(700, 640, span(frame, next, next + 60))})`}>
							<path d="M -40 -40 C -150 -140 -190 -260 -170 -340 C -150 -440 -60 -480 0 -480 C 60 -480 150 -440 170 -340 C 190 -260 150 -140 40 -40 Z" fill="#2F5FC8" stroke={UI.ink} strokeWidth={8} />
							{[-330, -250, -170, -100].map((yy, i) => (
								<path key={i} d={`M ${-175 + i * 18} ${yy} Q 0 ${yy + 30} ${175 - i * 18} ${yy}`} stroke="#E8B84A" strokeWidth={i === 1 ? 22 : 8} fill="none" />
							))}
							<circle cx={0} cy={-400} r={30} fill="#E8B84A" stroke={UI.ink} strokeWidth={5} />
							<path d="M -50 -40 L -40 20 L 40 20 L 50 -40" stroke="#8A6A3A" strokeWidth={6} fill="none" />
							<rect x={-60} y={20} width={120} height={60} rx={8} fill="#C9A06B" stroke={UI.ink} strokeWidth={6} />
						</g>
					</SvgBox>
					<Card frame={frame} at={next} y={250} lines={[{text: 'NEXT TIME', size: 70, color: UI.yellow}, {text: 'THE FIRST BALLOON PASSENGERS', size: 64}]} />
					<Label text="A SHEEP · A DUCK · A ROOSTER" x={960} y={860} frame={frame} at={next + 60} size={54} color={UI.cyan} />
					<Finish />
				</>
			)}
			<Dip frame={frame} dur={dur} out={20} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- the 8-minute cut (version B)

/** A point on a cubic Bezier chain [p0, c1, c2, p1, c1, c2, p2, ...] at t in 0..1. */
const bez = (pts: Array<[number, number]>, t: number): [number, number] => {
	const n = (pts.length - 1) / 3;
	const k = Math.min(n - 1, Math.floor(t * n));
	const u = t * n - k;
	const [a, b, c, d] = pts.slice(k * 3, k * 3 + 4);
	const m = (i: 0 | 1) => (1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * d[i];
	return [m(0), m(1)];
};

/** A cartoon tortoise, side on. */
const Tortoise: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => (
	<g transform={`translate(${x} ${y + Math.sin(frame * 0.1) * 6}) scale(${s})`}>
		<ellipse cx={-70} cy={40} rx={22} ry={34} fill="#9DBB6A" stroke={UI.ink} strokeWidth={6} />
		<ellipse cx={60} cy={40} rx={22} ry={34} fill="#9DBB6A" stroke={UI.ink} strokeWidth={6} />
		<path d={`M 90 0 Q 150 ${-30 + Math.sin(frame * 0.08) * 8} 175 -10 Q 185 20 140 26 Q 110 28 90 20 Z`} fill="#9DBB6A" stroke={UI.ink} strokeWidth={6} />
		<circle cx={160} cy={-6} r={6} fill={UI.ink} />
		<path d="M -120 30 Q -110 -110 0 -110 Q 110 -110 120 30 Z" fill="#6E8B3D" stroke={UI.ink} strokeWidth={7} />
		<path d="M -60 -70 L -20 -90 L 20 -90 L 60 -70 L 40 -30 L -40 -30 Z M -100 10 L -60 -30 M 100 10 L 60 -30 M -40 -30 L -50 20 M 40 -30 L 50 20" stroke="#4E6A28" strokeWidth={6} fill="none" />
	</g>
);

const Race: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const zond = cue(l, 'In September');
	const pass = cue(l, 'with passengers');
	const tort = cue(l, 'Tortoises');
	const wonder = cue(l, 'And people at');
	const path: Array<[number, number]> = [[470, 560], [800, 200], [1300, 160], [1560, 300], [1760, 420], [1700, 760], [1440, 760], [1100, 760], [700, 760], [470, 650]];
	const t = span(frame, zond + 6, tort - 10, (x) => x);
	const [px, py] = bez(path, t);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, zond - 3, tort - 3, wonder - 3]}
			bg={<SpaceBg frame={frame} seed={31} />}
			angles={[W(960, 540, 1.15, {push: 0.03}), W(1000, 520, 1.0), W(960, 540, 1.0), W(960, 560, 1.0, {push: 0.04})]}
			world={
				<SvgBox>
					{frame < tort - 3 ? (
						<>
							<Earth2D x={360} y={600} r={150} frame={frame} id="rc" />
							<Moon2D x={1520} y={480} r={150} id="rc" dark={0.5} />
							{frame > zond ? (
								<>
									<path d={`M ${path[0][0]} ${path[0][1]} ${Array.from({length: 3}, (_, k) => `C ${path.slice(k * 3 + 1, k * 3 + 4).map((q) => q.join(' ')).join(', ')}`).join(' ')}`} stroke={UI.red} strokeWidth={6} fill="none" strokeDasharray="14 14" opacity={0.7} pathLength={1000} />
									<g transform={`translate(${px} ${py})`}>
										<circle r={30} fill="#C9CED8" stroke={UI.ink} strokeWidth={6} />
										<path d="M -30 0 L -80 -16 M -30 0 L -80 16 M 30 0 L 80 -16 M 30 0 L 80 16" stroke={UI.ink} strokeWidth={5} />
										<rect x={-90} y={-26} width={20} height={52} fill="#3A5A9A" stroke={UI.ink} strokeWidth={4} />
										<rect x={70} y={-26} width={20} height={52} fill="#3A5A9A" stroke={UI.ink} strokeWidth={4} />
									</g>
								</>
							) : (
								<g>
									<You x={960} y={900} size={420} face="determined" look={[0.6, -0.3]} />
								</g>
							)}
						</>
					) : frame < wonder - 3 ? (
						<>
							<circle cx={960} cy={500} r={330} fill="#0E1430" stroke="#C9CED8" strokeWidth={40} />
							<circle cx={960} cy={500} r={330} fill="none" stroke={UI.ink} strokeWidth={8} />
							<Stars frame={frame} seed={33} n={40} w={1920} h={1080} />
							<Tortoise x={940} y={560} s={1.3} frame={frame} />
						</>
					) : (
						<>
							<Moon2D x={1400} y={420} r={170} id="rc2" dark={0.5} />
							<Earth2D x={420} y={900} r={300} frame={frame} id="rc2" />
							<You x={900} y={900} size={520} face="scared" look={[0.8, -0.5]} thinking />
						</>
					)}
				</SvgBox>
			}
			over={
				<>
					<Big text="WHY THE RUSH?" x={960} y={220} size={110} frame={frame} at={4} until={zond - 4} />
					<Label text="ZOND 5 · SOVIET UNION · SEPTEMBER 1968" x={960} y={200} frame={frame} at={zond + 4} until={tort - 4} size={46} color={UI.red} />
					<Label text="ROUND THE MOON AND BACK" x={960} y={880} frame={frame} at={zond + 30} until={pass - 4} size={50} />
					<Big text="WITH PASSENGERS" x={960} y={880} size={90} frame={frame} at={pass} until={tort - 4} />
					<Big text="TORTOISES" x={960} y={890} size={120} frame={frame} at={tort + 4} until={wonder - 4} color={UI.green} />
					<Big text="ARE PEOPLE NEXT?" x={960} y={220} size={100} frame={frame} at={wonder + 10} color={UI.red} />
					<Label text="BEFORE THE YEAR IS OUT?" x={960} y={880} frame={frame} at={wonder + 40} size={52} />
				</>
			}
		/>
	);
};

const Shaky: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const badly = cue(l, 'it went badly');
	const pogo = cue(l, 'It shook');
	const two = cue(l, 'Two engines');
	const restart = cue(l, 'And the last stage');
	const fix = cue(l, 'Engineers');
	const tests = cue(l, 'The last tests');
	const crew = cue(l, 'Even the crew');
	const bounce = frame > pogo && frame < fix ? Math.sin(frame * 1.6) * 26 : 0;
	const flip = span(frame, crew + 4, dur, (x) => x);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Studio />}
			cuts={[0, pogo - 3, fix - 3, crew - 3]}
			angles={[W(960, 540, 1.0), W(800, 520, 1.25), W(960, 540, 1.0), W(960, 540, 1.0, {push: 0.05})]}
			world={
				<SvgBox>
					{frame < crew - 3 ? (
						<>
							<g transform={`translate(0 ${bounce})`}>
								<SaturnV x={700} y={960} h={820} frame={frame} />
							</g>
							{frame > pogo && frame < fix ? <path d={`M 560 ${300 + bounce} l -50 -20 M 560 ${420 + bounce} l -60 0 M 840 ${300 + bounce} l 50 -20 M 840 ${420 + bounce} l 60 0`} stroke={UI.yellow} strokeWidth={10} strokeLinecap="round" /> : null}
							{frame > fix - 3 ? (
								<g transform="translate(1320 560)" opacity={pop(frame, fix + 10, 200)}>
									<rect x={-90} y={-200} width={180} height={400} rx={90} fill="#BFD7EA" stroke={UI.ink} strokeWidth={8} />
									<text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={90} fill={UI.ink}>
										He
									</text>
								</g>
							) : null}
						</>
					) : (
						<>
							<g transform={`translate(960 470) scale(${Math.max(0.06, Math.abs(Math.cos(flip * Math.PI * 7)))} 1)`}>
								<circle r={200} fill="#E8B84A" stroke={UI.ink} strokeWidth={10} />
								<circle r={160} fill="none" stroke="#B8862A" strokeWidth={8} />
								<text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={120} fill="#7A5A1A">
									{Math.cos(flip * Math.PI * 7) > 0 ? '✓' : '✗'}
								</text>
							</g>
							<You x={1520} y={980} size={520} face="scared" look={[-0.8, -0.3]} />
						</>
					)}
				</SvgBox>
			}
			over={
				<>
					<Label text="THE LAST TEST FLIGHT · NOBODY ON BOARD" x={960} y={200} frame={frame} at={6} until={pogo - 4} size={46} />
					<Big text="IT WENT BADLY" x={1300} y={500} size={100} frame={frame} at={badly} until={pogo - 4} color={UI.red} />
					<Label text="SHAKING LIKE A POGO STICK" x={1320} y={300} frame={frame} at={pogo + 4} until={fix - 4} size={46} color={UI.red} />
					<Label text="2 ENGINES FAILED" x={1320} y={460} frame={frame} at={two + 4} until={fix - 4} size={46} color={UI.red} />
					<Label text="LAST STAGE WOULDN'T RESTART" x={1320} y={620} frame={frame} at={restart + 4} until={fix - 4} size={46} color={UI.red} />
					<Label text="THE FIX: HELIUM GAS SOAKS UP THE SHAKING" x={960} y={200} frame={frame} at={fix + 10} until={crew - 4} size={46} color={UI.cyan} />
					<Big text="3 DAYS BEFORE LAUNCH" x={960} y={880} size={90} frame={frame} at={tests + 10} until={crew - 4} />
					<Big text="50 / 50" x={960} y={860} size={150} frame={frame} at={crew + 20} color={UI.orange} />
				</>
			}
		/>
	);
};

/** A loudspeaker with pulsing sound rings. */
const Speaker: React.FC<{x: number; y: number; frame: number}> = ({x, y, frame}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d="M -40 -30 L 0 -30 L 50 -70 L 50 70 L 0 30 L -40 30 Z" fill="#C9CED8" stroke={UI.ink} strokeWidth={7} />
		{[0, 1, 2].map((i) => {
			const k = ((frame * 0.05 + i / 3) % 1);
			return <path key={i} d={`M ${80 + k * 90} -60 Q ${110 + k * 110} 0 ${80 + k * 90} 60`} stroke={UI.yellow} strokeWidth={8} fill="none" opacity={1 - k} strokeLinecap="round" />;
		})}
	</g>
);

const NoSleep: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const radio = cue(l, 'The radio');
	const plan = cue(l, 'the plan to take');
	const worse = cue(l, 'Even worse');
	const barely = cue(l, 'So for almost');
	const fog = span(frame, worse + 10, barely);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, worse - 3]}
			angles={[W(960, 560, 1.0, {push: 0.04}), W(960, 540, 1.0, {push: 0.06})]}
			world={
				frame < worse - 3 ? (
					<>
						<Cabin frame={frame} view={<rect x={1200} y={150} width={500} height={450} fill="#05060F" />} />
						<Svg>
							<Crew x={300} y={960} size={560} sit />
							<Crew x={760} y={960} size={560} sit />
							<Crew x={1220} y={960} size={560} sit />
							<You x={1560} y={990} size={560} sit face="sad" look={[0, -0.4]} />
							<Speaker x={560} y={200} frame={frame} />
							{frame > plan ? (
								<g transform="translate(1100 300)" opacity={pop(frame, plan + 4, 200)}>
									<text fontFamily={FONT} fontWeight={700} fontSize={110} fill={UI.cream} stroke={UI.ink} strokeWidth={10} paintOrder="stroke">
										Zz
									</text>
									<path d="M -10 -110 L 150 20" stroke={UI.red} strokeWidth={16} strokeLinecap="round" />
								</g>
							) : null}
						</Svg>
					</>
				) : (
					<>
						<BigWindow frost={fog}>
							<Stars frame={frame} seed={34} />
							<Moon2D x={960} y={520} r={120} id="ns" dark={0.6} />
						</BigWindow>
						<AbsoluteFill style={{background: `rgba(225,232,240,${0.72 * fog})`, filter: 'blur(0px)', clipPath: 'path("M 360 170 L 1560 170 Q 1660 170 1650 270 L 1600 840 Q 1590 930 1500 930 L 420 930 Q 330 930 320 840 L 270 270 Q 260 170 360 170 Z")'}} />
						<Svg>
							<You x={1640} y={1280} size={1000} face="sad" look={[-0.9, -0.2]} />
						</Svg>
					</>
				)
			}
			over={
				<>
					<Label text="RADIO CHATTER · MACHINES HUMMING" x={960} y={200} frame={frame} at={radio + 4} until={plan - 4} size={48} />
					<Label text="THE SLEEP PLAN FALLS APART" x={960} y={200} frame={frame} at={plan + 4} until={worse - 4} size={48} color={UI.red} />
					<Label text="3 OF 5 WINDOWS FOGGED UP" x={900} y={200} frame={frame} at={worse + 16} size={50} color={UI.yellow} />
					<Big text="YOU CAN BARELY SEE THE MOON" x={900} y={880} size={80} frame={frame} at={barely + 10} />
				</>
			}
		/>
	);
};

const FirstLook: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const plaster = cue(l, 'Like plaster');
	const job = cue(l, 'And you have');
	const sea = cue(l, 'Sea of');
	const july = cue(l, 'In July');
	const photos = cue(l, 'By the end');
	const pin = pop(frame, sea, 200);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, job - 3, july - 3, photos - 3]}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 540, 1.0), W(1060, 500, 1.6), W(960, 540, 1.0, {push: 0.05})]}
			bg={frame >= job - 3 ? <SpaceBg frame={frame} seed={35} /> : undefined}
			world={
				frame < job - 3 ? (
					<>
						<BigWindow>
							<Stars frame={frame} seed={36} />
							<MoonHorizon frame={frame} y={430} speed={2.6} seed={11} />
						</BigWindow>
						<Svg>
							<You x={1620} y={1260} size={980} face="happy" look={[-0.9, 0.3]} />
						</Svg>
					</>
				) : (
					<SvgBox>
						<Moon2D x={960} y={540} r={360} id="fl" light={-20} dark={0.3} />
						{/* the Sea of Tranquillity: a dark patch, with the pin */}
						<ellipse cx={1080} cy={470} rx={80} ry={56} fill="#5E5E66" opacity={0.85} />
						{frame > sea ? (
							<g transform={`translate(1080 ${470 - (1 - pin) * 200})`}>
								<path d="M 0 0 L -26 -60 A 30 30 0 1 1 26 -60 Z" fill={UI.red} stroke={UI.ink} strokeWidth={6} />
								<circle cy={-78} r={12} fill="#fff" />
							</g>
						) : null}
						{frame > photos - 3 ? (
							<g opacity={span(frame, photos, photos + 10)}>
								{Array.from({length: 7}, (_, i) => {
									const a = pop(frame, photos + 6 + i * 8, 200);
									return (
										<g key={i} transform={`translate(${380 + i * 190} ${300 + (i % 2) * 340}) rotate(${(rand(i + 50) - 0.5) * 20}) scale(${a})`}>
											<rect x={-80} y={-80} width={160} height={160} fill="#fff" stroke={UI.ink} strokeWidth={6} />
											<rect x={-66} y={-66} width={132} height={120} fill="#7A7A80" />
											<circle cx={-20 + rand(i) * 40} cy={-10} r={20} fill="#5A5A60" />
										</g>
									);
								})}
							</g>
						) : null}
					</SvgBox>
				)
			}
			over={
				<>
					<Label text={'"LIKE PLASTER OF PARIS"'} x={900} y={200} frame={frame} at={plaster} until={job - 4} size={52} color={UI.cream} />
					<Label text="YOUR JOB: SCOUT LANDING SITES" x={960} y={200} frame={frame} at={job + 6} until={july - 4} size={50} color={UI.yellow} />
					<Label text="SEA OF TRANQUILLITY" x={1080} y={300} frame={frame} at={sea + 10} until={photos - 4} size={46} />
					<Big text="APOLLO 11 LANDS HERE · JULY 1969" x={960} y={880} size={76} frame={frame} at={july + 6} until={photos - 4} />
					{frame > photos ? <Count from={0} to={800} x={960} y={880} size={100} frame={frame} at={photos + 6} dur={50} suffix="+ PHOTOS" color={UI.yellow} /> : null}
				</>
			}
		/>
	);
};

const Tired: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const mistakes = cue(l, 'The crew start');
	const orders = cue(l, 'So the commander');
	const cancel = cue(l, 'and cancels');
	const tonight = cue(l, 'Because tonight');
	const point = span(frame, orders, orders + 12);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, mistakes - 3, orders - 3, tonight - 3]}
			angles={[W(960, 560, 1.0), W(760, 520, 1.4), W(700, 560, 1.3), W(960, 540, 1.0, {push: 0.04})]}
			world={
				<>
					<Cabin frame={frame} view={<Earth2D x={1460} y={380} r={70} frame={frame} id="td" />} />
					<Svg>
						<Crew x={300} y={960} size={560} sit armR={[lerp(16, 100, point), lerp(10, 95, point)]} />
						<Crew x={760} y={960} size={560} sit />
						<Crew x={1220} y={960} size={560} sit />
						<You x={1560} y={990} size={560} sit face="sad" squash={0.95} look={[-0.5, 0.2]} />
						{frame > mistakes - 3 && frame < tonight - 3 ? (
							<g transform="translate(980 330) rotate(-4)" opacity={pop(frame, mistakes, 200)}>
								<rect x={-200} y={-150} width={400} height={300} rx={14} fill="#F6F0DC" stroke={UI.ink} strokeWidth={7} />
								{[0, 1, 2, 3].map((i) => (
									<g key={i}>
										<rect x={-160} y={-100 + i * 62} width={260 - (i % 2) * 60} height={16} rx={8} fill="#9A9080" />
										{frame > mistakes + 10 + i * 12 ? <path d={`M -170 ${-92 + i * 62} L ${110 - (i % 2) * 60} ${-92 + i * 62}`} stroke={UI.red} strokeWidth={9} strokeLinecap="round" /> : null}
									</g>
								))}
							</g>
						) : null}
					</Svg>
				</>
			}
			over={
				<>
					<Label text="NO PROPER SLEEP IN 3 DAYS" x={960} y={200} frame={frame} at={6} until={mistakes - 4} size={50} />
					<Label text="MISTAKES" x={960} y={200} frame={frame} at={mistakes + 6} until={orders - 4} size={50} color={UI.red} />
					<Big text="ORDERS: SLEEP" x={960} y={220} size={100} frame={frame} at={orders + 10} until={tonight - 4} />
					<Label text="MOON WATCHING: CANCELLED" x={960} y={880} frame={frame} at={cancel + 4} until={tonight - 4} size={52} color={UI.red} />
					<Big text="TONIGHT, THE WORLD IS WATCHING" x={960} y={880} size={80} frame={frame} at={tonight + 6} color={UI.cyan} />
				</>
			}
		/>
	);
};

/** A centred radio transcript card, typed out. */
const RadioCard: React.FC<{who: string; text: string; y: number; frame: number; at: number; color: string; size: number}> = ({who, text, y, frame, at, color, size}) => {
	if (frame < at) return null;
	const n = Math.floor((frame - at) * 2.2);
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: y, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center'}}>
			<div style={{fontFamily: '"DejaVu Sans Mono", monospace', fontWeight: 700, color, background: 'rgba(0,0,0,0.6)', border: `3px solid ${color}`, borderRadius: 10, padding: '18px 34px', textAlign: 'center', whiteSpace: 'pre', textShadow: `0 0 18px ${color}`}}>
				<div style={{fontSize: size * 0.55, opacity: 0.8, marginBottom: 10}}>{who}</div>
				<div style={{fontSize: size, lineHeight: 1.15}}>{text.slice(0, n)}</div>
			</div>
		</div>
	);
};

const Santa: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const back = cue(l, 'and the radio comes back');
	const msg = cue(l, 'Please be informed');
	const reply = cue(l, 'And mission control');
	const t = lerp(0.62, 0.72, span(frame, 0, msg));
	return (
		<AbsoluteFill>
			{frame < msg - 3 ? (
				<Shot frame={frame} dur={dur} lines={lines} cuts={[0]} angles={[W(1250, 520, 1.5, {push: 0.05})]} world={<MapShot frame={frame} t={t} signal={frame > back ? 1 : 0.4} lost={frame < back} labels={false} />} over={<Hud text="SIGNAL BACK" x={960} y={200} frame={frame} at={back + 6} color={UI.green} align="center" size={52} />} />
			) : (
				<>
					<AbsoluteFill style={{background: '#06100A'}} />
					<RadioCard who="APOLLO 8" text={'"PLEASE BE INFORMED,\nTHERE IS A SANTA CLAUS."'} y={frame < reply - 3 ? 470 : 330} frame={frame} at={msg + 2} color={UI.green} size={64} />
					<RadioCard who="MISSION CONTROL" text={'"THAT\'S AFFIRMATIVE.\nYOU ARE THE BEST ONES TO KNOW."'} y={690} frame={frame} at={reply + 4} color={UI.cyan} size={52} />
					<Finish />
				</>
			)}
			<Sound name="ring" at={back} volume={0.3} />
			<Sound name="chime" at={msg + 4} volume={0.3} />
		</AbsoluteFill>
	);
};

const Dinner: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const after = cue(l, 'And afterwards');
	const present = cue(l, 'A present');
	const turkey = cue(l, 'A real turkey');
	const open = span(frame, after + 30, after + 50);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={[0, after - 3, turkey - 3]}
			bg={frame >= after - 3 ? <Studio /> : undefined}
			angles={[W(960, 560, 1.0), W(960, 540, 1.0), W(760, 520, 1.4)]}
			world={
				frame < after - 3 ? (
					<>
						<Cabin frame={frame} view={<Earth2D x={1460} y={380} r={80} frame={frame} id="dn" />} />
						<Svg>
							<Crew x={300} y={960} size={560} sit />
							<Crew x={760} y={960} size={560} sit />
							<You x={1560} y={990} size={560} sit face="happy" armR={[100, 100]} look={[-0.6, 0]} />
							{/* the TV camera */}
							<g transform={`translate(1200 ${520 + Math.sin(frame * 0.06) * 12}) rotate(${Math.sin(frame * 0.04) * 6})`}>
								<rect x={-90} y={-60} width={180} height={120} rx={12} fill="#3A3D48" stroke={UI.ink} strokeWidth={7} />
								<rect x={-150} y={-36} width={70} height={72} rx={8} fill="#22242C" stroke={UI.ink} strokeWidth={6} />
								<circle cx={-150} cy={0} r={26} fill="#4A6A9A" stroke={UI.ink} strokeWidth={5} />
								<circle cx={60} cy={-34} r={10} fill={frame % 30 < 15 ? UI.red : '#5A1A1A'} />
							</g>
						</Svg>
					</>
				) : (
					<SvgBox>
						{/* the food locker */}
						<rect x={460} y={200} width={600} height={660} rx={20} fill="#9AA1AE" stroke={UI.ink} strokeWidth={10} />
						<rect x={500} y={240} width={520} height={580} rx={12} fill="#2A2D38" />
						{frame > after + 30 ? (
							<g transform={`translate(760 560) scale(${pop(frame, after + 40, 200)})`}>
								<rect x={-170} y={-130} width={340} height={260} rx={24} fill="#C9A86A" stroke={UI.ink} strokeWidth={8} />
								<rect x={-20} y={-130} width={40} height={260} fill={UI.red} />
								<rect x={-170} y={-20} width={340} height={40} fill={UI.red} />
								<path d="M 0 -130 Q -70 -210 -90 -150 Q -60 -120 0 -130 Q 70 -210 90 -150 Q 60 -120 0 -130 Z" fill={UI.red} stroke={UI.ink} strokeWidth={6} />
							</g>
						) : null}
						{/* the door, swinging open */}
						<g transform={`translate(460 200) scale(${1 - open * 0.92} 1)`}>
							<rect x={0} y={0} width={600} height={660} rx={20} fill="#BFC6D2" stroke={UI.ink} strokeWidth={10} />
							<rect x={500} y={300} width={40} height={90} rx={12} fill="#6A707C" stroke={UI.ink} strokeWidth={6} />
						</g>
						<You x={1480} y={960} size={600} face={frame > after + 40 ? 'happy' : 'neutral'} look={[-0.8, 0]} />
					</SvgBox>
				)
			}
			over={
				<>
					<Label text="CHRISTMAS DAY · LIVE TV TOUR" x={960} y={200} frame={frame} at={6} until={after - 4} size={50} />
					<Label text="THE FOOD LOCKER" x={760} y={170} frame={frame} at={after + 4} until={present - 4} size={46} />
					<Label text="A PRESENT FROM THE CREW'S BOSS" x={960} y={170} frame={frame} at={present + 4} size={46} color={UI.yellow} />
					<Big text="A REAL TURKEY DINNER" x={960} y={880} size={96} frame={frame} at={turkey + 6} />
				</>
			}
		/>
	);
};

const Legacy: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const emmy = cue(l, 'Their TV');
	const stamp = cue(l, 'And the Earthrise');
	const soviet = cue(l, 'Even in the Soviet');
	const st = pop(frame, stamp + 4, 200);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 80% at 50% 50%, #3A2A1A 0%, #120A06 85%)'}}>
			<Label text="TIME MAGAZINE · MEN OF THE YEAR 1968" x={960} y={frame < stamp - 3 ? 420 : 200} frame={frame} at={6} until={frame < stamp - 3 ? undefined : stamp + 30} size={frame < stamp - 3 ? 64 : 48} color={UI.yellow} />
			<Label text="THE TV BROADCASTS: AN EMMY AWARD" x={960} y={frame < stamp - 3 ? 600 : 200} frame={frame} at={frame < stamp - 3 ? emmy + 4 : stamp + 36} size={frame < stamp - 3 ? 64 : 48} />
			{frame > stamp ? (
				<svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
					<g transform={`translate(960 610) rotate(-3) scale(${st * 1.35})`}>
						<rect x={-230} y={-200} width={460} height={400} fill="#FBF7EC" stroke="#D8CFB8" strokeWidth={4} />
						{Array.from({length: 24}, (_, i) => (
							<circle key={i} cx={-230 + (i % 12) * (460 / 11)} cy={i < 12 ? -200 : 200} r={10} fill="#120A06" />
						))}
						<clipPath id="stampclip">
							<rect x={-200} y={-170} width={400} height={280} />
						</clipPath>
						<image href={staticFile('ep17/photos/earthrise.jpg')} x={-420} y={-470} width={900} height={900} clipPath="url(#stampclip)" preserveAspectRatio="xMidYMid slice" />
						<text y={160} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#2A2030">
							"IN THE BEGINNING GOD..."
						</text>
					</g>
				</svg>
			) : null}
			<Label text={'SOVIET NEWSPAPER: "AN OUTSTANDING ACHIEVEMENT"'} x={960} y={880} frame={frame} at={soviet + 6} size={44} color={UI.cyan} />
			<Finish />
			<Sound name="tick" at={emmy + 4} volume={0.3} />
			<Sound name="shutter" at={stamp + 4} volume={0.4} />
		</AbsoluteFill>
	);
};

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	plan: Plan,
	race: Race,
	rocket: Rocket,
	shaky: Shaky,
	suitup: Suitup,
	launch: Launch,
	orbit: Orbit,
	tli: Tli,
	wholeearth: WholeEarth,
	sick: Sick,
	coast: Coast,
	nosleep: NoSleep,
	behind: Behind,
	burn: Burn,
	farside: FarSide,
	firstlook: FirstLook,
	orbits: Orbits,
	earthrise: EarthriseShot,
	photo: PhotoShot,
	tired: Tired,
	christmas: Christmas,
	home: Home,
	santa: Santa,
	oops: Oops,
	dinner: Dinner,
	reentry: Reentry,
	splash: SplashShot,
	saved: Saved,
	legacy: Legacy,
	real: Real,
	outro: Outro,
};
