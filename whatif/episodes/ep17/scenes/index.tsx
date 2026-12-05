import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {Hero, type Arm, type HeroFace, type Look} from '../../../characters/Hero';
import {type Angle, Cam, cameraFor, cue, cutsFor, Finish, lerp, pop, shake, Sound, span, Svg, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Card, Choice, Credit, Dial, Dip, Earth2D, Helmet, Hud, Moon2D, MoonHorizon, Photo, rand, SpaceBg, Stars, SUIT} from '../../../flat/kit';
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

/** You, in the white suit with the bubble helmet. */
const You: React.FC<{x: number; y: number; size: number; face?: HeroFace; armL?: Arm; armR?: Arm; look?: [number, number]; sit?: boolean; squash?: number; flip?: boolean; hop?: number; tilt?: number; thinking?: boolean; fists?: boolean}> = (p) => (
	<g>
		<Hero who={SUIT} {...p} />
		<Helmet x={p.x} y={p.y - (p.hop ?? 0) * p.size * 0.28} size={p.size * (p.squash ?? 1)} sit={p.sit} />
	</g>
);

/** A crew member: same shape, suit on, gold visor down, so no real person is shown. */
const CREW: Look = {...SUIT, head: '#C9CED8', headLight: '#F2F4F8', headDark: '#9AA1AE', emblem: false};
const Crew: React.FC<{x: number; y: number; size: number; sit?: boolean; armL?: Arm; armR?: Arm}> = (p) => (
	<g>
		<Hero who={CREW} face="neutral" {...p} still />
		<Helmet x={p.x} y={p.y} size={p.size} sit={p.sit} visor />
	</g>
);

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
	const t = lerp(0.4, 0.47, span(frame, 0, cut + 20));
	const lost = frame > cut;
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(1300, 520, 1.6, {push: 0.05}), W(960, 540, 1.0), W(1400, 520, 2.0)]}
			world={<MapShot frame={frame} t={t} signal={1} lost={lost} labels={false} />}
			over={
				<>
					<Label text="CHRISTMAS EVE, 1968" x={960} y={200} frame={frame} at={6} until={cut - 4} size={48} />
					<Hud text="LOSS OF SIGNAL" x={960} y={200} frame={frame} at={cut} color={UI.red} blink align="center" size={56} />
					<Big text="NO CONTACT WITH EARTH" x={960} y={880} size={84} frame={frame} at={first} until={quote - 4} color={UI.red} />
					<Label text={'"WE\'LL SEE YOU ON THE OTHER SIDE"'} x={960} y={880} frame={frame} at={quote + 6} size={52} color={UI.cyan} />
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
	const squash = cue(l, "you're squashed");
	const thirty = cue(l, 'At thirty');
	const ten = cue(l, 'At ten');
	const part = frame < squash - 3 ? 0 : frame < thirty - 3 ? 1 : 2;
	const sh = part === 1 ? {x: Math.sin(frame * 3.3) * 10, y: Math.cos(frame * 2.9) * 10} : {x: 0, y: 0};
	return (
		<AbsoluteFill>
			{part === 0 ? (
				<AbsoluteFill style={{background: 'linear-gradient(180deg,#03030E 0%,#14123A 50%,#3A2A5A 100%)'}}>
					<SvgBox>
						<Stars frame={frame} seed={20} n={140} />
						<Fireball frame={frame} x={lerp(500, 1400, span(frame, 0, squash, (x) => x))} y={lerp(300, 620, span(frame, 0, squash, (x) => x))} s={1.1} />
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
					<Label text="6 TIMES YOUR WEIGHT" x={960} y={880} frame={frame} at={squash + 10} size={52} />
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
			<Sound name={"amb_storm" as never} at={0} volume={0.4} loop={Math.max(1, thirty)} />
			<Sound name="whoosh" at={thirty} volume={0.4} />
		</AbsoluteFill>
	);
};

const SplashShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const hit = cue(l, 'Splash') + 6;
	const flips = cue(l, 'flips upside');
	const bags = cue(l, 'three big balloons');
	const ship = cue(l, 'And a navy');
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
						<Label text="THE PACIFIC OCEAN" x={960} y={200} frame={frame} at={hit + 4} until={ship - 4} size={50} />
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

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	plan: Plan,
	rocket: Rocket,
	suitup: Suitup,
	launch: Launch,
	orbit: Orbit,
	tli: Tli,
	wholeearth: WholeEarth,
	sick: Sick,
	coast: Coast,
	behind: Behind,
	burn: Burn,
	farside: FarSide,
	orbits: Orbits,
	earthrise: EarthriseShot,
	photo: PhotoShot,
	christmas: Christmas,
	home: Home,
	oops: Oops,
	reentry: Reentry,
	splash: SplashShot,
	saved: Saved,
	real: Real,
	outro: Outro,
};
