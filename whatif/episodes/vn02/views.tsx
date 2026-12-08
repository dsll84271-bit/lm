import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAP, CamG, Figure, Glow, Grade, Grain, HEAD, Local, Svg, View} from '../vkit/engine';
import {Fig, Layout, VH, VW, cl, figGeom, lerp, rnd} from '../vkit/m';
import {Txt, mix} from '../vs01/props';
import {FLOOR, Kit} from './shots';

// NBA Story 02 drawings. Players are silhouettes in plain team colours with a number: no faces, no logos.
const n = (v: unknown) => Number(v ?? 0);
const GOLD = '#F5B82E';
const RED = '#FF4B3E';
const GREEN = '#3DDC84';
const KITS = {
	DAL: {body: '#0A4F9E', trim: '#B8C4CA', num: '#FFFFFF'},
	LAL: {body: '#4B2584', trim: GOLD, num: GOLD},
	SAS: {body: '#C9D1D6', trim: '#1A1A1A', num: '#111111'},
};
const kitColours = (k: Kit) => {
	if (k.b == null || k.team !== 'LAL') return KITS[k.team];
	return {body: mix(KITS.DAL.body, KITS.LAL.body, k.b), trim: mix(KITS.DAL.trim, KITS.LAL.trim, k.b), num: mix(KITS.DAL.num, KITS.LAL.num, k.b)};
};

/** A silhouette in a jersey and shorts. */
const Player: React.FC<{f: Fig; kit?: Kit}> = ({f, kit}) => {
	if (!kit) return <Figure f={f} />;
	const L = (figGeom(f) as unknown as {local: Local}).local;
	const c = kitColours(kit);
	const {top, hipL, hipR} = L;
	const hip = L.hip;
	const at = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
	const kn0 = at(hipL, L.knee0, 0.62);
	const kn1 = at(hipR, L.knee1, 0.62);
	const cx = (top[0] + (hipL[0] + hipR[0]) / 2) / 2;
	const cy = top[1] + (hip - top[1]) * 0.52 + 16;
	return (
		<Figure f={f}>
			<path d={`M${hipR[0] - 25} ${hip - 4} L${hipL[0] + 25} ${hip - 4} L${kn0[0] + 15} ${kn0[1]} L${kn1[0] - 15} ${kn1[1]} Z`} fill={c.body} />
			<path d={`M${hipR[0] - 25} ${hip - 4} L${hipL[0] + 25} ${hip - 4}`} stroke={c.trim} strokeWidth={4} />
			<path d={`M${top[0] - 22} ${top[1] + 4} L${top[0] - 8} ${top[1] + 4} L${top[0]} ${top[1] + 18} L${top[0] + 8} ${top[1] + 4} L${top[0] + 22} ${top[1] + 4} L${hipL[0] + 21} ${hip + 2} L${hipR[0] - 21} ${hip + 2} Z`} fill={c.body} stroke={c.trim} strokeWidth={3} />
			{kit.num ? (
				<g transform={f.flip ? `translate(${2 * cx} 0) scale(-1 1)` : undefined}>
					<text x={cx} y={cy} fontFamily={HEAD} fontSize={kit.num.length > 1 ? 40 : 46} fill={c.num} textAnchor="middle" stroke={c.trim === c.num ? '#000' : c.trim} strokeWidth={1.5} paintOrder="stroke">
						{kit.num}
					</text>
				</g>
			) : null}
		</Figure>
	);
};
const Players: React.FC<{lay: Layout}> = ({lay}) => {
	const k = (lay.v?.k ?? {}) as Record<string, Kit>;
	return (
		<>
			{[...lay.figs]
				.sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0))
				.map((f) => (
					<Player key={f.id} f={f} kit={k[f.id]} />
				))}
		</>
	);
};

const Ball: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 24, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<circle r={r} fill="#E2772E" stroke="#5A2A0C" strokeWidth={2} />
		<path d={`M${-r} 0 L${r} 0 M0 ${-r} L0 ${r} M${-r * 0.7} ${-r * 0.7} Q0 0 ${-r * 0.7} ${r * 0.7} M${r * 0.7} ${-r * 0.7} Q0 0 ${r * 0.7} ${r * 0.7}`} stroke="#5A2A0C" strokeWidth={2} fill="none" />
		<circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.3} fill="#FFB27A" opacity={0.35} />
	</g>
);

