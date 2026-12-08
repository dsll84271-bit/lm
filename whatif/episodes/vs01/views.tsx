import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAP, CamG, Figs, Figure, Glow, Grade, Grain, HEAD, Local, Svg, View} from '../vkit/engine';
import {Fig, VH, VW, cl, ease, figGeom, lerp, ramp, rnd} from '../vkit/m';
import {Bench, Bug, Clock, Dish, Dust, Flask, Glass, Lamp, Shelf, Skyline, Swarm, Txt, Wall, WindowFrame, mix} from './props';

const n = (v: unknown) => Number(v ?? 0);
/** draw the glass in the figure's front hand (local coords), tilted towards the lips by `tip` (0..1) */
const glassIn = (level: number, t: number, tip: number) => (L: Local) => (
	<g transform={`translate(${L.hdL[0] + 4} ${L.hdL[1] + 30}) rotate(${-62 * tip})`}>
		<Glass level={level} t={t} />
	</g>
);

// 1 ---------------------------------------------------------------------------
const Hook: View = ({frame, lay}) => {
	const drink = n(lay.v?.drink);
	const h = lay.figs[0];
	const gw = figGeom(h).hands[0];
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#050A18" bottom="#0B1630" floor="#04060C" panel="#1B2A48" />
					<WindowFrame x={330} y={560} w={300} h={380} sky={['#02040C', '#0E2148']} id="hk">
						<circle cx={420} cy={640} r={34} fill="#DCE8FF" opacity={0.9} />
						<Skyline x={330} y={900} w={300} color="#050914" lit={0.8} />
					</WindowFrame>
					<Shelf x={700} y={700} w={340} tint="#7FB2FF" />
					<Glow x={gw[0]} y={gw[1] - 40} r={260} color="#5BF0B4" a={0.55} id="hkg" />
					<Figs lay={lay} fronts={{hero: glassIn(lerp(0.85, 0.55, drink), frame, drink)}} />
				</CamG>
				<Grade tint="#3A6CFF" a={0.12} vig={0.85} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 2 ---------------------------------------------------------------------------
const Chalk: React.FC<{x: number; y: number; s: number; show: number; children: string}> = ({x, y, s, show, children}) => {
	const len = children.length;
	const k = Math.ceil(len * cl(show * 1.4));
	return (
		<Txt x={x} y={y} size={s} font={CAP} weight={800} color="#F1EEE3" anchor="start" opacity={0.92}>
			{children.slice(0, k)}
		</Txt>
	);
};
const Dogma: View = ({frame, lay}) => {
	const [a, b, c] = [n(lay.v?.s0), n(lay.v?.s1), n(lay.v?.s2)];
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#4A2E16" bottom="#8A5A2C" floor="#24170C" panel="#2A1A0C" />
					{/* morning sun shafts */}
					<path d="M1080 120 L1080 520 L300 1300 L-60 1300 Z" fill="#FFD9A0" opacity={0.08} />
					<rect x={130} y={300} width={820} height={560} rx={8} fill="#5A3A1E" />
					<rect x={146} y={316} width={788} height={528} fill="#1E2A22" />
					<rect x={146} y={316} width={788} height={528} fill="url(#boardsmudge)" opacity={0.25} />
					<defs>
						<radialGradient id="boardsmudge" cx="0.4" cy="0.4" r="0.8">
							<stop offset="0" stopColor="#9AB" />
							<stop offset="1" stopColor="#000" stopOpacity={0} />
						</radialGradient>
					</defs>
					<rect x={146} y={846} width={788} height={14} fill="#3A2614" />
					<Txt x={200} y={430} size={84} font={CAP} weight={800} color="#F7D774" anchor="start">
						ULCERS =
					</Txt>
					<line x1={200} y1={450} x2={560} y2={450} stroke="#F7D774" strokeWidth={5} opacity={0.8} />
					<Chalk x={200} y={560} s={70} show={a}>
						1. STRESS
					</Chalk>
					<Chalk x={200} y={680} s={70} show={b}>
						2. SPICY FOOD
					</Chalk>
					<Chalk x={200} y={800} s={70} show={c}>
						3. TOO MUCH ACID
					</Chalk>
					{/* doodles */}
					<g opacity={a} stroke="#F1EEE3" strokeWidth={6} fill="none" strokeLinecap="round">
						<path d="M760 500 l-30 40 l24 0 l-26 44" />
					</g>
					<g opacity={b} transform="translate(800 640) rotate(-20)">
						<path d="M0 0 q40 -10 70 20 q-30 20 -70 -20 z" fill="#E8553F" />
						<path d="M0 0 q-8 -16 4 -22" stroke="#6BBF59" strokeWidth={6} fill="none" />
					</g>
					<g opacity={c}>
						<path d="M860 730 q-22 34 0 46 q22 -12 0 -46 z" fill="#B9F06A" />
					</g>
					<Figs lay={lay} />
				</CamG>
				<Grade tint="#FFB060" a={0.1} vig={0.6} />
				<Dust frame={frame} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 3 ---------------------------------------------------------------------------
const Microscope: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} fill="#0A0B0E">
		<rect x={-70} y={-16} width={150} height={16} rx={4} />
		<path d="M30 -16 L30 -150 Q30 -175 5 -185 L-8 -170 Q12 -160 12 -140 L12 -16 Z" />
		<rect x={-50} y={-90} width={90} height={12} />
		<g transform="rotate(-28 -20 -150)">
			<rect x={-34} y={-250} width={28} height={110} rx={6} />
			<rect x={-38} y={-262} width={36} height={16} rx={4} />
		</g>
		<rect x={-30} y={-130} width={22} height={40} />
		<circle cx={-19} cy={-84} r={6} fill="#FFD27A" opacity={0.9} />
	</g>
);
const Spiral: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (n(v.micro)) {
		const t = n(v.f);
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<Svg>
					<CamG cam={lay.cam}>
						<defs>
							<radialGradient id="fieldG" cx="0.5" cy="0.5" r="0.5">
								<stop offset="0" stopColor="#F6C2B4" />
								<stop offset="0.75" stopColor="#E59A8E" />
								<stop offset="1" stopColor="#7A3A36" />
							</radialGradient>
							<clipPath id="fieldC">
								<circle cx={540} cy={820} r={380} />
							</clipPath>
						</defs>
						<circle cx={540} cy={820} r={380} fill="url(#fieldG)" />
						<g clipPath="url(#fieldC)">
							{/* stomach-lining cells */}
							{Array.from({length: 60}).map((_, i) => {
								const R = rnd(i + 11);
								const cx = 160 + R() * 760;
								const cy = 440 + R() * 760;
								return <ellipse key={i} cx={cx} cy={cy} rx={46 + R() * 20} ry={34 + R() * 14} fill="#F0B1A4" stroke="#C97D74" strokeWidth={3} opacity={0.85} transform={`rotate(${R() * 180} ${cx} ${cy})`} />;
							})}
							{Array.from({length: 60}).map((_, i) => {
								const R = rnd(i + 11);
								const cx = 160 + R() * 760;
								const cy = 440 + R() * 760;
								return <circle key={`n${i}`} cx={cx + 6} cy={cy - 4} r={9} fill="#9B4F6E" opacity={0.6} />;
							})}
							<Swarm cx={540} cy={820} r={330} n={14} t={t} s={0.95} show={n(v.bugs)} />
						</g>
						<circle cx={540} cy={820} r={380} fill="none" stroke="#000" strokeWidth={40} />
						<circle cx={540} cy={820} r={360} fill="none" stroke="#000" strokeWidth={8} opacity={0.4} />
					</CamG>
					<Grain frame={frame} a={0.05} />
				</Svg>
			</AbsoluteFill>
		);
	}
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#3F2A14" bottom="#7A5428" floor="#1E140A" panel="#2A1A0C" />
					<WindowFrame x={90} y={420} w={300} h={420} sky={['#7EC3F0', '#F6D9A6']} id="pth" frame="#1A1008">
						<path d="M90 760 Q240 730 390 770 L390 840 L90 840 Z" fill="#4C8FB8" />
						<Skyline x={90} y={760} w={300} color="#5D6E7E" />
					</WindowFrame>
					{/* hospital door sign (text in the world) */}
					<rect x={590} y={520} width={260} height={120} rx={6} fill="#E9E1C8" />
					<Txt x={720} y={572} size={34} font={CAP} weight={800} color="#1F2A36">
						ROYAL PERTH
					</Txt>
					<Txt x={720} y={620} size={34} font={CAP} weight={800} color="#1F2A36">
						HOSPITAL
					</Txt>
					<Lamp x={640} y={700} color="#FFD58A" id="pl" len={360} cone={200} />
					<Bench x0={460} x1={1000} y={1010} top="#5A4026" color="#160E07" />
					<Microscope x={600} y={1000} s={1.1} />
					{/* slides + jars */}
					<rect x={740} y={984} width={80} height={10} fill="#DDEEFF" opacity={0.7} />
					<Flask x={900} y={996} s={0.45} level={0.3} label="" />
					{/* stool */}
					<g fill="#0B0705">
						<rect x={360} y={1110} width={110} height={16} />
						<rect x={372} y={1126} width={12} height={174} />
						<rect x={446} y={1126} width={12} height={174} />
					</g>
					<Figs lay={lay} />
				</CamG>
				<Grade tint="#FFB060" a={0.08} vig={0.6} />
				<Dust frame={frame} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 4 ---------------------------------------------------------------------------
