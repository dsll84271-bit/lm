import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {cue, Finish, lerp, span, Sound, type ShotProps} from '../../../components/stage';
import {Big, Count, Label, UI} from '../../../components/ui';
import {Ground} from '../../../three/giant3d';
import {Hero3D, type Hero3DProps} from '../../../three/Hero3D';
import {Desk3, Room3, ROOM3} from '../../../three/sets3d';
import {Shot3, type Angle3} from '../../../three/shot3';
import {Glow, T} from '../../../three/toon';
import {lookFrom, Panel} from '../../ep08/scenes/kit';
import {handAt, type V3} from '../../ep08/scenes/util';
import {Body, Cells, EarthDay, Halley, Strawberry, Thermo} from './art';
import {BG10, Clinic3D, Coil3D, CutFlash, FrostEdge, Hall3D, hallLight, LIGHT10, Mist, POD, Pod3D, PLATE, TECHS, YearHud, YOU} from './kit';

// Part B: how freezing kills (the strawberry), how frogs cheat, how
// cryonics cheats (glass), James Bedford and the 600, the rat kidneys, then
// the thousand years: the city, the nitrogen, Halley's comet, the language,
// the longer day.

// ---------------------------------------------------------------- the studio

const Studio: React.FC = () => <Ground color="#3A2E80" size={120} lines={{every: 1.2, color: '#4A3E98', along: 'z'}} />;

/** You on the studio floor on the left, a science panel on the right. */
const StudioShot: React.FC<
	ShotProps & {
		cuts: number[];
		hero: Omit<Hero3DProps, 'who' | 'position'>;
		overlay: React.ReactNode;
		extra?: React.ReactNode;
	}
> = ({frame, dur, lines, cuts, hero, overlay, extra}) => {
	const angles: Angle3[] = [
		{at: [1.15, 1.0, 0], dist: 4.6, yaw: 10, pitch: 4, fov: 36, dyaw: 3},
		{at: [1.0, 1.1, 0], dist: 4.0, yaw: -12, pitch: 7, fov: 34, dyaw: -3},
		{at: [1.25, 1.05, 0], dist: 4.9, yaw: 22, pitch: 3, fov: 36, dyaw: -2},
	];
	return (
		<Shot3
			frame={frame}
			dur={dur}
			lines={lines}
			cuts={cuts}
			angles={angles}
			light={LIGHT10.studio}
			bg={BG10.studio}
			far={<Studio />}
			near={
				<group>
					<Hero3D who={YOU} position={[0, 0, 0]} turn={0.35} {...hero} />
					{extra}
				</group>
			}
			overlay={() => <AbsoluteFill>{overlay}</AbsoluteFill>}
		/>
	);
};

const PX = 1300;
const PW = 1060;
const PH = 700;

// ---------------------------------------------------------------- strawberry

export const StrawberryShot: React.FC<ShotProps> = (props) => {
	const {frame, lines} = props;
	const [l0] = lines;
	const thaw = cue(l0, 'and thaw');
	const soft = cue(l0, 'It goes soft');
	const because = cue(l0, "That's because");
	const rip = cue(l0, 'rip the cell');
	const you = cue(l0, 'And you are');
	const cuts = [0, because - 3, you - 3];
	const inside = frame >= because - 3;
	return (
		<>
			<StudioShot
				{...props}
				cuts={cuts}
				hero={{face: frame > you ? 'shocked' : frame > soft ? 'sad' : 'happy', look: frame > you ? [0, -0.5] : [0.7, 0], armL: frame > you ? [40, 80] : [12, 6], armR: frame > you ? [40, 80] : [30, 60], reachL: frame > you ? 50 : 0, reachR: frame > you ? 50 : 20}}
				overlay={
					<>
						<Panel frame={frame} at={-12} until={because - 4} x={PX} w={PW} h={PH} title={frame < thaw ? 'IN THE FREEZER' : 'THAWED OUT'}>
							<svg viewBox="0 0 1060 636" width="100%" height="100%">
								<rect width={1060} height={636} fill={frame < thaw ? '#1A3048' : '#2A1E66'} />
								<Strawberry frozen={span(frame, 8, thaw - 6) * (1 - span(frame, thaw, thaw + 20))} mush={span(frame, soft - 4, soft + 26)} x={530} y={300} s={1.3} />
							</svg>
						</Panel>
						<Panel frame={frame} at={because} until={you - 4} x={PX} w={PW} h={PH} title={frame < rip ? 'INSIDE: CELLS FULL OF WATER' : 'ICE RIPS THEM APART'}>
							<Cells frame={frame} ice={span(frame, because + 30, rip)} tear={span(frame, rip, rip + 30)} w={1060} h={636} />
						</Panel>
						<FrostEdge amount={frame < thaw ? 0.5 : 0} />
						<Big text="30 TRILLION CELLS" x={1260} y={460} size={110} frame={frame} at={you + 20} color={UI.yellow} />
						<Label text="…and every one is full of water" x={1260} y={600} size={46} frame={frame} at={you + 40} color={UI.cream} />
					</>
				}
			/>
			<Sound name="crunch" at={soft} volume={0.3} />
			<Sound name="snap" at={rip} volume={0.3} />
			<Sound name="boom" at={you + 20} volume={0.2} />
		</>
	);
};

// ---------------------------------------------------------------- frog

