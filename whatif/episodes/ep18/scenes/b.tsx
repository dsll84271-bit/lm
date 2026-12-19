import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, Finish, lerp, pop, Sound, span, Svg, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Choice, Dip, rand} from '../../../flat/kit';
import {Balloon, Basket, Clouds, Crowd, Duck, Fire, Hills, INK, Mill, Mini, OldParis, Palace, Paper, Rooster, Sheep, Sky, SvgBox, Windmill} from './art';
import {Crew4, L, Shot, Studio, W, You} from './common';

// Ep18 shots, part two: Versailles to the outro.

const GOLD = '#E3B341';

// ---------------------------------------------------------------- 18 versailles

const Versailles: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const palace = cue(l, 'The palace of Versailles');
	const king = cue(l, 'The King and Queen');
	const crowd = cue(l, 'And so is a huge crowd');
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#6FB4E8" bottom="#E4F3FB" />}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 420, 2.0, {push: 0.06}), W(960, 700, 1.3, {pan: [-100, 0]})]}
			cuts={[0, king - 3, crowd - 3]}
			world={
				<Svg>
					<Clouds frame={frame} seed={40} n={6} y1={260} />
					<Palace frame={frame} y={700} />
					<Crowd x={960} y={820} w={1900} rows={6} per={40} s={0.95} frame={frame} cheer={frame > crowd ? 0.6 : 0.1} seed={12} />
				</Svg>
			}
			over={
				<>
					<Label text="VERSAILLES · 19 SEPTEMBER 1783" x={960} y={210} frame={frame} at={palace} until={king - 3} size={52} color={UI.yellow} />
					<Label text="THE KING AND QUEEN ARE WATCHING" x={960} y={210} frame={frame} at={king + 4} until={crowd - 3} size={52} color={UI.yellow} />
					<Label text="AND A HUGE CROWD" x={960} y={210} frame={frame} at={crowd + 4} size={52} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 19 fire

const FireShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const swell = cue(l, 'The bag swells');
	const climb = cue(l, 'And you climb');
	const stare = cue(l, "that won't stop staring");
	if (frame < climb - 3) {
		const inf = span(frame, 0, climb - 10, (t) => 1 - (1 - t) * (1 - t));
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#6FB4E8" bottom="#E4F3FB" />}
				angles={[W(960, 600, 1.15, {push: 0.03}), W(960, 480, 1.0, {push: 0.03})]}
				cuts={[0, swell + 20]}
				world={
					<Svg>
						<Palace frame={frame} y={760} canopy={false} />
						<rect x={700} y={760} width={520} height={30} fill="#7A5232" stroke={INK} strokeWidth={5} />
						<rect x={740} y={160} width={20} height={600} fill="#7A5232" stroke={INK} strokeWidth={4} />
						<rect x={1160} y={160} width={20} height={600} fill="#7A5232" stroke={INK} strokeWidth={4} />
						<path d="M 750 170 L 960 150 L 1170 170" stroke="#6E5A3A" strokeWidth={6} fill="none" />
						<Balloon x={960} y={720} h={640} frame={frame} kind="blue" noBasket inflate={0.12 + inf * 0.88} sway={0.2} />
						<Fire x={960} y={790} s={1.3} frame={frame} smoke={0.5} />
						<Crowd x={960} y={900} w={1900} rows={4} per={36} s={1.0} frame={frame} seed={13} />
					</Svg>
				}
				over={<Label text="TALLER THAN A HOUSE" x={960} y={210} frame={frame} at={swell + 30} size={52} color={UI.yellow} />}
			/>
		);
	}
	const inside = span(frame, climb, climb + 30);
	return (
		<AbsoluteFill>
			<Sky top="#6FB4E8" bottom="#E4F3FB" />
			<SvgBox>
				<rect x={0} y={880} width={1920} height={200} fill="#D8CBB0" />
				<Crew4 x={960} y={lerp(1300, 1060, inside)} s={0.95} frame={frame} face={frame > stare ? 'scared' : 'determined'} look={frame > stare ? [0.9, 0] : [0, -0.4]} stare={frame > stare} armL={[60, 120]} armR={[30, 90]} you={false} />
				<g transform={`translate(${lerp(560, 675, inside)} ${lerp(1080, 1022, inside)})`}>
					<You x={0} y={0} size={680} face={frame > stare ? 'scared' : 'determined'} look={frame > stare ? [0.9, 0] : [0.4, -0.4]} armL={[140, 100]} armR={[60, 110]} />
				</g>
				<Basket x={960} y={1060} w={950} h={300} />
				{frame > stare ? (
					<g transform={`translate(1600 470) scale(${pop(frame, stare, 260)})`}>
						<circle cx={0} cy={0} r={54} fill="#fff" stroke={INK} strokeWidth={6} />
						<text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={INK}>
							...
						</text>
					</g>
				) : null}
			</SvgBox>
			<Finish />
			<Sound name="steps" at={climb} volume={0.3} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 20 liftoff

const Liftoff: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const rise = cue(l, 'And you rise');
	const faster = cue(l, 'Then faster');
	const crowd = cue(l, 'The crowd below');
	const y = lerp(880, 120, span(frame, rise, dur + 20, (t) => t * t * 0.6 + t * 0.4));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#6FB4E8" bottom="#E4F3FB" />}
			angles={[W(960, 600, 1.0, {push: 0.03}), W(960, 560, 1.0, {push: 0.04})]}
			cuts={[0, faster - 3]}
			world={
				<Svg>
					<Clouds frame={frame} seed={44} n={5} y1={260} />
					<Palace frame={frame} y={780} canopy />
					<Balloon x={960} y={y} h={460} frame={frame} kind="blue" basket={<Crew4 x={0} y={0} s={0.138} frame={frame} face="shocked" />} />
					{frame < rise + 4 ? [-1, 1].map((d) => <path key={d} d={`M ${960 + d * 60} ${y} L ${960 + d * 260} 940`} stroke="#6E5A3A" strokeWidth={5} />) : null}
					<Crowd x={960} y={900} w={1900} rows={5} per={38} s={1.0} frame={frame} cheer={frame > crowd ? 1 : 0.2} hatUp={span(frame, crowd, crowd + 25)} seed={14} />
				</Svg>
			}
			over={<Label text="LIFT-OFF!" x={960} y={210} frame={frame} at={rise + 4} size={60} color={UI.yellow} />}
		/>
	);
};

// ---------------------------------------------------------------- 21 up

