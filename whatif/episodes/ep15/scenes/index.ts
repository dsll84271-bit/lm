import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {Africa, Cold, Cuba, FairShot, Marathon, Roadmap, Runners, Stakes, Start} from './A';
import {Car, ChoiceShot, DogShot, DustShot, Garcia, Heat, Laps, Water, Why} from './B';
import {Breakdown, Finish, Fourth, Leader, Medicine, OrchardShot, Peaches, WellShot} from './C';
import {After, Caught, Doctors, Outro, Real, Winner, YouFinish} from './D';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	fair: FairShot,
	marathon: Marathon,
	runners: Runners,
	cuba: Cuba,
	africa: Africa,
	start: Start,
	laps: Laps,
	dust: DustShot,
	heat: Heat,
	water: Water,
	why: Why,
	car: Car,
	choice: ChoiceShot,
	garcia: Garcia,
	dog: DogShot,
	peaches: Peaches,
	orchard: OrchardShot,
	fourth: Fourth,
	well: WellShot,
	leader: Leader,
	medicine: Medicine,
	breakdown: Breakdown,
	finish: Finish,
	caught: Caught,
	winner: Winner,
	doctors: Doctors,
	you: YouFinish,
	after: After,
	real: Real,
	outro: Outro,
};
