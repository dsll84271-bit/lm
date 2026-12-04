import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {Bay, Before, Cold, Evening, Fault, Light, Roadmap, Stakes, Trims} from './A';
import {Anchor, ChoiceShot, Fall, Ice, Quake, RunupPanel, Splash, Wave} from './B';
import {Climb, CountShot, Miller, Out, Ride, Skiff, Spit} from './C';
import {FactoryShot, Lab, Outro, Real, Science, Today, Tracy, Warning} from './D';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	bay: Bay,
	fault: Fault,
	trims: Trims,
	before: Before,
	evening: Evening,
	light: Light,
	quake: Quake,
	fall: Fall,
	splash: Splash,
	ice: Ice,
	runup: RunupPanel,
	wave: Wave,
	anchor: Anchor,
	choice: ChoiceShot,
	climb: Climb,
	ride: Ride,
	out: Out,
	spit: Spit,
	skiff: Skiff,
	count: CountShot,
	miller: Miller,
	lab: Lab,
	science: Science,
	factory: FactoryShot,
	tracy: Tracy,
	warning: Warning,
	real: Real,
	today: Today,
	outro: Outro,
};
