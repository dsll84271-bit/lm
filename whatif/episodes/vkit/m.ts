// Pure maths + layout types for the vertical story engine.
// No React / Remotion imports here: the per-frame checker (tools/vcheck.mjs) runs this in Node.

export const VW = 1080;
export const VH = 1920;
export const FPS = 30;

export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t: number) => {
	const x = cl(t);
	return x * x * (3 - 2 * x);
};
/** 0→1 between frames a and a+d (eased). */
export const ramp = (f: number, a: number, d = 12) => ease((f - a) / d);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rnd = (seed: number) => {
	let s = seed * 9301 + 49297;
	return () => {
		s = (s * 9301 + 49297) % 233280;
		return s / 233280;
	};
};
export const rad = (d: number) => (d * Math.PI) / 180;
export type P = [number, number];
/** Point at angle a (degrees, 0 = straight down, positive = towards +x). */
export const off = (x: number, y: number, a: number, l: number): P => [x + Math.sin(rad(a)) * l, y + Math.cos(rad(a)) * l];
/** Keyframed value: [[frame, value], ...] eased between keys. */
export const keys = (f: number, k: [number, number][]) => {
	if (f <= k[0][0]) return k[0][1];
	for (let i = 1; i < k.length; i++) {
		if (f <= k[i][0]) return lerp(k[i - 1][1], k[i][1], ease((f - k[i - 1][0]) / Math.max(1, k[i][0] - k[i - 1][0])));
	}
	return k[k.length - 1][1];
};

// ---------- figures ----------

export type Pose = 'stand' | 'walk' | 'run' | 'kneel' | 'sit' | 'crouch' | 'lunge' | 'slump';
export type Fig = {
	id: string;
	x: number; // feet (or hip for sit) position
	y: number;
	s?: number;
	pose?: Pose;
	t?: number; // walk/run phase in frames
	flip?: boolean; // face -x
	lean?: number;
	rot?: number; // whole-body rotation about the feet (degrees, + = clockwise)
	armL?: [number, number]; // front arm: [upper, fore] angles, 0 = down, + = forward
	armR?: [number, number];
	head?: number; // head nod (degrees)
	hair?: 'short' | 'side' | 'bald' | 'bun' | 'long';
	coat?: boolean; // lab coat (hem + lapel edge lit)
	glasses?: boolean;
	color?: string;
	rim?: string; // rim-light colour
	layer?: number; // depth layer for overlap checks
	floor?: number | null; // y the feet must touch (null = no check, e.g. sitting on a chair)
	hero?: boolean; // checked for jitter / head cut
	touch?: string[]; // ids it may overlap
	offOk?: boolean; // allowed to be cut by the frame edge (entering/leaving)
	opacity?: number;
};

export type FigGeom = {
	head: P;
	headR: number;
	shoulder: P;
	hip: P;
	hands: [P, P];
	elbows: [P, P];
	knees: [P, P];
	feet: [P, P];
	box: [number, number, number, number]; // x0 y0 x1 y1 (body)
};

const HIP: Record<Pose, number> = {stand: -140, walk: -140, run: -132, kneel: -78, sit: -34, crouch: -86, lunge: -112, slump: -140};