/** Arena: dark bowl, crowd in the stands, hanging lights, wooden court. `tint` colours the crowd and haze. */
const Arena: React.FC<{tint: string; id: string; crowd?: number; floor?: number}> = ({tint, id, crowd = 1, floor = FLOOR}) => {
	const R = rnd(id.length * 7 + 3);
	const heads: React.ReactNode[] = [];
	for (let r = 0; r < 7; r++) {
		const y = 560 + r * 78;
		for (let x = -400 + (r % 2) * 17; x < 1500; x += 34) {
			const a = R();
			if (a > crowd) continue;
			heads.push(<circle key={`${r}_${x}`} cx={x + R() * 6} cy={y - R() * 8} r={9 + r * 0.6} fill={mix('#06070B', tint, 0.18 + R() * 0.2)} />);
		}
	}
	return (
		<g>
			<defs>
				<linearGradient id={`ar${id}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#030308" />
					<stop offset="0.6" stopColor={mix('#05060C', tint, 0.25)} />
					<stop offset="1" stopColor={mix('#05060C', tint, 0.1)} />
				</linearGradient>
				<linearGradient id={`fl${id}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#8A5A32" />
					<stop offset="1" stopColor="#3A2414" />
				</linearGradient>
			</defs>
			<rect x={-2000} y={-2000} width={VW + 4000} height={floor + 2000} fill={`url(#ar${id})`} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<g key={i}>
					<rect x={-300 + i * 330} y={150} width={60} height={14} rx={4} fill="#20232C" />
					<Glow x={-270 + i * 330} y={170} r={120} color="#FFF4DA" a={0.35} id={`lt${id}${i}`} />
				</g>
			))}
			{heads}
			{[0, 1, 2, 3, 4, 5, 6].map((r) => (
				<rect key={r} x={-2000} y={566 + r * 78} width={VW + 4000} height={6} fill="#000" opacity={0.45} />
			))}
			<rect x={-2000} y={floor - 160} width={VW + 4000} height={160} fill="#05060A" />
			<rect x={-2000} y={floor - 160} width={VW + 4000} height={8} fill={tint} opacity={0.5} />
			<rect x={-2000} y={floor} width={VW + 4000} height={2000} fill={`url(#fl${id})`} />
			<g stroke="#F2E3C4" strokeOpacity={0.3} strokeWidth={4} fill="none">
				<line x1={-2000} y1={floor + 40} x2={VW + 2000} y2={floor + 40} />
				<ellipse cx={540} cy={floor + 260} rx={620} ry={170} />
				<line x1={540} y1={floor + 40} x2={540} y2={floor + 700} />
			</g>
			<g stroke="#000" strokeOpacity={0.12} strokeWidth={2}>
				{Array.from({length: 24}).map((_, i) => (
					<line key={i} x1={-400 + i * 80} y1={floor} x2={-1400 + i * 160} y2={floor + 900} />
				))}
			</g>
		</g>
	);
};
const Spot: React.FC<{x: number; color?: string; a?: number; id: string; floor?: number}> = ({x, color = '#FFF1CF', a = 0.22, id, floor = FLOOR}) => (
	<g>
		<defs>
			<linearGradient id={`sp${id}`} x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stopColor={color} stopOpacity={0} />
				<stop offset="1" stopColor={color} stopOpacity={a} />
			</linearGradient>
		</defs>
		<path d={`M${x - 40} -400 L${x + 40} -400 L${x + 260} ${floor} L${x - 260} ${floor} Z`} fill={`url(#sp${id})`} />
		<ellipse cx={x} cy={floor + 10} rx={260} ry={50} fill={color} opacity={a * 1.4} />
	</g>
);
const Panel: React.FC<{x: number; y: number; w: number; h: number; a?: number; edge?: string}> = ({x, y, w, h, a = 1, edge = '#2C3346'}) => (
	<g opacity={a}>
		<rect x={x} y={y} width={w} height={h} rx={22} fill="#07090F" opacity={0.86} />
		<rect x={x} y={y} width={w} height={h} rx={22} fill="none" stroke={edge} strokeWidth={4} />
	</g>
);
/** gold cup on a black base */
const Cup: React.FC<{x: number; y: number; s?: number; ghost?: number}> = ({x, y, s = 1, ghost = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<g opacity={1 - ghost}>
			<path d="M-70 -260 L70 -260 Q70 -150 0 -120 Q-70 -150 -70 -260 Z" fill={GOLD} />
			<path d="M-70 -240 Q-120 -230 -100 -180 Q-90 -160 -60 -160" stroke={GOLD} strokeWidth={12} fill="none" />
			<path d="M70 -240 Q120 -230 100 -180 Q90 -160 60 -160" stroke={GOLD} strokeWidth={12} fill="none" />
			<rect x={-14} y={-124} width={28} height={60} fill="#D49A1E" />
			<rect x={-60} y={-66} width={120} height={22} rx={4} fill={GOLD} />
			<rect x={-80} y={-44} width={160} height={44} rx={6} fill="#14161C" />
			<path d="M-50 -250 Q-40 -170 -10 -140" stroke="#FFF1B8" strokeWidth={8} fill="none" opacity={0.6} />
		</g>
		{ghost > 0 ? (
			<g opacity={ghost} fill="none" stroke="#9AA3B5" strokeWidth={4} strokeDasharray="14 10">
				<path d="M-70 -260 L70 -260 Q70 -150 0 -120 Q-70 -150 -70 -260 Z" />
				<rect x={-80} y={-44} width={160} height={44} rx={6} />
			</g>
		) : null}
	</g>
);
/** silver shield trophy */
const Shield: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		
		<path d="M-80 -280 L80 -280 L80 -180 Q80 -110 0 -80 Q-80 -110 -80 -180 Z" fill="#C9D3DC" />
		<path d="M-56 -256 L56 -256 L56 -184 Q56 -130 0 -108 Q-56 -130 -56 -184 Z" fill="none" stroke="#8B98A6" strokeWidth={6} />
		<path d="M-60 -270 L-30 -270 L-60 -200 Z" fill="#fff" opacity={0.5} />
		<rect x={-14} y={-84} width={28} height={40} fill="#9AA6B2" />
		<rect x={-80} y={-44} width={160} height={44} rx={6} fill="#14161C" />
	</g>
);
/** a pill-shaped button */
const Pill: React.FC<{x0: number; x1: number; y0: number; y1: number; color: string; a: number; label: string}> = ({x0, x1, y0, y1, color, a, label}) => (
	<g opacity={0.25 + 0.75 * a} transform={`translate(${(x0 + x1) / 2} ${(y0 + y1) / 2}) scale(${0.85 + 0.15 * a}) translate(${-(x0 + x1) / 2} ${-(y0 + y1) / 2})`}>
		<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={(y1 - y0) / 2} fill={color} />
		<rect x={x0} y={y0} width={x1 - x0} height={(y1 - y0) / 2} rx={(y1 - y0) / 4} fill="#fff" opacity={0.12} />
		<Txt x={(x0 + x1) / 2} y={(y0 + y1) / 2 + 44} size={124} color="#fff" stroke="#000">
			{label}
		</Txt>
	</g>
);
const Scene: React.FC<{frame: number; tint: string; grade?: number; children: React.ReactNode; hud?: React.ReactNode; cam: Layout['cam']}> = ({frame, tint, grade = 0.1, children, hud, cam}) => (
	<AbsoluteFill style={{background: '#000'}}>
		<Svg>
			<CamG cam={cam}>{children}</CamG>
			{hud}
			<Grade tint={tint} a={grade} vig={0.78} />
			<Grain frame={frame} a={0.05} />
		</Svg>
	</AbsoluteFill>
);
const pop = (t: number) => 0.6 + 0.4 * cl(t) + Math.sin(cl(t) * Math.PI) * 0.12;
const Pop: React.FC<{t: number; x: number; y: number; children: React.ReactNode}> = ({t, x, y, children}) =>
	t <= 0 ? null : (
		<g opacity={cl(t * 1.5)} transform={`translate(${x} ${y}) scale(${pop(t)}) translate(${-x} ${-y})`}>
			{children}
		</g>
	);

