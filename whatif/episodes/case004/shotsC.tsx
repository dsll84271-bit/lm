/** Case File 004, paragraphs 34–47: Exhibit D (Dorie Miller), the Doolittle Raid, the verdict and CASE CLOSED. */
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {lerp, Stamp} from '../../docs-kit/kit';
import {CaseClosed, EvidenceBoard, ExhibitCard, HOUSE_RED, RealityScore, S} from '../../docs-kit/series';
import {Ink, MarkerNote, Piece, Ransom, Tag, useTwos, V} from '../../docs-kit/vox';
import {BOARD} from './board';
import {BomberArt, Board, Caption, Clip, CountUp, Credit, FIRE, I, NAVY, Plate, Print, Sfx, SignalFlags, T} from './parts';
import type {ShotProps} from './timeline';

/** The Navy Cross, drawn simply: a bronze cross pattée on a navy-and-white ribbon. */
const NavyCross: React.FC<{x: number; y: number; at: number; id: string}> = ({x, y, at, id}) => (
	<Piece id={id} x={x} y={y} rot={-3} at={at}>
		<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', filter: 'drop-shadow(6px 10px 10px rgba(0,0,0,.35))'}}>
			<div style={{display: 'flex', width: 150, height: 86}}>
				<div style={{flex: 3, background: '#1f2f55'}} />
				<div style={{flex: 1, background: '#F5F0E2'}} />
				<div style={{flex: 3, background: '#1f2f55'}} />
			</div>
			<svg width={190} height={190} viewBox="-50 -50 100 100">
				<path d="M-10 -46 L10 -46 L6 -8 L46 -10 L46 10 L6 8 L10 46 L-10 46 L-6 8 L-46 10 L-46 -10 L-6 -8 Z" fill="#B7873E" stroke="#7d5a24" strokeWidth={2.5} />
				<circle r={13} fill="#c99a4c" stroke="#7d5a24" strokeWidth={2} />
			</svg>
			<div style={{fontFamily: 'Elite', fontSize: 22, letterSpacing: 3, color: V.ink, background: 'rgba(255,255,255,.65)', padding: '2px 12px', marginTop: 4}}>THE NAVY CROSS</div>
		</div>
	</Piece>
);

const Typed: React.FC<{text: string; at: number; x: number; y: number; size?: number; color?: string; font?: string; w?: number}> = ({text, at, x, y, size = 64, color = V.ink, font = 'Caslon', w = 1200}) => {
	const f2 = useTwos();
	const n = Math.max(0, Math.floor((f2 - at) * 1.3));
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, fontFamily: font, fontSize: size, lineHeight: 1.12, color, opacity: f2 >= at ? 1 : 0}}>
			{text.slice(0, n)}
			<span style={{opacity: 0}}>{text.slice(n)}</span>
		</div>
	);
};

// 34 · Exhibit D: the real hero
export const S34: React.FC<ShotProps> = ({d}) => (
	<ExhibitCard t={T} letter="D" title="The real hero" d={d}>
		<Tag id="s34b" text="EXHIBIT D · REAL" x={1330} y={200} rot={6} at={20} size={30} />
	</ExhibitCard>
);

// 35 · one real man appears under his own name: Doris "Dorie" Miller
export const S35: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	return (
		<Board d={d}>
			{frame < cue('doris') + 10 && <Clip n="ph_miller" x={1380} y={460} w={720} rot={1.5} on={2} rate={0.3} />}
			<Print src={I('miller')} x={1080} y={110} w={600} h={760} at={cue('doris')} id="s35p" rot={2} cap="‘Above and beyond the call of duty’ · 1943 poster" pos="50% 30%" />
			<MarkerNote id="s35a" text="one real man, under his own name" x={120} y={180} at={cue('real')} size={52} rot={-2} color={NAVY} />
			<Ransom id="s35r" text="DORIE" x={120} y={340} size={170} rot={-3} at={cue('dorie')} />
			<Typed text="Doris Miller" at={cue('doris')} x={130} y={600} size={80} />
			<S n="tv_on" at={2} v={0.3} />
			<Sfx n="marker_l" at={cue('real')} />
			<Sfx n="slap0" at={cue('doris')} />
			<Sfx n="slap2" at={cue('dorie')} />
		</Board>
	);
};

