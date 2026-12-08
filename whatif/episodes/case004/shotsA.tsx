/** Case File 004, paragraphs 1–17: the cold open, the ident, the case brief, the fiction and Exhibit A (the heroes). */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp, lerp, Stamp} from '../../docs-kit/kit';
import {CaseBrief, CaseSlate, EvidenceBoard, ExhibitCard, HOUSE_RED, Ident, S} from '../../docs-kit/series';
import {Ink, InkX, MarkerNote, Piece, Ransom, Tag, useTwos, V} from '../../docs-kit/vox';
import {BOARD} from './board';
import {Board, Caption, Clip, CountUp, Credit, FIRE, I, NAVY, Print, Sfx, SIGNAL_Y, T} from './parts';
import type {ShotProps} from './timeline';

/** A fan of playing cards (the all-night poker game). Plain, original card faces. */
const Cards: React.FC<{x: number; y: number; at: number; id: string; scale?: number}> = ({x, y, at, id, scale = 1}) => {
	const f2 = useTwos();
	const faces = [['A', '♠'], ['K', '♥'], ['Q', '♣'], ['J', '♦'], ['10', '♠']];
	return (
		<Piece id={id} x={x} y={y} rot={-4} at={at}>
			<div style={{position: 'relative', width: 420 * scale, height: 300 * scale}}>
				{faces.map(([r, s], i) => {
					const a = interpolate(f2, [at + i * 2, at + i * 2 + 6], [0, -24 + i * 12], clamp);
					const red = s === '♥' || s === '♦';
					return (
						<div key={i} style={{position: 'absolute', left: 120 * scale, top: 20 * scale, width: 170 * scale, height: 240 * scale, background: '#FBF8EF', borderRadius: 12 * scale, boxShadow: '4px 6px 10px rgba(0,0,0,.35)', transform: `rotate(${a}deg)`, transformOrigin: '50% 110%', fontFamily: 'Bebas', color: red ? HOUSE_RED : V.ink}}>
							<div style={{position: 'absolute', left: 14 * scale, top: 8 * scale, fontSize: 52 * scale, lineHeight: 1}}>{r}</div>
							<div style={{position: 'absolute', left: 14 * scale, top: 58 * scale, fontSize: 40 * scale}}>{s}</div>
							<div style={{position: 'absolute', right: 18 * scale, bottom: 10 * scale, fontSize: 90 * scale}}>{s}</div>
						</div>
					);
				})}
			</div>
		</Piece>
	);
};