/** A wood frog: brown, with the dark mask through the eye that real wood frogs have. */
const WoodFrog: React.FC<{at: V3; frozen: number; frame: number; hop?: number; rot?: number}> = ({at, frozen, frame, hop = 0, rot = 0}) => {
	const brown = frozen > 0.5 ? '#B8A898' : '#B07A44';
	const dark = frozen > 0.5 ? '#6A6A7A' : '#5A3418';
	const breathe = frozen > 0.5 ? 1 : 1 + Math.sin(frame * 0.3) * 0.03;
	return (
		<group position={[at[0], at[1] + Math.sin(hop * Math.PI) * 0.6, at[2]]} rotation={[0, rot, hop > 0 ? -0.3 * Math.sin(hop * Math.PI) : 0]}>
			<T shape={{kind: 'sphere', r: 0.4}} color={brown} position={[0, 0.3, 0]} scale={[1.3, 0.7 * breathe, 1]} outline={0.02} />
			<T shape={{kind: 'sphere', r: 0.26}} color={brown} position={[0.42, 0.38, 0]} scale={[1.1, 0.75, 1]} outline={0.02} />
			{[-1, 1].map((s) => (
				<group key={s}>
					{/* the dark mask */}
					<T shape={{kind: 'box', w: 0.32, h: 0.1, d: 0.04}} color={dark} position={[0.42, 0.42, s * 0.2]} outline={0} />
					<group position={[0.48, 0.52, s * 0.15]}>
						<T shape={{kind: 'sphere', r: 0.09}} color="#E8D8A8" outline={0.01} />
						{frozen > 0.5 ? (
							<T shape={{kind: 'box', w: 0.04, h: 0.012, d: 0.1}} color="#140A28" position={[0.08, 0, 0]} outline={0} />
						) : (
							<T shape={{kind: 'sphere', r: 0.05}} color="#140A28" position={[0.06, 0.01, 0]} outline={0} />
						)}
					</group>
					<T shape={{kind: 'capsule', r: 0.08, len: 0.34}} color={brown} position={[-0.32, 0.14, s * 0.34]} rotation={[0, s * 0.4, Math.PI / 2 - 0.2]} outline={0.012} />
					<T shape={{kind: 'capsule', r: 0.06, len: 0.18}} color={brown} position={[0.3, 0.1, s * 0.26]} rotation={[s * 0.3, 0, 0.3]} outline={0.012} />
					{[...Array(4)].map((_, k) => (
						<T key={k} shape={{kind: 'sphere', r: 0.05}} color={dark} position={[-0.1 + k * 0.12, 0.48, s * (0.1 + (k % 2) * 0.12)]} outline={0} />
					))}
				</group>
			))}
			{frozen > 0.05 ? [...Array(10)].map((_, k) => <Glow key={k} shape={{kind: 'sphere', r: 0.03, seg: 8}} color="#FFFFFF" position={[-0.3 + (k % 5) * 0.16, 0.5 + (k % 2) * 0.06, -0.15 + Math.floor(k / 5) * 0.3]} opacity={frozen * 0.9} />) : null}
		</group>
	);
};

