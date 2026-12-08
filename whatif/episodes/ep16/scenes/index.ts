import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {Cold, DartShot, Pair, Roadmap, Size, Stakes, Test, Watcher, Why} from './A';
import {Approach, Arrive, Crater, HeraShot, Impact, MarsShot, Plume, Result, TailShot} from './B';
import {Boulders, ChoiceShot, Drop, Gravity, Release, Touchdown, Tumble} from './C';
import {After, CubeSats, Jump, Outro, Real, Rubble, Sky, Walk, Why2} from './D';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	why: Why,
	pair: Pair,
	size: Size,
	test: Test,
	dart: DartShot,
	watcher: Watcher,
	approach: Approach,
	impact: Impact,
	plume: Plume,
	tail: TailShot,
	result: Result,
	hera: HeraShot,
	mars: MarsShot,
	arrive: Arrive,
	crater: Crater,
	tumble: Tumble,
	boulders: Boulders,
	choice: ChoiceShot,
	release: Release,
	touchdown: Touchdown,
	gravity: Gravity,
	drop: Drop,
	jump: Jump,
	walk: Walk,
	rubble: Rubble,
	sky: Sky,
	cubesats: CubeSats,
	why2: Why2,
	after: After,
	real: Real,
	outro: Outro,
};