/** A stylised map of Oahu (not to scale): Wheeler Field, Haleiwa and Pearl Harbor. */
const OahuMap: React.FC<{x: number; y: number; at: number; id: string; routeAt?: number; scale?: number}> = ({x, y, at, id, routeAt, scale = 1}) => {
	const frame = useCurrentFrame();
	const pts = {wheeler: [455, 330], haleiwa: [330, 150], pearl: [470, 470]};
	const show = (k: number) => (frame >= at + k ? 1 : 0);
	return (
		<Piece id={id} x={x} y={y} rot={-1.5} at={at}>
			<div style={{position: 'relative', width: 900 * scale, height: 640 * scale, background: '#F4EFDD', boxShadow: '8px 12px 22px rgba(20,22,28,.32)', transform: `scale(${scale})`, transformOrigin: '0 0'}}>
				<svg width={900} height={640} style={{position: 'absolute', left: 0, top: 0}}>
					<rect x={0} y={0} width={900} height={640} fill="#C9DCE4" />
					<path d="M150 260 C170 160 260 90 360 100 C450 110 540 90 640 150 C740 210 790 300 760 390 C735 470 650 540 540 560 C430 575 330 545 250 480 C180 420 140 340 150 260 Z" fill="#E6DCC0" stroke="#8c8064" strokeWidth={3} />
					<path d="M455 520 C440 495 470 480 490 495 C505 505 500 525 480 528 Z" fill="#C9DCE4" stroke="#8c8064" strokeWidth={2} />
					<text x={40} y={60} fontFamily="Elite" fontSize={26} letterSpacing={6} fill="#5d5545">
						OAHU · 1941
					</text>
					<text x={40} y={610} fontFamily="Elite" fontSize={16} letterSpacing={2} fill="#7a725f">
						NOT TO SCALE
					</text>
					<g opacity={show(4)}>
						<circle cx={pts.wheeler[0]} cy={pts.wheeler[1]} r={12} fill={V.ink} />
						<text x={pts.wheeler[0] + 22} y={pts.wheeler[1] + 8} fontFamily="Bebas" fontSize={34} fill={V.ink}>
							WHEELER FIELD
						</text>
					</g>
					<g opacity={show(8)}>
						<circle cx={pts.haleiwa[0]} cy={pts.haleiwa[1]} r={12} fill={NAVY} />
						<text x={pts.haleiwa[0] - 30} y={pts.haleiwa[1] - 24} fontFamily="Bebas" fontSize={34} fill={NAVY}>
							HALEIWA
						</text>
					</g>
					<g opacity={show(12)}>
						<circle cx={pts.pearl[0]} cy={pts.pearl[1]} r={12} fill={FIRE} />
						<text x={pts.pearl[0] + 26} y={pts.pearl[1] + 12} fontFamily="Bebas" fontSize={34} fill={FIRE}>
							PEARL HARBOR
						</text>
					</g>
				</svg>
				{routeAt !== undefined && (
					<svg width={900} height={640} style={{position: 'absolute', left: 0, top: 0}}>
						<path
							d={`M${pts.wheeler[0]} ${pts.wheeler[1]} C 420 260, 360 220, ${pts.haleiwa[0]} ${pts.haleiwa[1]}`}
							fill="none"
							stroke={HOUSE_RED}
							strokeWidth={6}
							strokeDasharray="16 10"
							strokeDashoffset={0}
							pathLength={1}
							style={{strokeDasharray: `${lerp(frame, routeAt, routeAt + 30, 0, 1)} 1`}}
						/>
					</svg>
				)}
			</div>
		</Piece>
	);
};

/** The Distinguished Service Cross, drawn simply (bronze cross on a ribbon). */
const Medal: React.FC<{x: number; y: number; at: number; id: string; ribbon?: string[]; label: string}> = ({x, y, at, id, ribbon = [NAVY, '#F5F0E2', HOUSE_RED, '#F5F0E2', NAVY], label}) => (
	<Piece id={id} x={x} y={y} rot={3} at={at}>
		<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', filter: 'drop-shadow(6px 10px 10px rgba(0,0,0,.35))'}}>
			<div style={{display: 'flex', width: 120, height: 70}}>
				{ribbon.map((c, i) => (
					<div key={i} style={{flex: i === 2 ? 1 : 1.4, background: c}} />
				))}
			</div>
			<svg width={150} height={150} viewBox="-50 -50 100 100">
				<path d="M-12 -46 H12 V-12 H46 V12 H12 V46 H-12 V12 H-46 V-12 H-12 Z" fill="#B7873E" stroke="#7d5a24" strokeWidth={3} />
				<circle r={14} fill="#c99a4c" stroke="#7d5a24" strokeWidth={2} />
			</svg>
			<div style={{fontFamily: 'Elite', fontSize: 20, letterSpacing: 2, color: V.ink, background: 'rgba(255,255,255,.6)', padding: '2px 10px', marginTop: 6}}>{label}</div>
		</div>
	</Piece>
);