// 36 · mess attendant, USS West Virginia; one of the few jobs open to Black sailors
export const S36: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Print src={I('wv')} x={110} y={150} w={820} h={540} at={0} id="s36p" rot={-1.5} cap="USS West Virginia · 7 December 1941" />
		<Tag id="s36t" text="Mess attendant" x={1040} y={200} rot={2} at={cue('mess')} size={40} />
		<MarkerNote id="s36m" text="in the segregated Navy of 1941..." x={1040} y={340} at={cue('segregated')} size={46} rot={-2} />
		<MarkerNote id="s36n" text="one of the few jobs open to Black sailors" x={1040} y={460} at={cue('few')} size={46} rot={-2} color={FIRE} />
		<Sfx n="slap0" at={cue('mess')} />
		<Sfx n="marker_s" at={cue('segregated')} />
		<Sfx n="marker_l" at={cue('few')} />
	</Board>
);

// 37 · he carried the wounded; then a machine gun he had never been trained to use, until the ammunition ran out
export const S37: React.FC<ShotProps> = ({d, cue}) => {
	const steps: [string, number][] = [
		['CARRIES THE WOUNDED TO SAFETY', cue('carry')],
		['INCLUDING HIS CAPTAIN', cue('captain')],
		['TAKES OVER A MACHINE GUN', cue('machine')],
		['NEVER TRAINED TO USE IT', cue('trained')],
		['FIRES UNTIL THE AMMUNITION RUNS OUT', cue('ammunition')],
	];
	return (
		<Board d={d}>
			<Print src={I('miller')} x={1300} y={160} w={480} h={600} at={0} id="s37p" rot={2.5} cap="Doris Miller · 1943 poster" pos="50% 30%" />
			<Tag id="s37t" text="USS West Virginia · 7 Dec 1941" x={110} y={100} rot={-2} at={0} size={30} />
			{steps.map(([t, at], i) => (
				<Piece key={t} id={`s37s${i}`} x={120 + (i % 2) * 40} y={190 + i * 150} rot={i % 2 ? 1 : -1} at={at}>
					<div style={{background: i === 3 ? FIRE : '#FBF8EF', color: i === 3 ? '#fff' : V.ink, fontFamily: 'Bebas', fontSize: 58, padding: '10px 26px', boxShadow: '6px 9px 16px rgba(20,22,28,.28)', letterSpacing: 2}}>{t}</div>
				</Piece>
			))}
			{steps.map(([, at], i) => (
				<Sfx key={i} n={i % 2 ? 'slap1' : 'slap0'} at={at} />
			))}
		</Board>
	);
};

// 38 · 27 May 1942: Nimitz presents the Navy Cross on the deck of Enterprise; the first African American to receive it
export const S38: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Print src={I('miller_award')} x={110} y={140} w={900} h={620} at={0} id="s38p" rot={-1.5} cap="Adm. Nimitz presents the Navy Cross · USS Enterprise · 27 May 1942" />
		<NavyCross x={1240} y={120} at={cue('cross')} id="s38c" />
		<Ransom id="s38r" text="THE FIRST" x={1120} y={640} size={110} rot={-3} at={cue('first')} />
		<MarkerNote id="s38m" text="African American to receive it" x={1130} y={810} at={cue('african')} size={46} rot={-2} color={NAVY} />
		<Sfx n="slap0" at={cue('cross')} />
		<Sfx n="slap2" at={cue('first')} />
		<Sfx n="marker_l" at={cue('african')} />
	</Board>
);