// 1 ---------------------------------------------------------------------------
const Hook: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const zero = n(v.zero);
	return (
		<Scene frame={frame} tint="#7A4BFF" cam={lay.cam}>
			<Arena tint="#6B3FD0" id="hk" crowd={0.8} />
			<Spot x={540} id="hk" a={0.24} />
			<Players lay={lay} />
			<Panel x={130} y={270} w={820} h={480} a={Math.max(n(v.led), zero) * 0.95} />
			<Txt x={540} y={350} size={44} font={CAP} weight={800} color="#A9B3C7" spacing={4} opacity={cl(n(v.led) * 2)}>
				2025–26 SEASON
			</Txt>
			<Pop t={n(v.led)} x={540} y={450}>
				<Txt x={540} y={470} size={84} color={GOLD} spacing={2}>
					#1 IN SCORING
				</Txt>
			</Pop>
			<Pop t={zero} x={540} y={640}>
				<Txt x={540} y={572} size={48} font={CAP} weight={800} color="#E8ECF4" spacing={2}>
					1ST-PLACE MVP VOTES
				</Txt>
				<Glow x={540} y={660} r={150} color={RED} a={0.5 * zero} id="hkz" />
				<Txt x={540} y={722} size={150} color={RED} stroke="#000">
					0
				</Txt>
			</Pop>
		</Scene>
	);
};

