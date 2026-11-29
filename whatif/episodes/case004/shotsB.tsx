/** Case File 004, paragraphs 18–33: Exhibit B (the warning), the attack, and Exhibit C (what Hollywood made up). */
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {lerp, Stamp, Vignette} from '../../docs-kit/kit';
import {EvidenceBoard, ExhibitCard, HOUSE_RED, S} from '../../docs-kit/series';
import {MarkerNote, Piece, Ransom, Tag, useTwos, V} from '../../docs-kit/vox';
import {BOARD} from './board';
import {Harbour3D} from './Harbour3D';
import {Board, Caption, Clip, CountUp, Credit, DestroyerArt, FIRE, I, NAVY, Plate, Print, RowDiagram, Sfx, T, WallClock} from './parts';
import type {ShotProps} from './timeline';

/** A typed timeline card ("06:37 · PERISCOPE SIGHTED"). */
const LogCard: React.FC<{id: string; x: number; y: number; at: number; lines: [string, string][]; head: string; rot?: number; w?: number}> = ({id, x, y, at, lines, head, rot = -1.5, w = 760}) => {
	const f2 = useTwos();
	return (
		<Piece id={id} x={x} y={y} rot={rot} at={at}>
			<div style={{width: w, background: '#F4EFDD', boxShadow: '8px 12px 22px rgba(20,22,28,.3)', fontFamily: 'Elite', color: V.ink}}>
				<div style={{padding: '14px 24px', borderBottom: '3px solid #2a2a2a', fontSize: 24, letterSpacing: 4, display: 'flex', justifyContent: 'space-between'}}>
					<span>{head}</span>
					<span style={{color: NAVY}}>7 DEC 1941</span>
				</div>
				{lines.map(([t, s], i) => (
					<div key={i} style={{display: 'flex', gap: 24, padding: '12px 24px', fontSize: 34, borderBottom: '1px solid #c9c2ad', opacity: f2 >= at + 8 + i * 10 ? 1 : 0}}>
						<span style={{color: FIRE, width: 110}}>{t}</span>
						<span>{s}</span>
					</div>
				))}
			</div>
		</Piece>
	);
};

/** A radar scope: green sweep, and a blip that grows from the north. */
const Scope: React.FC<{x: number; y: number; size?: number; blipAt: number; at: number}> = ({x, y, size = 520, blipAt, at}) => {
	const frame = useCurrentFrame();
	const ang = (frame * 6) % 360;
	const b = lerp(frame, blipAt, blipAt + 40, 0, 1);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: size, height: size, opacity: lerp(frame, at, at + 8, 0, 1)}}>
			<svg width={size} height={size} viewBox="-100 -100 200 200" style={{filter: 'drop-shadow(8px 12px 16px rgba(0,0,0,.4))'}}>
				<circle r={98} fill="#1c2a22" stroke="#4b5a50" strokeWidth={4} />
				<circle r={90} fill="#0d1a12" />
				{[30, 60, 90].map((r) => (
					<circle key={r} r={r} fill="none" stroke="#2f6b44" strokeWidth={0.8} />
				))}
				<line x1={-90} y1={0} x2={90} y2={0} stroke="#2f6b44" strokeWidth={0.6} />
				<line x1={0} y1={-90} x2={0} y2={90} stroke="#2f6b44" strokeWidth={0.6} />
				<path d={`M0 0 L${90 * Math.sin((ang * Math.PI) / 180)} ${-90 * Math.cos((ang * Math.PI) / 180)}`} stroke="#79f2a0" strokeWidth={2} opacity={0.8} />
				{b > 0 && (
					<g opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 6))}>
						<ellipse cx={-6} cy={-62 + 20 * b} rx={6 + 10 * b} ry={4 + 6 * b} fill="#9dffbf" />
					</g>
				)}
				<text x={0} y={-80} textAnchor="middle" fontFamily="Elite" fontSize={9} fill="#79f2a0">
					N
				</text>
			</svg>
		</div>
	);
};

// 18 · Exhibit B: the warning
export const S18: React.FC<ShotProps> = ({d}) => (
	<ExhibitCard t={T} letter="B" title="The warning" d={d}>
		<Tag id="s18b" text="EXHIBIT B · NO WARNING?" x={1300} y={200} rot={6} at={20} size={30} />
	</ExhibitCard>
);