/** Typed lines in Caslon that write on as they are spoken. */
const Says: React.FC<{text: string; at: number; x: number; y: number; w?: number; size?: number; color?: string; italic?: boolean}> = ({text, at, x, y, w = 1100, size = 64, color = V.ink, italic}) => {
	const f2 = useTwos();
	const n = Math.max(0, Math.floor((f2 - at) * 1.3));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: 'Caslon', fontStyle: italic ? 'italic' : 'normal', fontSize: size, lineHeight: 1.12, color, opacity: f2 >= at ? 1 : 0}}>
			{text.slice(0, n)}
			<span style={{opacity: 0}}>{text.slice(n)}</span>
		</div>
	);
};

/** A name card (index card with a typed name). */
const NameCard: React.FC<{name: string; sub: string; x: number; y: number; at: number; id: string; rot?: number; cross?: number; color?: string}> = ({name, sub, x, y, at, id, rot = -2, cross, color = NAVY}) => (
	<>
		<Piece id={id} x={x} y={y} rot={rot} at={at}>
			<div style={{width: 380, background: '#FBF8EF', boxShadow: '6px 9px 16px rgba(20,22,28,.3)', borderTop: `14px solid ${color}`, padding: '20px 26px'}}>
				<div style={{fontFamily: 'Bebas', fontSize: 84, lineHeight: 1, color: V.ink}}>{name}</div>
				<div style={{fontFamily: 'Elite', fontSize: 22, letterSpacing: 2, color: '#5d5a55', marginTop: 8}}>{sub}</div>
			</div>
		</Piece>
		{cross !== undefined && <InkX x={x + 300} y={y + 40} at={cross} id={`${id}x`} />}
	</>
);

