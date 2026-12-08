import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {ChoiceShot, Clicks, Door, FourAM, Ladder, Night, Old, Rime, Storm} from './B';
import {After, Compare, Faster, LogbookShot, Noon, Peak, Push, Radio, Stand} from './C';
import {Day, Melissa, Outro, Real, RecordShot, Test, TodayShot} from './D';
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
	faster: Faster,
	noon: Noon,
	radio: Radio,
	push: Push,
	stand: Stand,
	peak: Peak,
	compare: Compare,
	logbook: LogbookShot,
	after: After,
	day: Day,
	test: Test,
	record: RecordShot,
	melissa: Melissa,
	today: TodayShot,
	real: Real,
	outro: Outro,
};