const Laugh: View = ({frame, lay}) => {
	const a = n(lay.v?.a);
	const b = n(lay.v?.b);
	const shakeOn = ramp(frame, a + 10, 12);
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<rect x={-500} y={-500} width={2100} height={3000} fill="#120A24" />
					{/* tiers */}
					{[800, 1030, 1280].map((y, i) => (
						<g key={y}>
							<rect x={-200} y={y - 12} width={1500} height={420} fill={['#1D1238', '#24163F', '#2B1A48'][i]} />
							<rect x={-200} y={y - 12} width={1500} height={6} fill="#C9A2FF" opacity={0.25} />
						</g>
					))}
					{/* projector screen with the slide */}
					<rect x={300} y={200} width={600} height={360} fill="#E9F2FF" />
					<rect x={300} y={200} width={600} height={360} fill="none" stroke="#0A0612" strokeWidth={10} />
					<Bug x={600} y={360} s={1.9} rot={-12} t={frame} glow={0.6} color="#2DBF86" />
					<Txt x={600} y={530} size={38} font={CAP} weight={800} color="#1C2230">
						BACTERIA → ULCERS?
					</Txt>
					<path d="M600 0 L400 200 L800 200 Z" fill="#E9F2FF" opacity={0.05} />
					<Figs lay={lay} />
					{/* HA HA */}
					{[0, 1, 2, 3, 4, 5].map((i) => {
						const k = ramp(frame, a + 12 + i * 9, 8) * (1 - ramp(frame, a + 40 + i * 9, 10));
						return k > 0 ? (
							<Txt key={i} x={180 + ((i * 167) % 760)} y={700 + ((i * 113) % 420) - k * 30} size={54} color="#F7B731" opacity={k * shakeOn} rot={(i % 2 ? -1 : 1) * 10}>
								HA!
							</Txt>
						) : null;
					})}
					{/* lectern in the foreground */}
					<path d="M60 1400 L330 1400 L300 1700 L90 1700 Z" fill="#05030A" />
					<rect x={40} y={1380} width={310} height={30} fill="#0A0614" />
				</CamG>
				<Grade tint="#8060FF" a={0.12} vig={0.75} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
	void b;
};