// 1 · two pilots who hadn't been to bed: a dance, a poker game, tuxedo trousers, a tiny airstrip
export const S01: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const bombs = cue('bombs');
	return (
		<Board dark d={d}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse at 72% 45%, ${NAVY}44 0%, rgba(0,0,0,0) 55%)`}} />
			<Tag id="s1t" text="7 December 1941 · Oahu" x={110} y={150} rot={-2} at={cue('december')} size={30} />
			<Says text="Two young pilots still hadn't been to bed." at={cue('two')} x={110} y={240} w={900} size={60} color="#E9E4D8" italic />
			{frame < cue('poker') && <Print src={I('taylorwelch')} x={1120} y={230} w={640} h={440} at={cue('pilots')} id="s1p" rot={2} cap="Lts. Kenneth Taylor and George Welch" />}
			{frame < bombs - 2 && <Cards x={1150} y={300} at={cue('poker')} id="s1c" />}
			{frame < bombs - 2 && <MarkerNote id="s1d" text="a dance, then poker" x={1160} y={660} at={cue('dance')} size={54} color="#F2D59A" rot={-3} />}
			{frame >= bombs - 4 && <Clip n="ph_formation" x={1360} y={470} w={860} rot={1.5} on={bombs - 4} rate={0.5} />}
			<Ransom id="s1r" text="TUXEDO TROUSERS" x={110} y={560} size={92} rot={-3} at={cue('tuxedo')} />
			<MarkerNote id="s1m" text="→ a tiny airstrip on the north shore" x={120} y={760} at={cue('raced')} size={46} color="#BFD6EA" rot={-2} />
			<CaseSlate t={T} at={4} end={bombs + 30} />
			<S n="stamp" at={12} v={0.35} />
			<Sfx n="slap0" at={cue('december')} />
			<S n="slide" at={cue('poker')} v={0.4} />
			<S n="tv_on" at={bombs - 4} v={0.4} />
			<Sfx n="slap2" at={cue('tuxedo')} />
			<Sfx n="marker_l" at={cue('raced')} />
		</Board>
	);
};

// 2 · sixty years later: a love triangle, a raid they never flew, $140 million
export const S02: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const tri = cue('triangle');
	const p = lerp(frame, tri, tri + 18, 0, 1);
	return (
		<Board dark d={d}>
			<Clip n="ph_b25" x={1380} y={430} w={760} rot={1.5} on={2} rate={0.4} />
			<Tag id="s2t" text="Hollywood · 2001" x={110} y={130} rot={-2} at={cue('hollywood')} size={30} />
			<svg width={600} height={420} style={{position: 'absolute', left: 120, top: 230, opacity: frame >= tri ? 1 : 0}}>
				<path d="M300 30 L560 380 L40 380 Z" fill="none" stroke="#F2D59A" strokeWidth={6} pathLength={1} style={{strokeDasharray: `${p} 1`}} />
				{[
					['PILOT', 300, 22],
					['PILOT', 40, 410],
					['NURSE', 560, 410],
				].map(([t, x, y], i) => (
					<text key={i} x={x as number} y={y as number} textAnchor="middle" fontFamily="Bebas" fontSize={44} fill="#E9E4D8" opacity={p > 0.3 * i ? 1 : 0}>
						{t}
					</text>
				))}
			</svg>
			<MarkerNote id="s2m" text="a raid they never flew" x={1080} y={800} at={cue('raid')} size={50} color="#F2D59A" rot={-2} />
			<CountUp id="s2n" to={140000000} at={cue('hundred')} dur={26} x={110} y={760} size={130} color="#F3EEE3" />
			<div style={{position: 'absolute', left: 60, top: 760, fontFamily: 'Anton', fontSize: 130, color: '#F3EEE3', opacity: frame >= cue('hundred') ? 1 : 0}}>$</div>
			<Sfx n="slap0" at={cue('hollywood')} />
			<Sfx n="marker_s" at={tri} />
			<S n="tv_on" at={2} v={0.35} />
			<Sfx n="slap1" at={cue('hundred')} />
		</Board>
	);
};

// 3 · nearly $450 million worldwide; 85 years this week; how much actually happened?
export const S03: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s3t" text="Box office, worldwide" x={110} y={110} rot={-2} at={0} size={30} />
		<div style={{position: 'absolute', left: 70, top: 200, fontFamily: 'Anton', fontSize: 170, color: V.ink, opacity: useCurrentFrame() >= cue('four') ? 1 : 0}}>$</div>
		<CountUp id="s3n" to={449} at={cue('four')} dur={24} x={170} y={200} size={170} suffix=" MILLION" comma={false} />
		<Print src={I('arizona')} x={1150} y={140} w={640} h={420} at={6} id="s3p" rot={2} cap="The real attack · U.S. Navy photo" />
		<Ransom id="s3r" text="85 YEARS" x={1180} y={680} size={100} rot={-3} at={cue('eighty')} />
		<Says text="How much of the movie actually happened?" at={cue('how')} x={110} y={520} w={980} size={70} color={NAVY} />
		<Ink id="s3u" d="M 110 690 C 400 678, 700 700, 1000 684" at={cue('happened') + 4} color={FIRE} width={9} />
		<Sfx n="slap0" at={cue('four')} />
		<Sfx n="slap1" at={6} />
		<Sfx n="slap2" at={cue('eighty')} />
		<Sfx n="type0" at={cue('how')} v={0.3} />
		<S n="riser" at={cue('how') - 40} v={0.35} />
	</Board>
);

// 4 · real, down to the minute; invented; stranger than the script
export const S04: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Print src={I('shaw')} x={1040} y={110} w={760} h={560} at={0} id="s4p" rot={1.5} cap="USS Shaw explodes · 7 Dec 1941 · U.S. Navy" />
		<Stamp text="REAL" x={430} y={260} at={cue('real')} size={110} rot={-8} color={NAVY} />
		<Stamp text="INVENTED" x={460} y={500} at={cue('invented')} size={110} rot={6} color={HOUSE_RED} />
		<Stamp text="STRANGER" x={470} y={740} at={cue('stranger')} size={110} rot={-4} color={FIRE} />
		<MarkerNote id="s4m" text="down to the minute" x={640} y={235} at={cue('minute')} size={38} rot={-3} />
		<S n="stamp" at={cue('real')} v={0.5} />
		<S n="stamp" at={cue('invented')} v={0.5} />
		<S n="stamp" at={cue('stranger')} v={0.5} />
	</Board>
);

// 5 · the ident
export const S05: React.FC<ShotProps> = ({d, cue}) => <Ident t={T} d={d} welcomeAt={cue('welcome')} everyAt={cue('every')} caseAt={cue('case')} photo={I('arizona')} />;

// 6 · the case brief: three questions
export const S06: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s6t" text="Case 004 · brief" x={110} y={100} rot={-3} at={0} size={34} />
		<CaseBrief t={T} qs={["Were the movie's heroes real?", 'Did America really have no warning?', 'Which scenes did Hollywood make up?']} ats={[cue('one'), cue('two'), cue('three', 1)]} x={380} y={250} />
		<S n="pin" at={2} />
		<Sfx n="type0" at={cue('one')} v={0.3} />
		<Sfx n="type1" at={cue('two')} v={0.3} />
		<Sfx n="type2" at={cue('three', 1)} v={0.3} />
	</Board>
);

// 7 · the fiction: Rafe and Danny from Tennessee; the same nurse, Evelyn
export const S07: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s7t" text="First, the fiction" x={110} y={100} rot={-2} at={0} size={34} />
		<Piece id="s7f" x={130} y={230} rot={-2} at={6} end={cue('rafe') - 2}>
			<div style={{width: 640, background: '#14181E', boxShadow: '8px 12px 22px rgba(20,22,28,.35)', padding: '34px 40px', textAlign: 'center', fontFamily: 'Elite', color: '#E9E4D6'}}>
				<div style={{fontSize: 22, letterSpacing: 6, color: '#9CC2E6'}}>A MICHAEL BAY FILM · 2001</div>
				<div style={{fontFamily: 'Bebas', fontSize: 120, lineHeight: 1, marginTop: 14, letterSpacing: 6}}>PEARL HARBOR</div>
				<div style={{fontSize: 22, letterSpacing: 4, marginTop: 12}}>BUDGET: $140 MILLION</div>
			</div>
		</Piece>
		<Clip n="ph_farm" x={1360} y={420} w={820} rot={1.5} on={2} rate={0.5} mono />
		<Credit text="Pearl Harbor (2001) · official trailer" x={1060} y={760} id="s7cr" at={10} />
		<NameCard name="RAFE" sub="fictional pilot · Tennessee" x={120} y={240} at={cue('rafe')} id="s7a" rot={-3} />
		<NameCard name="DANNY" sub="fictional pilot · Tennessee" x={540} y={300} at={cue('danny')} id="s7b" rot={2} />
		<NameCard name="EVELYN" sub="fictional nurse" x={330} y={600} at={cue('evelyn')} id="s7c" rot={-1} color={FIRE} />
		<MarkerNote id="s7m" text="both fall for her" x={760} y={680} at={cue('fall')} size={48} rot={-4} color={HOUSE_RED} />
		<S n="tv_on" at={2} v={0.35} />
		<Sfx n="slap0" at={cue('rafe')} />
		<Sfx n="slap1" at={cue('danny')} />
		<Sfx n="slap2" at={cue('evelyn')} />
		<Sfx n="marker_s" at={cue('fall')} />
	</Board>
);

// 8 · Rafe flies for Britain, reported dead; the bombs fall; they take off
export const S08: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const bombs = cue('bombs');
	return (
		<Board d={d}>
			{frame < bombs - 4 ? <Clip key="raf" n="ph_raf" x={1360} y={420} w={820} rot={1.5} on={cue('britain') - 4} rate={0.45} /> : <Clip key="valley" n="ph_valley" x={1360} y={420} w={820} rot={1.5} on={bombs - 4} rate={0.6} />}
			<NameCard name="RAFE" sub="flies for Britain" x={120} y={200} at={0} id="s8a" rot={-3} />
			<Stamp text="REPORTED DEAD" x={420} y={330} at={cue('dead')} size={70} rot={-8} color={HOUSE_RED} />
			<MarkerNote id="s8m" text="Danny + Evelyn" x={140} y={520} at={cue('together')} size={58} rot={-3} />
			<Ransom id="s8r" text="THEN THE BOMBS FALL" x={110} y={700} size={78} rot={-2} at={bombs} />
			<S n="tv_on" at={cue('britain') - 4} v={0.3} />
			<S n="stamp" at={cue('dead')} v={0.5} />
			<Sfx n="marker_l" at={cue('together')} />
			<Sfx n="slap0" at={bombs} />
		</Board>
	);
};

// 9 · then the Doolittle Raid; only one of them comes home
export const S09: React.FC<ShotProps> = ({d, cue}) => (
	<Board dark d={d}>
		<Clip n="ph_b25" x={640} y={470} w={980} rot={-1} on={2} rate={0.4} />
		<Tag id="s9t" text="In the film: the Doolittle Raid" x={1200} y={260} rot={2} at={cue('doolittle')} size={26} />
		<MarkerNote id="s9m" text="only one comes home." x={1200} y={420} at={cue('only')} size={56} color="#F2D59A" rot={-3} />
		<S n="tv_on" at={2} v={0.35} />
		<Sfx n="slap0" at={cue('doolittle')} />
		<Sfx n="marker_l" at={cue('only')} />
	</Board>
);

// 10 · Exhibit A: the heroes
export const S10: React.FC<ShotProps> = ({d}) => (
	<ExhibitCard t={T} letter="A" title="The heroes" d={d}>
		<Tag id="s10b" text="EXHIBIT A · REAL?" x={1330} y={200} rot={6} at={20} size={30} />
	</ExhibitCard>
);

// 11 · Rafe and Danny are fictional; Welch and Taylor were real
export const S11: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<NameCard name="RAFE" sub="fictional" x={110} y={150} at={0} id="s11a" rot={-3} cross={cue('fictional')} />
		<NameCard name="DANNY" sub="fictional" x={110} y={430} at={3} id="s11b" rot={2} cross={cue('fictional') + 6} />
		<Print src={I('taylorwelch')} x={760} y={190} w={820} h={560} at={cue('based')} id="s11p" rot={-1.5} cap="Lts. Kenneth Taylor and George Welch · USAAF" />
		
		<Tag id="s11t" text="47th Pursuit Squadron" x={760} y={930} rot={-1} at={cue('pursuit')} size={30} />
		<MarkerNote id="s11m" text="two real men" x={140} y={760} at={cue('real')} size={60} rot={-3} color={NAVY} />
		<Sfx n="scribble" at={cue('fictional')} />
		<Sfx n="slap0" at={cue('based')} />
				<Sfx n="marker_l" at={cue('real')} />
	</Board>
);

// 12 · a dance at the Wheeler officers' club, then poker into the morning
export const S12: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Piece id="s12k" x={1080} y={170} rot={3} at={4}>
			<div style={{width: 620, background: '#F4EFDD', boxShadow: '8px 12px 22px rgba(20,22,28,.3)', border: `3px double ${NAVY}`, padding: '34px 40px', textAlign: 'center', fontFamily: 'Elite', color: V.ink}}>
				<div style={{fontSize: 22, letterSpacing: 6, color: NAVY}}>OFFICERS' CLUB</div>
				<div style={{fontFamily: 'Caslon', fontStyle: 'italic', fontSize: 64, margin: '16px 0'}}>Saturday Dance</div>
				<div style={{fontSize: 24, letterSpacing: 4}}>WHEELER FIELD · OAHU</div>
				<div style={{fontSize: 22, letterSpacing: 4, marginTop: 10, color: '#5d5a55'}}>6 DECEMBER 1941</div>
			</div>
		</Piece>
		<Tag id="s12t" text="The night before" x={110} y={120} rot={-2} at={0} size={34} />
		<MarkerNote id="s12a" text="a dance at the officers' club" x={120} y={240} at={cue('dance')} size={50} rot={-2} />
		<Cards x={180} y={420} at={cue('poker')} id="s12c" scale={1.15} />
		<MarkerNote id="s12b" text="...into the morning" x={140} y={820} at={cue('morning')} size={56} rot={-3} color={FIRE} />
		<Sfx n="marker_s" at={cue('dance')} />
		<S n="slide" at={cue('poker')} v={0.4} />
		<Sfx n="marker_l" at={cue('morning')} />
	</Board>
);

// 13 · Taylor told the ground crew at Haleiwa to ready two P-40s; nobody had ordered him to
export const S13: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<OahuMap x={90} y={150} at={0} id="s13m" />
		<Print src={I('p40s')} x={1100} y={160} w={680} h={420} at={cue('forty')} id="s13p" rot={2} cap="An Army P-40 on Oahu, 7 Dec 1941 · U.S. Army" />
		<MarkerNote id="s13n" text="nobody had ordered him to." x={1080} y={720} at={cue('nobody')} size={56} rot={-3} color={HOUSE_RED} />
		<Sfx n="slap0" at={0} />
		<Sfx n="slap1" at={cue('forty')} />
		<Sfx n="marker_l" at={cue('nobody')} />
	</Board>
);

// 14 · they drove there in tuxedo trousers and took off while the attack went on
export const S14: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<OahuMap x={90} y={150} at={0} id="s14m" routeAt={cue('drove')} />
		<Ransom id="s14r" text="TUXEDO TROUSERS" x={1060} y={160} size={84} rot={-3} at={cue('tuxedo')} />
		{useCurrentFrame() >= cue('took') - 6 && <Clip n="ph_valley" x={1420} y={620} w={700} rot={1.5} on={cue('took') - 4} rate={0.6} />}
		<S n="whoosh" at={cue('drove')} v={0.4} />
		<Sfx n="slap0" at={cue('tuxedo')} />
		<S n="tv_on" at={cue('took') - 4} v={0.35} />
	</Board>
);

// 15 · credited with six planes; first heroes of the war; Distinguished Service Cross, 8 January 1942
export const S15: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const tally = (n: number, at: number, x: number, y: number, who: string) => (
		<div style={{position: 'absolute', left: x, top: y}}>
			<div style={{fontFamily: 'Bebas', fontSize: 56, color: V.ink}}>{who}</div>
			<div style={{display: 'flex', gap: 16, marginTop: 6}}>
				{Array.from({length: n}).map((_, i) => (
					<div key={i} style={{width: 14, height: 90, background: NAVY, transform: `rotate(${(i % 2 ? 4 : -3)}deg) scaleY(${lerp(frame, at + i * 4, at + i * 4 + 5, 0, 1)})`, transformOrigin: '50% 100%'}} />
				))}
			</div>
		</div>
	);
	return (
		<Board d={d}>
			<CountUp id="s15n" to={6} at={cue('six')} dur={10} x={110} y={110} size={260} comma={false} />
			<div style={{position: 'absolute', left: 300, top: 200, fontFamily: 'Elite', fontSize: 36, letterSpacing: 4, color: V.ink, opacity: frame >= cue('six') ? 1 : 0}}>JAPANESE PLANES, CREDITED</div>
			{tally(4, cue('welch'), 300, 300, 'WELCH')}
			{tally(2, cue('taylor'), 620, 300, 'TAYLOR')}
			<Piece id="s15w" x={110} y={560} rot={-1.5} at={cue('war')}>
				<div style={{width: 760, background: '#F4EFDD', boxShadow: '6px 9px 16px rgba(20,22,28,.3)', fontFamily: 'Elite', color: V.ink, padding: '20px 26px'}}>
					<div style={{fontSize: 22, letterSpacing: 4, borderBottom: '2px solid #2a2a2a', paddingBottom: 8}}>WAR DEPARTMENT · COMMUNIQUÉ No. 19</div>
					<div style={{fontSize: 32, marginTop: 14, lineHeight: 1.35}}>13 DECEMBER 1941 · AMONG THE FIRST AMERICAN HEROES OF THE WAR</div>
				</div>
			</Piece>
			<Print src={I('taylorwelch')} x={1120} y={560} w={600} h={410} at={4} id="s15p" rot={-2} cap="Welch and Taylor · USAAF" />
			<Medal x={1180} y={180} at={cue('distinguished')} id="s15d" label="DISTINGUISHED SERVICE CROSS" />
			<Medal x={1480} y={240} at={cue('distinguished') + 6} id="s15e" label="× 2 · 8 JAN 1942" />
			<Sfx n="slap0" at={cue('six')} />
			<S n="tick" at={cue('welch')} v={0.4} />
			<S n="tick" at={cue('taylor')} v={0.4} />
			<Sfx n="slap1" at={cue('war')} />
			<Sfx n="slap2" at={cue('distinguished')} />
		</Board>
	);
};

// 16 · the board: heroes invented, the deed real
export const S16: React.FC<ShotProps> = ({d, cue}) => <EvidenceBoard t={T} items={BOARD} shown={1} newAt={cue('really') - 6} d={d} />;

// 17 · neither flew the Doolittle Raid; Eagle Squadrons were real (244 Americans); no pilot did all three
export const S17: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const rows: [string, number][] = [
		['EAGLE SQUADRON', cue('eagle')],
		['PEARL HARBOR', cue('pearl')],
		['DOOLITTLE RAID', cue('doolittle')],
	];
	return (
		<Board d={d}>
			<Tag id="s17t" text="Rafe's war, in the film" x={110} y={100} rot={-2} at={0} size={32} />
			{rows.map(([t], i) => (
				<Piece key={t} id={`s17r${i}`} x={120} y={200 + i * 170} rot={i % 2 ? 1.5 : -1.5} at={4 + i * 8}>
					<div style={{width: 640, background: '#FBF8EF', boxShadow: '6px 9px 16px rgba(20,22,28,.3)', borderLeft: `14px solid ${NAVY}`, padding: '18px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
						<span style={{fontFamily: 'Bebas', fontSize: 64, color: V.ink}}>{t}</span>
						<span style={{fontFamily: 'Marker', fontSize: 70, color: NAVY}}>✓</span>
					</div>
				</Piece>
			))}
			<InkX x={640} y={590} at={cue('neither') + 4} id="s17x" />
			<CountUp id="s17n" to={244} at={cue('hundred')} dur={18} x={960} y={190} size={170} comma={false} />
			<div style={{position: 'absolute', left: 970, top: 370, fontFamily: 'Elite', fontSize: 30, letterSpacing: 3, color: V.ink, opacity: frame >= cue('hundred') ? 1 : 0}}>AMERICANS IN THE EAGLE SQUADRONS</div>
			<MarkerNote id="s17h" text="Battle of Britain: only a handful" x={970} y={470} at={cue('handful')} size={46} rot={-2} />
			<Stamp text="NO KNOWN PILOT DID ALL THREE" x={1350} y={800} at={cue('three')} size={56} rot={-6} color={HOUSE_RED} />
			<Sfx n="slap0" at={4} />
			<Sfx n="slap1" at={12} />
			<Sfx n="slap2" at={20} />
			<Sfx n="scribble" at={cue('neither') + 4} />
			<Sfx n="slap1" at={cue('hundred')} />
			<Sfx n="marker_s" at={cue('handful')} />
			<S n="stamp" at={cue('three')} v={0.55} />
		</Board>
	);
};
