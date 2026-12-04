import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {Cold, Dome, LakeShot, Mine, RigShot, Roadmap, Stakes} from './A';
import {Alarm, ChoiceShot, Salt, Shift, Stuck, Tilt, WaterIn} from './B';
import {Canal, Empty, Lift, Spin, Swallow, Truck, Up, Whirl} from './C';
import {After, CountShot, Outro, Real, Refill, Today, Why} from './D';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	dome: Dome,
	mine: Mine,
	lake: LakeShot,
	rig: RigShot,
	stuck: Stuck,
	shift: Shift,
	tilt: Tilt,
	salt: Salt,
	water: WaterIn,
	alarm: Alarm,
	choice: ChoiceShot,
	truck: Truck,
	lift: Lift,
	up: Up,
	whirl: Whirl,
	spin: Spin,
	swallow: Swallow,
	canal: Canal,
	empty: Empty,
	refill: Refill,
	count: CountShot,
	why: Why,
	after: After,
	real: Real,
	today: Today,
	outro: Outro,
};
