import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {Cold, NoPlane, NomeShot, Plan, Roadmap, Stakes, TelegramShot} from './A';
import {Cold50, Dogs, East, Lead, Relay, Start, You} from './B';
import {Broke, ChoiceShot, Climb, Ice, Meet, Sleep} from './C';
import {Arrive, Fame, Frozen, Legacy, Outro, Real, Second, Storm} from './D';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: Cold,
	stakes: Stakes,
	roadmap: Roadmap,
	nome: NomeShot,
	telegram: TelegramShot,
	noplane: NoPlane,
	plan: Plan,
	you: You,
	cold50: Cold50,
	dogs: Dogs,
	lead: Lead,
	start: Start,
	relay: Relay,
	east: East,
	meet: Meet,
	choice: ChoiceShot,
	ice: Ice,
	sleep: Sleep,
	broke: Broke,
	climb: Climb,
	storm: Storm,
	arrive: Arrive,
	frozen: Frozen,
	second: Second,
	fame: Fame,
	real: Real,
	legacy: Legacy,
	outro: Outro,
};