// 19 · did anyone see it coming? yes. twice.
export const S19: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	return (
		<Board d={d}>
			<div style={{position: 'absolute', left: 120, top: 180, fontFamily: 'Caslon', fontSize: 96, lineHeight: 1.1, color: V.ink, opacity: lerp(frame, cue('anyone') - 4, cue('anyone') + 4, 0, 1)}}>
				Did anyone see
				<br />
				it coming?
			</div>
			<Ransom id="s19r" text="YES." x={1100} y={200} size={150} rot={-4} at={cue('yes')} />
			<Ransom id="s19s" text="TWICE." x={1100} y={420} size={150} rot={3} at={cue('twice')} />
			<MarkerNote id="s19m" text="before the first bomb fell" x={140} y={560} at={cue('before')} size={56} rot={-2} color={FIRE} />
			<Sfx n="slap0" at={cue('yes')} />
			<Sfx n="slap2" at={cue('twice')} />
			<Sfx n="marker_l" at={cue('before')} />
		</Board>
	);
};

// 20 · 06:37: USS Ward sights a periscope, sinks a midget submarine: the first American shot of the Pacific war
export const S20: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<WallClock x={110} y={120} size={340} time="6:37" prev="5:50" at={cue('six')} id="s20c" label="06:37" />
		<Print src={I('ward')} x={560} y={110} w={760} h={440} at={cue('destroyer')} id="s20p" rot={-1.5} cap="USS Ward (DD-139) · U.S. Navy" fallback={<DestroyerArt />} />
		<LogCard
			id="s20l"
			x={1080}
			y={600}
			at={cue('periscope')}
			head="USS WARD"
			w={720}
			lines={[
				['06:37', 'PERISCOPE SIGHTED'],
				['', 'OPENS FIRE'],
				['', 'MIDGET SUBMARINE SUNK'],
			]}
		/>
		<Stamp text="FIRST AMERICAN SHOT" x={500} y={720} at={cue('first')} size={74} rot={-6} color={NAVY} />
		<MarkerNote id="s20m" text="no general alarm" x={160} y={880} at={cue('alarm')} size={50} rot={-2} color={HOUSE_RED} />
		<S n="tick" at={cue('six')} v={0.5} />
		<Sfx n="slap0" at={cue('destroyer')} />
		<S n="typing" at={cue('periscope')} v={0.3} />
		<S n="stamp" at={cue('first')} v={0.55} />
		<Sfx n="marker_l" at={cue('alarm')} />
	</Board>
);

// 21 · 07:02: Opana Point radar, Lockard and Elliott, a very large group from the north
export const S21: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<WallClock x={110} y={120} size={340} time="7:02" prev="6:37" at={cue('seven')} id="s21c" label="07:02" />
		<Print src={I('opana')} x={540} y={120} w={620} h={420} at={cue('radar')} id="s21p" rot={-2} cap="The Opana radar plot · 7 Dec 1941 · NARA" />
		<Scope x={1240} y={140} size={520} at={cue('radar') + 6} blipAt={cue('large')} />
		<Tag id="s21t" text="Pvt. Joseph Lockard · Pvt. George Elliott" x={560} y={640} rot={-1} at={cue('joseph')} size={28} />
		<MarkerNote id="s21m" text="a very large group, from the north" x={560} y={740} at={cue('large')} size={52} rot={-2} color={NAVY} />
		<S n="tick" at={cue('seven')} v={0.5} />
		<Sfx n="slap0" at={cue('radar')} />
		<Sfx n="slap1" at={cue('joseph')} />
		<Sfx n="marker_l" at={cue('large')} />
	</Board>
);

// 22 · Lt Kermit Tyler expected B-17s from the mainland: "don't worry about it"
export const S22: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Scope x={110} y={160} size={460} at={0} blipAt={0} />
		<Piece id="s22a" x={660} y={170} rot={-2} at={cue('tyler')}>
			<div style={{width: 560, background: '#FBF8EF', boxShadow: '6px 9px 16px rgba(20,22,28,.3)', borderTop: `14px solid ${NAVY}`, padding: '20px 26px'}}>
				<div style={{fontFamily: 'Bebas', fontSize: 64, lineHeight: 1, color: V.ink}}>LT. KERMIT TYLER</div>
				<div style={{fontFamily: 'Elite', fontSize: 22, letterSpacing: 2, color: '#5d5a55', marginTop: 8}}>OFFICER ON DUTY · FORT SHAFTER</div>
			</div>
		</Piece>
		<Piece id="s22b" x={1300} y={240} rot={3} at={cue('b')}>
			<div style={{width: 470, background: '#F4EFDD', boxShadow: '6px 9px 16px rgba(20,22,28,.3)', padding: '22px 26px', fontFamily: 'Elite', fontSize: 32, lineHeight: 1.4, color: V.ink}}>
				EXPECTED THIS MORNING:
				<br />
				<span style={{color: NAVY}}>B-17 BOMBERS FROM THE MAINLAND</span>
			</div>
		</Piece>
		<MarkerNote id="s22m" text={"“don't worry about it.”"} x={660} y={600} at={cue('worry') - 4} size={96} rot={-3} color={HOUSE_RED} />
		<Sfx n="slap0" at={cue('tyler')} />
		<Sfx n="slap1" at={cue('b')} />
		<Sfx n="marker_l" at={cue('worry') - 4} />
	</Board>
);

