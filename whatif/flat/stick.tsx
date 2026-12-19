import React from 'react';
import {useCurrentFrame} from 'remotion';

// The stick figure: the new "you" for the grown-up 2D format. Almost nothing:
// a round head, two dots and a line for a face, and single-stroke limbs, so
// anyone can picture themselves. Drawn 1000 units tall, feet at (0, 0), the
// same props shape as <Hero> so scenes can swap one for the other.

export type StickFace = 'smug' | 'shocked' | 'determined' | 'happy' | 'scared' | 'sad' | 'neutral';
export type Limb = [number, number];

export type StickProps = {
	x: number;
	y: number;
	/** Height on screen, in pixels. */
	size: number;
	face?: StickFace;
	/** Degrees: 0 hangs down, 90 sticks out sideways, 180 points up. [upper arm, forearm]. */
	armL?: Limb;
	armR?: Limb;
	look?: [number, number];
	sit?: boolean;
	walk?: number;
	hop?: number;
	squash?: number;
	flip?: boolean;
	color?: string;
	/** A thin dark edge round every line, so the figure reads on light backgrounds too. */
	edge?: string;
	/** Space suit: a bubble helmet and a backpack. */
	suit?: boolean;
	/** Gold visor down (for crew members, so no real person is shown). */
	visor?: boolean;
	thinking?: boolean;
	/** A hat: a 1780s tricorn. */
	hat?: 'tricorn';
	opacity?: number;
	still?: boolean;
};

const rad = (d: number) => (d * Math.PI) / 180;

/** Where the head is, in screen pixels, for things that sit on it. */
export const stickHead = (x: number, y: number, size: number, sit = false, hop = 0) => {
	const k = size / 1000;
	return {x, y: y - (sit ? 640 : 860) * k - hop * size * 0.25, r: 110 * k};
};