// 5 ---------------------------------------------------------------------------
const Thirty: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const count = n(v.count);
	const nothing = n(v.nothing);
	const binT = n(v.binT);
	const clock = n(v.clock);
	const dishes = Array.from({length: 30}).map((_, i) => ({x: 500 + (i % 6) * 80, y: 760 + Math.floor(i / 6) * 58, i}));
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#0B1626" bottom="#1C3048" floor="#060A10" panel="#24405E" />
					{/* fluorescent tubes */}
					{[260, 760].map((x) => (
						<g key={x}>
							<rect x={x} y={150} width={300} height={16} rx={8} fill="#E8F6FF" />
							<path d={`M${x} 166 L${x - 200} 1300 L${x + 500} 1300 L${x + 300} 166 Z`} fill="#BFE3FF" opacity={0.05} />
						</g>
					))}
					{/* tally board */}
					<rect x={150} y={300} width={410} height={170} fill="#E8EEF2" />
					<rect x={150} y={300} width={410} height={170} fill="none" stroke="#0A0F16" strokeWidth={8} />
					<Txt x={180} y={360} size={36} font={CAP} weight={800} color="#2A3A4A" anchor="start">
						SAMPLES
					</Txt>
					<Txt x={530} y={448} size={96} font={HEAD} color={count >= 30 ? '#C6332A' : '#1B2733'} anchor="end">
						{String(count)}
					</Txt>
					<Txt x={180} y={448} size={40} font={CAP} weight={800} color="#C6332A" anchor="start" opacity={nothing}>
						0 GROWTH
					</Txt>
					<Clock x={820} y={380} r={70} h={9 + clock * 48} m={clock * 48 * 60} />
					<Txt x={820} y={500} size={34} font={CAP} weight={800} color="#BFE3FF" opacity={clock}>
						+48 HRS
					</Txt>
					<Bench x0={430} x1={1000} y={1000} top="#3A4A5E" color="#0A0F16" />
					{/* dishes stack on a rack, slide into the bin */}
					<rect x={470} y={730} width={500} height={6} fill="#4A5C72" />
					{dishes.map((d) => {
						const shown = count > d.i;
						if (!shown) return null;
						const k = cl(binT * 1.6 - (29 - d.i) * 0.02);
						const x = lerp(d.x, 280, ease(k));
						const y = lerp(d.y, 1080, ease(k)) - Math.sin(k * Math.PI) * 120;
						return k < 0.98 ? <Dish key={d.i} x={x} y={y} r={30} seed={d.i} /> : null;
					})}
					{dishes.map((d) =>
						count > d.i && nothing > 0 && binT < 0.05 ? (
							<g key={`x${d.i}`} stroke="#E8553F" strokeWidth={5} opacity={nothing}>
								<line x1={d.x - 12} y1={d.y - 12} x2={d.x + 12} y2={d.y + 4} />
								<line x1={d.x + 12} y1={d.y - 12} x2={d.x - 12} y2={d.y + 4} />
							</g>
						) : null,
					)}
					{/* discard bin */}
					<path d="M150 1000 L410 1000 L390 1300 L170 1300 Z" fill="#141C26" />
					<rect x={140} y={990} width={280} height={22} fill="#2A3A4C" />
					<rect x={160} y={1080} width={240} height={80} fill="#F2D24B" />
					<Txt x={280} y={1114} size={30} font={CAP} weight={800} color="#1A1A1A">
						DISCARD
					</Txt>
					<Txt x={280} y={1148} size={26} font={CAP} weight={800} color="#1A1A1A">
						AFTER 2 DAYS
					</Txt>
					<Figs lay={lay} />
				</CamG>
				<Grade tint="#4A90FF" a={0.14} vig={0.7} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 6 ---------------------------------------------------------------------------