export const Frog: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const wood = cue(l0, 'the wood frog');
	const heart = cue(l0, 'Its heart');
	const brain = cue(l0, 'Its brain');
	const two = cue(l0, 'Up to two');
	const sugar = cue(l0, 'Its secret');
	const floods = cue(l0, 'The frog floods');
	const spring = cue(l0, 'In spring');
	const hops = cue(l0, 'and hops');
	const cuts = [0, heart - 3, two - 3, sugar - 3, spring - 3, hops - 3];
	const frozen = span(frame, wood, wood + 30) * (1 - span(frame, spring, spring + 30));
	const warm = frame >= spring;
	const hop = frame > hops ? ((frame - hops) % 22) / 22 : 0;
	const fx = frame > hops ? (frame - hops) * 0.045 : 0;
	const glucose = span(frame, floods, floods + 40) * (1 - span(frame, spring + 20, spring + 40));
	const leaves = [...Array(26)].map((_, i) => {
		const a = i * 2.4;
		const r = 0.9 + (i % 7) * 0.35;
		return <T key={i} shape={{kind: 'sphere', r: 0.3, seg: 16}} color={['#A0603A', '#C88A4A', '#8A4A2A'][i % 3]} position={[Math.cos(a) * r, 0.01, Math.sin(a) * r]} rotation={[0, a, 0]} scale={[1.5, 0.05, 0.75]} outline={0.01} />;
	});
	const angles: Angle3[] = [
		lookFrom([1.6, 1.4, 2.4], [0.1, 0.3, 0], 34, {dyaw: -5}),
		lookFrom([1.9, 0.9, 1.6], [0.3, 0.35, 0], 30, {ddist: -0.2}),
		lookFrom([-1.6, 1.3, 2.4], [0.1, 0.3, 0], 34, {dyaw: 5}),
		lookFrom([1.6, 1.0, 2.0], [0.2, 0.35, 0], 30, {ddist: -0.15}),
		lookFrom([1.4, 1.3, 2.6], [0.2, 0.3, 0], 36, {dyaw: 6}),
		lookFrom([3.2, 1.2, 2.8], [1.3, 0.4, 0], 38, {dyaw: 4}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={warm ? LIGHT10.spring : LIGHT10.snow}
				bg={warm ? BG10.spring : BG10.snow}
				far={<Ground color={warm ? '#6AB84A' : '#F0F6FF'} size={60} />}
				near={
					<group>
						{leaves}
						{warm
							? null
							: [...Array(14)].map((_, i) => (
									<T key={i} shape={{kind: 'sphere', r: 0.3 + (i % 3) * 0.1}} color="#FFFFFF" position={[Math.cos(i * 1.9) * (1.3 + (i % 4) * 0.4), 0, Math.sin(i * 1.9) * (1.3 + (i % 4) * 0.4)]} scale={[1.4, 0.35, 1.2]} outline={0.01} />
								))}
						<WoodFrog at={[fx, 0, 0]} frozen={frozen} frame={frame} hop={hop} />
						{glucose > 0.02
							? [...Array(24)].map((_, i) => {
									const a = i * 0.8 + frame * 0.05;
									return <Glow key={i} shape={{kind: 'sphere', r: 0.025}} color="#FFD84A" position={[Math.cos(a) * 0.5, 0.3 + Math.sin(frame * 0.1 + i) * 0.15, Math.sin(a) * 0.4]} opacity={glucose} />;
								})
							: null}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<FrostEdge amount={frozen * 0.8} />
						<Label text="THE WOOD FROG" x={960} y={245} size={54} frame={frame} at={wood} until={heart - 4} color={UI.cream} icon="🐸" />
						<Label text="HEART: STOPPED" x={420} y={260} size={50} frame={frame} at={heart + 4} until={sugar - 4} color={UI.red} icon="❤️" />
						<Label text="BRAIN: STOPPED" x={420} y={360} size={50} frame={frame} at={brain + 4} until={sugar - 4} color={UI.red} icon="🧠" />
						<Big text="⅔ OF ITS WATER → ICE" x={960} y={850} size={84} frame={frame} at={two + 8} until={sugar - 4} color={UI.cyan} />
						<Big text="THE SECRET: SUGAR" x={960} y={245} size={96} frame={frame} at={sugar + 6} until={spring - 4} color={UI.yellow} />
						<Label text="glucose protects every cell" x={960} y={850} size={50} frame={frame} at={floods + 10} until={spring - 4} color={UI.cream} />
						<Label text="SPRING" x={960} y={245} size={54} frame={frame} at={spring + 6} color={UI.green} icon="🌱" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="timestop" at={wood + 4} volume={0.25} />
			<Sound name="chime" at={sugar + 6} volume={0.25} />
			<Sound name="heart" at={spring + 20} volume={0.4} />
			<Sound name="pop" at={hops + 4} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- glass

export const GlassShot: React.FC<ShotProps> = (props) => {
	const {frame, dur, lines} = props;
	const [l0] = lines;
	const replace = cue(l0, 'Doctors replace');
	const cool = cue(l0, 'Then they cool');
	const turn = cue(l0, 'You turn into');
	const keep = cue(l0, 'And they keep');
	const cuts = [0, replace - 3, turn - 3, keep - 3];
	if (frame >= keep - 3) {
		const f = frame - (keep - 3);
		return (
			<>
				<Shot3
					frame={frame}
					dur={dur}
					lines={lines}
					cuts={[0]}
					angles={[lookFrom([-0.4, 1.9, 1.6], [1.6, 1.5, -2.4], 36, {ddist: 0.8})]}
					light={LIGHT10.clinic}
					bg={BG10.clinic}
					blur={0}
					far={<Clinic3D frame={frame} />}
					near={
						<Pod3D at={[1.6, 0, -2.4]} rot={-0.35} open={0} frost={0.85} display="−196°C" displayColor="#7FE0FF">
							<Hero3D who={YOU} position={[0, POD.base, 0]} blink={1} still armL={[10, 6]} armR={[10, 6]} />
						</Pod3D>
					}
					overlay={() => (
						<AbsoluteFill>
							<Mist frame={frame} amount={0.9} y={800} />
							<FrostEdge amount={span(f, 0, 30) * 0.7} />
							<Big text="−196 °C" x={960} y={245} size={150} frame={f} at={20} color={UI.cyan} />
							<Label text="LIQUID NITROGEN" x={960} y={330} size={50} frame={f} at={34} color={UI.cream} />
						</AbsoluteFill>
					)}
				/>
				<Sound name="sizzle" at={keep} volume={0.3} />
			</>
		);
	}
	const flow = span(frame, replace + 10, cool - 6);
	const glass = span(frame, turn, turn + 24);
	const temp = lerp(37, -130, span(frame, cool, turn + 10));
	return (
		<>
			<StudioShot
				{...props}
				cuts={cuts}
				hero={{face: frame > turn ? 'shocked' : 'neutral', look: [0.7, 0], armR: [30, 60], reachR: 20, ghost: glass * 0.55}}
				overlay={
					<>
						<Panel frame={frame} at={-12} x={PX} w={PW} h={PH} title={frame < replace ? 'CRYONICS' : frame < cool ? 'WATER OUT · ANTIFREEZE IN' : frame < turn ? 'COOLED FAST' : 'NOT ICE: GLASS'}>
							<div style={{position: 'absolute', left: 40, top: 20, width: 380, height: 600}}>
								<Body frame={frame} flow={flow} glass={glass} w={400} h={640} />
							</div>
							<div style={{position: 'absolute', left: 470, top: 0, width: 560, height: 636}}>
								<Thermo temp={frame < cool ? 37 : temp} />
							</div>
						</Panel>
						<Big text="NO ICE CRYSTALS" x={PX} y={850} size={76} frame={frame} at={turn + 30} color={UI.cyan} />
					</>
				}
			/>
			<Sound name="bubbles" at={replace + 10} volume={0.3} />
			<Sound name="sizzle" at={cool} volume={0.25} />
			<Sound name="chime" at={turn + 10} volume={0.3} />
		</>
	);
};

// ---------------------------------------------------------------- Bedford and the 600

const FileCard: React.FC<{frame: number; at: number; until: number}> = ({frame, at, until}) => {
	const p = span(frame, at, at + 12) * (1 - span(frame, until, until + 10));
	if (p <= 0.01) {
		return null;
	}
	return (
		<div
			style={{
				position: 'absolute',
				left: 960,
				top: 520,
				width: 900,
				height: 520,
				transform: `translate(-50%, -50%) rotate(${-2 + p * 1}deg) scale(${0.85 + 0.15 * p})`,
				opacity: p,
				background: 'linear-gradient(160deg, #F4E8CC, #E2D0A8)',
				border: '5px solid #3A2A1A',
				borderRadius: 12,
				boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
				fontFamily: FONT,
				color: '#2A1E14',
				padding: 40,
			}}
		>
			<div style={{fontFamily: `${PLATE}, ${FONT}`, fontSize: 30, letterSpacing: 4, color: '#8A3A2A'}}>CRYONICS · PATIENT NO. 1</div>
			<div style={{display: 'flex', gap: 40, marginTop: 24}}>
				<div style={{width: 220, height: 280, background: '#C8B898', border: '4px solid #3A2A1A', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden'}}>
					<svg viewBox="0 0 220 280" width={220} height={280}>
						<circle cx={110} cy={110} r={56} fill="#6A5A48" />
						<path d="M 20 280 q 0 -110 90 -110 q 90 0 90 110 z" fill="#6A5A48" />
						<text x={110} y={245} textAnchor="middle" style={{fontFamily: FONT, fontWeight: 700, fontSize: 60, fill: '#C8B898'}}>?</text>
					</svg>
				</div>
				<div style={{fontWeight: 700, fontSize: 40, lineHeight: 1.45}}>
					<div style={{fontSize: 56}}>JAMES BEDFORD</div>
					<div>Professor</div>
					<div>Frozen: 12 January 1967</div>
					<div style={{color: '#8A3A2A'}}>THE FIRST</div>
				</div>
			</div>
		</div>
	);
};

export const Bedford: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const bed = cue(l0, 'James Bedford');
	const today = cue(l0, 'Today');
	const problem = cue(l0, "And here's");
	const nobody = cue(l0, 'Nobody');
	const cuts = [0, today - 3, problem - 3];
	const angles: Angle3[] = [
		lookFrom([0.6, 2.4, 4.0], [0, 1.4, -4], 42, {ddist: -1}),
		lookFrom([0.4, 3.0, 1.0], [0, 1.0, -30], 46, {ddist: -6, dy: -0.2}),
		lookFrom([-1.6, 1.8, 3.6], [0.2, 1.4, -1], 40, {dyaw: 5}),
	];
	const stamp = span(frame, nobody + 6, nobody + 12);
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={hallLight()}
				bg={BG10.hall}
				blur={frame < today - 3 ? 4 : 0}
				far={<Hall3D />}
				near={<Pod3D at={[0, 0, 0]} frost={0.85} display="1967" displayColor="#7FE0FF" hole={false} />}
				grade={frame < today - 3 ? 'brightness(0.6) sepia(0.3)' : undefined}
				overlay={() => (
					<AbsoluteFill>
						<FileCard frame={frame} at={Math.max(2, bed - 20)} until={today - 6} />
						<Count from={0} to={600} x={960} y={245} size={150} frame={frame} at={today + 6} dur={60} prefix="≈ " color={UI.cyan} />
						<Label text="PEOPLE FROZEN TODAY, WAITING" x={960} y={385} size={50} frame={frame} at={today + 20} color={UI.cream} />
						{stamp > 0 ? (
							<div
								style={{
									position: 'absolute',
									left: 960,
									top: 640,
									transform: `translate(-50%, -50%) rotate(-8deg) scale(${lerp(2.2, 1, stamp)})`,
									opacity: stamp,
									padding: '18px 40px',
									border: `10px solid ${UI.red}`,
									borderRadius: 18,
									color: UI.red,
									fontFamily: `${PLATE}, ${FONT}`,
									fontWeight: 700,
									fontSize: 88,
									letterSpacing: 3,
									background: 'rgba(20,4,8,0.55)',
									whiteSpace: 'nowrap',
								}}
							>
								NOBODY HAS EVER BEEN WOKEN UP
							</div>
						) : null}
					</AbsoluteFill>
				)}
			/>
			<Sound name="shutter" at={Math.max(2, bed - 20)} volume={0.3} />
			<Sound name="tick" at={today + 6} volume={0.3} />
			<Sound name="thud" at={nobody + 8} volume={0.5} />
		</>
	);
};

// ---------------------------------------------------------------- kidney

const Rat3D: React.FC<{at: V3; rot?: number; frame: number}> = ({at, rot = 0, frame}) => (
	<group position={at} rotation={[0, rot, 0]}>
		<T shape={{kind: 'sphere', r: 0.09}} color="#C9C2D2" position={[0, 0.08, 0]} scale={[1.5, 0.9, 1]} outline={0.008} />
		<T shape={{kind: 'cone', r: 0.06, h: 0.12}} color="#C9C2D2" position={[0.16, 0.09, 0]} rotation={[0, 0, -Math.PI / 2]} outline={0.008} />
		<T shape={{kind: 'sphere', r: 0.016}} color="#FF8AA8" position={[0.22, 0.09, 0]} outline={0} />
		{[-1, 1].map((s) => (
			<group key={s}>
				<T shape={{kind: 'sphere', r: 0.035}} color="#FFB8C8" position={[0.1, 0.17, s * 0.045]} scale={[0.5, 1, 1]} outline={0.006} />
				<T shape={{kind: 'sphere', r: 0.012}} color="#140A28" position={[0.17, 0.12, s * 0.03]} outline={0} />
			</group>
		))}
		<T shape={{kind: 'cyl', r: 0.008, r2: 0.003, h: 0.28, seg: 8}} color="#FFB8C8" position={[-0.25, 0.04, 0]} rotation={[0, 0, Math.PI / 2 + Math.sin(frame * 0.2) * 0.2]} outline={0} />
		{/* the bandage */}
		<T shape={{kind: 'cyl', r: 0.092, h: 0.05, seg: 20}} color="#FFFFFF" position={[-0.02, 0.08, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.95]} outline={0.006} />
	</group>
);

export const Kidney: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const team = cue(l0, 'In twenty');
	const warmed = cue(l0, 'They warmed');
	const put = cue(l0, 'put them');
	const notp = cue(l0, 'A rat kidney');
	const start = cue(l0, 'But it');
	const cuts = [0, warmed - 3, put - 3, notp - 3];
	const TOP = 0.78;
	const COIL: V3 = [0.2, TOP, 0];
	const warm = span(frame, warmed + 20, put - 6);
	const kidCol = warm > 0.5 ? '#E8707A' : '#BFE8FF';
	const ratIn = frame >= put - 3;
	const near = (
		<group>
			<Desk3 at={[0.3, 0, 0]} w={2.4} d={1.0} h={TOP} color="#E8EEF4" />
			{ratIn ? null : (
				<group>
					<Coil3D at={[COIL[0], TOP + 0.02, 0]} s={0.26} glow={warm > 0 && warm < 1 ? 1 : frame > warmed ? 0.3 : 0} frame={frame} />
					<group position={[COIL[0], TOP + 0.06, 0]} rotation={[-Math.PI / 2, 0, 0.4]}>
						<T shape={{kind: 'sphere', r: 0.05}} color={kidCol} position={[0, 0.03, 0]} scale={[0.9, 1, 0.55]} opacity={warm > 0.5 ? 1 : 0.75} outline={0.006} />
						<T shape={{kind: 'sphere', r: 0.05}} color={kidCol} position={[0, -0.03, 0]} scale={[0.9, 1, 0.55]} opacity={warm > 0.5 ? 1 : 0.75} outline={0.006} />
						<T shape={{kind: 'sphere', r: 0.02}} color="#C84A6A" position={[0.035, 0, 0]} outline={0} />
					</group>
				</group>
			)}
			{ratIn ? <Rat3D at={[0.25, TOP, 0.05]} rot={0.6} frame={frame} /> : null}
			<Hero3D who={YOU} position={[-1.4, 0, 0.2]} turn={1.1} face={frame > start ? 'happy' : frame > notp ? 'neutral' : frame > put ? 'happy' : 'shocked'} look={[0.6, -0.4]} armR={frame > notp && frame < start ? [40, 120] : [12, 6]} armL={frame > notp && frame < start ? [40, 120] : [12, 6]} />
		</group>
	);
	const angles: Angle3[] = [
		lookFrom([1.4, 1.8, 3.8], [-0.3, 1.0, 0], 38, {dyaw: -4}),
		lookFrom([0.75, 1.3, 1.0], [0.2, 0.82, 0], 32, {ddist: -0.1}),
		lookFrom([1.0, 1.25, 1.1], [0.25, 0.85, 0.05], 30, {ddist: -0.1}),
		lookFrom([0.2, 1.7, 3.6], [-0.7, 1.15, 0], 36, {dyaw: 5}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT10.lab}
				bg={BG10.lab}
				far={<Room3 look={ROOM3.lab} w={10} d={7} />}
				near={near}
				overlay={() => (
					<AbsoluteFill>
						<Label text="2023 · UNIVERSITY OF MINNESOTA" x={960} y={245} size={48} frame={frame} at={team + 4} until={warmed - 4} color={UI.cream} icon="🔬" />
						<Big text="FROZEN 100 DAYS" x={960} y={850} size={88} frame={frame} at={team + 40} until={warmed - 4} color={UI.cyan} />
						<Label text="tiny iron particles + a magnet" x={960} y={850} size={50} frame={frame} at={warmed + 12} until={put - 4} color={UI.yellow} icon="🧲" />
						<Big text="IT WORKED ✓" x={960} y={245} size={110} frame={frame} at={put + 24} until={notp - 4} color={UI.green} />
						<Big text="BUT IT'S A START" x={960} y={245} size={96} frame={frame} at={start + 2} color={UI.yellow} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="sizzle" at={warmed + 12} volume={0.25} />
			<Sound name="chime" at={put + 24} volume={0.3} />
			<Sound name="squeak" at={put + 4} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- the years roll (clinic time-lapse)

const T_POD: V3 = [1.6, 0, -2.4];

/** Your frozen pod in the clinic (the clinic changes as it's rebuilt). */
const FrozenPod: React.FC<{year: string}> = ({year}) => (
	<Pod3D at={T_POD} rot={-0.35} open={0} frost={0.85} display={year} displayColor="#7FE0FF">
		<Hero3D who={YOU} position={[0, POD.base, 0]} blink={1} still armL={[10, 6]} armR={[10, 6]} />
	</Pod3D>
);

const ROOMS = [
	{wall: '#E4EEF4', seed: 0, city: 1},
	{wall: '#D8E4D0', seed: 3, city: 1.5},
	{wall: '#E8DCF0', seed: 7, city: 0.7},
	{wall: '#C8D8E8', seed: 11, city: 1.6},
];

export const Counter: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const city = cue(l0, 'Outside');
	const torn = cue(l0, 'Your building');
	const twice = cue(l0, 'twice');
	const some = cue(l0, 'Somebody');
	const cuts = [0, city - 3, torn - 3, some - 3];
	const year = Math.round(lerp(2027, 2420, span(frame, 0, dur, (t) => t)));
	const room = frame < torn + 6 ? (frame < city + 60 ? 0 : 1) : frame < twice + 4 ? 2 : 3;
	const R = ROOMS[room];
	const day = Math.sin(frame * 0.5) > 0;
	const growth = frame < city ? 1 : 1 + Math.sin((frame - city) * 0.08) * 0.5;
	const ghosts = frame > some - 3
		? [0, 1, 2].map((i) => {
				const t = ((frame - some + i * 13) % 40) / 40;
				return <Hero3D key={i} who={TECHS[(Math.floor((frame - some + i * 13) / 40) + i) % TECHS.length]} position={[lerp(-3.5, 2.8, t), 0, lerp(-0.6, -1.0, t) + i * 0.3]} turn={Math.PI / 2} walk={t * 6} ghost={0.55} shimmer={false} />;
			})
		: null;
	const angles: Angle3[] = [
		lookFrom([-1.0, 1.8, 3.6], [1.0, 1.6, -2.6], 42, {dyaw: 3}),
		lookFrom([-2.6, 2.2, 3.0], [1.6, 2.0, -4.0], 46),
		lookFrom([-0.4, 2.0, 4.6], [0.8, 1.4, -2.0], 46, {ddist: 0.4}),
		lookFrom([-2.8, 1.6, 2.6], [0.6, 1.2, -1.6], 44, {dyaw: -4}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT10.clinic}
				bg={R.wall}
				blur={0}
				far={<Clinic3D frame={frame} wall={R.wall} seed={R.seed} city={R.city * growth} sky={day ? '#6AB0E8' : '#141A48'} clock={false} />}
				near={
					<group>
						<FrozenPod year="2026" />
						{ghosts}
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<YearHud frame={frame} year={year} at={0} spin size={96} x={300} y={245} />
						<CutFlash frame={frame} at={[city + 60, torn + 6, twice + 4]} />
						<Label text="REBUILT ×2" x={960} y={850} size={56} frame={frame} at={twice + 8} until={some - 4} color={UI.yellow} icon="🏗️" />
						<Label text="Checked on every day" x={960} y={850} size={54} frame={frame} at={some + 12} color={UI.cream} icon="👀" />
					</AbsoluteFill>
				)}
			/>
			<Sound name="timestart" at={2} volume={0.3} />
			<Sound name="thud" at={torn + 6} volume={0.3} />
			<Sound name="thud" at={twice + 4} volume={0.3} />
			<Sound name="steps" at={some} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- nitrogen

/** The nitrogen level: a tall bar that slowly drains, then jumps back up at each top-up. */
const N2Gauge: React.FC<{level: number; frame: number; at: number}> = ({level, frame, at}) => {
	const p = span(frame, at, at + 10);
	return p > 0.01 ? (
		<div style={{position: 'absolute', left: 1700, top: 540, transform: 'translate(-50%, -50%)', opacity: p, textAlign: 'center', fontFamily: FONT, fontWeight: 700, color: UI.cream}}>
			<div style={{fontSize: 30, letterSpacing: 2, color: UI.cyan}}>NITROGEN</div>
			<div style={{position: 'relative', margin: '8px auto', width: 110, height: 440, borderRadius: 20, background: 'rgba(8,10,22,0.9)', border: '4px solid #C9D2DC', overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${level * 100}%`, background: level < 0.3 ? UI.orange : UI.cyan}} />
				{[...Array(6)].map((_, i) => (
					<div key={i} style={{position: 'absolute', left: 30 + (i % 3) * 20, bottom: ((frame * 3 + i * 70) % (level * 440 + 1)), width: 10, height: 10, borderRadius: 5, background: '#E8FAFF', opacity: 0.8}} />
				))}
			</div>
			<div style={{fontSize: 40}}>{Math.round(level * 100)}%</div>
		</div>
	) : null;
};

export const Nitrogen: React.FC<ShotProps> = ({frame, dur, lines}) => {
	const [l0] = lines;
	const tops = cue(l0, 'So every');
	const diff = cue(l0, 'Different people');
	const thou = cue(l0, 'Thousands');
	const cuts = [0, tops - 3, diff - 3, thou - 3];
	const year = Math.round(lerp(2420, 2780, span(frame, 0, dur, (t) => t)));
	// The level drains slowly; from the top-ups on, it refills every cycle.
	const cyc = frame < diff ? 60 : 14;
	const since = frame < tops + 10 ? frame : (frame - tops - 10) % cyc;
	const level = frame < tops + 10 ? lerp(0.9, 0.35, span(frame, 0, tops + 10, (t) => t)) : lerp(0.95, 0.55, since / cyc);
	const who = TECHS[frame < diff ? 0 : Math.floor((frame - diff) / 14) % TECHS.length];
	const show = frame >= tops;
	const TECH: V3 = [T_POD[0] - 1.1, 0, T_POD[2] + 0.9];
	const turn = Math.atan2(T_POD[0] - TECH[0], T_POD[2] - TECH[2]);
	const hand = handAt(TECH, turn, [50, 70], 55, 1);
	const valve: V3 = [T_POD[0] - 0.55, 0.15, T_POD[2] + 0.45];
	const mid: V3 = [(hand[0] + valve[0]) / 2, (hand[1] + valve[1]) / 2, (hand[2] + valve[2]) / 2];
	const len = Math.hypot(hand[0] - valve[0], hand[1] - valve[1], hand[2] - valve[2]);
	const angles: Angle3[] = [
		lookFrom([-0.2, 0.9, 0.4], [T_POD[0] - 0.3, 0.4, T_POD[2]], 40, {dyaw: 3}),
		lookFrom([-1.6, 1.6, 1.4], [T_POD[0] - 0.4, 0.9, T_POD[2]], 40),
		lookFrom([-0.8, 1.3, 1.2], [T_POD[0] - 0.6, 0.8, T_POD[2] + 0.4], 38),
		lookFrom([-2.8, 2.2, 3.4], [T_POD[0], 1.2, T_POD[2]], 44, {ddist: 0.6}),
	];
	return (
		<>
			<Shot3
				frame={frame}
				dur={dur}
				lines={lines}
				cuts={cuts}
				angles={angles}
				light={LIGHT10.clinic}
				bg={ROOMS[3].wall}
				blur={0}
				far={<Clinic3D frame={frame} wall={ROOMS[3].wall} seed={ROOMS[3].seed} city={ROOMS[3].city} clock={false} />}
				near={
					<group>
						<FrozenPod year="2026" />
						{show ? (
							<group>
								<Hero3D who={who} position={TECH} turn={turn} armR={[50, 70]} reachR={55} lean={14} still />
								<group position={mid}>
									<mesh
										position={[0, 0, 0]}
										quaternion={(() => {
											const d = [valve[0] - hand[0], valve[1] - hand[1], valve[2] - hand[2]];
											const l = Math.hypot(d[0], d[1], d[2]);
											const v = [d[0] / l, d[1] / l, d[2] / l];
											// rotate +y onto v
											const ax = [v[2], 0, -v[0]];
											const al = Math.hypot(ax[0], ax[2]) || 1;
											const ang = Math.acos(Math.max(-1, Math.min(1, v[1])));
											const s = Math.sin(ang / 2);
											return [(ax[0] / al) * s, 0, (ax[2] / al) * s, Math.cos(ang / 2)] as [number, number, number, number];
										})()}
									>
										<cylinderGeometry args={[0.035, 0.035, len, 10]} />
										<meshToonMaterial color="#2A3040" />
									</mesh>
								</group>
							</group>
						) : null}
						<T shape={{kind: 'cyl', r: 0.08, h: 0.12, seg: 12}} color="#C9D2DC" position={valve} outline={0.008} />
					</group>
				}
				overlay={() => (
					<AbsoluteFill>
						<YearHud frame={frame} year={year} at={0} spin size={96} x={300} y={245} />
						<Mist frame={frame} amount={0.6} y={850} />
						<N2Gauge level={level} frame={frame} at={4} />
						<Label text="LIQUID NITROGEN BOILS AWAY" x={820} y={850} size={48} frame={frame} at={6} until={tops - 4} color={UI.cyan} />
						<Label text="TOP-UP EVERY FEW DAYS" x={820} y={850} size={48} frame={frame} at={tops + 10} until={diff - 4} color={UI.yellow} />
						<Count from={0} to={1000} x={820} y={245} size={90} frame={frame} at={thou + 4} dur={50} suffix="s of keepers" color={UI.cream} />
					</AbsoluteFill>
				)}
			/>
			<Sound name="sizzle" at={tops + 10} volume={0.25} />
			<Sound name="swish" at={diff} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- Halley's comet

export const HalleyShot: React.FC<ShotProps> = ({frame, lines}) => {
	const [l0] = lines;
	const back = cue(l0, 'While');
	const miss = cue(l0, 'You miss');
	const per = 22;
	const passes = frame < back ? 1 : Math.min(13, 1 + Math.floor((frame - back) / per));
	const year = Math.round(lerp(2780, 2830, span(frame, 0, miss, (t) => t)));
	return (
		<AbsoluteFill>
			<Halley frame={frame < back ? Math.min(frame, 15) : frame - back} passes={passes} />
			<Finish />
			<YearHud frame={frame} year={year} at={0} spin size={96} x={300} y={245} />
			<Label text="HALLEY'S COMET · EVERY 76 YEARS" x={960} y={245} size={52} frame={frame} at={6} until={back - 4} color={UI.cream} icon="☄️" />
			{frame >= back ? (
				<div style={{position: 'absolute', left: 1580, top: 260, transform: 'translate(-50%, -50%)', fontFamily: FONT, fontWeight: 700, fontSize: 120, color: UI.yellow, WebkitTextStroke: `10px ${UI.ink}`, paintOrder: 'stroke fill'}}>×{passes}</div>
			) : null}
			<Big text="YOU MISS EVERY ONE" x={960} y={560} size={96} frame={frame} at={miss + 4} color={UI.cyan} />
			{frame >= back ? <Sound name="whoosh" at={back} volume={0.2} /> : null}
			<Sound name="pop" at={miss + 4} volume={0.25} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- English

const DRIFT = ['CRYO CENTRE · STAFF ONLY', 'CRYO SENTRE · STAF ONLY', 'KRYO SENTRE · STAF ONLI', 'KRAIO SENTA · STAFONLI', 'KRAIO HÓL · STÁFÓNLÍ', 'KRAIO HÓL · SLÍPAZ'];

export const English: React.FC<ShotProps> = (props) => {
	const {frame, lines} = props;
	const [l0] = lines;
	const one = cue(l0, 'One word');
	const here = cue(l0, "Here's how");
	const means = cue(l0, 'It means');
	const enough = cue(l0, 'A thousand years is');
	const cuts = [0, here - 3, enough - 3];
	const stage = Math.min(DRIFT.length - 1, Math.floor(span(frame, one - 10, here - 10, (t) => t) * DRIFT.length));
	const year = Math.round(lerp(2830, 2840, span(frame, 0, here)));
	return (
		<>
			<StudioShot
				{...props}
				cuts={cuts}
				hero={{face: frame > enough ? 'shocked' : frame > here ? 'neutral' : 'smug', look: [0.7, 0], armR: frame > enough ? [40, 120] : [30, 60], reachR: 20}}
				overlay={
					<>
						{frame < here ? <YearHud frame={frame} year={year} at={0} spin size={84} x={300} y={245} /> : null}
						<Panel frame={frame} at={-12} until={here - 4} x={PX} w={PW} h={420} title="THE SIGN OUTSIDE">
							<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: `${PLATE}, ${FONT}`, fontWeight: 700, fontSize: 70, color: UI.cyan, letterSpacing: 3}}>{DRIFT[stage]}</div>
						</Panel>
						<Panel frame={frame} at={here} x={PX} w={PW} h={PH} title="ENGLISH, ABOUT THE YEAR 1000" dark={false}>
							<div style={{padding: '50px 50px', fontFamily: 'Playfair', fontWeight: 700}}>
								<div style={{fontSize: 30, letterSpacing: 3, color: '#8A3A2A', fontFamily: FONT}}>OLD ENGLISH</div>
								<div style={{fontSize: 66, lineHeight: 1.2, marginTop: 10, opacity: span(frame, here + 30, here + 50)}}>Fæder ūre þū þe eart on heofonum</div>
								<div style={{height: 4, background: '#3A2A1A', margin: '40px 0', opacity: 0.3}} />
								<div style={{fontSize: 30, letterSpacing: 3, color: '#2E6AB8', fontFamily: FONT, opacity: span(frame, means, means + 10)}}>TODAY</div>
								<div style={{fontSize: 66, lineHeight: 1.2, marginTop: 10, opacity: span(frame, means, means + 14)}}>Our Father, who art in heaven</div>
							</div>
						</Panel>
						<Big text="1,000 YEARS = A NEW LANGUAGE" x={PX} y={850} size={66} frame={frame} at={enough + 10} color={UI.yellow} />
					</>
				}
			/>
			<Sound name="swish" at={here} volume={0.3} />
			<Sound name="pop" at={means} volume={0.25} />
		</>
	);
};

// ---------------------------------------------------------------- the day

export const Day: React.FC<ShotProps> = (props) => {
	const {frame, lines} = props;
	const [l0] = lines;
	const moon = cue(l0, "The Moon's");
	const by = cue(l0, 'By the time');
	const notice = cue(l0, 'You definitely');
	const cuts = [0, moon - 3, by - 3, notice - 3];
	const year = Math.round(lerp(2840, 2846, span(frame, 0, by)));
	return (
		<>
			<StudioShot
				{...props}
				cuts={cuts}
				hero={{face: frame > notice ? 'smug' : frame > by ? 'shocked' : 'neutral', look: frame > notice ? [0, 0] : [0.7, 0], armL: frame > notice ? [40, 120] : [12, 6], armR: frame > notice ? [40, 120] : [30, 60]}}
				overlay={
					<>
						<YearHud frame={frame} year={year} at={0} spin={frame < by} size={84} x={300} y={245} />
						<Panel frame={frame} at={-12} x={PX} w={PW} h={PH} title={frame < moon ? 'THE LENGTH OF A DAY' : 'THE MOON PULLS THE OCEANS'}>
							<EarthDay frame={frame} extra={span(frame, by + 10, by + 50)} w={1060} h={636} />
						</Panel>
						<Big text="+0.02 SECONDS" x={PX} y={850} size={80} frame={frame} at={by + 50} color={UI.yellow} />
					</>
				}
			/>
			<Sound name="tick" at={by + 50} volume={0.3} />
		</>
	);
};
