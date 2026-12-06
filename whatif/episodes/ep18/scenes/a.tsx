import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, Finish, lerp, pop, Sound, span, Svg, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Card, Dip, rand} from '../../../flat/kit';
import {Balloon, Basket, Clouds, Crowd, Duck, Fire, Hills, INK, Mill, Mini, Paper, Rooster, Sheep, Sky, SvgBox, Villager} from './art';
import {Crew4, L, Shot, Studio, Tile, W, You} from './common';

// Ep18 shots, part one: from the cold open to the painted balloon.

const T = (frame: number, at: number, until?: number) => frame >= at && (until === undefined || frame < until);

// ---------------------------------------------------------------- small sets

/** A small room with a ceiling beam; the box shoots up at `up`. */
export const BoxRoom: React.FC<{frame: number; lit: number; up: number; youAt?: boolean}> = ({frame, lit, up, youAt = true}) => {
	const rise = span(frame, up, up + 9, (t) => t * t);
	const bounce = frame > up + 9 ? Math.abs(Math.sin((frame - up - 9) * 0.35)) * 20 * Math.exp(-(frame - up - 9) * 0.06) : 0;
	const by = lerp(900, 545, rise) + bounce;
	return (
		<g>
			<rect x={0} y={0} width={1920} height={1080} fill="#E9D6B0" />
			{Array.from({length: 12}, (_, i) => (
				<rect key={i} x={i * 170} y={0} width={6} height={900} fill="#D8C298" />
			))}
			<rect x={0} y={0} width={1920} height={240} fill="#8A6440" />
			{Array.from({length: 14}, (_, i) => (
				<rect key={`p${i}`} x={i * 150} y={0} width={4} height={180} fill="#6A4A2E" />
			))}
			<rect x={0} y={180} width={1920} height={60} fill="#7A5232" stroke={INK} strokeWidth={6} />
			{[300, 820, 1340].map((x) => (
				<rect key={x} x={x} y={140} width={46} height={110} fill="#6A4428" stroke={INK} strokeWidth={5} />
			))}
			<rect x={0} y={900} width={1920} height={180} fill="#A9805A" />
			{Array.from({length: 9}, (_, i) => (
				<path key={i} d={`M ${i * 240} 900 L ${i * 240 - 120} 1080`} stroke="#8E6844" strokeWidth={5} />
			))}
			{/* window */}
			<rect x={1480} y={330} width={260} height={300} fill="#8FC6EA" stroke={INK} strokeWidth={8} />
			<path d="M 1610 330 L 1610 630 M 1480 480 L 1740 480" stroke={INK} strokeWidth={8} />
			{/* the fire on the floor */}
			<Fire x={960} y={900} s={0.55 + lit * 0.2} frame={frame} smoke={lit} />
			{/* the box */}
			<g transform={`translate(960 ${by}) rotate(${Math.sin(frame * 0.4) * (frame > up ? 2 : 0)})`}>
				<rect x={-150} y={-300} width={300} height={300} fill="#F2B8C6" opacity={0.85} stroke={INK} strokeWidth={8} />
				<path d="M -150 -300 L 150 0 M 150 -300 L -150 0" stroke="#C98A9A" strokeWidth={4} opacity={0.6} />
				<rect x={-160} y={-310} width={320} height={22} fill="#B78A5A" stroke={INK} strokeWidth={5} />
				<rect x={-160} y={-12} width={320} height={22} fill="#B78A5A" stroke={INK} strokeWidth={5} />
				<rect x={-160} y={-300} width={20} height={300} fill="#B78A5A" stroke={INK} strokeWidth={4} />
				<rect x={140} y={-300} width={20} height={300} fill="#B78A5A" stroke={INK} strokeWidth={4} />
				<ellipse cx={-70} cy={-200} rx={26} ry={70} fill="#fff" opacity={0.3} />
			</g>
			{frame > up + 8 && frame < up + 30 ? (
				<g transform={`translate(960 250) scale(${pop(frame, up + 8, 300)})`}>
					{Array.from({length: 10}, (_, i) => (
						<path key={i} d="M 0 -60 L 0 -120" stroke={UI.yellow} strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 36})`} />
					))}
				</g>
			) : null}
			{youAt ? <You x={600} y={960} size={560} face={frame > up + 6 ? 'shocked' : 'determined'} look={[0.7, frame > up ? -0.8 : 0.2]} armR={frame > up + 6 ? [150, 170] : [70, 110]} armL={frame > up + 6 ? [150, 170] : [20, 40]} /> : null}
		</g>
	);
};

/** The hydrogen balloon in a field being stabbed by villagers. */
export const Gonesse: React.FC<{frame: number; at: number; land?: number}> = ({frame, at, land = 0}) => {
	const down = span(frame, land - 60, land, (t) => 1 - (1 - t) * (1 - t));
	const deflate = 1 - 0.75 * span(frame, at + 30, at + 140);
	const by = lerp(420, 880, land > 0 ? down : 1);
	return (
		<g>
			<rect x={0} y={0} width={1920} height={1080} fill="#BFDDF2" />
			<Clouds frame={frame} seed={6} n={5} y1={320} />
			<Hills y={760} seed={9} trees={7} />
			{/* village */}
			{Array.from({length: 5}, (_, i) => (
				<g key={i} transform={`translate(${120 + i * 120} ${740 - (i % 2) * 14})`}>
					<rect x={0} y={-80} width={100} height={80} fill="#EADBB8" stroke={INK} strokeWidth={4} />
					<path d="M -8 -80 L 50 -128 L 108 -80 Z" fill="#B5533A" stroke={INK} strokeWidth={4} />
				</g>
			))}
			<Balloon x={1200} y={by} h={340} frame={frame} kind="hydrogen" noBasket inflate={deflate} sway={0.6} />
			{[0, 1, 2, 3, 4].map((i) => {
				const run = span(frame, at - 10 + i * 4, at + 26 + i * 4);
				const x = lerp(-120 - i * 90, 860 + i * 70 + (i > 2 ? 380 : 0), run);
				return <Villager key={i} x={x} y={900 + (i % 2) * 40} s={1.15} seed={i * 7 + 3} frame={frame} strike={frame > at + 26 + i * 4 ? 1 : 0} flip={i > 2} knife={i === 2} />;
			})}
			{frame > at + 30 ? (
				<g opacity={span(frame, at + 30, at + 40) * (1 - span(frame, at + 120, at + 140))}>
					{Array.from({length: 6}, (_, i) => (
						<path key={i} d={`M ${1200 + Math.cos(i) * 180} ${by - 160 + Math.sin(i * 2) * 80} q 30 -20 60 0`} stroke="#FFF" strokeWidth={6} fill="none" strokeLinecap="round" />
					))}
				</g>
			) : null}
		</g>
	);
};

/** The blue balloon rising over the palace (used in the roadmap). */
const PalaceRise: React.FC<{frame: number; at: number}> = ({frame, at}) => {
	const up = span(frame, at, at + 120, (t) => t * t * (3 - 2 * t));
	return (
		<g>
			<rect x={0} y={0} width={1920} height={1080} fill="#9CCBF0" />
			<Clouds frame={frame} seed={2} n={6} y1={400} />
			<g transform="translate(0 120)">
				<PalaceMini />
			</g>
			<Crowd x={960} y={960} w={1900} rows={3} per={32} s={0.9} frame={frame} cheer={1} seed={4} />
			<Balloon x={960} y={lerp(820, 600, up)} h={460} frame={frame} kind="blue" basket={<Crew4 x={0} y={0} s={0.138} frame={frame} face="shocked" />} />
		</g>
	);
};

const PalaceMini: React.FC = () => (
	<g>
		<rect x={140} y={560} width={1640} height={240} fill="#F1E6CF" stroke={INK} strokeWidth={6} />
		<path d="M 120 560 L 170 500 L 1750 500 L 1800 560 Z" fill="#4E5E7E" stroke={INK} strokeWidth={6} />
		{Array.from({length: 18}, (_, i) => (
			<rect key={i} x={190 + i * 88} y={600} width={40} height={80} rx={16} fill="#5A7A9A" stroke={INK} strokeWidth={4} />
		))}
		<rect x={140} y={548} width={1640} height={12} fill="#E3B341" />
	</g>
);

// ---------------------------------------------------------------- 1 cold

const Cold: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const next = cue(l, 'Next to you');
	const nobody = cue(l, 'And nobody on Earth');
	return (
		<>
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#F2A65A" bottom="#FBE3B0" />}
				angles={[W(960, 430, 0.74, {push: 0.12}), W(720, 560, 1.5, {push: 0.06}), W(1160, 600, 1.45, {pan: [-60, 0]})]}
				cuts={[0, next - 4, nobody - 4]}
				world={
					<Svg>
						<Clouds frame={frame} seed={11} n={5} y0={60} y1={300} opacity={0.6} />
						<Balloon x={960} y={330} h={1300} frame={frame} kind="blue" noBasket sway={0.25} />
						{[-1, -0.4, 0.4, 1].map((f, i) => (
							<path key={i} d={`M ${960 + f * 250} 340 L ${960 + f * 470} 760`} stroke="#6E5A3A" strokeWidth={8} />
						))}
						<path d="M 860 590 L 900 335 M 1060 590 L 1020 335" stroke="#4A4A58" strokeWidth={6} strokeDasharray="10 6" />
						<Fire x={960} y={560} s={1.3} frame={frame} smoke={0.3} />
						<Crew4 x={960} y={1110} s={1.0} frame={frame} face={frame > nobody ? 'scared' : 'shocked'} look={frame > next && frame < nobody ? [0.8, 0] : [0, -0.6]} armL={[30, 100]} armR={[30, 100]} stare={frame > next} sheepLook={frame > next ? -1 : 0} />
						<Basket x={960} y={1110} w={1000} h={320} />
					</Svg>
				}
				over={
					<>
						<Big text="1783" x={250} y={240} size={120} frame={frame} at={8} until={next - 4} />
						<Label text="CAN YOU EVEN BREATHE UP THERE?" x={960} y={220} frame={frame} at={nobody + 20} size={56} color={UI.yellow} />
					</>
				}
			/>
			<Sound name={'amb_field' as never} at={0} volume={0.25} />
			<Sound name="sizzle" at={0} volume={0.18} />
			<Dip frame={frame} dur={dur} inn={10} />
		</>
	);
};

// ---------------------------------------------------------------- 2 stakes

const Stakes: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const dream = cue(l, 'People have dreamed');
	const none = cue(l, 'But no human');
	const seats = cue(l, 'In real life');
	const four = cue(l, "there's a fourth");
	const you = cue(l, 'You.');
	if (frame < seats - 4) {
		const flap = Math.sin(frame * 0.5) * 30;
		return (
			<AbsoluteFill>
				<Sky top="#5FA6E0" bottom="#D8EEFA" />
				<SvgBox>
					<Clouds frame={frame} seed={3} n={6} y1={420} />
					{Array.from({length: 6}, (_, i) => {
						const x = ((frame * (3 + i * 0.4) + i * 330) % 2200) - 140;
						const y = 200 + rand(i + 4) * 260;
						const w = Math.sin(frame * 0.3 + i) * 14;
						return <path key={i} d={`M ${x - 30} ${y + w} Q ${x - 14} ${y - 8} ${x} ${y} Q ${x + 14} ${y - 8} ${x + 30} ${y + w}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />;
					})}
					<Hills y={860} seed={4} trees={6} />
					{frame > dream - 4 ? (
						<g>
							<You x={1300} y={900} size={420} face={frame > none ? 'sad' : 'determined'} armL={[90 + flap, 100 + flap]} armR={[90 + flap, 100 + flap]} hop={frame < none ? Math.abs(Math.sin(frame * 0.25)) * 0.15 : 0} />
							{/* paper wings */}
							{[-1, 1].map((d) => (
								<path key={d} d={`M ${1300 + d * 20} 640 L ${1300 + d * 190} ${600 - flap * 1.5} L ${1300 + d * 150} 700 Z`} fill="#F4EAD2" stroke={INK} strokeWidth={5} opacity={0.95} />
							))}
						</g>
					) : null}
				</SvgBox>
				<Card frame={frame} at={6} y={400} lines={[{text: '1783', size: 160, color: UI.yellow}]} />
				<Big text="NO HUMAN HAS EVER FLOWN" x={960} y={790} size={84} frame={frame} at={none + 4} color={UI.red} />
				<Finish />
			</AbsoluteFill>
		);
	}
	const icons = [
		<Sheep key="s" x={-20} y={40} s={0.95} frame={frame} />,
		<Duck key="d" x={-20} y={40} s={1.0} frame={frame} />,
		<Rooster key="r" x={-10} y={50} s={0.9} frame={frame} />,
	];
	return (
		<AbsoluteFill>
			<Studio />
			<SvgBox>
				{['SHEEP', 'DUCK', 'ROOSTER', frame > you ? 'YOU' : '?'].map((t, i) => {
					const p = pop(frame, (i < 3 ? seats + i * 6 : four), 230);
					const mine = i === 3;
					return (
						<Tile key={i} x={400 + i * 375} y={520} p={p * 1.05} label={t} hot={mine}>
							{mine ? (
								frame > you ? (
									<g transform="translate(0 30)">
										<You x={0} y={60} size={240} face="shocked" still />
									</g>
								) : (
									<text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={160} fill={UI.cream}>
										?
									</text>
								)
							) : (
								icons[i]
							)}
						</Tile>
					);
				})}
			</SvgBox>
			<Label text="IN REAL LIFE: 3 PASSENGERS" x={960} y={240} frame={frame} at={seats + 4} until={four - 2} size={52} />
			<Label text="IN THIS STORY: 4" x={960} y={240} frame={frame} at={four} size={52} color={UI.yellow} />
			<Finish />
			<Sound name="pop" at={seats} volume={0.3} />
			<Sound name="pop" at={seats + 6} volume={0.3} />
			<Sound name="pop" at={seats + 12} volume={0.3} />
			<Sound name="appear" at={you} volume={0.4} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 3 roadmap

const Roadmap: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const b = cue(l, 'see a crowd');
	const c = cue(l, 'and rise into');
	const part = frame < b - 3 ? 0 : frame < c - 3 ? 1 : 2;
	return (
		<AbsoluteFill>
			<SvgBox>
				{part === 0 ? <BoxRoom frame={frame} lit={1} up={18} /> : part === 1 ? <Gonesse frame={frame} at={b + 6} /> : <PalaceRise frame={frame} at={c} />}
			</SvgBox>
			{part === 0 ? <Big text="SMASH!" x={1360} y={300} size={110} frame={frame} at={28} until={b - 3} rotate={-8} /> : null}
			{part === 1 ? <Big text="PITCHFORKS?!" x={960} y={250} size={100} frame={frame} at={b + 10} until={c - 3} color={UI.red} /> : null}
			{part === 2 ? <Label text="IN FRONT OF THE KING" x={960} y={230} frame={frame} at={c + 10} size={56} color={UI.yellow} /> : null}
			<Finish />
			<Sound name="thud" at={27} volume={0.6} />
			<Sound name="whoosh" at={b - 3} volume={0.3} />
			<Sound name="whoosh" at={c - 3} volume={0.3} />
			<Sound name="crowd" at={c} volume={0.3} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 4 mill

const Mill4: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const work = cue(l, 'You work at');
	const sens = cue(l, 'One is sensible');
	const dream = cue(l, 'The other is a dreamer');
	const years = cue(l, 'Years ago');
	const lately = cue(l, 'And lately');
	if (frame < sens - 3) {
		const wx = lerp(300, 1080, span(frame, work - 10, sens - 3, (t) => t));
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#7CC0EE" bottom="#E4F3FB" />}
				angles={[W(960, 540, 1.0, {push: 0.04}), W(wx + 100, 640, 1.5, {pan: [80, 0]})]}
				cuts={[0, work]}
				world={
					<Svg>
						<Clouds frame={frame} seed={5} n={5} y1={300} />
						<Mill frame={frame} />
						<g>
							<You x={wx} y={960} size={330} walk={frame * 0.045} face="happy" armL={[80, 100]} armR={[80, 100]} look={[0.5, 0]} />
							<g transform={`translate(${wx + 70} ${960 - 230 + Math.abs(Math.sin(frame * 0.28)) * -4})`}>
								{[0, 1, 2, 3, 4].map((i) => (
									<rect key={i} x={-50} y={-i * 10} width={100} height={10} fill={i % 2 ? '#F4EAD2' : '#EAE0C6'} stroke={INK} strokeWidth={2.5} />
								))}
							</g>
						</g>
					</Svg>
				}
				over={
					<>
						<Label text="ANNONAY, FRANCE" x={960} y={220} frame={frame} at={8} until={work + 10} size={56} />
						<Label text="THE PAPER MILL · YOUR JOB" x={960} y={220} frame={frame} at={work + 14} size={52} color={UI.yellow} />
					</>
				}
			/>
		);
	}
	if (frame < years - 3) {
		return (
			<AbsoluteFill>
				<Studio warm />
				<SvgBox>
					<g transform={`translate(600 520) scale(${pop(frame, sens, 220)})`}>
						<rect x={-260} y={-230} width={520} height={460} rx={40} fill="#F4EAD2" stroke={INK} strokeWidth={10} />
						{/* ledger */}
						<rect x={-130} y={-150} width={260} height={190} fill="#7A3A2A" stroke={INK} strokeWidth={8} />
						<rect x={-110} y={-130} width={220} height={150} fill="#F8F1E0" />
						{[0, 1, 2, 3, 4].map((i) => (
							<path key={i} d={`M -90 ${-110 + i * 28} L ${40 + (i % 2) * 40} ${-110 + i * 28}`} stroke="#6A6A7A" strokeWidth={6} />
						))}
						<text y={150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK}>
							THE SENSIBLE ONE
						</text>
					</g>
					<g transform={`translate(1320 520) scale(${pop(frame, dream, 220)})`}>
						<rect x={-260} y={-230} width={520} height={460} rx={40} fill="#F4EAD2" stroke={INK} strokeWidth={10} />
						{/* a thought cloud with a little balloon */}
						<g transform={`translate(0 ${-60 + Math.sin(frame * 0.1) * 8})`}>
							<circle cx={-60} cy={0} r={60} fill="#CFE6F8" stroke={INK} strokeWidth={6} />
							<circle cx={20} cy={-30} r={72} fill="#CFE6F8" stroke={INK} strokeWidth={6} />
							<circle cx={90} cy={10} r={52} fill="#CFE6F8" stroke={INK} strokeWidth={6} />
							<rect x={-100} y={0} width={220} height={60} fill="#CFE6F8" />
							<path d="M -100 60 L 140 60" stroke={INK} strokeWidth={6} />
							<circle cx={20} cy={-20} r={28} fill="#3E86D6" stroke={INK} strokeWidth={5} />
							<rect x={10} y={10} width={20} height={14} fill="#C9954E" stroke={INK} strokeWidth={3} />
						</g>
						<text y={150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={INK}>
							THE DREAMER
						</text>
					</g>
				</SvgBox>
				<Label text="TWO OF 16 CHILDREN" x={960} y={200} frame={frame} at={sens - 2} size={52} color={UI.yellow} />
				<Finish />
				<Sound name="pop" at={sens} volume={0.3} />
				<Sound name="pop" at={dream} volume={0.3} />
			</AbsoluteFill>
		);
	}
	if (frame < lately - 3) {
		const fall = span(frame, years, lately - 3, (t) => t);
		return (
			<AbsoluteFill>
				<Sky top="#86C3EC" bottom="#E8F4FB" />
				<SvgBox>
					<Clouds frame={frame} seed={8} n={4} y1={260} />
					<rect x={0} y={880} width={1920} height={200} fill="#86B86C" />
					<rect x={260} y={420} width={620} height={460} fill="#EADBB8" stroke={INK} strokeWidth={8} />
					<path d="M 230 420 L 570 220 L 910 420 Z" fill="#8A4A32" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
					{[0, 1, 2].map((i) => (
						<rect key={i} x={310 + i * 190} y={500} width={110} height={140} fill="#3A4A6A" stroke={INK} strokeWidth={5} />
					))}
					{/* the parachute, its jumper hidden behind the house corner */}
					<g transform={`translate(${lerp(980, 1180, fall)} ${lerp(260, 620, fall)}) rotate(${Math.sin(frame * 0.12) * 6})`}>
						<path d="M -170 0 Q -170 -150 0 -160 Q 170 -150 170 0 Q 128 -24 85 0 Q 42 -24 0 0 Q -42 -24 -85 0 Q -128 -24 -170 0 Z" fill="#E8DCC4" stroke={INK} strokeWidth={7} />
						{[-170, -85, 0, 85, 170].map((x) => (
							<path key={x} d={`M ${x} 0 L 0 230`} stroke="#6E5A3A" strokeWidth={4} />
						))}
						<rect x={-34} y={226} width={68} height={56} rx={10} fill="#C9954E" stroke={INK} strokeWidth={5} />
					</g>
					<You x={1600} y={960} size={420} face="shocked" look={[-0.8, -0.6]} armL={[150, 160]} />
				</SvgBox>
				<Label text="1775 · A HOMEMADE PARACHUTE" x={960} y={220} frame={frame} at={years + 6} size={52} color={UI.yellow} />
				<Finish />
				<Sound name="whoosh" at={years} volume={0.3} />
			</AbsoluteFill>
		);
	}
	return (
		<AbsoluteFill style={{background: '#1E120C'}}>
			<SvgBox>
				<rect x={560} y={260} width={800} height={700} fill="#4A3426" stroke={INK} strokeWidth={10} />
				<rect x={660} y={420} width={600} height={520} fill="#1A0E08" stroke={INK} strokeWidth={8} />
				<Fire x={960} y={920} s={1.5} frame={frame} />
				<circle cx={960} cy={760} r={520} fill="#FF8A2A" opacity={0.12} />
				{Array.from({length: 10}, (_, i) => {
					const t = ((frame * 0.01 + i / 10) % 1);
					return <circle key={i} cx={900 + Math.sin(i * 3 + frame * 0.05) * 80} cy={860 - t * 500} r={6} fill="#FFC25A" opacity={1 - t} />;
				})}
			</SvgBox>
			<Label text="STARING AT FIRES" x={960} y={200} frame={frame} at={lately + 12} size={54} color={UI.yellow} />
			<Finish />
			<Sound name="sizzle" at={lately} volume={0.2} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 5 laundry

const Laundry: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const puff = cue(l, 'puffs up');
	const p = span(frame, puff - 20, puff + 20);
	const lift = span(frame, puff + 10, dur, (t) => t * t);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#9CC9EA" bottom="#EEF6FB" />}
			angles={[W(960, 560, 1.0, {push: 0.08}), W(1100, 520, 1.3)]}
			cuts={[0, puff]}
			world={
				<Svg>
					<rect x={0} y={860} width={1920} height={220} fill="#9CC07E" />
					<rect x={340} y={300} width={22} height={580} fill="#7A5232" stroke={INK} strokeWidth={5} />
					<rect x={1540} y={300} width={22} height={580} fill="#7A5232" stroke={INK} strokeWidth={5} />
					<path d="M 351 320 Q 950 380 1551 320" stroke="#6E5A3A" strokeWidth={6} fill="none" />
					{[0, 1, 2, 3].map((i) => {
						const x = 520 + i * 280;
						const y = 350 + (i === 0 || i === 3 ? 0 : 10);
						const b = 1 + p * 0.45;
						const up = lift * (60 + i * 20);
						return (
							<g key={i} transform={`translate(${x} ${y - up}) scale(${b} 1)`}>
								<path d="M -90 0 L 90 0 L 110 60 L 70 70 L 70 220 Q 0 240 -70 220 L -70 70 L -110 60 Z" fill={['#F2EEE4', '#D9E7F2', '#F2EEE4', '#F0DCC8'][i]} stroke={INK} strokeWidth={6} strokeLinejoin="round" transform={`scale(1 ${1 - p * 0.12})`} />
								<circle cx={-90} cy={0} r={8} fill="#B07E3E" />
								<circle cx={90} cy={0} r={8} fill="#B07E3E" />
							</g>
						);
					})}
					<Fire x={950} y={870} s={1.1} frame={frame} smoke={0.6} />
					<You x={1700} y={960} size={400} face={frame > puff ? 'shocked' : 'neutral'} look={[-0.8, -0.5]} armL={frame > puff ? [150, 170] : [10, 20]} />
				</Svg>
			}
			over={<Big text="?!" x={1740} y={400} size={110} frame={frame} at={puff + 8} />}
		/>
	);
};

// ---------------------------------------------------------------- 6 gibraltar

const Gibraltar: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const fort = cue(l, "There's a fortress");
	const air = cue(l, 'So why not by air');
	const lift = cue(l, 'Lift the soldiers');
	if (frame < fort - 3) {
		return (
			<AbsoluteFill style={{background: '#1A0E08'}}>
				<SvgBox>
					<Fire x={960} y={980} s={2.2} frame={frame} />
					{Array.from({length: 26}, (_, i) => {
						const t = ((frame * 0.008 + i / 26) % 1);
						return <circle key={i} cx={960 + Math.sin(i * 7 + frame * 0.03) * (60 + t * 300)} cy={900 - t * 900} r={5 + (i % 3) * 2} fill="#FFC25A" opacity={(1 - t) * 0.9} />;
					})}
				</SvgBox>
				<Label text="EMBERS FLOATING UP" x={960} y={220} frame={frame} at={20} size={52} color={UI.yellow} />
				<Finish />
			</AbsoluteFill>
		);
	}
	const fly = span(frame, lift, dur, (t) => t);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<AbsoluteFill style={{background: '#4F9AD0'}} />}
			angles={[W(960, 540, 1.0, {push: 0.05}), W(1000, 480, 1.3, {push: 0.06})]}
			cuts={[0, air - fort]}
			world={
				<Svg>
					{Array.from({length: 14}, (_, i) => (
						<path key={i} d={`M ${(i * 170 + frame) % 2000 - 60} ${120 + (i % 7) * 140} q 30 -12 60 0`} stroke="#8CC4EA" strokeWidth={6} fill="none" strokeLinecap="round" />
					))}
					{/* Spain coast */}
					<path d="M 0 0 L 1920 0 L 1920 200 Q 1400 260 1100 230 Q 900 200 700 260 Q 300 320 0 240 Z" fill="#D9C79A" stroke={INK} strokeWidth={6} />
					{/* the rock */}
					<path d="M 760 800 Q 820 420 980 360 Q 1100 330 1160 560 Q 1200 700 1180 800 Z" fill="#B8A88A" stroke={INK} strokeWidth={8} />
					<path d="M 820 700 Q 900 520 1000 470" stroke="#8E7E62" strokeWidth={10} fill="none" />
					{/* fort walls */}
					<path d="M 800 800 L 800 720 L 840 720 L 840 700 L 880 700 L 880 720 L 1100 720 L 1100 700 L 1140 700 L 1140 720 L 1180 720 L 1180 800 Z" fill="#9A8A6E" stroke={INK} strokeWidth={6} />
					<rect x={940} y={620} width={70} height={100} fill="#9A8A6E" stroke={INK} strokeWidth={6} />
					<path d="M 975 620 L 975 560" stroke={INK} strokeWidth={5} />
					<path d="M 975 560 L 1020 574 L 975 588 Z" fill={UI.red} stroke={INK} strokeWidth={3} />
					{/* ships, bouncing off */}
					{[0, 1, 2].map((i) => {
						const t = ((frame * 0.01 + i * 0.33) % 1);
						const x = 220 + i * 130 + Math.sin(t * Math.PI) * 300;
						const y = 690 + i * 70;
						return (
							<g key={i} transform={`translate(${x} ${y})`}>
								<path d="M -80 0 L 80 0 L 60 30 L -60 30 Z" fill="#7A4A2A" stroke={INK} strokeWidth={5} />
								<path d="M 0 0 L 0 -110 M 0 -100 L 60 -40 L 0 -40 M 0 -100 L -50 -40 L 0 -40" stroke={INK} strokeWidth={4} fill="#F4EAD2" />
							</g>
						);
					})}
					{/* troops floating up on smoke */}
					{frame > lift - 6
						? [0, 1, 2, 3, 4].map((i) => {
								const x = lerp(240 + i * 110, 880 + i * 60, fly);
								const y = lerp(760, 300 + (i % 2) * 60, fly) + Math.sin(frame * 0.15 + i) * 8;
								return (
									<g key={i}>
										<ellipse cx={x} cy={y + 20} rx={60} ry={26} fill="#8A8494" opacity={0.85} />
										<Mini x={x} y={y + 14} s={0.8} seed={i * 3 + 40} frame={frame} />
									</g>
								);
							})
						: null}
				</Svg>
			}
			over={
				<>
					<Label text="GIBRALTAR · CAN'T BE TAKEN BY LAND OR SEA" x={960} y={220} frame={frame} at={fort + 4} until={air - 3} size={50} />
					<Big text="BY AIR?" x={960} y={230} size={120} frame={frame} at={air} color={UI.yellow} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 7 box

const BoxShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const light = cue(l, 'You light');
	const shoot = cue(l, 'And it shoots');
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			angles={[W(960, 600, 1.15, {push: 0.05}), W(860, 760, 1.6, {push: 0.05}), W(960, 540, 1.0, {push: 0.02})]}
			cuts={[0, light - 4, shoot - 6]}
			shakeAt={shoot + 9}
			world={
				<Svg>
					<BoxRoom frame={frame} lit={span(frame, light, light + 30)} up={shoot} />
				</Svg>
			}
			over={
				<>
					<Label text="THIN WOOD + TAFFETA (SILKY CLOTH)" x={960} y={220} frame={frame} at={14} until={light - 3} size={48} />
					<Label text="ABOUT 4 FT TALL" x={960} y={220} frame={frame} at={light} until={shoot - 3} size={52} color={UI.yellow} />
					<Big text="SMACK!" x={1340} y={330} size={130} frame={frame} at={shoot + 9} rotate={-6} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 8 letter

const QUOTE = ['Get in a supply of taffeta', 'and of cordage, quickly,', 'and you will see one of the', 'most astonishing sights', 'in the world.'];

const Letter: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const start = cue(l, 'Get in');
	const total = QUOTE.join(' ').length;
	const shown = Math.max(0, Math.min(total, ((frame - start) / Math.max(1, l.b - start)) * total * 1.04));
	let used = 0;
	return (
		<AbsoluteFill style={{background: '#5A3A22'}}>
			<SvgBox>
				{Array.from({length: 8}, (_, i) => (
					<rect key={i} x={0} y={i * 140} width={1920} height={6} fill="#4A2E18" />
				))}
				<Paper x={960} y={560} w={1300} h={700} rot={-1.5}>
					{QUOTE.map((q, i) => {
						const n = Math.max(0, Math.min(q.length, shown - used));
						used += q.length + 1;
						return (
							<text key={i} x={-560} y={-210 + i * 100} fontFamily="Georgia, serif" fontStyle="italic" fontSize={66} fill="#2A1E3A">
								{q.slice(0, Math.floor(n))}
							</text>
						);
					})}
				</Paper>
				{/* the quill follows the writing */}
				{(() => {
					let rest = shown;
					let li = 0;
					while (li < QUOTE.length - 1 && rest > QUOTE[li].length + 1) {
						rest -= QUOTE[li].length + 1;
						li++;
					}
					const qx = 400 + Math.min(QUOTE[li].length, rest) * 31;
					const qy = 350 + li * 100;
					return (
				<g transform={`translate(${qx + Math.sin(frame * 0.6) * 6} ${qy}) rotate(30)`}>
					<path d="M 0 0 Q 40 -160 140 -300 Q 60 -150 10 0 Z" fill="#F4F0E6" stroke={INK} strokeWidth={5} />
					<path d="M 0 0 L 70 -150" stroke="#8A8A9A" strokeWidth={3} />
				</g>
					);
				})()}
			</SvgBox>
			<Label text="HE WRITES TO HIS BROTHER" x={960} y={200} frame={frame} at={6} size={48} color={UI.yellow} />
			<Finish />
			<Sound name="swish" at={start} volume={0.25} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 9 wrong

const Dots: React.FC<{x: number; y: number; n: number; spread: number; frame: number; jit: number; color: string; seed: number}> = ({x, y, n, spread, frame, jit, color, seed}) => (
	<g>
		{Array.from({length: n}, (_, i) => {
			const ax = (rand(seed + i) - 0.5) * spread;
			const ay = (rand(seed + i * 3) - 0.5) * spread;
			return <circle key={i} cx={x + ax + Math.sin(frame * 0.4 + i) * jit} cy={y + ay + Math.cos(frame * 0.37 + i * 2) * jit} r={10} fill={color} stroke={INK} strokeWidth={3} />;
		})}
	</g>
);

const Wrong: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const gas = cue(l, 'A special gas');
	const wrong = cue(l, "They're wrong");
	const heat = cue(l, "It's the heat");
	const bubble = cue(l, 'like a bubble');
	const keep = cue(l, 'Keep the air hot');
	const cool = cue(l, 'Let it cool');
	if (frame < heat - 3) {
		return (
			<AbsoluteFill>
				<Studio warm />
				<SvgBox>
					<g transform="translate(960 900)">
						{/* smouldering straw and wool */}
						<ellipse cx={0} cy={0} rx={260} ry={40} fill="#8E6A3A" stroke={INK} strokeWidth={6} />
						{Array.from({length: 14}, (_, i) => (
							<path key={i} d={`M ${-220 + i * 32} 0 l ${(rand(i) - 0.5) * 60} -40`} stroke="#D9B45A" strokeWidth={6} />
						))}
						{Array.from({length: 12}, (_, i) => {
							const t = ((frame * 0.01 + i / 12) % 1);
							return <circle key={i} cx={Math.sin(i * 2 + frame * 0.02) * (40 + t * 200)} cy={-40 - t * 640} r={40 + t * 110} fill="#7A7484" opacity={0.6 * (1 - t)} />;
						})}
					</g>
				</SvgBox>
				<Label text='"LEVITY": A SPECIAL GAS?' x={960} y={240} frame={frame} at={gas} size={60} color={UI.yellow} />
				{frame > wrong ? (
					<SvgBox>
						<g transform={`translate(960 520) scale(${pop(frame, wrong, 260)})`}>
							<path d="M -220 -220 L 220 220 M 220 -220 L -220 220" stroke={UI.red} strokeWidth={60} strokeLinecap="round" />
						</g>
					</SvgBox>
				) : null}
				<Finish />
				<Sound name="crunch" at={wrong} volume={0.4} />
			</AbsoluteFill>
		);
	}
	if (frame < keep - 3) {
		const bub = frame > bubble - 4;
		return (
			<AbsoluteFill>
				<Studio />
				<SvgBox>
					{!bub ? (
						<g>
							<rect x={240} y={300} width={600} height={500} rx={30} fill="#1E3A6A" stroke={UI.cyan} strokeWidth={8} />
							<Dots x={540} y={550} n={44} spread={420} frame={frame} jit={3} color="#7FB8F0" seed={3} />
							<text x={540} y={880} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={UI.cyan}>
								COLD AIR
							</text>
							<rect x={1080} y={300} width={600} height={500} rx={30} fill="#5A2A1E" stroke={UI.orange} strokeWidth={8} />
							<Dots x={1380} y={550} n={16} spread={430} frame={frame} jit={14} color="#FF9A5A" seed={9} />
							<text x={1380} y={880} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={UI.orange}>
								HOT AIR
							</text>
						</g>
					) : (
						<g>
							<rect x={560} y={160} width={800} height={760} rx={20} fill="#3E86C6" stroke={INK} strokeWidth={8} />
							{Array.from({length: 6}, (_, i) => {
								const t = ((frame - bubble) * 0.012 + i / 6) % 1;
								const r = 22 + (i % 3) * 14;
								return <circle key={i} cx={760 + i * 80 + Math.sin(frame * 0.2 + i) * 12} cy={880 - t * 700} r={r} fill="#CFEFFF" opacity={0.85} stroke="#fff" strokeWidth={4} />;
							})}
						</g>
					)}
				</SvgBox>
				<Label text="IT'S THE HEAT" x={960} y={200} frame={frame} at={heat} size={60} color={UI.yellow} />
				{!bub ? <Label text="HOT AIR SPREADS OUT → LIGHTER" x={960} y={960} frame={frame} at={heat + 40} size={46} /> : null}
				<Finish />
				<Sound name="bubbles" at={bubble} volume={0.3} />
			</AbsoluteFill>
		);
	}
	const hot = frame < cool - 3;
	const y = hot ? lerp(760, 520, span(frame, keep, keep + 40)) : lerp(520, 820, span(frame, cool, cool + 50));
	return (
		<AbsoluteFill>
			<Sky top="#86C3EC" bottom="#E8F4FB" />
			<SvgBox>
				<Clouds frame={frame} seed={12} n={5} y1={300} />
				<Hills y={900} seed={2} trees={6} />
				<Balloon x={960} y={y + 260} h={420} frame={frame} kind="sack" noBasket burner={hot} cool={hot ? 0 : span(frame, cool, cool + 30)} />
				<path d={`M 1400 ${hot ? 700 : 400} L 1400 ${hot ? 400 : 700}`} stroke={hot ? UI.green : UI.red} strokeWidth={30} strokeLinecap="round" />
				<path d={hot ? 'M 1340 470 L 1400 390 L 1460 470' : 'M 1340 630 L 1400 710 L 1460 630'} stroke={hot ? UI.green : UI.red} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
			</SvgBox>
			<Label text={hot ? 'HOT = UP' : 'COOL = DOWN'} x={960} y={200} frame={frame} at={hot ? keep : cool} size={64} color={hot ? UI.green : UI.red} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 10 runaway

const Runaway: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const pull = cue(l, 'The pull is so strong');
	const away = cue(l, 'It floats away');
	const down = cue(l, 'And when it finally');
	if (frame < down - 3) {
		const free = span(frame, pull + 30, away + 20, (t) => t * t);
		const tug = frame < pull + 30 ? Math.sin(frame * 0.6) * 10 : 0;
		const bx = lerp(960, 1500, free);
		const by = lerp(820, 120, free);
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#A9C6DC" bottom="#EEF2F4" />}
				angles={[W(960, 540, 1.0, {push: 0.04}), W(1000, 560, 1.25, {pan: [120, -60]})]}
				cuts={[0, pull]}
				world={
					<Svg>
						<Clouds frame={frame} seed={14} n={5} y1={320} />
						<rect x={0} y={860} width={1920} height={220} fill="#D6DCCF" />
						{Array.from({length: 20}, (_, i) => (
							<path key={i} d={`M ${i * 100} 900 l 10 -20 l 10 20`} stroke="#B9C0AE" strokeWidth={4} fill="none" />
						))}
						<Balloon x={bx + tug} y={by} h={380} frame={frame} kind="sack" noBasket sway={1.5} />
						{frame < pull + 30
							? [520, 760, 1200].map((hx, i) => <path key={i} d={`M ${bx + tug - 60 + i * 60} ${by + 10} L ${hx} ${i ? 800 : 720}`} stroke="#6E5A3A" strokeWidth={5} />)
							: [0, 1, 2].map((i) => <path key={i} d={`M ${bx - 60 + i * 60} ${by + 10} q ${20 - i * 20} 60 ${-10 + i * 10} 120`} stroke="#6E5A3A" strokeWidth={5} fill="none" />)}
						<Mini x={760} y={930} s={1.8} seed={5} frame={frame} cheer={frame > pull + 30 ? 1 : 0} />
						<Mini x={1200} y={930} s={1.8} seed={11} frame={frame} cheer={frame > pull + 30 ? 1 : 0} />
						<You x={frame > pull + 30 ? lerp(520, 1300, span(frame, pull + 30, down)) : 520} y={940} size={380} face={frame > pull ? 'shocked' : 'determined'} armL={frame > pull + 30 ? [150, 170] : [130, 150]} armR={frame > pull + 30 ? [150, 170] : [130, 150]} walk={frame > pull + 30 ? frame * 0.08 : undefined} look={[0.4, -0.7]} />
					</Svg>
				}
				over={
					<>
						<Label text="DECEMBER 1782 · BURNING WOOL AND STRAW" x={960} y={220} frame={frame} at={8} until={pull - 3} size={48} />
						<Count from={0} to={1.9} x={960} y={230} size={90} frame={frame} at={away} dur={50} suffix=" MILES" color={UI.yellow} />
					</>
				}
			/>
		);
	}
	return (
		<AbsoluteFill>
			<Sky top="#A9C6DC" bottom="#EEF2F4" />
			<SvgBox>
				<rect x={0} y={760} width={1920} height={320} fill="#C9D0BE" />
				<Balloon x={960} y={880} h={320} frame={frame} kind="sack" noBasket inflate={lerp(0.3, 0.12, span(frame, down + 20, dur))} sway={0} />
				<g transform={`translate(${lerp(1500, 1160, span(frame, down - 3, down + 20))} 900)`}>
					<Mini x={0} y={0} s={2.2} seed={21} frame={frame} />
					<path d={`M -10 -40 L ${-60 - Math.max(0, Math.sin(frame * 0.5)) * 40} ${-10 - Math.max(0, Math.sin(frame * 0.5)) * 20}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
				</g>
			</SvgBox>
			<Label text="A PASSER-BY WRECKS IT" x={960} y={220} frame={frame} at={down + 10} size={56} color={UI.red} />
			<Finish />
			<Sound name="crunch" at={down + 24} volume={0.4} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 11 annonay

const Annonay: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const huge = cue(l, 'A huge balloon');
	const buttons = cue(l, 'eighteen hundred buttons');
	const weigh = cue(l, 'It weighs');
	const flies = cue(l, 'and it flies');
	const inflate = span(frame, 0, huge + 30);
	const rise = span(frame, flies - 10, dur, (t) => t * t);
	return (
		<Shot
			frame={frame}
			dur={dur}
			lines={lines}
			bg={<Sky top="#69B0E6" bottom="#DDEFFA" />}
			angles={[W(960, 540, 1.0, {push: 0.04}), W(960, 380, 2.4, {push: 0.08}), W(960, 560, 1.1, {push: 0.03}), W(960, lerp(540, 380, rise), 1.0, {push: 0.02})]}
			cuts={[0, buttons - 10, weigh - 3, flies - 3]}
			world={
				<Svg>
					<Clouds frame={frame} seed={21} n={5} y1={300} />
					{Array.from({length: 9}, (_, i) => {
						const x = i * 220 - 40;
						const h = 160 + rand(i + 30) * 120;
						return (
							<g key={i}>
								<rect x={x} y={860 - h} width={200} height={h} fill={['#E8D9B8', '#E2C9A0', '#F0E2C4'][i % 3]} stroke={INK} strokeWidth={5} />
								<path d={`M ${x - 10} ${860 - h} L ${x + 100} ${800 - h} L ${x + 210} ${860 - h} Z`} fill="#B5533A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
							</g>
						);
					})}
					<rect x={0} y={860} width={1920} height={220} fill="#C9B48E" />
					<Balloon x={960} y={lerp(830, -300, rise)} h={560} frame={frame} kind="sack" noBasket inflate={0.15 + inflate * 0.85} burner={rise < 0.05} sway={0.5} />
					<Crowd x={960} y={930} w={1900} rows={4} per={30} s={1.0} frame={frame} cheer={rise > 0 ? 1 : 0.2} seed={7} />
				</Svg>
			}
			over={
				<>
					<Label text="4 JUNE 1783 · THE TOWN SQUARE" x={960} y={220} frame={frame} at={8} until={buttons - 12} size={50} />
					<Count from={0} to={1800} x={960} y={230} size={100} frame={frame} at={buttons} dur={36} suffix=" BUTTONS" color={UI.yellow} />
					<Label text="225 KG · ABOUT 3 GROWN MEN" x={960} y={860} frame={frame} at={weigh} until={flies} size={50} />
					<Label text="10 MINUTES · ABOUT A MILE UP" x={960} y={860} frame={frame} at={flies + 10} size={50} color={UI.yellow} />
				</>
			}
		/>
	);
};

// ---------------------------------------------------------------- 12 rival

const Barrel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -60 0 Q -74 -80 -60 -160 L 60 -160 Q 74 -80 60 0 Z" fill="#9A6A3A" stroke={INK} strokeWidth={6} />
		<path d="M -66 -40 L 66 -40 M -68 -120 L 68 -120" stroke="#5A3A1E" strokeWidth={10} />
	</g>
);

const Rival: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const sci = cue(l, 'And a scientist');
	const make = cue(l, 'To make the gas');
	const small = cue(l, 'His first one is small');
	const crowds = cue(l, 'But crowds get so big');
	const today = cue(l, 'Today, the Eiffel');
	if (frame < crowds - 3) {
		const fill = span(frame, sci, small + 20);
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#8FB9D9" bottom="#E6EEF3" />}
				angles={[W(960, 540, 1.0, {push: 0.04}), W(760, 640, 1.5, {push: 0.05}), W(1100, 520, 1.3)]}
				cuts={[0, make - 4, small - 3]}
				world={
					<Svg>
						<rect x={0} y={840} width={1920} height={240} fill="#B9C79E" />
						{[0, 1, 2, 3].map((i) => (
							<g key={i}>
								<Barrel x={420 + i * 150} y={900 + (i % 2) * 20} />
								<path d={`M ${420 + i * 150} ${740 + (i % 2) * 20} Q ${600 + i * 60} 640 1180 ${700 - fill * 120}`} stroke="#7A7A88" strokeWidth={10} fill="none" />
							</g>
						))}
						<Balloon x={1180} y={760} h={360} frame={frame} kind="hydrogen" noBasket inflate={0.15 + fill * 0.85} sway={0.4} />
						{frame > make
							? Array.from({length: 10}, (_, i) => {
									const t = ((frame * 0.02 + i / 10) % 1);
									return <circle key={i} cx={460 + (i % 4) * 150} cy={740 - t * 60} r={8 + t * 8} fill="#fff" opacity={1 - t} />;
								})
							: null}
					</Svg>
				}
				over={
					<>
						<Label text="PARIS · A RIVAL BALLOON" x={960} y={220} frame={frame} at={8} until={make - 4} size={52} />
						<Label text="ACID + SCRAP IRON = HYDROGEN" x={960} y={220} frame={frame} at={make + 6} until={small - 4} size={52} color={UI.cyan} />
						<Label text="IT CAN LIFT ABOUT 20 LB" x={960} y={220} frame={frame} at={small + 10} size={52} color={UI.yellow} />
					</>
				}
			/>
		);
	}
	if (frame < today - 3) {
		const t = span(frame, crowds, today - 3, (x) => x);
		return (
			<AbsoluteFill style={{background: 'linear-gradient(180deg,#0E1430 0%,#2A2A50 100%)'}}>
				<SvgBox>
					{Array.from({length: 60}, (_, i) => (
						<circle key={i} cx={rand(i + 5) * 1920} cy={rand(i + 9) * 500} r={2 + rand(i) * 2} fill="#fff" opacity={0.7} />
					))}
					<circle cx={1600} cy={180} r={60} fill="#F4EAD2" />
					{Array.from({length: 12}, (_, i) => (
						<g key={i}>
							<rect x={i * 170 - 20} y={600 - (i % 3) * 30} width={160} height={400} fill="#1E2240" stroke="#05060F" strokeWidth={4} />
							<rect x={i * 170 + 30} y={660} width={30} height={40} fill="#F2C25A" opacity={0.6} />
						</g>
					))}
					<rect x={0} y={940} width={1920} height={140} fill="#2A2A3E" />
					<Balloon x={lerp(300, 1600, t)} y={700} h={260} frame={frame} kind="hydrogen" noBasket sway={0.4} />
					{[0, 1, 2, 3].map((i) => (
						<g key={i}>
							<Mini x={lerp(300, 1600, t) - 150 + i * 100} y={980} s={1.3} seed={i + 60} frame={frame} />
							<circle cx={lerp(300, 1600, t) - 130 + i * 100} cy={880} r={14} fill="#FFD27A" />
							<circle cx={lerp(300, 1600, t) - 130 + i * 100} cy={880} r={40} fill="#FFD27A" opacity={0.25} />
						</g>
					))}
					{[-110, 110].map((dx) => (
						<path key={dx} d={`M ${lerp(300, 1600, t) + dx} 860 L ${lerp(300, 1600, t) + dx * 0.4} 720`} stroke="#6E5A3A" strokeWidth={4} />
					))}
				</SvgBox>
				<Label text="MOVED SECRETLY, AT NIGHT" x={960} y={220} frame={frame} at={crowds + 10} size={56} color={UI.yellow} />
				<Finish />
			</AbsoluteFill>
		);
	}
	const ghost = span(frame, today, today + 40);
	return (
		<AbsoluteFill>
			<Sky top="#8FB9D9" bottom="#E6EEF3" />
			<SvgBox>
				<rect x={0} y={840} width={1920} height={240} fill="#B9C79E" />
				<Crowd x={960} y={930} w={1900} rows={3} per={34} s={0.9} frame={frame} seed={9} />
				<Balloon x={960} y={760} h={360} frame={frame} kind="hydrogen" noBasket sway={0.4} />
				<g opacity={ghost * 0.85} transform="translate(1460 860)">
					<path d="M -150 0 L -40 -420 L -14 -720 L 14 -720 L 40 -420 L 150 0 M -100 -180 L 100 -180 M -60 -420 L 60 -420 M -60 0 Q 0 -120 60 0" stroke="#5A4E3E" strokeWidth={10} fill="none" strokeDasharray="20 12" />
					<path d="M 0 -720 L 0 -790" stroke="#5A4E3E" strokeWidth={8} />
				</g>
			</SvgBox>
			<Label text="TODAY: THE EIFFEL TOWER" x={960} y={220} frame={frame} at={today + 6} size={56} color={UI.yellow} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 13 pitchforks

const Horse: React.FC<{x: number; y: number; s?: number; frame: number; seed: number}> = ({x, y, s = 1, frame, seed}) => {
	const g = Math.sin(frame * 0.6 + seed) * 22;
	return (
		<g transform={`translate(${x} ${y + Math.abs(Math.sin(frame * 0.6 + seed)) * -10}) scale(${s})`}>
			{[-50, -30, 40, 60].map((lx, i) => (
				<path key={i} d={`M ${lx} -60 l ${i % 2 ? g : -g} 60`} stroke="#5A3A22" strokeWidth={10} strokeLinecap="round" />
			))}
			<ellipse cx={0} cy={-80} rx={80} ry={36} fill="#8A5A32" stroke={INK} strokeWidth={5} />
			<path d="M 60 -100 L 100 -160 L 130 -150 L 110 -100 Z" fill="#8A5A32" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			<path d="M -80 -90 Q -120 -80 -110 -40" stroke="#3A2414" strokeWidth={10} fill="none" />
			<Mini x={-4} y={-104} s={0.9} seed={seed + 80} frame={frame} />
		</g>
	);
};

const Pitchforks: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const comes = cue(l, 'and comes down');
	const vill = cue(l, 'And the villagers');
	const attack = cue(l, 'They attack it');
	if (frame < comes - 3) {
		const t = span(frame, 0, comes, (x) => x);
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<Sky top="#7FB6E2" bottom="#E0EFF8" />}
				angles={[W(960, 540, 1.0, {push: 0.03, pan: [80, 0]})]}
				world={
					<Svg>
						<Clouds frame={frame} seed={16} n={6} speed={-2} y1={360} />
						<Hills y={820} seed={13} trees={12} />
						<Balloon x={lerp(700, 1300, t)} y={480} h={280} frame={frame} kind="hydrogen" noBasket sway={0.8} />
						{[0, 1, 2].map((i) => (
							<Horse key={i} x={lerp(200 + i * 200, 800 + i * 200, t)} y={980} s={1.1} frame={frame} seed={i * 5} />
						))}
					</Svg>
				}
				over={<Label text="45 MINUTES · CHASED ON HORSEBACK" x={960} y={220} frame={frame} at={10} size={50} color={UI.yellow} />}
			/>
		);
	}
	return (
		<AbsoluteFill>
			<SvgBox>
				<Gonesse frame={frame} at={attack} land={vill} />
			</SvgBox>
			<Label text="A VILLAGE 13 MILES AWAY" x={960} y={220} frame={frame} at={comes + 6} until={vill + 10} size={52} />
			<Label text="REPORTEDLY TERRIFIED" x={960} y={220} frame={frame} at={vill + 14} size={56} color={UI.red} />
			<Finish />
			<Sound name="thud" at={vill} volume={0.4} />
			<Sound name="crowd" at={attack - 10} volume={0.3} />
			<Sound name="vanish" at={attack + 40} volume={0.35} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 14 question

const Question: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const can = cue(l, 'Can a living thing');
	const poison = cue(l, 'Maybe the air is poison');
	const breathe = cue(l, "Maybe you can't breathe");
	const nobody = cue(l, 'Nobody knows');
	const before = cue(l, 'And before any person');
	const up = span(frame, 0, dur, (t) => t);
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, #5A2030 0%, #A0506A ${20 + up * 10}%, #6FB4E8 60%, #DDF0FB 100%)`}}>
			<SvgBox>
				<Clouds frame={frame} seed={30} n={6} y0={600} y1={900} />
				<g opacity={0.5 + Math.sin(frame * 0.1) * 0.15}>
					<rect x={0} y={0} width={1920} height={360} fill="#7A2A3A" opacity={0.4} />
				</g>
				<text x={960} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={420} fill="#FFF3D6" opacity={0.25 + 0.2 * span(frame, can, can + 30)} transform={`rotate(${Math.sin(frame * 0.05) * 4} 960 420)`}>
					?
				</text>
				<g transform={`translate(${960 + Math.sin(frame * 0.04) * 30} ${lerp(980, 760, up)})`}>
					<Balloon x={0} y={0} h={260} frame={frame} kind="blue" />
				</g>
			</SvgBox>
			<Label text="CAN ANYTHING ALIVE SURVIVE UP THERE?" x={960} y={220} frame={frame} at={can} until={poison - 3} size={54} color={UI.yellow} />
			<Label text="POISON AIR?" x={560} y={300} frame={frame} at={poison} until={before} size={56} color={UI.red} />
			<Label text="NO AIR AT ALL?" x={1360} y={300} frame={frame} at={breathe} until={before} size={56} color={UI.red} />
			<Big text="NOBODY KNOWS" x={960} y={460} size={110} frame={frame} at={nobody} until={before} />
			<Label text="SOMEONE HAS TO FIND OUT" x={960} y={220} frame={frame} at={before + 6} size={56} color={UI.yellow} />
			<Finish />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 15 criminals

const Criminals: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const send = cue(l, 'Send up two prisoners');
	const wrong = cue(l, 'If something goes wrong');
	const end = cue(l, 'But in the end');
	if (frame < end - 3) {
		return (
			<AbsoluteFill style={{background: '#3A2A50'}}>
				<SvgBox>
					<Paper x={960} y={560} w={1100} h={700} rot={1} seal>
						<text x={0} y={-230} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fontWeight={700} fill="#2A1E3A">
							BY ORDER OF THE KING
						</text>
						<text x={0} y={-140} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={52} fill="#2A1E3A">
							Send up two prisoners.
						</text>
					</Paper>
					{frame > send
						? [0, 1].map((i) => (
								<g key={i} transform={`translate(${780 + i * 360} 880)`} opacity={span(frame, send, send + 12)}>
									<Mini x={0} y={0} s={3.2} seed={i * 13 + 2} frame={frame} />
									<path d="M -60 -170 q 60 30 120 0" stroke="#7A7A88" strokeWidth={10} fill="none" />
									<circle cx={-60} cy={-170} r={14} fill="none" stroke="#7A7A88" strokeWidth={8} />
									<circle cx={60} cy={-170} r={14} fill="none" stroke="#7A7A88" strokeWidth={8} />
								</g>
							))
						: null}
				</SvgBox>
				<Label text="IF IT GOES WRONG... WELL." x={960} y={200} frame={frame} at={wrong + 4} size={52} color={UI.yellow} />
				<Finish />
			</AbsoluteFill>
		);
	}
	const w = span(frame, end, end + 70, (t) => t);
	return (
		<AbsoluteFill style={{background: '#3A2A50'}}>
			<SvgBox>
				<Paper x={960} y={420} w={900} h={420} rot={1} seal>
					<text x={0} y={-60} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={52} fill="#2A1E3A">
						Send up two prisoners.
					</text>
				</Paper>
				<g transform={`translate(960 430) rotate(-12) scale(${pop(frame, end, 300)})`}>
					<rect x={-300} y={-80} width={600} height={160} rx={16} fill="none" stroke={UI.red} strokeWidth={16} />
					<text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill={UI.red}>
						NOT YET
					</text>
				</g>
				<rect x={0} y={860} width={1920} height={220} fill="#2A1E3A" />
				<Sheep x={lerp(-200, 620, w)} y={940} s={1.3} frame={frame} />
				<Duck x={lerp(-500, 980, w)} y={940} s={1.3} frame={frame} />
				<Rooster x={lerp(-800, 1300, w)} y={940} s={1.2} frame={frame} />
			</SvgBox>
			<Finish />
			<Sound name="thud" at={end} volume={0.5} />
			<Sound name="steps" at={end + 6} volume={0.3} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 16 crew

const CrewCard: React.FC<{x: number; p: number; title: string; sub: string; color: string; children: React.ReactNode}> = ({x, p, title, sub, color, children}) => (
	<g transform={`translate(${x} 540) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
		<rect x={-200} y={-300} width={400} height={600} rx={30} fill={color} stroke={INK} strokeWidth={10} />
		<rect x={-170} y={-270} width={340} height={300} rx={20} fill="#BFE0F5" />
		<g transform="translate(0 0)">{children}</g>
		<text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={UI.cream} stroke={INK} strokeWidth={8} paintOrder="stroke">
			{title}
		</text>
		{sub.split('|').map((s, i) => (
			<text key={i} y={175 + i * 46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={UI.cream}>
				{s}
			</text>
		))}
	</g>
);

const CrewShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const sheep = cue(l, 'A sheep,');
	const name = cue(l, 'Its name is');
	const duck = cue(l, 'A duck,');
	const rooster = cue(l, 'And a rooster');
	const you = cue(l, 'Plus, in this story');
	return (
		<AbsoluteFill>
			<Studio />
			<SvgBox>
				<CrewCard x={270} p={pop(frame, sheep, 220)} title={frame > name ? 'MONTAUCIEL' : 'THE SHEEP'} sub={frame > name ? '"CLIMB-TO-THE-SKY"|BODY A BIT LIKE OURS' : 'BODY A BIT LIKE OURS'} color="#3E6AB0">
					<Sheep x={-30} y={10} s={1.25} frame={frame} />
				</CrewCard>
				<CrewCard x={730} p={pop(frame, duck, 220)} title="THE DUCK" sub="FLIES HIGH ANYWAY|(THE CONTROL)" color="#2E8A6A">
					<Duck x={-20} y={0} s={1.3} frame={frame} quack={frame > duck && frame < duck + 20 ? 1 : 0} />
				</CrewCard>
				<CrewCard x={1190} p={pop(frame, rooster, 220)} title="THE ROOSTER" sub="NEVER FLIES HIGH" color="#B0503A">
					<Rooster x={-10} y={10} s={1.2} frame={frame} />
				</CrewCard>
				<CrewCard x={1650} p={pop(frame, you, 220)} title="YOU" sub="(IN THIS STORY)" color="#E07A2A">
					<You x={0} y={20} size={270} face="shocked" still />
				</CrewCard>
			</SvgBox>
			<Finish />
			<Sound name="pop" at={sheep} volume={0.3} />
			<Sound name="squeak" at={duck + 6} volume={0.25} />
			<Sound name="pop" at={rooster} volume={0.3} />
			<Sound name="appear" at={you} volume={0.35} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- 17 balloon

const BalloonShot: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const l = L(lines);
	const holds = cue(l, 'It holds about');
	const blue = cue(l, "It's sky blue");
	const varnish = cue(l, "And it's painted");
	const eleventh = cue(l, 'On the eleventh');
	const eight = cue(l, 'Eight days later');
	if (frame < eleventh - 3) {
		const paint = span(frame, blue - 30, varnish + 10, (t) => t);
		const edge = lerp(300, 1620, paint);
		return (
			<Shot
				frame={frame}
				dur={dur}
				lines={lines}
				bg={<AbsoluteFill style={{background: '#D9C7A6'}} />}
				angles={[W(960, 540, 1.0, {push: 0.03}), W(960, 500, 1.25, {push: 0.04}), W(1000, 560, 1.15, {pan: [80, 0]}), W(960, 600, 1.1)]}
				cuts={[0, holds - 3, blue - 3, varnish - 3]}
				world={
					<Svg>
						<defs>
							<clipPath id="paintL">
								<rect x={0} y={0} width={edge} height={1080} />
							</clipPath>
						</defs>
						{Array.from({length: 10}, (_, i) => (
							<rect key={i} x={i * 200} y={0} width={8} height={1080} fill="#C9B590" />
						))}
						<rect x={0} y={900} width={1920} height={180} fill="#9A7A52" />
						<rect x={180} y={60} width={30} height={860} fill="#7A5232" stroke={INK} strokeWidth={5} />
						<rect x={1710} y={60} width={30} height={860} fill="#7A5232" stroke={INK} strokeWidth={5} />
						<rect x={180} y={60} width={1560} height={30} fill="#7A5232" stroke={INK} strokeWidth={5} />
						<path d="M 960 90 L 960 140" stroke="#6E5A3A" strokeWidth={8} />
						<g style={{filter: 'grayscale(1) sepia(0.6) brightness(1.15)'}}>
							<Balloon x={960} y={940} h={700} frame={frame} kind="blue" noBasket sway={0} />
						</g>
						<g clipPath="url(#paintL)">
							<Balloon x={960} y={940} h={700} frame={frame} kind="blue" noBasket sway={0} />
						</g>
						{paint > 0 && paint < 1 ? (
							<g>
								<path d={`M ${edge} ${420 + Math.sin(frame * 0.5) * 160} L ${edge + 150} 720`} stroke="#8E6430" strokeWidth={14} strokeLinecap="round" />
								<rect x={edge - 30} y={330 + Math.sin(frame * 0.5) * 160} width={60} height={90} rx={10} fill="#3E86D6" stroke={INK} strokeWidth={5} />
							</g>
						) : null}
						<You x={paint > 0 && paint < 1 ? edge + 190 : 1560} y={980} size={360} face="happy" look={[-0.8, -0.4]} armL={paint > 0 && paint < 1 ? [130, 150] : [20, 40]} walk={paint > 0 && paint < 1 ? frame * 0.03 : undefined} />
					</Svg>
				}
				over={
					<>
						<Label text="BUILT WITH A WALLPAPER MAKER" x={960} y={210} frame={frame} at={8} until={holds - 3} size={52} />
						<Count from={0} to={1000} x={960} y={220} size={90} frame={frame} at={holds} dur={36} suffix=" M³ OF HOT AIR" color={UI.yellow} />
						<Label text="VARNISH: TO HELP STOP FIRE" x={960} y={880} frame={frame} at={varnish + 6} size={50} color={UI.orange} />
					</>
				}
			/>
		);
	}
	const days = [
		{d: '11', t: 'TEST', at: eleventh},
		{d: '19', t: 'THE REAL THING', at: eight},
	];
	return (
		<AbsoluteFill>
			<Studio />
			<SvgBox>
				{days.map((x, i) => {
					const p = pop(frame, x.at, 220);
					return (
						<g key={i} transform={`translate(${620 + i * 680} 520) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
							<rect x={-230} y={-260} width={460} height={520} rx={30} fill="#F4EAD2" stroke={INK} strokeWidth={10} />
							<rect x={-230} y={-260} width={460} height={110} rx={30} fill={i ? UI.red : '#3E86D6'} stroke={INK} strokeWidth={10} />
							<text y={-185} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={UI.cream}>
								SEPTEMBER
							</text>
							<text y={90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={240} fill={INK}>
								{x.d}
							</text>
							<text y={200} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={i ? UI.red : '#2E5A9E'}>
								{x.t}
							</text>
						</g>
					);
				})}
			</SvgBox>
			<Finish />
			<Sound name="pop" at={eleventh} volume={0.3} />
			<Sound name="pop" at={eight} volume={0.4} />
		</AbsoluteFill>
	);
};

export const SCENES_A: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	mill: Mill4,
	laundry: Laundry,
	gibraltar: Gibraltar,
	box: BoxShot,
	letter: Letter,
	wrong: Wrong,
	runaway: Runaway,
	annonay: Annonay,
	rival: Rival,
	pitchforks: Pitchforks,
	question: Question,
	criminals: Criminals,
	crew: CrewShot,
	balloon: BalloonShot,
};

export {T};