// 23 · the board: the warning was real; it just didn't reach anyone who could act
export const S23: React.FC<ShotProps> = ({d, cue}) => <EvidenceBoard t={T} items={BOARD} shown={2} newAt={cue('real') - 6} d={d} />;

// 24 · 07:55: the first wave; 353 aircraft from six carriers, in two waves
export const S24: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Harbour3D d={d} cam={{from: [-36, 86, -128], to: [-40, 60, 66], look: [0, 0, -10], lookTo: [6, 2, 14]}} planesAt={0} fireAt={cue('attacked')} />
			<Vignette strength={0.45} />
			<div style={{position: 'absolute', left: 80, top: 80, transform: 'scale(.5)', transformOrigin: '0 0'}}>
				<WallClock x={0} y={0} size={340} time="7:55" prev="7:02" at={cue('seven')} id="s24c" />
			</div>
			<div style={{position: 'absolute', left: 280, top: 110, fontFamily: 'Bebas', fontSize: 90, color: '#F3EEE3', textShadow: '0 4px 18px rgba(0,0,0,.6)', opacity: lerp(frame, cue('seven'), cue('seven') + 8, 0, 1)}}>07:55</div>
			<CountUp id="s24n" to={353} at={cue('hundred')} dur={22} x={1360} y={110} size={170} color="#F3EEE3" comma={false} />
			<div style={{position: 'absolute', left: 1370, top: 290, fontFamily: 'Elite', fontSize: 30, letterSpacing: 4, color: '#F3EEE3', textShadow: '0 2px 10px rgba(0,0,0,.7)', opacity: frame >= cue('hundred') ? 1 : 0}}>JAPANESE AIRCRAFT</div>
			<Caption text="Six carriers · two waves" x={1370} y={350} at={cue('carriers')} id="s24k" size={26} />
			<Caption text="Battleship Row" x={760} y={830} at={cue('fleet')} id="s24b" size={30} />
			<Credit text="3D diagram · not to scale" x={80} y={1000} id="s24cr" at={20} dark />
			<S n="tick" at={cue('seven')} v={0.5} />
			<S n="riser" at={Math.max(0, cue('attacked') - 50)} v={0.4} />
			<Sfx n="slap0" at={cue('hundred')} />
			<S n="hit" at={cue('attacked')} v={0.35} />
		</AbsoluteFill>
	);
};

// 25 · USS Arizona: 1,177 men on one ship; almost half of all Americans killed
export const S25: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Plate src={I('arizona')} d={d} from={1.03} to={1.16} color />
			<Caption text="USS Arizona · 7 December 1941 · U.S. Navy (NARA)" x={90} y={960} at={8} id="s25c" size={22} />
			<CountUp id="s25n" to={1177} at={cue('thousand')} dur={34} x={110} y={130} size={210} color="#F3EEE3" />
			<div style={{position: 'absolute', left: 120, top: 360, fontFamily: 'Elite', fontSize: 34, letterSpacing: 4, color: '#F3EEE3', textShadow: '0 2px 10px rgba(0,0,0,.7)', opacity: frame >= cue('thousand') ? 1 : 0}}>MEN ON ONE SHIP</div>
			<MarkerNote id="s25m" text="almost half of all Americans killed" x={120} y={440} at={cue('half')} size={52} rot={-2} color="#F2D59A" />
			<Sfx n="slap0" at={cue('thousand')} />
			<Sfx n="marker_l" at={cue('half')} />
		</AbsoluteFill>
	);
};