// 2 ---------------------------------------------------------------------------
const More: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const L = lay.figs[0];
	const h = figGeom(L).hands[0];
	const by = lerp(h[1] + 22, FLOOR - 24, n(v.ball));
	const val = lerp(33.5, 35.9, cl(n(v.roll)));
	return (
		<Scene frame={frame} tint="#7A4BFF" cam={lay.cam}>
			<Arena tint="#6B3FD0" id="mo" />
			<Spot x={330} id="mo" a={0.2} />
			<ellipse cx={h[0] + 6} cy={FLOOR + 4} rx={26 * (0.6 + 0.4 * n(v.ball))} ry={6} fill="#000" opacity={0.5} />
			<Players lay={lay} />
			<Ball x={h[0] + 8} y={by} rot={frame * 9} />
			<Glow x={560} y={430} r={360} color={GOLD} a={0.25} id="mog" />
			<Txt x={560} y={520} size={210} color={GOLD} stroke="#000">
				{val.toFixed(1)}
			</Txt>
			<Txt x={560} y={300} size={44} font={CAP} weight={800} color="#E8ECF4" spacing={4}>
				POINTS PER GAME
			</Txt>
			<Pop t={n(v.most)} x={560} y={650}>
				<Txt x={560} y={668} size={66} color="#fff" stroke="#000" spacing={2}>
					#1 IN THE NBA
				</Txt>
			</Pop>
			<Txt x={560} y={738} size={34} font={CAP} weight={800} color="#8F98AA" spacing={3}>
				AS OF DEC 7, 2026
			</Txt>
		</Scene>
	);
};

// 3 ---------------------------------------------------------------------------
const Trade: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const w = n(v.w);
	const LB = lay.figs.find((q) => q.id === 'lb');
	const hb = LB ? figGeom(LB).hands[1] : null;
	return (
		<Scene
			frame={frame}
			tint="#5A4BD0"
			cam={lay.cam}
			hud={
				<g>
					<Txt x={290} y={372} size={64} color="#8FC4FF" stroke="#000" opacity={1 - cl((w - 0.6) * 3)} spacing={3}>
						DALLAS
					</Txt>
					<Txt x={760} y={372} size={64} color={GOLD} stroke="#000" opacity={0.35 + 0.65 * w} spacing={3}>
						LOS ANGELES
					</Txt>
				</g>
			}
		>
			<Arena tint="#4E5BC8" id="tr" />
			<rect x={-2000} y={-2000} width={2540} height={4000} fill="#0A4F9E" opacity={0.16} />
			<rect x={540} y={-2000} width={2540} height={4000} fill="#4B2584" opacity={0.2} />
			<line x1={540} y1={-2000} x2={540} y2={FLOOR} stroke="#fff" strokeOpacity={0.12} strokeWidth={4} />
			<Spot x={lay.figs.find((q) => q.id === 'luka')!.x} id="tr" a={0.2} />
			<Players lay={lay} />
			{LB && hb ? (
				<g opacity={LB.opacity ?? 1}>
					<rect x={hb[0] - 34} y={hb[1] - 6} width={68} height={40} rx={10} fill="#191B22" stroke="#3A3F4C" strokeWidth={3} />
					<line x1={hb[0] - 10} y1={hb[1] - 6} x2={hb[0] + 10} y2={hb[1] - 6} stroke="#3A3F4C" strokeWidth={5} />
				</g>
			) : null}
			<Pop t={n(v.quote)} x={540} y={510}>
				<Txt x={540} y={530} size={58} color="#fff" stroke="#000">
					“DEFENSE WINS CHAMPIONSHIPS”
				</Txt>
			</Pop>
			<Pop t={n(v.rec)} x={540} y={560}>
				<Panel x={250} y={440} w={580} h={210} />
				<Txt x={540} y={500} size={44} font={CAP} weight={800} color="#C9B6FF" spacing={4}>
					LAKERS, NO LEBRON
				</Txt>
				<Txt x={540} y={630} size={132} color={GOLD} stroke="#000">
					18–5
				</Txt>
			</Pop>
		</Scene>
	);
};

