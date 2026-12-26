import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../brand/fonts';
import {Stick, type Limb, type StickFace} from '../../../flat/stick';
import {type Angle, Cam, cameraFor, cutsFor, Finish, shake, type ShotProps} from '../../../components/stage';
import {UI} from '../../../components/ui';
import {Duck, INK, Rooster, Sheep} from './art';

export const L = (lines: ShotProps['lines']) => lines[0];

/** The camera, cut on the narration's sentences, over a world, with the letterbox finish. */
export const Shot: React.FC<{frame: number; dur: number; lines: ShotProps['lines']; angles: Angle[]; world: React.ReactNode; over?: React.ReactNode; bg?: React.ReactNode; longest?: number; cuts?: number[]; shakeAt?: number}> = ({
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

export const W = (x = 960, y = 540, zoom = 1, more: Partial<Angle> = {}): Angle => ({x, y, zoom, ...more});

export type YouProps = {x: number; y: number; size: number; face?: StickFace; armL?: Limb; armR?: Limb; look?: [number, number]; sit?: boolean; squash?: number; flip?: boolean; hop?: number; walk?: number; thinking?: boolean; still?: boolean; opacity?: number};

/** You: the stick figure in a 1780s tricorn. */
export const You: React.FC<YouProps> = (p) => <Stick hat="tricorn" edge="rgba(10,8,20,0.9)" {...p} />;

export const Studio: React.FC<{warm?: boolean}> = ({warm}) => (
	<AbsoluteFill style={{background: warm ? 'radial-gradient(ellipse 80% 80% at 50% 45%, #6A3A2A 0%, #2A140E 80%)' : 'radial-gradient(ellipse 80% 80% at 50% 45%, #2E4E8E 0%, #12213F 80%)'}} />
);

/**
 * The passengers inside a basket, drawn for a basket 1000 wide and 320 tall
 * with its bottom centre at (0, 0); `s` scales the lot. Draw the basket
 * after this so its front hides their legs.
 */
export const Crew4: React.FC<{
	x: number;
	y: number;
	s: number;
	frame: number;
	face?: StickFace;
	armL?: Limb;
	armR?: Limb;
	look?: [number, number];
	stare?: boolean;
	quack?: number;
	you?: boolean;
	youHop?: number;
	sheepLook?: number;
}> = ({x, y, s, frame, face = 'neutral', armL = [25, 95], armR = [25, 95], look = [0, 0], stare = false, quack = 0, you = true, youHop = 0, sheepLook = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<Sheep x={-60} y={-190} s={2.3} frame={frame} look={sheepLook} />
		{you ? (
			<g transform="translate(-300 0)">
				<You x={0} y={-40} size={720} face={face} armL={armL} armR={armR} look={look} hop={youHop} />
			</g>
		) : null}
		<Duck x={290} y={-330} s={1.25} frame={frame} quack={quack} />
		<Rooster x={570} y={-330} s={1.15} frame={frame} flip stare={stare} />
	</g>
);

/** A seat icon for the stakes card: a rounded tile with a label. */
export const Tile: React.FC<{x: number; y: number; p: number; label: string; hot?: boolean; children?: React.ReactNode}> = ({x, y, p, label, hot = false, children}) => (
	<g transform={`translate(${x} ${y}) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
		<rect x={-160} y={-170} width={320} height={340} rx={36} fill={hot ? '#FF8A3D' : '#F4EAD2'} stroke={INK} strokeWidth={10} />
		<g transform="translate(0 30)">{children}</g>
		<text y={140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={hot ? UI.cream : INK}>
			{label}
		</text>
	</g>
);
