// Per-frame logic + framing checker for vertical stories (episodes/vkit).
// Runs every shot's layout for every frame and flags what a viewer would notice:
//   HEADCUT   a figure's head is cut by the frame edge
//   CAPTION   a face or important object sits under the caption band
//   UNSAFE    important text/object outside the app-safe area (right edge, bottom UI)
//   SMALLTEXT in-world text too small to read on a phone
//   OVERLAP   two figures on the same layer walk through each other
//   FLOAT     feet not on their floor
//   GRIP      a hand that should hold an object is not on it
//   WALL      a figure passes through a solid object
//   JITTER    the hero jumps on screen between frames / camera jerks
// Usage: node tools/vcheck.mjs episodes/vs01 [--verbose]
import {build} from 'esbuild';
import {mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const ep = resolve(process.argv[2]);
const verbose = process.argv.includes('--verbose');
const dir = mkdtempSync(join(process.env.SCRATCH ?? tmpdir(), 'vcheck-'));
const entry = join(dir, 'entry.ts');
writeFileSync(
	entry,
	`export {DEFS} from ${JSON.stringify(join(ep, 'shots.ts'))};
export * as M from ${JSON.stringify(resolve('episodes/vkit/m.ts'))};
export {default as timings} from ${JSON.stringify(join(ep, 'voiceover/timings.json'))};
export {default as words} from ${JSON.stringify(join(ep, 'voiceover/words.json'))};`,
);
const out = join(dir, 'bundle.mjs');
await build({entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile: out, loader: {'.json': 'json'}, logLevel: 'error'});
const {DEFS, M, timings, words} = await import(pathToFileURL(out).href);

const FPS = M.FPS;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9%]/g, '');
const makeCue = (start, end, id) => (phrase) => {
	const want = phrase.split(/\s+/).map(norm);
	const ws = words.filter((w) => w[0] >= start - 0.05 && w[0] < end);
	for (let i = 0; i + want.length <= ws.length; i++) if (want.every((t, k) => norm(ws[i + k][2]) === t)) return Math.round((ws[i][0] - start) * FPS);
	throw new Error(`cue "${phrase}" not in shot ${id}`);
};
const total = Math.ceil(timings.seconds * FPS);
const byId = Object.fromEntries(DEFS.map((d) => [d.id, d]));
const inter = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
const area = (a) => Math.max(0, a[2] - a[0]) * Math.max(0, a[3] - a[1]);
const sbox = (cam, b, hud) => {
	if (hud) return b;
	const p = [M.toScreen(cam, [b[0], b[1]]), M.toScreen(cam, [b[2], b[1]]), M.toScreen(cam, [b[0], b[3]]), M.toScreen(cam, [b[2], b[3]])];
	return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))];
};
const issues = [];
let checked = 0;
const add = (shot, f, code, msg) => issues.push({shot, f, code, msg});