// 4 ---------------------------------------------------------------------------
const Steps: React.FC<{steps: {x0: number; x1: number; top: number; label: string; lit?: number}[]}> = ({steps}) => (
	<g>
		{steps.map((s, i) => (
			<g key={i}>
				<rect x={s.x0} y={s.top} width={s.x1 - s.x0} height={FLOOR + 400 - s.top} fill={mix('#151924', '#3A2E10', s.lit ?? 0)} />
				<rect x={s.x0} y={s.top} width={s.x1 - s.x0} height={10} fill={mix('#2E3648', GOLD, s.lit ?? 0)} />
				<Txt x={(s.x0 + s.x1) / 2} y={s.top + 130} size={96} color={mix('#3A4256', GOLD, s.lit ?? 0)}>
					{s.label}
				</Txt>
			</g>
		))}
	</g>
);
const Month: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const wk = n(v.weeks);
	return (
		<Scene frame={frame} tint="#FFB84D" grade={0.06} cam={lay.cam}>
			<rect x={-2000} y={-2000} width={5000} height={5000} fill="#06070C" />
			<Glow x={540} y={900} r={560} color={GOLD} a={0.22} id="mog2" />
			<Spot x={540} id="mo2" a={0.18} floor={1010} />
			<Steps steps={[{x0: 120, x1: 360, top: 1120, label: '2'}, {x0: 720, x1: 960, top: 1180, label: '3'}, {x0: 360, x1: 720, top: 1010, label: '1', lit: 1}]} />
			<Players lay={lay} />
			{['NOV 6', 'NOV 13', 'NOV 20', 'NOV 27'].map((d, i) => {
				const on = cl(wk - i);
				const x = 130 + i * 210;
				return (
					<g key={d} opacity={0.3 + 0.7 * on}>
						<rect x={x} y={300} width={190} height={170} rx={18} fill={mix('#10131C', '#3A2E10', on)} stroke={mix('#2C3346', GOLD, on)} strokeWidth={4} />
						<Txt x={x + 95} y={352} size={36} font={CAP} weight={800} color="#C8CEDA">
							{d}
						</Txt>
						<Txt x={x + 95} y={448} size={84} color={mix('#3A4256', GOLD, on)}>
							#1
						</Txt>
					</g>
				);
			})}
		</Scene>
	);
};

// 5 ---------------------------------------------------------------------------
const Records: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.mode)) {
		const L = lay.figs[0];
		const h = figGeom(L).hands[0];
		const rel = cl((frame - 20) / 26);
		const bx = lerp(h[0], 980, rel);
		const by = lerp(h[1] - 20, 700, rel) - Math.sin(rel * Math.PI) * 260;
		return (
			<Scene frame={frame} tint="#7A4BFF" cam={lay.cam}>
				<Arena tint="#6B3FD0" id="rc" />
				<Spot x={300} id="rc" a={0.2} />
				<Players lay={lay} />
				{rel < 1 ? <Ball x={frame < 20 ? h[0] : bx} y={frame < 20 ? h[1] - 20 : by} rot={frame * 12} /> : null}
				<Glow x={560} y={430} r={360} color={GOLD} a={0.22} id="rcg" />
				<Txt x={560} y={500} size={200} color={GOLD} stroke="#000">
					{String(n(v.n))}
				</Txt>
				<Txt x={560} y={600} size={46} font={CAP} weight={800} color="#E8ECF4" spacing={2}>
					POINTS IN HIS FIRST 12 GAMES
				</Txt>
				<Pop t={n(v.y50)} x={560} y={700}>
					<rect x={250} y={650} width={620} height={86} rx={14} fill={RED} />
					<Txt x={560} y={718} size={66} color="#fff" spacing={2}>
						MOST IN 50 YEARS
					</Txt>
				</Pop>
			</Scene>
		);
	}
	const r = (v.r as number[]) ?? [];
	const rows = [
		['45', 'POINTS'],
		['12', 'REBOUNDS'],
		['11', 'ASSISTS'],
		['5', 'STEALS'],
		['7', 'THREES'],
	];
	const td = n(v.td);
	return (
		<Scene frame={frame} tint="#FFB84D" grade={0.05} cam={lay.cam}>
			<rect x={-2000} y={-2000} width={5000} height={5000} fill="#050608" />
			<Panel x={130} y={270} w={820} h={790} edge="#3A2E10" />
			<Txt x={540} y={350} size={44} font={CAP} weight={800} color="#A9B3C7" spacing={4}>
				DECEMBER 2, 2026
			</Txt>
			{rows.map(([a, b], i) => (
				<g key={b} opacity={cl(r[i] * 1.5)} transform={`translate(${(1 - cl(r[i])) * -40} 0)`}>
					<Txt x={420} y={490 + i * 118} size={100} color="#FFC94A" anchor="end" stroke="#000">
						{a}
					</Txt>
					<Txt x={450} y={490 + i * 118} size={66} color="#F2F2F2" anchor="start">
						{b}
					</Txt>
				</g>
			))}
			{td > 0 ? (
				<g opacity={td}>
					<rect x={180} y={395} width={720} height={355} rx={16} fill="none" stroke={GOLD} strokeWidth={6} />
					<rect x={560} y={372} width={330} height={48} rx={24} fill={GOLD} />
					<Txt x={725} y={409} size={38} font={CAP} weight={800} color="#000">
						TRIPLE-DOUBLE
					</Txt>
				</g>
			) : null}
			<Pop t={n(v.first)} x={540} y={1140}>
				<g transform="rotate(-4 540 1140)">
					<rect x={170} y={1060} width={740} height={170} rx={16} fill="none" stroke={RED} strokeWidth={8} />
					<Txt x={540} y={1145} size={84} color={RED}>
						FIRST TIME EVER
					</Txt>
					<Txt x={540} y={1205} size={44} font={CAP} weight={800} color={RED} spacing={4}>
						IN NBA HISTORY
					</Txt>
				</g>
			</Pop>
		</Scene>
	);
};