const TopDown: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<rect x={-2000} y={-2000} width={5920} height={5080} fill="#7FAF5E" />
		{Array.from({length: 40}, (_, i) => (
			<rect key={i} x={-1800 + (i % 8) * 700} y={-1600 + Math.floor(i / 8) * 900} width={640} height={820} fill={['#8DBA6A', '#79A858', '#A6C47A', '#6E9A4E'][i % 4]} />
		))}
		{/* gardens */}
		<rect x={360} y={560} width={1200} height={900} fill="#9CCB78" stroke="#5A8A3E" strokeWidth={8} />
		{Array.from({length: 8}, (_, i) => (
			<rect key={i} x={420 + (i % 4) * 280} y={620 + Math.floor(i / 4) * 300} width={240} height={240} rx={30} fill="#6FA64E" stroke="#4E7E32" strokeWidth={6} />
		))}
		<rect x={900} y={560} width={120} height={1600} fill="#6FB4E0" stroke="#3E7EAA" strokeWidth={6} />
		<rect x={500} y={1300} width={920} height={100} fill="#6FB4E0" stroke="#3E7EAA" strokeWidth={6} />
		{/* the palace, from above */}
		<path d="M 460 300 L 1460 300 L 1460 420 L 1300 420 L 1300 560 L 620 560 L 620 420 L 460 420 Z" fill="#F1E6CF" stroke={INK} strokeWidth={8} />
		<path d="M 480 320 L 1440 320 L 1440 400 L 480 400 Z" fill="#4E5E7E" />
		<rect x={640} y={420} width={640} height={120} fill="#4E5E7E" />
		<rect x={760} y={120} width={400} height={180} fill="#D8CBB0" stroke={INK} strokeWidth={6} />
		{/* the crowd as dots */}
		{Array.from({length: 260}, (_, i) => (
			<circle key={i} cx={640 + rand(i) * 640} cy={-60 + rand(i + 300) * 170} r={7} fill={['#B0303A', '#2E5A9E', '#3E7A4A', '#F4E6D6'][i % 4]} />
		))}
		<path d="M 960 -400 L 960 120" stroke="#C4B696" strokeWidth={60} />
		{frame < 0 ? null : null}
	</g>
);