const DAYS = ['THU', 'FRI', 'SAT', 'SUN', 'MON'];
const Weekend: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const day = n(v.day);
	const grow = n(v.grow);
	const zoomIn = n(v.zoomIn);
	if (n(v.doughT) > 0.5) {
		const rise = n(v.rise);
		return (
			<AbsoluteFill>
				<Svg>
					<CamG cam={lay.cam}>
						<Wall top="#2A1A0E" bottom="#5A3A1C" floor="#1A1008" />
						<WindowFrame x={640} y={300} w={300} h={300} sky={['#050A1A', '#1A2A50']} id="dw">
							<circle cx={720} cy={380} r={36} fill="#E6EEFF" />
						</WindowFrame>
						<Clock x={250} y={420} r={80} h={9 + rise * 9} m={rise * 9 * 60} />
						<rect x={140} y={1180} width={800} height={30} fill="#3A2614" />
						{/* bowl + dough rising */}
						<path d={`M300 ${1000 - rise * 260} Q540 ${780 - rise * 340} 780 ${1000 - rise * 260} L780 1010 L300 1010 Z`} fill="#F2E3C4" />
						<path d={`M330 ${990 - rise * 250} Q540 ${810 - rise * 330} 750 ${990 - rise * 250}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} />
						<path d="M250 1000 L830 1000 Q800 1180 540 1180 Q280 1180 250 1000 Z" fill="#B5502E" />
						<rect x={240} y={990} width={600} height={20} rx={10} fill="#D2683E" />
						<Txt x={540} y={1110} size={44} font={CAP} weight={800} color="#FBE7D2" opacity={0.85}>
							OVERNIGHT
						</Txt>
					</CamG>
					<Grade tint="#FFB060" a={0.1} />
					<Grain frame={frame} />
				</Svg>
			</AbsoluteFill>
		);
	}
	// sky cycles day/night with the days; then warm lamp comes on at the discovery
	const ph = (day % 1) * Math.PI * 2;
	const dayness = day >= 4 ? 1 : 0.5 + 0.5 * Math.cos(ph);
	const sky0 = mix('#08122A', '#7EC3F0', dayness);
	const sky1 = mix('#1A2A50', '#F6D9A6', dayness);
	const warm = grow;
	const di = Math.min(4, Math.floor(day + 0.0001));
	const flip = day % 1;
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top={mix('#0B1626', '#3F2A14', warm)} bottom={mix('#1C3048', '#7A5428', warm)} floor="#0A0A0C" panel="#2A3A4C" />
					<WindowFrame x={600} y={360} w={340} h={400} sky={[sky0, sky1]} id="wk">
						<circle cx={780} cy={460 + Math.sin(ph) * 60} r={34} fill={dayness > 0.5 ? '#FFF2C0' : '#E6EEFF'} />
						<Skyline x={600} y={760} w={340} color={mix('#0A1020', '#6D7E8E', dayness)} lit={1 - dayness} />
					</WindowFrame>
					{/* calendar (text in the world) */}
					<rect x={130} y={330} width={300} height={310} rx={8} fill="#F4F1E8" />
					<rect x={130} y={330} width={300} height={70} rx={8} fill="#C6332A" />
					<Txt x={280} y={380} size={40} font={CAP} weight={800} color="#fff">
						1982
					</Txt>
					<Txt x={280} y={560} size={120} font={HEAD} color="#1B2733" opacity={1 - Math.max(0, flip - 0.7) * 3}>
						{DAYS[di]}
					</Txt>
					{flip > 0.7 && di < 4 ? <rect x={130} y={400} width={300} height={240 * (flip - 0.7) * 3.3} fill="#E4E0D4" /> : null}
					<Lamp x={560} y={760} color="#FFD58A" on={warm} id="wkl" len={320} cone={170} />
					<Bench x0={300} x1={1000} y={1060} top="#3A4A5E" color="#0A0F16" />
					<Dish x={560} y={1036} r={70} colonies={grow} glow={grow} seed={31} />
					<Txt x={560} y={1100} size={26} font={CAP} weight={800} color="#E8EEF2" opacity={0.85}>
						SAMPLE 31
					</Txt>
					{grow > 0.2 ? <Swarm cx={560} cy={1010} r={60} n={6} t={frame} s={0.22 * zoomIn} show={zoomIn} /> : null}
					<Figs lay={lay} />
				</CamG>
				<Grade tint={warm > 0.5 ? '#FFB060' : '#4A90FF'} a={0.1} vig={0.7} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 7 ---------------------------------------------------------------------------
const Rejected: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.close)) {
		const send = n(v.send);
		return (
			<AbsoluteFill>
				<Svg>
					<CamG cam={lay.cam}>
						<Wall top="#2E2216" bottom="#5C4426" floor="#1A120A" panel="#2A1E10" />
						<WindowFrame x={560} y={380} w={360} h={420} sky={['#7EC3F0', '#F6D9A6']} id="rj" frame="#1A1008">
							<Skyline x={560} y={780} w={360} color="#5D6E7E" />
						</WindowFrame>
						<Lamp x={720} y={820} color="#FFD58A" id="rjl" len={240} cone={150} />
						<Bench x0={440} x1={980} y={1030} top="#5A4026" color="#160E07" />
						{/* envelope heading off to the experts */}
						<g transform={`translate(${lerp(640, 1300, ease(send))} ${lerp(1000, 640, ease(send))}) rotate(${-20 * send})`}>
							<rect x={-70} y={-46} width={140} height={92} fill="#EFE6CF" />
							<path d="M-70 -46 L0 10 L70 -46" stroke="#B8AD92" strokeWidth={4} fill="none" />
							<rect x={30} y={-36} width={30} height={30} fill="#C6332A" />
						</g>
						<g fill="#0B0705">
							<rect x={320} y={1110} width={130} height={16} />
							<rect x={334} y={1126} width={12} height={174} />
							<rect x={424} y={1126} width={12} height={174} />
						</g>
						<Figs lay={lay} />
					</CamG>
					<Grade tint="#FFB060" a={0.08} />
					<Grain frame={frame} />
				</Svg>
			</AbsoluteFill>
		);
	}
	const stamp = n(v.stamp);
	const rank = n(v.rank);
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<rect x={-500} y={-500} width={2100} height={3000} fill="#2A1C10" />
					<rect x={160} y={300} width={760} height={1060} fill="#F4EEDC" transform="rotate(-2 540 830)" />
					<g transform="rotate(-2 540 830)">
						<Txt x={540} y={400} size={36} font={CAP} weight={800} color="#1F2A36">
							GASTROENTEROLOGICAL SOCIETY
						</Txt>
						<Txt x={540} y={446} size={36} font={CAP} weight={800} color="#1F2A36">
							OF AUSTRALIA · 1983
						</Txt>
						<line x1={210} y1={480} x2={870} y2={480} stroke="#1F2A36" strokeWidth={3} />
						{[540, 580, 860].map((y) => (
							<rect key={y} x={220} y={y} width={y === 860 ? 300 : 620} height={14} rx={7} fill="#C9C0A8" />
						))}
						{/* ranking: 100 entries, theirs at the bottom */}
						<g opacity={rank}>
							<Txt x={260} y={950} size={44} font={CAP} weight={800} color="#1F2A36" anchor="start">
								RANKING
							</Txt>
							{Array.from({length: 10}).map((_, i) => (
								<rect key={i} x={260} y={980 + i * 30} width={460} height={22} fill={i === 9 ? '#C6332A' : '#D8D0B8'} />
							))}
							<Txt x={740} y={1268} size={46} font={HEAD} color="#C6332A" anchor="start">
								BOTTOM 10%
							</Txt>
							<path d={`M${730} ${1000 + rank * 250} l-20 -10 l0 20 z`} fill="#C6332A" />
						</g>
					</g>
					{/* the stamp */}
					<g opacity={stamp} transform={`translate(540 720) rotate(-12) scale(${lerp(1.8, 1, stamp)})`}>
						<rect x={-320} y={-90} width={640} height={180} rx={14} fill="none" stroke="#C6332A" strokeWidth={14} />
						<Txt x={0} y={52} size={140} font={HEAD} color="#C6332A" spacing={8}>
							REJECTED
						</Txt>
					</g>
				</CamG>
				<Grade tint="#FFB060" a={0.06} vig={0.7} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 8 ---------------------------------------------------------------------------
const Piglet: React.FC<{x: number; y: number; s?: number; t: number; flip?: boolean; look?: number}> = ({x, y, s = 1, t, flip, look = 0}) => {
	const b = Math.abs(Math.sin(t * 0.5)) * 8 * (1 - look);
	return (
		<g transform={`translate(${x} ${y - b}) scale(${flip ? -s : s} ${s})`}>
			<ellipse cx={0} cy={-60} rx={80} ry={52} fill="#F3A6B5" />
			<ellipse cx={-10} cy={-80} rx={50} ry={18} fill="#FFD0DA" opacity={0.6} />
			{[-50, -20, 30, 55].map((lx, i) => (
				<rect key={i} x={lx} y={-20} width={14} height={22 + (i % 2 ? Math.sin(t * 0.5) * 4 : -Math.sin(t * 0.5) * 4) * (1 - look)} rx={5} fill="#D9849A" />
			))}
			<g transform={`translate(70 ${-70 - look * 14}) rotate(${-look * 20})`}>
				<circle cx={0} cy={0} r={40} fill="#F3A6B5" />
				<ellipse cx={30} cy={8} rx={16} ry={13} fill="#E78CA0" />
				<circle cx={26} cy={6} r={3} fill="#7A3446" />
				<circle cx={35} cy={9} r={3} fill="#7A3446" />
				<circle cx={6} cy={-10} r={5} fill="#1A0A10" />
				<path d="M-14 -30 l-6 -24 l20 14 z" fill="#E78CA0" />
			</g>
			<path d="M-80 -70 q-20 -10 -12 -24 q8 10 -4 18" stroke="#D9849A" strokeWidth={5} fill="none" />
		</g>
	);
};
const Piglets: View = ({frame, lay}) => {
	const look = n(lay.v?.look);
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<rect x={-500} y={-500} width={2100} height={1800} fill="#8FC7E8" />
					<path d="M-400 900 Q300 760 1500 900 L1500 1400 L-400 1400 Z" fill="#7FAF5A" />
					<Wall top="#00000000" bottom="#00000000" floorY={1300} floor="#5E4024" tiles={false} />
					<circle cx={880} cy={420} r={70} fill="#FFF0B0" />
					{/* barn + pen */}
					<path d="M80 1000 L80 760 L250 640 L420 760 L420 1000 Z" fill="#8E3A2A" />
					<rect x={200} y={860} width={100} height={140} fill="#4A1C14" />
					{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
						<rect key={i} x={-20 + i * 160} y={1130} width={18} height={180} fill="#A57A48" />
					))}
					<rect x={-40} y={1160} width={1200} height={16} fill="#B88C58" />
					<rect x={-40} y={1230} width={1200} height={16} fill="#B88C58" />
					<Piglet x={200 + Math.sin(frame * 0.08) * 40} y={1290} s={0.9} t={frame} look={look} />
					<Piglet x={480 + Math.sin(frame * 0.07 + 2) * 30} y={1290} s={0.8} t={frame + 9} flip look={look} />
					<Piglet x={340 + Math.sin(frame * 0.05 + 4) * 30} y={1250} s={0.62} t={frame + 4} look={look} />
					{look > 0 ? (
						<Txt x={300} y={1070} size={72} color="#fff" opacity={look} stroke="#000">
							OINK!
						</Txt>
					) : null}
					<Figs
						lay={lay}
						fronts={{
							hero: (L) => (
								<g transform={`translate(${L.hdL[0]} ${L.hdL[1] - 10})`}>
									<rect x={-24} y={-96} width={128} height={140} rx={6} fill="#8A5A2A" />
									<rect x={-16} y={-86} width={112} height={122} fill="#F6F2E6" />
									{/* text is mirrored back when the figure faces left, so it always reads */}
									<g transform={lay.figs.find((q) => q.id === 'hero')?.flip ? 'translate(80 0) scale(-1 1)' : undefined}>
										<text x={40} y={-48} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={22} fill="#1B2733">
											PIGLETS
										</text>
										<text x={40} y={-10} textAnchor="middle" fontFamily={CAP} fontWeight={800} fontSize={20} fill="#2E8F4A" opacity={look}>
											HEALTHY
										</text>
									</g>
								</g>
							),
						}}
					/>
				</CamG>
				<Grade tint="#FFE0A0" a={0.06} vig={0.45} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 9 ---------------------------------------------------------------------------
const Drink: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const pour = n(v.pour);
	const lift = n(v.lift);
	const sip = n(v.sip);
	const h = lay.figs[0];
	const hd = figGeom(h).hands[0];
	const glassLevel = lift > 0 ? Math.max(0, 0.8 * (1 - sip * 0.9 * cl((frame - 80) / 40))) : 0.8 * pour;
	const pouring = pour > 0 && pour < 1 && lift === 0;
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#040814" bottom="#0A1530" floor="#03050A" panel="#16243F" />
					<WindowFrame x={120} y={420} w={260} h={360} sky={['#02040C', '#0E2148']} id="dr">
						<circle cx={300} cy={500} r={30} fill="#DCE8FF" />
						<Skyline x={120} y={760} w={260} color="#050914" lit={0.8} />
					</WindowFrame>
					<Lamp x={680} y={640} color="#BFD8FF" id="drl" len={440} cone={220} />
					<Shelf x={560} y={560} w={420} tint="#7FB2FF" />
					<Bench x0={520} x1={1000} y={1060} top="#2A3A52" color="#05080F" />
					{/* flask tips to pour into the glass on the bench, then the glass is lifted */}
					<Flask x={lerp(710, 690, pour)} y={1046 - Math.sin(Math.min(1, pour * 1.2) * Math.PI) * 120} s={0.9} level={lerp(0.7, 0.4, pour)} tilt={-Math.sin(Math.min(1, pour * 1.2) * Math.PI) * 95} />
					{pouring ? <path d={`M610 ${930} Q600 990 600 1040`} stroke="#5BF0B4" strokeWidth={8} fill="none" opacity={0.85} /> : null}
					{lift === 0 ? (
						<g transform="translate(600 1046)">
							<Glass level={glassLevel} t={frame} />
						</g>
					) : null}
					<Glow x={lift > 0 ? hd[0] : 600} y={lift > 0 ? hd[1] - 30 : 1010} r={240} color="#5BF0B4" a={0.4} id="drg" />
					<Figs lay={lay} fronts={lift > 0 ? {hero: glassIn(glassLevel, frame, sip)} : undefined} />
				</CamG>
				<Grade tint="#3A6CFF" a={0.16} vig={0.85} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 10 --------------------------------------------------------------------------
const Sick: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const stink = n(v.stink);
	const light = n(v.light);
	const hero = lay.figs.find((f) => f.id === 'hero') as Fig;
	const hg = figGeom(hero);
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#060A18" bottom="#101C38" floor="#05070C" panel="#1A2846" />
					<WindowFrame x={500} y={360} w={300} h={320} sky={['#02040C', '#0E2148']} id="sk">
						<circle cx={600} cy={440} r={26} fill="#DCE8FF" />
					</WindowFrame>
					{/* bathroom door at right: light floods when he runs */}
					<rect x={900} y={700} width={200} height={600} fill="#04060A" />
					<rect x={900} y={700} width={200 * light} height={600} fill="#FFE7B0" opacity={0.9} />
					{/* bedside clock-calendar */}
					<rect x={170} y={380} width={250} height={180} rx={10} fill="#0E1626" stroke="#2A3E60" strokeWidth={4} />
					<Txt x={295} y={500} size={86} font={HEAD} color="#E8553F">
						{`DAY ${n(v.day)}`}
					</Txt>
					{/* bed */}
					<rect x={260} y={1000} width={600} height={120} rx={20} fill="#1D2C4C" />
					<rect x={240} y={940} width={40} height={360} fill="#0B1222" />
					<rect x={840} y={980} width={36} height={320} fill="#0B1222" />
					<Figs lay={lay} />
					<rect x={280} y={1040} width={560} height={110} rx={24} fill="#2A3D66" />
					<path d="M280 1060 Q560 1010 840 1060" stroke="#3E5688" strokeWidth={6} fill="none" />
					{/* breath */}
					{stink > 0 ? (
						<g opacity={stink} stroke="#8FE35A" strokeWidth={6} fill="none" strokeLinecap="round">
							{[0, 1, 2].map((i) => (
								<path key={i} d={`M${hg.head[0] + 34 + i * 26} ${hg.head[1] + 10 - i * 30} q14 -16 0 -32 q-14 -16 0 -32`} transform={`translate(${Math.sin(frame * 0.2 + i) * 6} 0)`} />
							))}
						</g>
					) : null}
				</CamG>
				<Grade tint="#3A6CFF" a={0.18} vig={0.85} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 11 --------------------------------------------------------------------------
const Scope: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const red = n(v.red);
	const bug = n(v.bug);
	const D = lay.figs.find((f) => f.id === 'path') as Fig;
	const H = lay.figs.find((f) => f.id === 'hero') as Fig;
	const dh = figGeom(D).hands[0];
	const hh = figGeom(H).head;
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#08101E" bottom="#152640" floor="#05080E" panel="#1E3250" />
					{/* monitor */}
					<rect x={260} y={320} width={600} height={450} rx={16} fill="#0A0F18" />
					<defs>
						<radialGradient id="stomachG" cx="0.5" cy="0.5" r="0.6">
							<stop offset="0" stopColor={mix('#E9A6A0', '#FF4A3A', red)} />
							<stop offset="0.7" stopColor={mix('#B8645E', '#B3201A', red)} />
							<stop offset="1" stopColor="#2A0806" />
						</radialGradient>
						<clipPath id="monC">
							<rect x={280} y={340} width={560} height={410} rx={8} />
						</clipPath>
					</defs>
					<g clipPath="url(#monC)">
						<rect x={280} y={340} width={560} height={410} fill="url(#stomachG)" />
						{/* folds of the stomach lining, swelling */}
						{Array.from({length: 7}).map((_, i) => (
							<path
								key={i}
								d={`M${280 + i * 90} 340 Q${330 + i * 90 + Math.sin(frame * 0.05 + i) * 10} 545 ${280 + i * 90} 750`}
								stroke={mix('#8E3E3A', '#7A0E0A', red)}
								strokeWidth={14 + red * 14 + Math.sin(frame * 0.12 + i) * 3 * red}
								fill="none"
								opacity={0.6}
							/>
						))}
						<Swarm cx={560} cy={560} r={200} n={9} t={frame} s={0.62} show={bug} />
						<ellipse cx={560} cy={545} rx={300} ry={230} fill="none" stroke="#000" strokeWidth={90} opacity={0.5} />
					</g>
					<rect x={300} y={350} width={210} height={64} rx={6} fill="#000" opacity={0.55} />
					<Txt x={405} y={400} size={40} font={CAP} weight={800} color="#E8553F">
						DAY 8
					</Txt>
					<circle cx={820} cy={370} r={8} fill="#E8553F" opacity={frame % 30 < 15 ? 1 : 0.3} />
					<rect x={540} y={770} width={40} height={130} fill="#0A0F18" />
					{/* exam table */}
					<rect x={140} y={1140} width={600} height={40} rx={10} fill="#3A4A66" />
					<rect x={180} y={1180} width={30} height={120} fill="#0B111C" />
					<rect x={660} y={1180} width={30} height={120} fill="#0B111C" />
					<Figs lay={lay} />
					{/* scope cable from the doctor's hand to the mouth */}
					<path d={`M${dh[0]} ${dh[1]} Q${(dh[0] + hh[0]) / 2} ${hh[1] - 80} ${hh[0] + 20} ${hh[1] - 10}`} stroke="#1A2334" strokeWidth={9} fill="none" />
					<path d={`M${dh[0]} ${dh[1]} Q${dh[0] + 120} ${dh[1] - 260} 580 900`} stroke="#1A2334" strokeWidth={7} fill="none" />
				</CamG>
				<Grade tint="#3A6CFF" a={0.12} vig={0.8} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 12 --------------------------------------------------------------------------
const Right: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.mode)) {
		const dawn = n(v.dawn);
		return (
			<AbsoluteFill>
				<Svg>
					<CamG cam={lay.cam}>
						<Wall top={mix('#0B1626', '#7A4A1E', dawn)} bottom={mix('#1C3048', '#E89A4A', dawn)} floor="#1A1008" panel="#3A2410" />
						<WindowFrame x={290} y={300} w={500} h={640} sky={[mix('#0E2148', '#FFB46A', dawn), mix('#1A2A50', '#FFE7B0', dawn)]} id="rt" frame="#140A04">
							<circle cx={540} cy={lerp(1000, 720, dawn)} r={110} fill="#FFF2C0" />
							<Skyline x={290} y={900} w={500} color={mix('#050914', '#7A4A2A', dawn)} />
						</WindowFrame>
						<path d={`M290 300 L790 300 L1300 1300 L-200 1300 Z`} fill="#FFD9A0" opacity={0.12 * dawn} />
						<Figs lay={lay} />
					</CamG>
					<Grade tint="#FFB060" a={0.1 * dawn} vig={0.55} />
					<Dust frame={frame} a={0.6 * dawn} />
					<Grain frame={frame} />
				</Svg>
			</AbsoluteFill>
		);
	}
	const bugs = n(v.bugs);
	const pills = n(v.pills);
	const g = n(v.g);
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<Wall top="#3A2410" bottom="#8A5A2C" floor="#24170C" panel="#2A1A0C" />
					{/* medical poster: stomach (text in the world) */}
					<rect x={170} y={330} width={740} height={820} rx={10} fill="#F4EEDC" />
					<Txt x={540} y={420} size={60} font={CAP} weight={800} color="#1F2A36">
						STOMACH
					</Txt>
					<path d="M470 470 Q430 560 470 640 Q520 760 450 880 Q560 1060 760 940 Q860 860 760 720 Q680 620 600 560 Q560 500 560 470 Z" fill="#E59A8E" stroke="#9E4E46" strokeWidth={8} />
					<Swarm cx={640} cy={790} r={130} n={8} t={frame} s={0.5} show={bugs} />
					{/* capsules falling in */}
					{[0, 1, 2].map((i) => {
						const k = cl(pills * 1.5 - i * 0.25);
						return k > 0 ? (
							<g key={i} transform={`translate(${560 + i * 70} ${lerp(300, 760 + i * 30, ease(k))}) rotate(${40 + i * 30 + g * 3})`}>
								<rect x={-40} y={-16} width={80} height={32} rx={16} fill="#F2F2F2" />
								<rect x={0} y={-16} width={40} height={32} rx={16} fill="#E8553F" />
								<rect x={0} y={-16} width={20} height={32} fill="#E8553F" />
							</g>
						) : null;
					})}
					{/* antibiotic box */}
					<rect x={600} y={1080} width={330} height={220} rx={8} fill="#FFFFFF" />
					<rect x={600} y={1080} width={330} height={60} rx={8} fill="#2E8F4A" />
					<Txt x={765} y={1124} size={38} font={CAP} weight={800} color="#fff">
						ANTIBIOTICS
					</Txt>
					<Txt x={765} y={1200} size={30} font={CAP} weight={800} color="#2E8F4A">
						14 DAY COURSE
					</Txt>
				</CamG>
				<Grade tint="#FFB060" a={0.08} vig={0.6} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 13 --------------------------------------------------------------------------
const Nobel: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.mode)) {
		const yr = n(v.yr);
		const y = Math.round(lerp(1984, 2005, ease(yr)));
		return (
			<AbsoluteFill>
				<Svg>
					<CamG cam={lay.cam}>
						<rect x={-500} y={-500} width={2100} height={3000} fill="#1A1206" />
						<Glow x={540} y={730} r={600} color="#F2C14E" a={0.35} id="ng" />
						<rect x={200} y={560} width={680} height={340} rx={24} fill="#0D0904" stroke="#E9B949" strokeWidth={6} />
						<line x1={200} y1={730} x2={880} y2={730} stroke="#000" strokeWidth={6} />
						<Txt x={540} y={820} size={260} font={HEAD} color="#F7D774">
							{String(y)}
						</Txt>
						<Txt x={540} y={1000} size={64} font={CAP} weight={800} color="#F7D774" opacity={yr}>
							+21 YEARS
						</Txt>
					</CamG>
					<Grain frame={frame} />
				</Svg>
			</AbsoluteFill>
		);
	}
	const won = n(v.won);
	const H = lay.figs.find((f) => f.id === 'hero') as Fig;
	const hd = figGeom(H).hands[0];
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<rect x={-500} y={-500} width={2100} height={3000} fill="#1A0F06" />
					{/* stage curtains and gold light */}
					<path d="M-100 150 Q120 700 60 1300 L-100 1300 Z" fill="#5A1414" />
					<path d="M1180 150 Q960 700 1020 1300 L1180 1300 Z" fill="#5A1414" />
					<Glow x={640} y={900} r={560} color="#F2C14E" a={0.45} id="nb" />
					<rect x={210} y={300} width={660} height={170} fill="#0D0904" stroke="#E9B949" strokeWidth={5} />
					<Txt x={540} y={410} size={76} font={HEAD} color="#F7D774" spacing={4}>
						NOBEL PRIZE 2005
					</Txt>
					<rect x={-100} y={1300} width={1300} height={60} fill="#3A2410" />
					<rect x={-100} y={1300} width={1300} height={6} fill="#F7D774" opacity={0.5} />
					<Figs lay={lay} />
					{won > 0 ? (
						<g transform={`translate(${hd[0]} ${hd[1] - 20})`} opacity={won}>
							<circle r={34} fill="#F2C14E" stroke="#FFE7A0" strokeWidth={4} />
							<circle r={22} fill="none" stroke="#B88A20" strokeWidth={3} />
							<Glow x={0} y={0} r={120} color="#FFE7A0" a={0.6} id="mg" />
						</g>
					) : null}
					{/* confetti of light */}
					{won > 0
						? Array.from({length: 30}).map((_, i) => {
								const R = rnd(i + 70);
								const x = R() * 1080;
								const y = ((R() * 1300 + frame * (2 + R() * 3)) % 1300) + 0;
								return <rect key={i} x={x} y={y} width={8} height={14} fill={i % 2 ? '#F7D774' : '#FFFFFF'} opacity={0.7 * won} transform={`rotate(${frame * 4 + i * 30} ${x} ${y})`} />;
						  })
						: null}
				</CamG>
				<Grade tint="#FFB060" a={0.1} vig={0.6} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

// 14 --------------------------------------------------------------------------
const Name: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.mode)) {
		const [a, b] = [n(v.n1), n(v.n2)];
		return (
			<AbsoluteFill>
				<Svg>
					<CamG cam={lay.cam}>
						<rect x={-500} y={-500} width={2100} height={3000} fill="#120A04" />
						<Glow x={540} y={820} r={640} color="#F2C14E" a={0.3} id="nmg" />
						{/* medal close-up */}
						<circle cx={540} cy={820} r={430} fill="#C9962E" />
						<circle cx={540} cy={820} r={410} fill="#E9B949" />
						<circle cx={540} cy={820} r={360} fill="none" stroke="#B88A20" strokeWidth={6} />
						<path d="M200 620 A360 360 0 0 1 760 500" stroke="#FFF1B8" strokeWidth={10} fill="none" opacity={0.6} />
						<Txt x={540} y={650} size={34} font={CAP} weight={800} color="#7A5A12" spacing={3}>
							PHYSIOLOGY OR MEDICINE
						</Txt>
						<g opacity={a}>
							<Txt x={540} y={782} size={70} font={HEAD} color="#5A3E06" spacing={4}>
								BARRY MARSHALL
							</Txt>
						</g>
						<g opacity={b}>
							<Txt x={540} y={912} size={70} font={HEAD} color="#5A3E06" spacing={4}>
								ROBIN WARREN
							</Txt>
						</g>
						<Bug x={540} y={1040} s={0.9} t={frame} color="#7A5A12" glow={0} />
					</CamG>
					<Grain frame={frame} />
				</Svg>
			</AbsoluteFill>
		);
	}
	const lit = n(v.lit);
	const cols = 6;
	const rows = 6;
	return (
		<AbsoluteFill>
			<Svg>
				<CamG cam={lay.cam}>
					<rect x={-500} y={-500} width={2100} height={3000} fill="#05070C" />
					<Glow x={540} y={820} r={700} color="#2E6AFF" a={0.2} id="crg" />
					{Array.from({length: cols * rows}).map((_, i) => {
						const c = i % cols;
						const r = Math.floor(i / cols);
						const x = 175 + c * 146 + (r % 2 ? 22 : -22);
						const y = 560 + r * 128;
						const carrier = (c + r) % 2 === 0;
						const f: Fig = {id: `p${i}`, x, y, s: 0.46, pose: 'stand', color: '#26324A', rim: carrier && lit > 0 ? '#5BF0B4' : '#4A5B7A', hair: (['side', 'bun', 'long', 'bald'] as const)[(i * 7) % 4], flip: (i * 3) % 2 === 0};
						const gh = figGeom(f);
						return (
							<g key={i}>
								<Figure f={f} />
								{carrier && lit > 0 ? (
									<g opacity={lit}>
										<circle cx={gh.hip[0]} cy={gh.hip[1] - 40} r={28} fill="#5BF0B4" opacity={0.35} />
										<Bug x={gh.hip[0]} y={gh.hip[1] - 40} s={0.22} t={frame + i * 3} glow={0} />
									</g>
								) : null}
							</g>
						);
					})}
					<Txt x={540} y={1340} size={64} font={HEAD} color="#5BF0B4" opacity={lit} spacing={4}>
						ABOUT 1 IN 2 PEOPLE
					</Txt>
				</CamG>
				<Grade tint="#3A6CFF" a={0.08} vig={0.75} />
				<Grain frame={frame} />
			</Svg>
		</AbsoluteFill>
	);
};

export const VIEWS: Record<string, View> = {hook: Hook, dogma: Dogma, spiral: Spiral, laugh: Laugh, thirty: Thirty, weekend: Weekend, rejected: Rejected, piglets: Piglets, drink: Drink, sick: Sick, scope: Scope, right: Right, nobel: Nobel, name: Name};
void VH;
void VW;