// 6 ---------------------------------------------------------------------------
const Spurs: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.mode)) {
		const L = lay.figs[0];
		const h = figGeom(L).hands[0];
		return (
			<Scene frame={frame} tint="#9FB4C8" cam={lay.cam}>
				<Arena tint="#9AA7B4" id="sa" />
				<Spot x={540} id="sa" a={0.16} color="#E6F0FF" />
				<Players lay={lay} />
				<Ball x={h[0] + 8} y={lerp(h[1] + 22, FLOOR - 24, n(v.ball))} rot={frame * 9} />
				<Txt x={540} y={300} size={38} font={CAP} weight={800} color="#A9B3C7" spacing={4}>
					SAN ANTONIO · NOV 27
				</Txt>
				<Pop t={n(v.score)} x={540} y={420}>
					<Panel x={240} y={320} w={600} h={180} />
					<Txt x={540} y={418} size={96} color="#fff" spacing={3}>
						SPURS 99
					</Txt>
					<Txt x={540} y={480} size={56} color="#9AA3B5" spacing={3}>
						LAKERS 96
					</Txt>
				</Pop>
			</Scene>
		);
	}
	const shots = n(v.shots);
	const pts = Array.from({length: 13}, (_, i) => {
		const a = (-80 + (i * 160) / 12) * (Math.PI / 180);
		return [540 + Math.sin(a) * 330 + Math.sin(i * 7.1) * 12, 940 - Math.cos(a) * 330 - 30 + Math.cos(i * 3.3) * 14];
	});
	return (
		<Scene frame={frame} tint="#9FB4C8" grade={0.05} cam={lay.cam}>
			<rect x={-2000} y={-2000} width={5000} height={5000} fill="#0B0D12" />
			<rect x={160} y={400} width={760} height={600} rx={10} fill="#5A3A20" />
			<g stroke="#F2E3C4" strokeWidth={5} fill="none" opacity={0.75}>
				<rect x={160} y={400} width={760} height={600} rx={10} />
				<path d="M210 1000 L210 860 A330 330 0 0 1 870 860 L870 1000" />
				<rect x={430} y={760} width={220} height={240} />
				<circle cx={540} cy={760} r={110} />
				<circle cx={540} cy={960} r={18} stroke={RED} />
			</g>
			<Txt x={540} y={470} size={60} color="#fff" spacing={3}>
				LUKA FROM THREE
			</Txt>
			{pts.map(([x, y], i) => {
				const on = cl(shots - i);
				if (on <= 0) return null;
				const make = i === 4;
				return make ? (
					<circle key={i} cx={x} cy={y} r={22 * on} fill="none" stroke={GREEN} strokeWidth={8} />
				) : (
					<g key={i} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={on}>
						<line x1={x - 18} y1={y - 18} x2={x + 18} y2={y + 18} />
						<line x1={x + 18} y1={y - 18} x2={x - 18} y2={y + 18} />
					</g>
				);
			})}
			<Pop t={n(v.big)} x={540} y={1150}>
				<Txt x={540} y={1215} size={160} color={RED} stroke="#000">
					1 OF 13
				</Txt>
			</Pop>
		</Scene>
	);
};

// 7 ---------------------------------------------------------------------------
const Drop: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const L = lay.figs.find((q) => q.id === 'luka')!;
	const W = lay.figs.find((q) => q.id === 'wemby')!;
	const sw = n(v.sw);
	return (
		<Scene frame={frame} tint="#9FB4C8" grade={0.06} cam={lay.cam}>
			<rect x={-2000} y={-2000} width={5000} height={5000} fill="#06070C" />
			<Glow x={W.x} y={W.y - 200} r={420} color="#CFE3FF" a={0.12 + 0.2 * sw} id="drw" />
			<Glow x={L.x} y={L.y - 200} r={420} color={GOLD} a={0.2 * (1 - sw)} id="drl" />
			<Steps
				steps={[
					{x0: L.x - 140, x1: L.x + 140, top: L.y, label: sw > 0.5 ? '2' : '1', lit: 1 - sw},
					{x0: W.x - 150, x1: W.x + 150, top: W.y, label: sw > 0.5 ? '1' : '2', lit: sw},
				]}
			/>
			<Players lay={lay} />
			<Pop t={n(v.quote)} x={540} y={430}>
				<Txt x={540} y={385} size={80} color="#fff" stroke="#000">
					“IT’S NOT
				</Txt>
				<Txt x={540} y={475} size={80} color="#fff" stroke="#000">
					REALLY CLOSE.”
				</Txt>
				<Txt x={540} y={548} size={40} font={CAP} weight={800} color="#A9B3C7" spacing={3}>
					— BRIAN WINDHORST, ESPN
				</Txt>
			</Pop>
		</Scene>
	);
};