const Up: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const shrink = cue(l, 'The palace shrinks');
	const dots = cue(l, 'The crowd turns');
	const five = cue(l, "You're about five hundred");
	const feet = cue(l, "That's more than");
	const z = lerp(1.7, 0.32, span(frame, 0, dur, (t) => 1 - (1 - t) * (1 - t)));
	return (
		<AbsoluteFill style={{background: '#7FAF5E', overflow: 'hidden'}}>
			<SvgBox>
				<g transform={`translate(960 540) rotate(${frame * 0.05}) scale(${z}) translate(-960 -300)`}>
					<TopDown frame={frame} />
				</g>
				<rect x={0} y={0} width={1920} height={1080} fill="#BFE0F5" opacity={span(frame, 0, dur) * 0.25} />
				{/* the basket rim and your hands */}
				{Array.from({length: 5}, (_, i) => {
					const t = ((frame * 0.006 + i / 5) % 1);
					return <ellipse key={i} cx={200 + i * 380} cy={1000 - t * 1000} rx={260 * (0.6 + t)} ry={110 * (0.6 + t)} fill="#fff" opacity={0.45 * Math.sin(t * Math.PI)} />;
				})}
				<path d="M -40 960 L -40 700 Q 160 690 420 960 Z" fill="#C9954E" stroke={INK} strokeWidth={10} />
				<path d="M 1960 960 L 1960 700 Q 1760 690 1500 960 Z" fill="#C9954E" stroke={INK} strokeWidth={10} />
				<path d="M 0 760 Q 150 760 300 900" stroke="#8E6430" strokeWidth={8} fill="none" />
				<path d="M 1920 760 Q 1770 760 1620 900" stroke="#8E6430" strokeWidth={8} fill="none" />
			</SvgBox>
			<Label text="THE PALACE IS A TOY" x={960} y={210} frame={frame} at={shrink + 6} until={dots - 3} size={52} />
			<Label text="PEOPLE ARE DOTS" x={960} y={210} frame={frame} at={dots + 4} until={five - 3} size={52} />
			<Count from={0} to={500} x={960} y={220} size={100} frame={frame} at={five - 10} dur={40} suffix=" M UP" color={UI.yellow} />
			<Label text="MORE THAN 1,600 FT" x={960} y={860} frame={frame} at={feet + 4} size={52} />
			<Finish />
			<Sound name="whoosh" at={0} volume={0.25} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 22 breathe

const Breathe: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const take = cue(l, 'You take a breath');
	const fine = cue(l, "And, you're fine");
	const sheep = cue(l, 'The sheep is fine');
	const duck = cue(l, 'The duck is fine');
	const air = cue(l, 'Up here');
	const holding = frame > take + 6 && frame < fine;
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#4E98DA" bottom="#CFE8F8" />}
			angles={[W(720, 560, 1.7, {push: 0.05}), W(960, 600, 1.15, {push: 0.03}), W(1150, 560, 1.6, {push: 0.03}), W(960, 560, 1.0, {push: 0.02})]}
			cuts={[0, fine - 3, sheep - 3, air - 3]}
			world={
				<Svg>
					<Clouds frame={frame} seed={50} n={6} y0={500} y1={900} speed={0.6} />
					{[-1, -0.4, 0.4, 1].map((f, i) => (
						<path key={i} d={`M ${960 + f * 200} -40 L ${960 + f * 470} 760`} stroke="#6E5A3A" strokeWidth={8} />
					))}
					<Crew4 x={960} y={1110} s={1.0} frame={frame} face={holding ? 'determined' : frame > fine ? 'happy' : 'scared'} look={frame > sheep ? [0.8, 0.1] : [0, 0]} armL={[25, 95]} armR={[25, 95]} stare={frame > duck} quack={frame > duck && frame < duck + 24 ? 1 : 0} sheepLook={frame > take && frame < fine ? -1 : 0} />
					{holding ? (
						<g>
							<circle cx={612} cy={512} r={30} fill="#FF9AA8" opacity={0.8} />
							<circle cx={708} cy={512} r={30} fill="#FF9AA8" opacity={0.8} />
						</g>
					) : null}
					{frame > fine && frame < fine + 40 ? (
						<g opacity={1 - span(frame, fine, fine + 40)}>
							<circle cx={lerp(780, 900, span(frame, fine, fine + 40))} cy={500} r={lerp(20, 70, span(frame, fine, fine + 40))} fill="#fff" />
						</g>
					) : null}
					<Basket x={960} y={1110} w={1000} h={320} />
				</Svg>
			}
			over={
				<>
					<Label text="HOLD... YOUR... BREATH" x={960} y={210} frame={frame} at={take + 6} until={fine - 3} size={52} />
					<Label text="✔ YOU" x={500} y={210} frame={frame} at={fine + 6} until={air - 3} size={50} color={UI.green} />
					<Label text="✔ SHEEP" x={960} y={210} frame={frame} at={sheep + 4} until={air - 3} size={50} color={UI.green} />
					<Label text="✔ DUCK" x={1420} y={210} frame={frame} at={duck + 4} until={air - 3} size={50} color={UI.green} />
					<Big text="IT'S JUST AIR" x={960} y={240} size={110} frame={frame} at={air + 10} color={UI.green} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 23 drift

const Drift: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const calm = cue(l, "And it's strangely calm");
	const wind = cue(l, "There's no wind");
	const creak = cue(l, 'Just the creak');
	const duck = cue(l, 'and a duck');
	const px = frame * 2.2;
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#5FA6E0" bottom="#E0F0FA" />}
			angles={[W(960, 540, 1.0, {push: 0.03}), W(960, 660, 2.4, {push: 0.04}), W(960, 540, 1.05)]}
			cuts={[0, wind - 3, creak + 10]}
			world={
				<Svg>
					<Clouds frame={frame} seed={60} n={7} speed={-1.2} y1={420} />
					<g transform={`translate(${-(px % 1920)} 0)`}>
						{[0, 1920].map((ox) => (
							<g key={ox} transform={`translate(${ox} 0)`}>
								<path d="M 0 760 Q 480 700 960 750 T 1920 740 L 1920 1080 L 0 1080 Z" fill="#8DBA6A" />
								{Array.from({length: 6}, (_, i) => (
									<rect key={i} x={i * 320} y={790 + (i % 2) * 40} width={300} height={60} fill={['#C9B46A', '#A6C47A', '#6E9A4E'][i % 3]} opacity={0.8} />
								))}
								<path d="M 0 960 Q 400 900 800 980 T 1600 940 T 1920 960" stroke="#6FB4E0" strokeWidth={34} fill="none" />
								{Array.from({length: 8}, (_, i) => (
									<circle key={i} cx={120 + i * 230} cy={880 + (i % 3) * 20} r={30} fill="#3F7A3A" stroke={INK} strokeWidth={4} />
								))}
							</g>
						))}
					</g>
					<Balloon x={960} y={735 + Math.sin(frame * 0.03) * 10} h={420} frame={frame} kind="blue" sway={0.3} basket={<Crew4 x={0} y={0} s={0.126} frame={frame} face="happy" look={[0, 0.5]} quack={frame > duck ? 1 : 0} />} />
					{/* a limp ribbon: no wind */}
					<path d={`M ${960 + 63} ${735 - 42 + Math.sin(frame * 0.03) * 10} l 4 46`} stroke={UI.red} strokeWidth={6} />
				</Svg>
			}
			over={
				<>
					<Count from={0} to={8} x={300} y={210} size={70} frame={frame} at={0} dur={Math.max(30, calm)} suffix=" MIN" color={UI.yellow} />
					<Label text="ABOUT 2 MILES" x={1600} y={210} frame={frame} at={20} size={50} />
					<Label text="NO WIND: YOU MOVE WITH IT" x={960} y={870} frame={frame} at={wind + 10} until={creak + 10} size={50} color={UI.cyan} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 24 land

const Land: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const sink = cue(l, 'You sink');
	const land = cue(l, 'And you land');
	const y = lerp(520, 900, span(frame, sink - 10, land + 10, (t) => 1 - (1 - t) * (1 - t)));
	const bump = frame > land + 10 ? Math.abs(Math.sin((frame - land - 10) * 0.4)) * 16 * Math.exp(-(frame - land - 10) * 0.08) : 0;
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#7AB8E6" bottom="#E8F4FB" />}
			angles={[W(960, 540, 1.0, {push: 0.03})]}
			world={
				<Svg>
					<Clouds frame={frame} seed={70} n={5} y1={300} />
					<Hills y={860} seed={21} trees={8} />
					<Balloon x={960} y={y - bump} h={420} frame={frame} kind="blue" inflate={lerp(1, 0.86, span(frame, 0, dur))} cool={span(frame, 0, sink + 20)} sway={0.4} basket={<Crew4 x={0} y={0} s={0.126} frame={frame} face={frame > land + 10 ? 'happy' : 'shocked'} />} />
				</Svg>
			}
			over={<Label text="THE AIR COOLS..." x={960} y={210} frame={frame} at={6} until={land} size={52} color={UI.cyan} />}
		/>
	);
};

// ---------------------------------------------------------------- 25 survived

const Survived: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const answer = cue(l, 'And that answers');
	const king = cue(l, 'So the King');
	return (
		<AbsoluteFill>
			<Sky top="#7AB8E6" bottom="#E8F4FB" />
			<SvgBox>
				<Clouds frame={frame} seed={72} n={5} y1={300} />
				<Hills y={760} seed={22} trees={6} />
				<g transform="translate(1600 900)">
					<path d="M -240 0 Q -260 -160 -180 -220 Q 0 -300 220 -200 Q 300 -120 260 0 Z" fill="#3E86D6" stroke={INK} strokeWidth={6} />
					<path d="M -200 -100 Q 0 -150 230 -90" stroke={GOLD} strokeWidth={12} fill="none" />
					<Basket x={-360} y={20} w={200} h={110} />
				</g>
				<Sheep x={330} y={940} s={1.25} frame={frame} />
				<You x={640} y={960} size={440} face="happy" armL={[150, 170]} armR={[150, 170]} hop={Math.abs(Math.sin(frame * 0.25)) * 0.1} />
				<Duck x={850} y={950} s={1.2} frame={frame} />
				<Rooster x={1040} y={950} s={1.15} frame={frame} />
				<g transform={`translate(960 430) scale(${pop(frame, answer, 240)})`}>
					<circle r={130} fill={UI.green} stroke={INK} strokeWidth={10} />
					<path d="M -60 0 L -15 50 L 70 -50" stroke="#fff" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
				</g>
			</SvgBox>
			<Big text="ALL ALIVE" x={960} y={210} size={100} frame={frame} at={8} until={king} color={UI.green} />
			<Big text="NEXT: PEOPLE" x={960} y={210} size={100} frame={frame} at={king + 2} />
			<Finish />
			<Sound name="chime" at={answer} volume={0.4} />
			<Sound name="applause" at={8} volume={0.2} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 26 tether

const Tether: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const boss = cue(l, "And it's your boss");
	const tied = cue(l, "But it's tied down");
	const next = cue(l, 'The next man');
	const up = span(frame, tied - 10, next + 40);
	const by = lerp(900, 560, up);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#B5C9DA" bottom="#F0EEE8" />}
			angles={[W(960, 540, 1.0, {push: 0.03}), W(960, 560, 1.0, {push: 0.05})]}
			cuts={[0, tied - 3]}
			world={
				<Svg>
					<Clouds frame={frame} seed={80} n={5} y1={300} />
					<rect x={0} y={920} width={1920} height={160} fill="#B7A47E" />
					<rect x={940} y={900} width={40} height={40} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
					<path d={`M 960 920 L 960 ${by}`} stroke="#7A5A30" strokeWidth={6} />
					<Balloon x={960} y={by} h={300} frame={frame} kind="blue" sway={0.4} />
					{frame > tied ? (
						<g opacity={span(frame, tied, tied + 15)}>
							<path d={`M 1110 920 L 1110 ${by}`} stroke="#fff" strokeWidth={4} strokeDasharray="12 10" />
							<path d={`M 1090 ${by} L 1130 ${by} M 1090 920 L 1130 920`} stroke="#fff" strokeWidth={4} />
							<text x={1140} y={(920 + by) / 2} fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">
								{Math.round(lerp(0, 25, up))} M
							</text>
						</g>
					) : null}
					<You x={420} y={980} size={380} face="shocked" look={[0.8, -0.6]} armL={[150, 170]} />
					<Crowd x={1600} y={960} w={560} rows={2} per={8} s={1.0} frame={frame} seed={20} />
				</Svg>
			}
			over={
				<>
					<Label text="OCTOBER 1783 · FIRST HUMAN TO LIFT OFF" x={960} y={210} frame={frame} at={8} until={tied - 3} size={48} color={UI.yellow} />
					<Label text="TIED DOWN ON A ROPE" x={960} y={210} frame={frame} at={tied + 4} size={52} />
					{frame > boss && frame < tied ? <Label text="YOUR BOSS!" x={420} y={460} frame={frame} at={boss + 4} until={tied} size={48} /> : null}
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 27 honour

const Honour: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const teacher = cue(l, 'But a young science teacher');
	const duchess = cue(l, 'With help from a duchess');
	const wins = cue(l, 'he wins');
	const strike = span(frame, teacher + 10, teacher + 30);
	return (
		<AbsoluteFill style={{background: '#3A2A50'}}>
			<SvgBox>
				<Paper x={960} y={560} w={1200} h={640} rot={-1} seal>
					<text x={0} y={-200} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fontWeight={700} fill="#2A1E3A">
						FIRST TO FLY FREE:
					</text>
					<text x={0} y={-80} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={66} fill="#2A1E3A">
						Two criminals
					</text>
					<path d={`M -260 -100 L ${-260 + 520 * strike} -100`} stroke={UI.red} strokeWidth={14} strokeLinecap="round" />
					{frame > wins ? (
						<text x={0} y={60} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={66} fill="#1E5A2E" opacity={span(frame, wins, wins + 12)}>
							A science teacher
						</text>
					) : null}
				</Paper>
			</SvgBox>
			<Label text="AN HONOUR THIS BIG FOR CRIMINALS?" x={960} y={205} frame={frame} at={teacher + 6} until={duchess - 3} size={50} color={UI.yellow} />
			<Label text="HELP FROM A DUCHESS AT THE PALACE" x={960} y={205} frame={frame} at={duchess + 4} size={50} color={UI.yellow} />
			<Finish />
			<Sound name="swish" at={teacher + 10} volume={0.3} />
			<Sound name="chime" at={wins} volume={0.35} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 28 paris

const ParisShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const fly = cue(l, 'two men fly free');
	const first = cue(l, 'The first confirmed');
	const fire = cue(l, 'This time the fire');
	const bx = lerp(500, 1400, span(frame, 0, dur, (t) => t));
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#9FB7D0" bottom="#F2E6D8" />}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 540, 1.0, {push: 0.02}), W(bx, 560, 1.9, {push: 0.03})]}
			cuts={[0, first - 3, fire - 3]}
			world={
				<Svg>
					<Clouds frame={frame} seed={90} n={6} y1={360} speed={0.3} />
					<OldParis frame={frame} y={840} />
					<Balloon x={bx} y={690 + Math.sin(frame * 0.03) * 10} h={400} frame={frame} kind="royal" burner sway={0.3} />
				</Svg>
			}
			over={
				<>
					<Label text="21 NOVEMBER 1783 · OVER PARIS" x={960} y={210} frame={frame} at={fly} until={first - 3} size={52} color={UI.yellow} />
					<Label text="25 MINUTES · ABOUT 900 M UP" x={960} y={870} frame={frame} at={fly + 50} until={first - 3} size={50} />
					<Big text="FIRST HUMAN FLIGHT" x={960} y={230} size={100} frame={frame} at={first + 4} until={fire - 3} />
					<Label text="THE FIRE FLIES WITH THEM" x={960} y={210} frame={frame} at={fire + 4} size={52} color={UI.orange} />
					<Label text="FUEL TO FLY 4–5× FARTHER" x={960} y={870} frame={frame} at={fire + 70} size={50} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 29 embers

const Embers: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const burn = cue(l, 'Embers from the fire');
	const sponge = cue(l, 'They put them out');
	const coat = cue(l, 'And one of them');
	const holes = span(frame, burn, sponge + 10) * (1 - 0.6 * span(frame, sponge + 10, coat));
	const dab = frame > sponge && frame < coat;
	const throwT = span(frame, coat + 10, coat + 40);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#9FB7D0" bottom="#F2E6D8" />}
			angles={[W(960, 560, 1.0, {push: 0.03}), W(900, 580, 1.15, {push: 0.03}), W(1000, 600, 1.15, {push: 0.03})]}
			cuts={[0, sponge - 3, coat - 3]}
			shakeAt={coat + 40}
			world={
				<Svg>
					<Balloon x={960} y={790} h={1400} frame={frame} kind="royal" burner holes={holes} sway={0.15} noBasket />
					{dab ? (
						<g transform={`translate(${760 + Math.sin(frame * 0.5) * 30} ${560 + Math.abs(Math.sin(frame * 0.5)) * 30}) rotate(-30)`}>
							<rect x={-10} y={0} width={20} height={600} fill="#8E6430" stroke={INK} strokeWidth={4} />
							<rect x={-50} y={-70} width={100} height={80} rx={20} fill="#E8D25A" stroke={INK} strokeWidth={6} />
							{Array.from({length: 6}, (_, i) => (
								<circle key={i} cx={-30 + (i % 3) * 30} cy={-50 + Math.floor(i / 3) * 30} r={6} fill="#C9B03A" />
							))}
							<path d={`M -40 20 l 0 ${20 + Math.sin(frame) * 8}`} stroke="#7FB8F0" strokeWidth={6} strokeLinecap="round" />
						</g>
					) : null}
					{frame > coat + 6 ? (
						<g transform={`translate(${lerp(1700, 1080, throwT)} ${lerp(1000, 640, throwT)}) rotate(${lerp(-60, 0, throwT)})`}>
							<path d="M -110 -90 L 110 -90 L 150 80 L 60 90 L 50 -10 L -50 -10 L -60 90 L -150 80 Z" fill="#2E3E6A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
							<path d="M -30 -90 L 0 -20 L 30 -90" stroke={GOLD} strokeWidth={6} fill="none" />
							{[0, 1, 2].map((i) => (
								<circle key={i} cx={-20} cy={-50 + i * 30} r={6} fill={GOLD} />
							))}
						</g>
					) : null}
				</Svg>
			}
			over={
				<>
					<Label text="EMBERS BURN HOLES" x={960} y={210} frame={frame} at={burn + 10} until={sponge - 3} size={54} color={UI.red} />
					<Label text="WET SPONGES!" x={960} y={210} frame={frame} at={sponge + 4} until={coat - 3} size={54} color={UI.cyan} />
					<Label text="OFF COMES A COAT" x={960} y={210} frame={frame} at={coat + 10} size={54} color={UI.yellow} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 30 windmills

const Windmills: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const can = cue(l, 'Humans can fly');
	const y = lerp(500, 820, span(frame, 0, can + 6, (t) => 1 - (1 - t) * (1 - t)));
	return (
		<AbsoluteFill>
			<Sky top="#B5A8C8" bottom="#F6D8B8" />
			<SvgBox>
				<Clouds frame={frame} seed={95} n={5} y1={300} />
				<path d="M 0 860 Q 500 720 960 760 Q 1400 800 1920 740 L 1920 1080 L 0 1080 Z" fill="#9AAE6A" />
				<Windmill x={360} y={830} s={1.3} frame={frame} />
				<Windmill x={1560} y={800} s={1.15} frame={frame} />
				<Windmill x={1180} y={760} s={0.7} frame={frame} />
				<Balloon x={900} y={y} h={460} frame={frame} kind="royal" burner sway={0.3} />
			</SvgBox>
			<Big text="HUMANS CAN FLY" x={960} y={220} size={120} frame={frame} at={can} color={UI.yellow} />
			<Finish />
			<Sound name="applause" at={can} volume={0.3} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 31 hydrogen

const Sandbag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -40 -50 Q -50 30 -30 40 L 30 40 Q 50 30 40 -50 Q 0 -70 -40 -50 Z" fill="#C9B07A" stroke={INK} strokeWidth={5} />
		<path d="M -30 -50 Q 0 -30 30 -50" stroke="#7A6A42" strokeWidth={5} fill="none" />
	</g>
);

const Hydrogen: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const crowd = cue(l, 'A reported four hundred');
	const pay = cue(l, 'Hundreds even pay');
	const before = cue(l, 'And before take off');
	const asks = cue(l, 'He asks one of');
	const flies = cue(l, 'Then he flies');
	const sand = cue(l, 'using bags of sand');
	const sunset = cue(l, 'and lands at sunset');
	if (frame < flies - 3) {
		const greenUp = span(frame, asks + 30, flies, (t) => t);
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#8FB9D9" bottom="#E6EEF3" />}
				angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 760, 1.4, {pan: [200, 0]}), W(960, 500, 1.2, {push: 0.03}), W(1240, lerp(560, 320, greenUp), 1.6, {push: 0.02})]}
				cuts={[0, pay - 3, before - 3, asks + 20]}
				world={
					<Svg>
						<Clouds frame={frame} seed={100} n={6} y1={300} />
						<rect x={0} y={760} width={1920} height={320} fill="#B9C79E" />
						<Balloon x={960} y={720} h={420} frame={frame} kind="hydrogen" sway={0.3} />
						<rect x={620} y={740} width={680} height={14} fill="#7A5232" />
						{Array.from({length: 12}, (_, i) => (
							<rect key={i} x={620 + i * 60} y={720} width={8} height={40} fill="#7A5232" />
						))}
						<Crowd x={960} y={880} w={1900} rows={6} per={46} s={0.9} frame={frame} cheer={0.3} seed={30} />
						{/* the small green test balloon */}
						{frame > asks ? (
							<g transform={`translate(${1240 + Math.sin(frame * 0.05) * 20} ${lerp(700, 120, greenUp)})`}>
								<ellipse cx={0} cy={0} rx={34} ry={40} fill="#3EC26A" stroke={INK} strokeWidth={5} />
								<path d="M 0 40 Q 6 70 -4 100" stroke={INK} strokeWidth={3} fill="none" />
							</g>
						) : null}
					</Svg>
				}
				over={
					<>
						<Label text="1 DECEMBER 1783 · THE HYDROGEN BALLOON" x={960} y={210} frame={frame} at={6} until={crowd - 3} size={48} color={UI.cyan} />
						<Count from={0} to={400000} x={1420} y={300} size={90} frame={frame} at={crowd} dur={40} suffix=" PEOPLE" color={UI.yellow} />
						<Label text="FRONT ROW: ONE CROWN EACH" x={960} y={870} frame={frame} at={pay + 6} until={before} size={50} />
						<Label text="THE RIVAL LAUNCHES A GREEN TEST BALLOON" x={960} y={870} frame={frame} at={asks + 10} size={46} color={UI.green} />
					</>
				}
			/>
		);
	}
	const t = span(frame, flies, dur, (x) => x);
	const dusk = span(frame, sunset - 30, sunset + 30);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: `linear-gradient(180deg, ${dusk > 0.5 ? '#3A3A7A' : '#7FB0DA'} 0%, ${dusk > 0.5 ? '#F28A4A' : '#E6EEF3'} 100%)`}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, #3A3A7A 0%, #F28A4A 100%)', opacity: dusk}} />
			<SvgBox>
				<Clouds frame={frame} seed={101} n={6} y1={360} speed={-1} opacity={0.8 - dusk * 0.4} />
				{dusk > 0 ? <circle cx={1600} cy={lerp(700, 860, dusk)} r={90} fill="#FFB25A" opacity={dusk} /> : null}
				<g transform={`translate(${-((frame * 2) % 1920)} 0)`}>
					{[0, 1920].map((ox) => (
						<g key={ox} transform={`translate(${ox} 0)`}>
							<Hills y={860} seed={33} tint={dusk > 0.5 ? 1 : 0} trees={9} />
						</g>
					))}
				</g>
				<g transform={`translate(${lerp(560, 1300, t)} ${frame > sand && frame < sunset ? 640 + Math.sin((frame - sand) * 0.05) * 60 : lerp(640, 820, span(frame, sunset - 10, sunset + 40))})`}>
					<Balloon x={0} y={0} h={320} frame={frame} kind="hydrogen" sway={0.3} />
					{frame > sand && frame < sunset
						? [0, 1, 2].map((i) => {
								const drop = ((frame - sand + i * 20) % 60) / 60;
								return <rect key={i} x={-30 + i * 30} y={10 + drop * 300} width={6} height={10} fill="#C9B07A" opacity={1 - drop} />;
							})
						: null}
				</g>
				{frame > sand && frame < sunset ? <Sandbag x={lerp(560, 1300, t) - 70} y={640 + Math.sin((frame - sand) * 0.05) * 60 - 20} s={0.45} /> : null}
			</SvgBox>
			<Label text="OVER 2 HOURS · ABOUT 22 MILES" x={960} y={210} frame={frame} at={flies + 6} until={sand - 3} size={52} color={UI.yellow} />
			<Label text="SAND TO GO UP · A VALVE TO GO DOWN" x={960} y={210} frame={frame} at={sand + 4} until={sunset - 3} size={50} color={UI.cyan} />
			<Label text="DOWN AT SUNSET" x={960} y={210} frame={frame} at={sunset + 6} size={52} color={UI.orange} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 32 mania

const MiniBalloon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -6 30 C -40 20 -40 -40 0 -40 C 40 -40 40 20 6 30 Z" fill="#3E86D6" stroke={INK} strokeWidth={3} />
		<path d="M -30 -10 Q 0 0 30 -10" stroke={GOLD} strokeWidth={4} fill="none" />
		<rect x={-6} y={34} width={12} height={8} fill="#C9954E" />
	</g>
);