// 26 · about 2,400 Americans killed; 8 battleships damaged; 188 planes destroyed; Japan lost 29 aircraft
export const S26: React.FC<ShotProps> = ({d, cue}) => {
	const stats: [number, string, number, string][] = [
		[2400, 'AMERICANS KILLED', cue('killed'), '~'],
		[8, 'BATTLESHIPS DAMAGED', cue('eight'), ''],
		[188, 'U.S. PLANES DESTROYED', cue('planes'), ''],
		[29, 'JAPANESE AIRCRAFT LOST', cue('japan'), ''],
	];
	const frame = useCurrentFrame();
	return (
		<Board d={d}>
			<Print src={I('wv')} x={1160} y={150} w={640} h={460} at={0} id="s26p" rot={2} cap="USS West Virginia · 7 Dec 1941 · U.S. Navy" />
			{stats.map(([n, l, at, pre], i) => (
				<div key={l} style={{position: 'absolute', left: 110, top: 110 + i * 220, opacity: frame >= at ? 1 : 0}}>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
						{pre && <span style={{fontFamily: 'Anton', fontSize: 120, color: i === 3 ? NAVY : V.ink}}>{pre}</span>}
						<div style={{position: 'relative', width: 380, height: 150}}>
							<CountUp id={`s26n${i}`} to={n} at={at} dur={18} x={0} y={0} size={150} color={i === 3 ? NAVY : V.ink} />
						</div>
						<span style={{fontFamily: 'Elite', fontSize: 34, letterSpacing: 3, color: V.ink}}>{l}</span>
					</div>
				</div>
			))}
			{stats.map(([, , at], i) => (
				<Sfx key={i} n={i % 2 ? 'slap1' : 'slap0'} at={at} />
			))}
		</Board>
	);
};

// 27 · six of the eight battleships went back to war; only Arizona and Oklahoma never returned
export const S27: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s27t" text="Battleship Row · 7 December 1941" x={110} y={100} rot={-2} at={0} size={32} />
		<RowDiagram x={110} y={220} at={0} hitAt={2} returnAt={cue('six')} id="s27r" scale={1.12} />
		<Ransom id="s27s" text="6 OF 8 WENT BACK TO WAR" x={160} y={780} size={76} rot={-2} at={cue('repaired')} />
		<Credit text="Diagram · moorings simplified" x={1440} y={1000} id="s27cr" at={10} />
		<Sfx n="slap0" at={cue('six')} />
		<Sfx n="slap2" at={cue('repaired')} />
		<S n="stamp" at={cue('arizona')} v={0.4} />
	</Board>
);

// 28 · if the movie gets one thing close, it's the scale: the movie vs the real photograph
export const S28: React.FC<ShotProps> = ({d, cue}) => (
	<Board dark d={d}>
		<Clip n="ph_aerial" x={520} y={470} w={820} rot={-1.5} on={2} rate={0.5} />
		<Tag id="s28a" text="The movie, 2001" x={200} y={130} rot={-2} at={4} size={30} />
		<Print src={I('battleshiprow')} x={1000} y={170} w={800} h={560} at={cue('scale') - 4} id="s28p" rot={2} cap="The real thing · 7 Dec 1941 · U.S. Navy (LoC)" />
		<MarkerNote id="s28m" text="the scale of it." x={1040} y={860} at={cue('scale')} size={64} rot={-3} color="#F2D59A" />
		<S n="tv_on" at={2} v={0.35} />
		<Sfx n="slap0" at={cue('scale') - 4} />
		<Sfx n="marker_l" at={cue('scale')} />
	</Board>
);

// 29 · Exhibit C: what Hollywood made up
export const S29: React.FC<ShotProps> = ({d}) => (
	<ExhibitCard t={T} letter="C" title="What Hollywood made up" d={d}>
		<Tag id="s29b" text="EXHIBIT C · INVENTED?" x={1300} y={200} rot={6} at={20} size={30} />
	</ExhibitCard>
);

// 30 · the hospital: no evidence it was deliberately targeted
export const S30: React.FC<ShotProps> = ({d, cue}) => (
	<Board dark d={d}>
		<Clip n="ph_hospital" x={760} y={470} w={1040} rot={-1} on={2} rate={0.35} />
		<Tag id="s30t" text="1 · The hospital" x={1340} y={170} rot={2} at={cue('hospital')} size={34} />
		<Stamp text="NO EVIDENCE" x={760} y={470} at={cue('evidence')} size={120} rot={-8} color={HOUSE_RED} onDark />
		<MarkerNote id="s30m" text="survivors: they flew straight at military targets" x={1320} y={320} at={cue('straight')} size={40} rot={-2} color="#F2D59A" />
		<S n="tv_on" at={2} v={0.35} />
		<Sfx n="slap0" at={cue('hospital')} />
		<S n="stamp" at={cue('evidence')} v={0.6} />
		<Sfx n="marker_l" at={cue('straight')} />
	</Board>
);