// 8 ---------------------------------------------------------------------------
const Defense: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	const mode = n(v.mode);
	if (mode === 0) {
		const W = lay.figs[0];
		const h = figGeom(W).hands[0];
		const blk = n(v.blk);
		const t = frame - blk;
		const inT = cl((frame - (blk - 18)) / 28);
		const bx = t < 10 ? lerp(220, h[0], inT) : lerp(h[0], -200, cl((t - 10) / 14));
		const by = t < 10 ? lerp(900, h[1] - 10, inT) : lerp(h[1] - 10, 1000, cl((t - 10) / 14));
		return (
			<Scene frame={frame} tint="#9FB4C8" cam={lay.cam}>
				<Arena tint="#9AA7B4" id="df" />
				<Spot x={560} id="df" a={0.2} color="#E6F0FF" />
				<Players lay={lay} />
				{t > -18 && t < 26 ? <Ball x={bx} y={by} rot={frame * 14} /> : null}
				{t >= 9 && t < 16 ? <circle cx={h[0]} cy={h[1] - 10} r={40 + (t - 9) * 14} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - (t - 9) / 7} /> : null}
				<Pop t={n(v.def)} x={540} y={420}>
					<Txt x={540} y={480} size={200} color="#fff" stroke="#000" spacing={4}>
						DEFENSE
					</Txt>
				</Pop>
			</Scene>
		);
	}
	if (mode === 1) {
		const qm = n(v.qm);
		const dp = n(v.dpoy);
		const tagX = lerp(755, 325, cl(qm * 1.2) * (1 - dp));
		const tagY = lerp(760, 690, Math.sin(cl(qm) * Math.PI) * (1 - dp));
		return (
			<Scene frame={frame} tint="#FFB84D" grade={0.05} cam={lay.cam}>
				<rect x={-2000} y={-2000} width={5000} height={5000} fill="#06070C" />
				<Glow x={325} y={820} r={260} color={GOLD} a={0.25} id="dfa" />
				<Glow x={755} y={820} r={260} color="#BFE3FF" a={0.15 + 0.3 * dp} id="dfb" />
				<Cup x={325} y={960} s={1.25} />
				<Shield x={755} y={960} s={1.2} glow={dp} />
				<Txt x={325} y={1066} size={60} color={GOLD} spacing={3}>
					MVP
				</Txt>
				<Txt x={755} y={1066} size={60} color="#CFE3FF" spacing={3}>
					DPOY
				</Txt>
				<g transform={`translate(${tagX} ${tagY}) rotate(${-8 + 8 * dp})`} opacity={cl(qm * 2) || dp}>
					<rect x={-130} y={-40} width={260} height={64} rx={12} fill={RED} />
					<Txt x={0} y={10} size={48} color="#fff" spacing={3}>
						DEFENSE
					</Txt>
				</g>
				<Pop t={qm} x={540} y={360}>
					<Txt x={540} y={400} size={96} color="#fff" stroke="#000">
						SINCE WHEN?
					</Txt>
				</Pop>
			</Scene>
		);
	}
	const N = (v.n as number[]) ?? [];
	const who = [
		['MICHAEL JORDAN', '1988'],
		['HAKEEM OLAJUWON', '1994'],
		['GIANNIS', '2020'],
	];
	return (
		<Scene frame={frame} tint="#FFB84D" grade={0.05} cam={lay.cam}>
			<rect x={-2000} y={-2000} width={5000} height={5000} fill="#06070C" />
			<Glow x={540} y={760} r={600} color={GOLD} a={0.12} id="dfc" />
			<Pop t={n(v.yr)} x={540} y={340}>
				<Txt x={540} y={370} size={84} color={GOLD} spacing={3}>
					SINCE 1983
				</Txt>
			</Pop>
			<Txt x={540} y={455} size={46} font={CAP} weight={800} color="#E8ECF4" spacing={2} opacity={0.4 + 0.6 * n(v.yr)}>
				MVP + DPOY, SAME SEASON
			</Txt>
			{who.map(([a, b], i) => {
				const t = N[i] ?? 0;
				const y = 560 + i * 170;
				return (
					<g key={a} opacity={0.15 + 0.85 * cl(t)} transform={`translate(${(1 - cl(t)) * 60} 0)`}>
						<rect x={130} y={y} width={820} height={140} rx={18} fill="#10131C" stroke={mix('#2C3346', GOLD, t)} strokeWidth={4} />
						<Cup x={190} y={y + 122} s={0.36} />
						<Shield x={250} y={y + 122} s={0.34} />
						<Txt x={310} y={y + 92} size={58} color="#fff" anchor="start">
							{a}
						</Txt>
						<Txt x={920} y={y + 92} size={58} color={GOLD} anchor="end">
							{b}
						</Txt>
					</g>
				);
			})}
		</Scene>
	);
};