const Mania: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const appear = cue(l, 'Balloons appear');
	const king = cue(l, 'And the King makes');
	if (frame < king - 3) {
		const items = [
			{at: Math.min(appear, 10), x: 420, label: 'FANS'},
			{at: Math.min(appear, 10) + 14, x: 800, label: 'FURNITURE'},
			{at: Math.min(appear, 10) + 28, x: 1180, label: 'HANDKERCHIEFS'},
			{at: Math.min(appear, 10) + 42, x: 1540, label: 'UMBRELLAS'},
		];
		return (
			<AbsoluteFill style={{background: '#4A2E2A'}}>
				<SvgBox>
					<rect x={160} y={180} width={1600} height={720} fill="#F4E6CC" stroke="#2A1810" strokeWidth={20} />
					<rect x={160} y={180} width={1600} height={720} fill="#BFE0F5" opacity={0.25} />
					<rect x={160} y={760} width={1600} height={30} fill="#8E6430" />
					{items.map((it, i) => {
						const p = pop(frame, it.at, 230);
						return (
							<g key={i} transform={`translate(${it.x} 600) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
								{i === 0 ? (
									<g>
										{Array.from({length: 9}, (_, k) => (
											<path key={k} d="M 0 100 L 0 -100" stroke={INK} strokeWidth={4} transform={`rotate(${-60 + k * 15} 0 100)`} />
										))}
										<path d="M -173 0 A 200 200 0 0 1 173 0 L 0 100 Z" fill="#F2B8C6" stroke={INK} strokeWidth={5} opacity={0.95} />
										<MiniBalloon x={0} y={-30} s={1.2} />
									</g>
								) : i === 1 ? (
									<g>
										<rect x={-80} y={-160} width={160} height={180} rx={20} fill="#B0303A" stroke={INK} strokeWidth={6} />
										<MiniBalloon x={0} y={-80} s={1.3} />
										<rect x={-100} y={20} width={200} height={40} fill="#8E6430" stroke={INK} strokeWidth={6} />
										<path d="M -80 60 L -80 150 M 80 60 L 80 150" stroke="#6A4428" strokeWidth={14} />
									</g>
								) : i === 2 ? (
									<g>
										<rect x={-110} y={-110} width={220} height={220} fill="#FAFAF5" stroke={INK} strokeWidth={5} transform="rotate(8)" />
										<rect x={-90} y={-90} width={180} height={180} fill="none" stroke="#3E86D6" strokeWidth={5} strokeDasharray="10 8" transform="rotate(8)" />
										<MiniBalloon x={0} y={0} s={1.5} />
									</g>
								) : (
									<g>
										<path d="M -160 -20 Q -160 -150 0 -160 Q 160 -150 160 -20 Q 120 -44 80 -20 Q 40 -44 0 -20 Q -40 -44 -80 -20 Q -120 -44 -160 -20 Z" fill="#2E5A9E" stroke={INK} strokeWidth={6} />
										<MiniBalloon x={0} y={-90} s={1.1} />
										<path d="M 0 -20 L 0 130 Q 0 160 -30 150" stroke="#6A4428" strokeWidth={10} fill="none" />
									</g>
								)}
								<text y={210} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={INK}>
									{it.label}
								</text>
							</g>
						);
					})}
				</SvgBox>
				<Label text="BALLOON CRAZY" x={960} y={215} frame={frame} at={4} size={60} color={UI.yellow} />
				<Finish />
				{items.map((it, i) => (
					<Sound key={i} name="pop" at={it.at} volume={0.25} />
				))}
			</AbsoluteFill>
		);
	}
	return (
		<AbsoluteFill>
			<Sky top="#7CC0EE" bottom="#E4F3FB" />
			<SvgBox>
				<Mill frame={frame} />
				<g transform={`translate(1010 340) scale(${pop(frame, king, 220)})`}>
					<path d="M -110 -120 L 110 -120 L 110 20 Q 110 120 0 160 Q -110 120 -110 20 Z" fill="#2E5A9E" stroke={INK} strokeWidth={8} />
					<path d="M -110 -20 L 110 -20" stroke={GOLD} strokeWidth={14} />
					<MiniBalloon x={0} y={50} s={1.4} />
					<path d="M -60 -180 L -40 -130 L 0 -180 L 40 -130 L 60 -180 L 60 -120 L -60 -120 Z" fill={GOLD} stroke={INK} strokeWidth={5} />
				</g>
			</SvgBox>
			<Label text="THE FAMILY BECOMES NOBLE" x={960} y={880} frame={frame} at={king + 10} size={54} color={UI.yellow} />
			<Finish />
			<Sound name="chime" at={king} volume={0.35} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 33 danger

const Rozier: React.FC<{x: number; y: number; h: number; frame: number}> = ({x, y, h, frame}) => (
	<g transform={`translate(${x} ${y}) rotate(${Math.sin(frame * 0.04) * 1.5})`}>
		<circle cx={0} cy={-h * 0.72} r={h * 0.28} fill="#D9C27A" stroke={INK} strokeWidth={h * 0.012} />
		<path d={`M ${-h * 0.24} ${-h * 0.58} L ${h * 0.24} ${-h * 0.58} L ${h * 0.08} ${-h * 0.18} L ${-h * 0.08} ${-h * 0.18} Z`} fill="#3E86D6" stroke={INK} strokeWidth={h * 0.012} />
		<path d={`M ${-h * 0.2} ${-h * 0.5} L ${h * 0.2} ${-h * 0.5}`} stroke={GOLD} strokeWidth={h * 0.02} />
		<path d={`M ${-h * 0.06} ${-h * 0.18} L ${-h * 0.08} ${-h * 0.06} M ${h * 0.06} ${-h * 0.18} L ${h * 0.08} ${-h * 0.06}`} stroke="#6E5A3A" strokeWidth={h * 0.008} />
		<Basket x={0} y={0} w={h * 0.2} h={h * 0.07} />
	</g>
);

const Danger: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const later = cue(l, 'Two years later');
	const fire = cue(l, 'It catches fire');
	const risky = cue(l, 'Those first flights');
	if (frame < fire - 3) {
		const t = span(frame, later, fire, (x) => x);
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#9AAAC0" bottom="#E8EAEE" />}
				angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 480, 1.2, {pan: [80, 0]})]}
				cuts={[0, later + 30]}
				world={
					<Svg>
						<Clouds frame={frame} seed={110} n={6} y1={340} opacity={0.8} />
						<rect x={0} y={760} width={1920} height={320} fill="#4E7FA8" />
						{Array.from({length: 16}, (_, i) => (
							<path key={i} d={`M ${(i * 140 + frame * 1.5) % 2000 - 60} ${800 + (i % 4) * 60} q 30 -10 60 0`} stroke="#8CB4D4" strokeWidth={5} fill="none" strokeLinecap="round" />
						))}
						{/* France, left */}
						<path d="M 0 700 Q 160 690 300 740 L 320 780 L 0 800 Z" fill="#9AAE6A" stroke={INK} strokeWidth={5} />
						{/* England's white cliffs, right */}
						<path d="M 1920 640 L 1560 650 Q 1520 700 1540 790 L 1920 790 Z" fill="#F2F0E8" stroke={INK} strokeWidth={6} />
						<path d="M 1560 650 Q 1740 620 1920 630 L 1920 645 L 1560 660 Z" fill="#8DBA6A" stroke={INK} strokeWidth={4} />
						<Rozier x={lerp(380, 820, t)} y={lerp(560, 480, t)} h={360} frame={frame} />
						<text x={160} y={850} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">
							FRANCE
						</text>
						<text x={1740} y={850} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">
							ENGLAND
						</text>
					</Svg>
				}
				over={
					<>
						<Label text="FLYING IS STILL DANGEROUS" x={960} y={210} frame={frame} at={6} until={later} size={52} color={UI.yellow} />
						<Label text="1785 · HOT AIR + HYDROGEN" x={960} y={210} frame={frame} at={later + 20} size={52} color={UI.orange} />
					</>
				}
			/>
		);
	}
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#2A2A40 0%,#5A5A70 100%)'}}>
			<SvgBox>
				<rect x={0} y={760} width={1920} height={320} fill="#2E4A68" />
				<g opacity={1 - span(frame, fire + 40, fire + 90)}>
					<circle cx={820} cy={300} r={lerp(10, 90, span(frame, fire, fire + 20))} fill="#FF8A2A" opacity={0.8} />
					<circle cx={820} cy={300} r={lerp(6, 50, span(frame, fire, fire + 20))} fill="#FFD27A" />
				</g>
				<g opacity={span(frame, fire + 30, fire + 80)}>
					<circle cx={820} cy={300} r={40} fill="none" stroke="#9A9AB0" strokeWidth={3} />
				</g>
			</SvgBox>
			<Label text="FIRST KNOWN AIR CRASH DEATHS" x={960} y={560} frame={frame} at={fire + 40} until={risky} size={54} color={UI.cream} />
			<Label text="THOSE FIRST FLIGHTS WERE THAT RISKY" x={960} y={560} frame={frame} at={risky + 6} size={54} color={UI.yellow} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 34 legacy

const Legacy: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const exists = cue(l, 'It still exists');
	const art = cue(l, 'It makes art paper');
	const maybe = cue(l, "Maybe you've even");
	const draw = span(frame, 10, dur - 20, (t) => t);
	const len = 2400;
	return (
		<AbsoluteFill style={{background: '#D9CDB8'}}>
			<SvgBox>
				<rect x={0} y={0} width={1920} height={1080} fill="#C8B79A" />
				{/* sketchbook */}
				<g transform="translate(960 560) rotate(-3)">
					<rect x={-560} y={-380} width={1120} height={760} rx={16} fill="#2A2A38" />
					<rect x={-540} y={-360} width={530} height={720} fill="#FBF8F0" />
					<rect x={10} y={-360} width={530} height={720} fill="#FBF8F0" />
					{Array.from({length: 14}, (_, i) => (
						<circle key={i} cx={0} cy={-330 + i * 50} r={10} fill="#8A8A9A" />
					))}
					<g transform="translate(275 40)">
						<path
							d="M -20 160 C -160 120 -170 -60 -120 -140 C -80 -210 80 -210 120 -140 C 170 -60 160 120 20 160 Z M -20 160 L -50 230 L 50 230 L 20 160 M -60 230 L -60 280 L 60 280 L 60 230 M -150 -60 Q 0 -30 150 -60 M -160 40 Q 0 70 160 40"
							stroke="#2A2A38"
							strokeWidth={6}
							fill="none"
							strokeDasharray={len}
							strokeDashoffset={len * (1 - draw)}
							strokeLinecap="round"
						/>
					</g>
					<g transform="translate(-275 -60)">
						{Array.from({length: 6}, (_, i) => (
							<rect key={i} x={-180} y={-200 + i * 60} width={360} height={40} fill={['#E8D9B8', '#F2E2C4', '#D9E7F2', '#F2D0D8', '#E0EAD0', '#F4EAD2'][i]} stroke="#BCA77A" strokeWidth={3} />
						))}
					</g>
				</g>
				{/* the pencil */}
				<g transform={`translate(${1235 + Math.sin(draw * 30) * 120} ${480 + Math.cos(draw * 22) * 160}) rotate(35)`}>
					<rect x={-14} y={-260} width={28} height={240} fill={UI.yellow} stroke={INK} strokeWidth={4} />
					<path d="M -14 -20 L 0 20 L 14 -20 Z" fill="#E8C8A0" stroke={INK} strokeWidth={4} />
				</g>
			</SvgBox>
			<Label text="THE PAPER MILL STILL EXISTS" x={960} y={205} frame={frame} at={exists} until={art - 3} size={54} color={UI.yellow} />
			<Label text="ART PAPER · 150 COUNTRIES" x={960} y={205} frame={frame} at={art + 4} size={54} color={UI.yellow} />
			<Label text="MAYBE YOU'VE DRAWN ON IT" x={960} y={870} frame={frame} at={maybe + 4} size={50} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 35 real

const Real: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const at = [cue(l, 'Joseph'), cue(l, 'Jacques Charles'), cue(l, 'Rozier'), cue(l, 'Louis')];
	const cards = ['JOSEPH & ÉTIENNE MONTGOLFIER · THE BALLOON MAKERS', 'JACQUES CHARLES · THE HYDROGEN BALLOON', 'PILÂTRE DE ROZIER & THE MARQUIS D’ARLANDES · FIRST FREE FLIGHT', 'LOUIS XVI & MARIE ANTOINETTE · WATCHING AT VERSAILLES'];
	return (
		<AbsoluteFill>
			<Studio />
			<SvgBox>
				<g opacity={0.35}>
					<Balloon x={960} y={1000} h={700} frame={frame} kind="blue" sway={0.2} />
				</g>
			</SvgBox>
			<Label text="IN REAL LIFE" x={960} y={190} frame={frame} at={4} size={58} color={UI.yellow} />
			{cards.map((c, i) => (
				<Label key={c} text={c} x={960} y={340 + i * 140} frame={frame} at={at[i]} size={44} color={i === 3 ? UI.cream : UI.cream} />
			))}
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 36 outro

const Island: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<rect x={0} y={640} width={1920} height={440} fill="#2E86B8" />
		{Array.from({length: 14}, (_, i) => (
			<path key={i} d={`M ${(i * 150 + frame) % 2000 - 60} ${700 + (i % 4) * 80} q 30 -10 60 0`} stroke="#7FC4EA" strokeWidth={5} fill="none" strokeLinecap="round" />
		))}
		<path d="M 620 700 Q 760 480 980 470 Q 1220 480 1320 700 Z" fill="#7A8A5A" stroke={INK} strokeWidth={6} />
		<path d="M 560 700 Q 960 640 1380 700 Q 960 740 560 700 Z" fill="#E8D49A" stroke={INK} strokeWidth={5} />
		<path d="M 1120 690 Q 1130 560 1180 500" stroke="#7A5232" strokeWidth={14} fill="none" />
		{[0, 1, 2, 3].map((i) => (
			<path key={i} d={`M 1180 500 q ${-80 + i * 50} ${-30 + (i % 2) * 20} ${-140 + i * 90} ${30}`} stroke="#3F7A3A" strokeWidth={16} fill="none" strokeLinecap="round" />
		))}
	</g>
);

const Outro: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const ab = cue(l, 'Would you climb in');
	const next = cue(l, 'And next time');
	return (
		<AbsoluteFill>
			{frame < ab - 3 ? (
				<Shot
					frame={frame}
					dur={dur}
					lines={lines}
					bg={<Sky top="#F2A65A" bottom="#FBE3B0" />}
					angles={[W(960, 600, 1.0, {push: 0.05}), W(800, 560, 1.3)]}
					world={
						<Svg>
							<Clouds frame={frame} seed={120} n={5} y0={60} y1={300} opacity={0.6} />
							<Balloon x={960} y={330} h={1300} frame={frame} kind="blue" noBasket sway={0.25} />
							{[-1, -0.4, 0.4, 1].map((f, i) => (
								<path key={i} d={`M ${960 + f * 250} 340 L ${960 + f * 470} 760`} stroke="#6E5A3A" strokeWidth={8} />
							))}
							<Fire x={960} y={560} s={1.3} frame={frame} smoke={0.3} />
							<Crew4 x={960} y={1110} s={1.0} frame={frame} face="smug" look={[0.3, -0.2]} stare />
							<Basket x={960} y={1110} w={1000} h={320} />
						</Svg>
					}
				/>
			) : frame < next - 3 ? (
				<>
					<Studio />
					<Choice frame={frame} at={ab} a="CLIMB IN" b="LET THE SHEEP GO FIRST" />
					<Label text="TELL ME IN THE COMMENTS" x={960} y={820} frame={frame} at={ab + 30} size={52} color={UI.yellow} />
					<Finish />
				</>
			) : (
				<>
					<Sky top="#F2B06A" bottom="#FCE6C0" />
					<SvgBox>
						<Island frame={frame} />
						{[0, 1, 2, 3, 4, 5].map((i) => (
							<Mini key={i} x={760 + i * 70} y={700} s={0.9} seed={i * 17 + 90} frame={frame} />
						))}
					</SvgBox>
					<Label text="NEXT TIME" x={960} y={200} frame={frame} at={next} size={66} color={UI.yellow} />
					<Label text="STRANDED ON AN ISLAND · 15 MONTHS" x={960} y={320} frame={frame} at={next + 30} size={54} />
					<Label text="6 TEENAGERS · A TRUE STORY" x={960} y={880} frame={frame} at={next + 70} size={50} color={UI.cyan} />
					<Finish />
				</>
			)}
			<Dip frame={frame} dur={dur} out={24} />
		</AbsoluteFill>
	);
};

export const SCENES_B: Record<string, React.FC<ShotProps>> = {
	versailles: Versailles,
	fire: FireShot,
	liftoff: Liftoff,
	up: Up,
	breathe: Breathe,
	drift: Drift,
	land: Land,
	survived: Survived,
	tether: Tether,
	honour: Honour,
	paris: ParisShot,
	embers: Embers,
	windmills: Windmills,
	hydrogen: Hydrogen,
	mania: Mania,
	danger: Danger,
	legacy: Legacy,
	real: Real,
	outro: Outro,
};
