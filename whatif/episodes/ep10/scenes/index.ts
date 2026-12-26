import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {Alarm, Close, Cold, Eve, Roadmap, Until} from './A';
import {Bedford, Counter, Day, English, Frog, GlassShot, HalleyShot, Kidney, Nitrogen, StrawberryShot} from './B';
import {Breath, Cup, GermsShot, Gone, Money, PhoneShot, Sky, Thaw, Words} from './C';
import {Blackout, Fix, Outro, Twist} from './D';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	alarm: Alarm,
	roadmap: Roadmap,
	eve: Eve,
	strawberry: StrawberryShot,
	frog: Frog,
	glass: GlassShot,
	bedford: Bedford,
	kidney: Kidney,
	until: Until,
	counter: Counter,
	nitrogen: Nitrogen,
	halley: HalleyShot,
	english: English,
	day: Day,
	close: Close,
	thaw: Thaw,
	breath: Breath,
	gone: Gone,
	germs: GermsShot,
	cup: Cup,
	words: Words,
	phone: PhoneShot,
	money: Money,
	sky: Sky,
	blackout: Blackout,
	fix: Fix,
	twist: Twist,
	outro: Outro,
};
