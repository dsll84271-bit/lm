import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {ChoiceShot, Clicks, Door, FourAM, Ladder, Night, Old, Rime, Storm} from './B';
import {AnemometerShot, Building, Cold, CrewShot, Mountain, Roadmap, Stakes, Why, Worst} from './A';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	mountain: Mountain,
	why: Why,
	worst: Worst,
	building: Building,
	crew: CrewShot,
	anemometer: AnemometerShot,
	old: Old,
	clicks: Clicks,
	storm: Storm,
	rime: Rime,
	night: Night,
	fourAM: FourAM,
	choice: ChoiceShot,
	door: Door,
	ladder: Ladder,
};