// 9 ---------------------------------------------------------------------------
const Fair: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	return (
		<Scene frame={frame} tint="#9FB4C8" cam={lay.cam}>
			<Arena tint="#9AA7B4" id="fa" />
			<Spot x={330} id="fa" a={0.22} color="#E6F0FF" />
			<Players lay={lay} />
			<Pop t={n(v.dpoy)} x={665} y={400}>
				<Panel x={430} y={320} w={470} h={160} edge="#8B98A6" />
				<Txt x={665} y={400} size={60} color="#CFE3FF" spacing={2}>
					2026 DPOY
				</Txt>
				<Txt x={665} y={455} size={38} font={CAP} weight={800} color="#E8ECF4" spacing={3}>
					UNANIMOUS
				</Txt>
			</Pop>
			<Pop t={n(v.west)} x={665} y={720}>
				<Panel x={430} y={560} w={470} h={330} />
				<Txt x={665} y={625} size={40} font={CAP} weight={800} color="#A9B3C7" spacing={4}>
					WEST STANDINGS
				</Txt>
				<rect x={450} y={655} width={430} height={100} rx={12} fill="#C9D1D6" opacity={0.18} />
				<Txt x={470} y={730} size={58} color="#fff" anchor="start">
					1 SPURS
				</Txt>
				<Txt x={865} y={730} size={58} color="#fff" anchor="end">
					19–5
				</Txt>
				<Txt x={470} y={840} size={58} color="#9AA3B5" anchor="start">
					2 LAKERS
				</Txt>
				<Txt x={865} y={840} size={58} color="#9AA3B5" anchor="end">
					18–5
				</Txt>
			</Pop>
		</Scene>
	);
};

// 10 --------------------------------------------------------------------------
const End: View = ({frame, lay}) => {
	const v = lay.v ?? {};
	if (!n(v.mode)) {
		return (
			<Scene frame={frame} tint="#7A4BFF" cam={lay.cam}>
				<Arena tint="#6B3FD0" id="en" crowd={0.5} />
				<Spot x={540} id="en" a={0.24 * (1 - 0.5 * n(v.fade))} />
				<Players lay={lay} />
				<Pop t={n(v.quote)} x={540} y={360}>
					<Txt x={540} y={385} size={58} color="#fff" stroke="#000">
						“DEFENSE WINS CHAMPIONSHIPS”
					</Txt>
				</Pop>
				{n(v.cup) > 0 ? (
					<g opacity={n(v.cup)}>
						<Glow x={540} y={590} r={220} color={GOLD} a={0.35 * (1 - n(v.fade))} id="enc" />
						<Cup x={540} y={760 - 20 * n(v.fade)} s={1.1} ghost={n(v.fade)} />
					</g>
				) : null}
			</Scene>
		);
	}
	return (
		<Scene frame={frame} tint="#7A4BFF" grade={0.06} cam={lay.cam}>
			<Arena tint="#6B3FD0" id="en2" crowd={0.6} floor={1230} />
			<Spot x={540} id="en2" a={0.2} floor={1230} />
			<Players lay={lay} />
			<Txt x={540} y={385} size={90} color="#fff" stroke="#000">
				IS LUKA GETTING
			</Txt>
			<Txt x={540} y={480} size={90} color={GOLD} stroke="#000">
				ENOUGH CREDIT?
			</Txt>
			<Pill x0={110} x1={480} y0={600} y1={820} color="#1FA463" a={n(v.y)} label="YES" />
			<Pill x0={600} x1={950} y0={600} y1={820} color="#D93A2F" a={n(v.n)} label="NO" />
		</Scene>
	);
};

export const VIEWS: Record<string, View> = {hook: Hook, more: More, trade: Trade, month: Month, records: Records, spurs: Spurs, drop: Drop, defense: Defense, fair: Fair, end: End};
void VH;