// 39 · Liscome Bay, torpedoed: more than 600 lost; he was 24
export const S39: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	return (
		<Board dark d={d}>
			<Print src={I('liscome')} x={110} y={160} w={900} h={560} at={cue('liscome')} id="s39p" rot={-1.5} cap="USS Liscome Bay (CVE-56) · U.S. Navy" />
			<CountUp id="s39n" to={600} at={cue('six')} dur={20} x={1120} y={170} size={180} color="#F3EEE3" comma={false} suffix="+" />
			<div style={{position: 'absolute', left: 1130, top: 370, fontFamily: 'Elite', fontSize: 32, letterSpacing: 4, color: '#E9E4D8', opacity: frame >= cue('six') ? 1 : 0}}>MEN LOST WITH THE SHIP</div>
			<Typed text="He was twenty four years old." at={cue('twenty')} x={1120} y={520} size={64} color="#F2D59A" w={700} />
			<Sfx n="slap0" at={cue('liscome')} />
			<Sfx n="slap1" at={cue('six')} />
		</Board>
	);
};

// 40 · 2020: the Navy names a future carrier USS Doris Miller, the first named for an African American
export const S40: React.FC<ShotProps> = ({d, cue}) => (
	<Board d={d}>
		<Tag id="s40t" text="January 2020 · U.S. Navy" x={110} y={110} rot={-2} at={cue('navy')} size={34} />
		<Piece id="s40h" x={140} y={260} rot={-1} at={cue('carry')}>
			<div style={{width: 1640, height: 200, background: '#5b6672', clipPath: 'polygon(0 30%, 6% 0, 94% 0, 100% 50%, 94% 100%, 6% 100%, 0 70%)', boxShadow: '8px 12px 22px rgba(20,22,28,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<span style={{fontFamily: 'Bebas', fontSize: 130, color: '#F3EEE3', letterSpacing: 14}}>USS DORIS MILLER</span>
			</div>
		</Piece>
		<MarkerNote id="s40m" text="the first aircraft carrier named for an African American" x={160} y={580} at={cue('first')} size={56} rot={-2} color={NAVY} />
		<Credit text="Future Gerald R. Ford-class carrier CVN-81" x={160} y={720} id="s40cr" at={cue('first') + 10} />
		<Sfx n="slap0" at={cue('navy')} />
		<S n="whoosh" at={cue('carry')} v={0.4} />
		<Sfx n="marker_l" at={cue('first')} />
	</Board>
);

// 41 · the board: Dorie Miller, real; his story deserves a film of its own
export const S41: React.FC<ShotProps> = ({d, cue}) => <EvidenceBoard t={T} items={BOARD} shown={4} newAt={cue('real') - 6} d={d} />;

// 42 · the Doolittle Raid was real: 18 April 1942, sixteen B-25s from USS Hornet, five cities
export const S42: React.FC<ShotProps> = ({d, cue}) => {
	const cities: [string, string][] = [
		['TOKYO', 'tokyo'],
		['YOKOHAMA', 'yokohama'],
		['YOKOSUKA', 'yokosuka'],
		['NAGOYA', 'nagoya'],
		['KOBE', 'kobe'],
	];
	return (
		<Board d={d}>
			<Print src={I('b25')} x={110} y={150} w={860} h={560} at={cue('april')} id="s42p" rot={-1.5} cap="B-25 bombers on the assembly line, 1942 · OWI (LoC)" fallback={<BomberArt />} />
			<Tag id="s42t" text="18 April 1942" x={1080} y={130} rot={2} at={cue('april')} size={36} />
			<CountUp id="s42n" to={16} at={cue('sixteen')} dur={12} x={1080} y={210} size={150} comma={false} />
			<div style={{position: 'absolute', left: 1260, top: 270, fontFamily: 'Elite', fontSize: 30, letterSpacing: 3, color: V.ink, opacity: useCurrentFrame() >= cue('sixteen') ? 1 : 0}}>B-25 BOMBERS · USS HORNET</div>
			{cities.map(([c, w], i) => (
				<Piece key={c} id={`s42c${i}`} x={1090 + (i % 2) * 330} y={420 + Math.floor(i / 2) * 120} rot={i % 2 ? 2 : -2} at={cue(w)}>
					<div style={{background: '#FBF8EF', borderLeft: `10px solid ${FIRE}`, padding: '8px 22px', fontFamily: 'Bebas', fontSize: 58, color: V.ink, boxShadow: '5px 8px 14px rgba(20,22,28,.28)'}}>{c}</div>
				</Piece>
			))}
			<Sfx n="slap0" at={cue('april')} />
			<Sfx n="slap1" at={cue('sixteen')} />
			{cities.map(([, w], i) => (
				<Sfx key={w} n={i % 2 ? 'slap2' : 'slap0'} at={cue(w)} />
			))}
		</Board>
	);
};

// 43 · fifteen came down in or near China, one in the Soviet Union; eight captured, three executed
export const S43: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const stats: [number, string, number][] = [
		[15, 'CAME DOWN IN OR NEAR CHINA', cue('fifteen')],
		[1, 'LANDED IN THE SOVIET UNION', cue('soviet')],
		[8, 'AIRMEN CAPTURED BY JAPAN', cue('captured')],
		[3, 'EXECUTED', cue('executed')],
	];
	return (
		<Board d={d}>
			<Tag id="s43t" text="The raiders" x={110} y={100} rot={-2} at={0} size={34} />
			{stats.map(([n, l, at], i) => (
				<div key={l} style={{position: 'absolute', left: 140, top: 190 + i * 200, display: 'flex', alignItems: 'center', gap: 40, opacity: frame >= at ? 1 : 0}}>
					<div style={{position: 'relative', width: 200, height: 160}}>
						<CountUp id={`s43n${i}`} to={n} at={at} dur={10} x={0} y={0} size={160} comma={false} color={i === 3 ? HOUSE_RED : V.ink} />
					</div>
					<span style={{fontFamily: 'Elite', fontSize: 40, letterSpacing: 4, color: V.ink}}>{l}</span>
				</div>
			))}
			<Credit text="National Museum of the U.S. Air Force · NHHC" x={1240} y={1000} id="s43cr" at={10} />
			{stats.map(([, , at], i) => (
				<Sfx key={i} n={i % 2 ? 'slap1' : 'slap0'} at={at} />
			))}
		</Board>
	);
};

// 44 · so, let's close the file
export const S44: React.FC<ShotProps> = ({d}) => <EvidenceBoard t={T} items={BOARD} shown={5} d={d} />;

// 45 · real vs invented
export const S45: React.FC<ShotProps> = ({d, cue}) => {
	const real: [string, number][] = [
		['THE ATTACK', cue('attack')],
		['THE WARNINGS', cue('warnings')],
		['THE LOSSES', cue('losses')],
		['DORIE MILLER', cue('dorie')],
	];
	const fake: [string, number][] = [
		['RAFE AND DANNY', cue('rafe')],
		['THE LOVE TRIANGLE', cue('triangle')],
		['FDR STANDING', cue('president')],
		['THE SLEEPING GIANT', cue('giant')],
		['THE HOSPITAL', cue('hospital')],
	];
	const col = (items: [string, number][], x: number, color: string, head: string, at: number, id: string) => (
		<>
			<Piece id={`${id}h`} x={x} y={130} rot={-1} at={at}>
				<div style={{fontFamily: 'Bebas', fontSize: 90, color, letterSpacing: 6}}>{head}</div>
			</Piece>
			{items.map(([t, a], i) => (
				<Piece key={t} id={`${id}${i}`} x={x} y={260 + i * 130} rot={i % 2 ? 1 : -1} at={a}>
					<div style={{background: '#FBF8EF', borderLeft: `12px solid ${color}`, padding: '10px 24px', fontFamily: 'Bebas', fontSize: 60, color: V.ink, boxShadow: '5px 8px 14px rgba(20,22,28,.28)'}}>{t}</div>
				</Piece>
			))}
		</>
	);
	return (
		<Board d={d}>
			{col(real, 150, NAVY, 'REAL', cue('attack') - 6, 's45r')}
			{col(fake, 1050, HOUSE_RED, 'INVENTED', cue('rafe') - 6, 's45f')}
			<Stamp text="ALL REAL" x={560} y={900} at={cue('all')} size={64} rot={-6} color={NAVY} />
			<Stamp text="ALL INVENTED" x={1460} y={960} at={cue('all', 1)} size={64} rot={5} color={HOUSE_RED} />
			{[...real, ...fake].map(([, a], i) => (
				<Sfx key={i} n={i % 2 ? 'slap1' : 'slap0'} at={a} />
			))}
			<S n="stamp" at={cue('all')} v={0.5} />
			<S n="stamp" at={cue('all', 1)} v={0.5} />
		</Board>
	);
};

// 46 · the Reality Score: four out of ten
export const S46: React.FC<ShotProps> = ({cue}) => {
	const f2 = useTwos();
	const land = cue('four');
	const a = 'The attack is real.';
	const b = 'The story Hollywood wrapped around it is fiction.';
	const na = Math.max(0, Math.floor((f2 - cue('attack')) * 1.2));
	const nb = Math.max(0, Math.floor((f2 - cue('story')) * 1.2));
	return (
		<RealityScore t={T} score={4} landAt={land} sub="Overall: Pearl Harbor (2001)">
			<SignalFlags fill={4} fillAt={land - 4 * 9 - 6} y={330} scale={1} />
			{[0, 1, 2, 3].map((i) => (
				<S key={i} n="pin" at={land - 42 + i * 9 + 4} v={0.45} />
			))}
			<div style={{position: 'absolute', left: 0, right: 0, top: 950, textAlign: 'center', fontFamily: 'Caslon', fontStyle: 'italic', fontSize: 50, color: '#E9E4D8'}}>
				{a.slice(0, na)}
				<span style={{opacity: 0}}>{a.slice(na)}</span> <span style={{color: '#9CC2E6'}}>{b.slice(0, nb)}</span>
				<span style={{opacity: 0}}>{b.slice(nb)}</span>
			</div>
		</RealityScore>
	);
};

// 47 · eighty five years ago this week; their story never needed a love triangle; case closed
export const S47: React.FC<ShotProps> = ({d, cue}) => {
	const frame = useCurrentFrame();
	const closeAt = cue('case') - 6;
	return (
		<AbsoluteFill>
			{frame < closeAt + 10 && (
				<AbsoluteFill>
					<Plate src={I('arizona')} d={closeAt + 10} from={1.08} to={1.2} dark={0.3} color />
					<Typed text="Eighty five years ago this week." at={cue('eighty')} x={120} y={180} size={70} color="#F3EEE3" w={1400} />
					<CountUp id="s47n" to={2400} at={cue('two')} dur={30} x={120} y={300} size={150} color="#F3EEE3" />
					<div style={{position: 'absolute', left: 130, top: 470, fontFamily: 'Elite', fontSize: 32, letterSpacing: 4, color: '#F3EEE3', opacity: frame >= cue('two') ? 1 : 0}}>AMERICANS · IN UNDER TWO HOURS</div>
					<MarkerNote id="s47m" text="their story never needed a love triangle." x={130} y={640} at={cue('story')} size={58} rot={-2} color="#F2D59A" />
				</AbsoluteFill>
			)}
			<Sequence from={closeAt} layout="none">
				<CaseClosed t={T} d={d - closeAt} closedAt={8} nextAt={Math.max(40, cue('see') - closeAt)} next="COMING SOON" />
			</Sequence>
			<Sfx n="marker_l" at={cue('story')} />
		</AbsoluteFill>
	);
};