timings.shots.forEach((s, i) => {
	const def = byId[s.id];
	if (!def) return add(s.id, 0, 'MISSING', 'no layout');
	const from = Math.round(s.start * FPS);
	const next = i + 1 < timings.shots.length ? Math.round(timings.shots[i + 1].start * FPS) : total;
	const end = i + 1 < timings.shots.length ? timings.shots[i + 1].start : timings.seconds;
	const dur = next - from;
	const cue = makeCue(s.start, end, s.id);
	let prev = null;
	for (let f = 0; f < dur; f++) {
		checked++;
		const lay = def.layout(f, dur, cue);
		const cam = lay.cam;
		const cut = (lay.cuts ?? []).includes(f);
		const geo = Object.fromEntries(lay.figs.map((g) => [g.id, M.figGeom(g)]));
		for (const g of lay.figs) {
			if ((g.opacity ?? 1) < 0.3) continue;
			const G = geo[g.id];
			const hs = M.toScreen(cam, G.head);
			const r = G.headR * cam.z;
			const body = sbox(cam, G.box);
			const vis = inter(body, [0, 0, M.VW, M.VH]) / Math.max(1, area(body));
			const headIn = hs[0] - r >= 0 && hs[0] + r <= M.VW && hs[1] - r >= 0 && hs[1] + r <= M.VH;
			const headOut = hs[0] + r < 0 || hs[0] - r > M.VW || hs[1] + r < 0 || hs[1] - r > M.VH;
			if (vis > 0.25 && !headIn && !headOut && !g.offOk) add(s.id, f, 'HEADCUT', `${g.id} head at ${hs.map(Math.round)} r${Math.round(r)}`);
			if (g.hero && vis > 0.25 && headOut && !g.offOk) add(s.id, f, 'HEADCUT', `${g.id} body on screen, head off screen`);
			const hb = [hs[0] - r, hs[1] - r, hs[0] + r, hs[1] + r];
			if (r > 14 && inter(hb, M.CAPTION_BAND) > 0.3 * area(hb)) add(s.id, f, 'CAPTION', `${g.id} face under captions`);
			if (g.floor != null) {
				const lowest = Math.max(G.feet[0][1], G.feet[1][1]);
				const pose = g.pose ?? 'stand';
				const tol = pose === 'run' ? 80 * (g.s ?? 1) : 6;
				if (Math.abs(lowest - g.floor) > tol && !(pose === 'run' && lowest < g.floor)) add(s.id, f, 'FLOAT', `${g.id} feet at ${Math.round(lowest)} floor ${g.floor}`);
			}
			for (const o of lay.objs) {
				if (o.solid && (o.layer ?? 0) === (g.layer ?? 0) && !(g.touch ?? []).includes(o.id)) {
					const ov = inter(G.box, o.box) / Math.max(1, area(G.box));
					if (ov > 0.2) add(s.id, f, 'WALL', `${g.id} inside ${o.id} (${Math.round(ov * 100)}%)`);
				}
			}
		}
		// figure vs figure
		for (let a = 0; a < lay.figs.length; a++)
			for (let b = a + 1; b < lay.figs.length; b++) {
				const A = lay.figs[a];
				const B = lay.figs[b];
				if ((A.layer ?? 0) !== (B.layer ?? 0)) continue;
				if ((A.touch ?? []).includes(B.id) || (B.touch ?? []).includes(A.id)) continue;
				if ((A.opacity ?? 1) < 0.3 || (B.opacity ?? 1) < 0.3) continue;
				const ga = geo[A.id].box;
				const gb = geo[B.id].box;
				const wx = Math.max(0, Math.min(ga[2], gb[2]) - Math.max(ga[0], gb[0]));
				const narrow = Math.min(ga[2] - ga[0], gb[2] - gb[0]);
				const depth = Math.abs(A.y - B.y) < 24 * Math.min(A.s ?? 1, B.s ?? 1);
				if (depth && wx > 0.35 * narrow) add(s.id, f, 'OVERLAP', `${A.id} walks through ${B.id}`);
			}
		for (const o of lay.objs) {
			const b = sbox(cam, o.box, o.hudOk);
			const onScreen = inter(b, [0, 0, M.VW, M.VH]) > 0.5 * area(b);
			if (o.important && onScreen) {
				const inSafe = inter(b, M.SAFE) / Math.max(1, area(b));
				if (inSafe < 0.9) add(s.id, f, 'UNSAFE', `${o.id} ${Math.round(inSafe * 100)}% inside safe area`);
				if (inter(b, M.CAPTION_BAND) > 0.15 * area(b)) add(s.id, f, 'CAPTION', `${o.id} under captions`);
			}
			if (o.kind === 'text' && o.minPx && onScreen) {
				const px = o.minPx * (o.hudOk ? 1 : cam.z);
				if (px < 34) add(s.id, f, 'SMALLTEXT', `${o.id} ${Math.round(px)}px`);
			}
			if (o.heldBy && o.grip) {
				const g = lay.figs.find((q) => q.id === o.heldBy);
				if (g) {
					const h = geo[g.id].hands[0];
					const d = Math.hypot(h[0] - o.grip[0], h[1] - o.grip[1]);
					if (d > 16 * (g.s ?? 1)) add(s.id, f, 'GRIP', `${g.id} hand ${Math.round(d)}px from ${o.id}`);
				}
			}
		}
		// jitter: sudden changes of camera speed or of the hero's on-screen speed (2nd difference)
		const heroPos = Object.fromEntries(lay.figs.filter((q) => q.hero && (q.opacity ?? 1) > 0.3).map((g) => [g.id, M.toScreen(cam, geo[g.id].head)]));
		if (prev && !cut) {
			const r1 = cam.z / prev.cam.z;
			if (prev.r != null && Math.abs(r1 - prev.r) > 0.025) add(s.id, f, 'JITTER', `zoom speed jumps ${prev.r.toFixed(3)}→${r1.toFixed(3)}`);
			for (const id of Object.keys(heroPos)) {
				const p0 = prev.hero[id];
				if (!p0) continue;
				const v1 = [heroPos[id][0] - p0[0], heroPos[id][1] - p0[1]];
				const v0 = prev.vel?.[id];
				if (v0 && Math.hypot(v1[0] - v0[0], v1[1] - v0[1]) > 30) add(s.id, f, 'JITTER', `${id} head jerks ${Math.round(Math.hypot(v1[0] - v0[0], v1[1] - v0[1]))}px/f²`);
			}
		}
		const vel = {};
		if (prev && !cut) for (const id of Object.keys(heroPos)) if (prev.hero[id]) vel[id] = [heroPos[id][0] - prev.hero[id][0], heroPos[id][1] - prev.hero[id][1]];
		prev = {cam, hero: heroPos, r: prev && !cut ? cam.z / prev.cam.z : null, vel};
	}
});

// group consecutive frames
const runs = [];
for (const it of issues) {
	const last = runs[runs.length - 1];
	if (last && last.shot === it.shot && last.code === it.code && last.key === it.msg.split(' ')[0] && it.f <= last.f1 + 1) last.f1 = it.f;
	else runs.push({shot: it.shot, code: it.code, key: it.msg.split(' ')[0], f0: it.f, f1: it.f, msg: it.msg});
}
// a face sliding under the captions for under 0.2 s is not noticeable
for (let i = runs.length - 1; i >= 0; i--) if (runs[i].code === 'CAPTION' && runs[i].f1 - runs[i].f0 < 6) runs.splice(i, 1);
const nIssues = runs.reduce((a, r) => a + r.f1 - r.f0 + 1, 0);
console.log(`checked ${checked} frames in ${timings.shots.length} shots: ${nIssues} frame-errors in ${runs.length} runs`);
for (const r of runs.slice(0, verbose ? 1e9 : 60)) console.log(`  ${r.code.padEnd(9)} ${r.shot.padEnd(9)} f${r.f0}${r.f1 > r.f0 ? '-' + r.f1 : ''}  ${r.msg}`);
process.exit(runs.length ? 1 : 0);