/** Body geometry in world coordinates. Same maths the renderer draws with. */
export const figGeom = (p: Fig): FigGeom => {
	const {pose = 'stand', t = 0, s = 1, lean = 0} = p;
	let armL = p.armL;
	let armR = p.armR;
	let hip = HIP[pose];
	let legs: [[number, number], [number, number]] = [
		[4, 2],
		[-4, -2],
	];
	let tilt = lean;
	const ph = (t / 30) * Math.PI * 2;
	if (pose === 'walk') {
		const a = Math.sin(ph * 1.6) * 24;
		legs = [
			[a, a - 6 - Math.max(0, Math.sin(ph * 1.6 + 1.2)) * 20],
			[-a, -a - 6 - Math.max(0, -Math.sin(ph * 1.6 + 1.2)) * 20],
		];
		hip = -140 + Math.abs(Math.cos(ph * 1.6)) * 4;
		armL = armL ?? [-a * 0.8, -a * 0.8 + 20];
		armR = armR ?? [a * 0.8, a * 0.8 + 20];
	} else if (pose === 'run') {
		const a = Math.sin(ph * 2.4) * 48;
		const b = Math.sin(ph * 2.4 + Math.PI) * 48;
		legs = [
			[a + 8, a + 8 - 30 - Math.max(0, Math.sin(ph * 2.4 - 1)) * 70],
			[b + 8, b + 8 - 30 - Math.max(0, Math.sin(ph * 2.4 + Math.PI - 1)) * 70],
		];
		hip = -132 + Math.abs(Math.sin(ph * 2.4)) * -10;
		tilt = lean || 14;
		armL = armL ?? [-a * 0.9 + 10, -a * 0.9 + 90];
		armR = armR ?? [-b * 0.9 + 10, -b * 0.9 + 90];
	} else if (pose === 'kneel') {
		legs = [
			[84, 0],
			[-30, -96],
		];
	} else if (pose === 'sit') {
		legs = [
			[90, 0],
			[84, -4],
		];
	} else if (pose === 'crouch') {
		legs = [
			[110, -20],
			[-70, 10],
		];
		tilt = lean || 18;
	} else if (pose === 'lunge') {
		legs = [
			[55, 10],
			[-48, -40],
		];
		tilt = lean || 10;
	} else if (pose === 'slump') {
		tilt = lean || 22;
		armL = armL ?? [-6, -2];
		armR = armR ?? [-10, -4];
	}
	armL = armL ?? [10, 14];
	armR = armR ?? [-8, -6];
	// plant the lowest foot exactly on y = 0 (walk cycles otherwise sink/float a few px)
	if (pose !== 'run' && pose !== 'sit') {
		const k0 = off(6, hip, legs[0][0], 72);
		const k1 = off(-6, hip, legs[1][0], 72);
		const low = Math.max(off(k0[0], k0[1], legs[0][1], 70)[1], off(k1[0], k1[1], legs[1][1], 70)[1]);
		hip -= low;
	}
	const top = off(0, hip, 180 - tilt, 100);
	const head = off(top[0], top[1], 180 - tilt + (p.head ?? 0) * 0.3, 42);
	const hipL: P = [6, hip];
	const hipR: P = [-6, hip];
	const knee0 = off(hipL[0], hipL[1], legs[0][0], 72);
	const foot0 = off(knee0[0], knee0[1], legs[0][1], 70);
	const knee1 = off(hipR[0], hipR[1], legs[1][0], 72);
	const foot1 = off(knee1[0], knee1[1], legs[1][1], 70);
	const shL: P = [top[0] + 4, top[1] + 8];
	const shR: P = [top[0] - 4, top[1] + 8];
	const elL = off(shL[0], shL[1], armL[0], 56);
	const hdL = off(elL[0], elL[1], armL[1], 54);
	const elR = off(shR[0], shR[1], armR[0], 56);
	const hdR = off(elR[0], elR[1], armR[1], 54);
	// local → world
	const sx = (p.flip ? -1 : 1) * s;
	const r = rad(p.rot ?? 0);
	const W = (q: P): P => {
		const lx = q[0] * sx;
		const ly = q[1] * s;
		return [p.x + lx * Math.cos(r) - ly * Math.sin(r), p.y + lx * Math.sin(r) + ly * Math.cos(r)];
	};
	const pts = [W(head), W(top), W(hipL), W(knee0), W(foot0), W(knee1), W(foot1), W(hdL), W(hdR), W(elL), W(elR)];
	const xs = pts.map((q) => q[0]);
	const ys = pts.map((q) => q[1]);
	const pad = 24 * s;
	return {
		head: W(head),
		headR: 26 * s,
		shoulder: W(top),
		hip: W([0, hip]),
		hands: [W(hdL), W(hdR)],
		elbows: [W(elL), W(elR)],
		knees: [W(knee0), W(knee1)],
		feet: [W(foot0), W(foot1)],
		box: [Math.min(...xs) - pad, Math.min(...ys) - 26 * s, Math.max(...xs) + pad, Math.max(...ys) + 6 * s],
		// local geometry for the renderer
		...({local: {top, head, hipL, hipR, knee0, foot0, knee1, foot1, shL, shR, elL, hdL, elR, hdR, hip}} as object),
	};
};

// ---------- layout ----------

/** Camera: world point (x, y) appears at screen centre, zoomed by z, rolled by roll degrees. */
export type Cam = {x: number; y: number; z: number; roll?: number};
export const CAM0: Cam = {x: VW / 2, y: VH / 2, z: 1};

/** Anything the checker should know about besides figures. */
export type Obj = {
	id: string;
	box: [number, number, number, number]; // world x0 y0 x1 y1
	kind?: 'text' | 'prop' | 'face' | 'screen';
	important?: boolean; // must stay readable: inside safe zone, never under captions
	minPx?: number; // text: minimum on-screen glyph height in px
	grip?: P; // where a hand should hold it
	heldBy?: string; // fig id whose front hand must be at grip
	layer?: number;
	solid?: boolean; // figures must not pass through it
	hudOk?: boolean; // ignores camera (screen space)
};

export type Layout = {
	cam: Cam;
	figs: Fig[];
	objs: Obj[];
	/** frames where a hard cut inside the shot is intended (jitter checks reset) */
	cuts?: number[];
	/** free data for the view */
	v?: Record<string, unknown>;
};

export type Cue = (phrase: string) => number;
export type ShotDef = {id: string; layout: (f: number, dur: number, cue: Cue) => Layout};

export const toScreen = (cam: Cam, q: P): P => {
	const r = rad(cam.roll ?? 0);
	const dx = (q[0] - cam.x) * cam.z;
	const dy = (q[1] - cam.y) * cam.z;
	return [VW / 2 + dx * Math.cos(r) - dy * Math.sin(r), VH / 2 + dx * Math.sin(r) + dy * Math.cos(r)];
};

// On-screen regions (1080x1920). Captions sit in a band; app UI covers the right edge and bottom.
export const CAPTION_BAND: [number, number, number, number] = [60, 1430, 1020, 1560];
export const SAFE: [number, number, number, number] = [40, 150, 960, 1600];