// 31 · the President rising from his wheelchair: never happened
export const S31: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s31t" text="2 · The President" x={110} y={100} rot={-2} at={0} size={34} />
		<Print src={I('fdr')} x={110} y={200} w={720} h={520} at={cue('roosevelt')} id="s31p" rot={-2} cap="Roosevelt signs the declaration of war · 8 Dec 1941" />
		<Piece id="s31q" x={960} y={230} rot={2} at={cue('wheelchair')}>
			<div style={{width: 800, background: '#FBF8EF', padding: '30px 40px', boxShadow: '6px 9px 16px rgba(29,28,32,.32)', borderLeft: `14px solid ${FIRE}`}}>
				<div style={{fontFamily: 'Elite', fontSize: 22, letterSpacing: 3, color: '#5d5a55'}}>IN THE FILM</div>
				<div style={{fontFamily: 'Caslon', fontStyle: 'italic', fontSize: 50, lineHeight: 1.2, color: V.ink, marginTop: 10}}>FDR pushes himself up out of his wheelchair.</div>
			</div>
		</Piece>
		<Stamp text="NEVER HAPPENED" x={1360} y={640} at={cue('never')} size={90} rot={-7} color={HOUSE_RED} />
		<Tag id="s31h" text="Historian Nicholas Evan Sarantakes" x={1000} y={820} rot={-1} at={cue('historian')} size={28} />
		<Sfx n="slap0" at={cue('roosevelt')} />
		<Sfx n="slap1" at={cue('wheelchair')} />
		<S n="stamp" at={cue('never')} v={0.6} />
		<Sfx n="slap2" at={cue('historian')} />
	</Board>
);

// 32 · "a sleeping giant": no record Yamamoto ever said it; first known in Tora! Tora! Tora! (1970)
export const S32: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s32t" text="3 · The line" x={110} y={100} rot={-2} at={0} size={34} />
		<Clip n="ph_flag" x={520} y={440} w={760} rot={-1.5} on={2} rate={0.3} />
		<Piece id="s32q" x={1000} y={200} rot={2} at={cue('giant')}>
			<div style={{width: 780, background: '#FBF8EF', padding: '30px 40px', boxShadow: '6px 9px 16px rgba(29,28,32,.32)', borderLeft: `14px solid ${NAVY}`}}>
				<div style={{fontFamily: 'Elite', fontSize: 22, letterSpacing: 3, color: '#5d5a55'}}>THE FAMOUS LINE</div>
				<div style={{fontFamily: 'Caslon', fontStyle: 'italic', fontSize: 58, lineHeight: 1.2, color: V.ink, marginTop: 10}}>{'“'}...awakened a sleeping giant.{'”'}</div>
			</div>
		</Piece>
		<Stamp text="NO RECORD" x={1380} y={560} at={cue('record')} size={110} rot={-7} color={HOUSE_RED} />
		<Tag id="s32m" text="First known: Tora! Tora! Tora! · 1970" x={1010} y={760} rot={-1.5} at={cue('tora')} size={32} />
		<S n="tv_on" at={2} v={0.35} />
		<Sfx n="slap0" at={cue('giant')} />
		<S n="stamp" at={cue('record')} v={0.6} />
		<Sfx n="slap2" at={cue('tora')} />
	</Board>
);

// 33 · the civilians: 49 killed on Oahu (NPS count); many by American anti-aircraft shells that came down on Honolulu
export const S33: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Plate src={I('shawsmoke')} d={d} from={1.04} to={1.14} dark={0.35} />
			<Caption text="Pearl Harbor, 7 December 1941 · U.S. Navy (LoC)" x={90} y={960} at={8} id="s33c" size={22} />
			<Tag id="s33t" text="Rarely told" x={110} y={110} rot={-2} at={0} size={34} />
			<CountUp id="s33n" to={49} at={cue('forty')} dur={18} x={110} y={200} size={220} color="#F3EEE3" comma={false} />
			<div style={{position: 'absolute', left: 120, top: 440, fontFamily: 'Elite', fontSize: 34, letterSpacing: 4, color: '#F3EEE3', textShadow: '0 2px 10px rgba(0,0,0,.7)', opacity: frame >= cue('forty') ? 1 : 0}}>CIVILIANS KILLED ON OAHU · NPS COUNT</div>
			<MarkerNote id="s33m" text="many by American anti-aircraft shells" x={120} y={540} at={cue('american')} size={56} rot={-2} color="#F2D59A" />
			<MarkerNote id="s33h" text="that came down on Honolulu" x={120} y={640} at={cue('honolulu')} size={56} rot={-2} color="#F2D59A" />
			<Sfx n="slap0" at={cue('forty')} />
			<Sfx n="marker_l" at={cue('american')} />
		</AbsoluteFill>
	);
};