export const Stick: React.FC<StickProps> = ({
	x,
	y,
	size,
	face = 'neutral',
	armL,
	armR,
	look = [0, 0],
	sit = false,
	walk,
	hop = 0,
	squash = 1,
	flip = false,
	color = '#F4EFE6',
	edge = 'rgba(10,8,20,0.85)',
	suit = false,
	visor = false,
	thinking = false,
	hat,
	opacity = 1,
	still = false,
}) => {
	const frame = useCurrentFrame();
	const k = size / 1000;
	const seed = (Math.abs(Math.round(x * 7 + size)) % 97) / 9;
	const breathe = still || walk !== undefined ? 0 : Math.sin(frame * 0.09 + seed) * 6;
	const blinkT = (frame + seed * 31) % 101;
	const blink = !still && blinkT > 95 ? 1 : 0;
	const w = walk === undefined ? 0 : Math.sin(walk * Math.PI * 2);

	const hipY = sit ? -260 : -430;
	const neckY = (sit ? -520 : -740) + breathe;
	const shY = neckY + 40;
	const headY = (sit ? -640 : -860) + breathe;
	const R = 110;

	const swing = walk === undefined ? 0 : 28;
	const aL: Limb = thinking ? armL ?? [12, 8] : armL ?? [16 + w * swing, 10 + w * swing * 0.6];
	const aR: Limb = thinking ? [20, 165] : armR ?? [16 - w * swing, 10 - w * swing * 0.6];
	const arm = (side: 1 | -1, a: Limb) => {
		const u = 170;
		const f = 160;
		const ex = side * Math.sin(rad(a[0])) * u;
		const ey = shY + Math.cos(rad(a[0])) * u;
		const hx = ex + side * Math.sin(rad(a[1])) * f;
		const hy = ey + Math.cos(rad(a[1])) * f;
		return `M 0 ${shY} L ${ex} ${ey} L ${hx} ${hy}`;
	};
	const leg = (side: 1 | -1) => {
		if (sit) {
			return `M 0 ${hipY} L ${side * 120} ${hipY + 70} L ${side * 130} 0`;
		}
		const lift = Math.max(0, w * side) * 60;
		const st = side * (70 + (walk === undefined ? 0 : w * side * 60));
		return `M 0 ${hipY} L ${st * 0.6} ${-215 - lift * 0.5} L ${st} ${-lift}`;
	};

	const sw = 34;
	const stroke = (d: string, key: string) => (
		<g key={key}>
			<path d={d} stroke={edge} strokeWidth={sw + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			<path d={d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
		</g>
	);

	const ex = look[0] * 22;
	const ey = look[1] * 16;
	const eyeY = headY - 10 + ey;
	const mouthY = headY + 46 + ey * 0.5;
	const INK = '#14101E';
	const eyes =
		blink || face === 'happy' ? (
			<g stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round">
				<path d={`M ${-52 + ex} ${eyeY} q 14 ${face === 'happy' ? -14 : 0} 28 0`} />
				<path d={`M ${24 + ex} ${eyeY} q 14 ${face === 'happy' ? -14 : 0} 28 0`} />
			</g>
		) : (
			<g fill={INK}>
				<circle cx={-38 + ex} cy={eyeY} r={face === 'shocked' || face === 'scared' ? 15 : 12} />
				<circle cx={38 + ex} cy={eyeY} r={face === 'shocked' || face === 'scared' ? 15 : 12} />
			</g>
		);
	const brows =
		face === 'determined' ? (
			<path d={`M ${-62 + ex} ${eyeY - 34} L ${-18 + ex} ${eyeY - 22} M ${62 + ex} ${eyeY - 34} L ${18 + ex} ${eyeY - 22}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
		) : face === 'scared' || face === 'sad' ? (
			<path d={`M ${-60 + ex} ${eyeY - 22} L ${-20 + ex} ${eyeY - 34} M ${60 + ex} ${eyeY - 22} L ${20 + ex} ${eyeY - 34}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
		) : face === 'shocked' ? (
			<path d={`M ${-58 + ex} ${eyeY - 38} q 20 -10 40 0 M ${18 + ex} ${eyeY - 38} q 20 -10 40 0`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
		) : null;
	const mouth =
		face === 'shocked' ? (
			<ellipse cx={ex * 0.6} cy={mouthY + 4} rx={14} ry={20} fill={INK} />
		) : face === 'happy' ? (
			<path d={`M ${-30 + ex * 0.6} ${mouthY - 6} Q ${ex * 0.6} ${mouthY + 26} ${30 + ex * 0.6} ${mouthY - 6}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
		) : face === 'sad' ? (
			<path d={`M ${-24 + ex * 0.6} ${mouthY + 8} Q ${ex * 0.6} ${mouthY - 10} ${24 + ex * 0.6} ${mouthY + 8}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
		) : face === 'scared' ? (
			<path d={`M ${-26 + ex * 0.6} ${mouthY} q 9 -8 17 0 t 17 0 t 17 0`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
		) : face === 'smug' ? (
			<path d={`M ${-20 + ex * 0.6} ${mouthY + 2} Q ${10 + ex * 0.6} ${mouthY + 10} ${30 + ex * 0.6} ${mouthY - 8}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
		) : (
			<path d={`M ${-20 + ex * 0.6} ${mouthY} L ${20 + ex * 0.6} ${mouthY}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
		);

	return (
		<g transform={`translate(${x} ${y - hop * size * 0.25}) scale(${(flip ? -1 : 1) * k * (2 - squash)} ${k * squash})`} opacity={opacity}>
			<ellipse cx={0} cy={4} rx={150} ry={22} fill="rgba(0,0,0,0.25)" />
			{suit ? <rect x={-85} y={shY - 10} width={170} height={250} rx={30} fill="#BFC6D2" stroke={edge} strokeWidth={10} /> : null}
			{stroke(leg(-1), 'll')}
			{stroke(leg(1), 'lr')}
			{stroke(`M 0 ${neckY} L 0 ${hipY}`, 'body')}
			{stroke(arm(-1, aL), 'al')}
			{stroke(arm(1, aR), 'ar')}
			{/* head */}
			<circle cx={0} cy={headY} r={R + 7} fill={edge} />
			<circle cx={0} cy={headY} r={R} fill={color} />
			{visor ? null : (
				<>
					{eyes}
					{brows}
					{mouth}
				</>
			)}
			{hat === 'tricorn' ? (
				<g>
					<path
						d={`M -185 ${headY - 50} Q -175 ${headY - 150} -70 ${headY - 128} Q 0 ${headY - 215} 70 ${headY - 128} Q 175 ${headY - 150} 185 ${headY - 50} Q 95 ${headY - 92} 0 ${headY - 74} Q -95 ${headY - 92} -185 ${headY - 50} Z`}
						fill="#2B2540"
						stroke={edge}
						strokeWidth={12}
						strokeLinejoin="round"
					/>
					<path d={`M -170 ${headY - 58} Q -95 ${headY - 98} 0 ${headY - 82} Q 95 ${headY - 98} 170 ${headY - 58}`} stroke="#D9A43A" strokeWidth={10} fill="none" strokeLinecap="round" />
					<circle cx={40} cy={headY - 120} r={14} fill="#D9A43A" />
				</g>
			) : null}
			{suit ? (
				<g>
					<circle cx={0} cy={headY} r={R * 1.5} fill="rgba(190,230,255,0.10)" stroke={edge} strokeWidth={10} />
					<circle cx={0} cy={headY} r={R * 1.5 - 8} fill="none" stroke="#ffffff" strokeOpacity={0.4} strokeWidth={6} />
					{visor ? <circle cx={0} cy={headY + 6} r={R * 1.3} fill="#D9A43A" stroke={edge} strokeWidth={8} /> : null}
					<path d={`M ${-R * 1.05} ${headY - R * 0.3} A ${R * 1.15} ${R * 1.15} 0 0 1 ${-R * 0.2} ${headY - R * 1.15}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={16} fill="none" strokeLinecap="round" />
					<rect x={-R * 1.15} y={headY + R * 1.3} width={R * 2.3} height={36} rx={14} fill="#C9D0DC" stroke={edge} strokeWidth={8} />
				</g>
			) : null}
		</g>
	);
};
