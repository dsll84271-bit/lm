import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {TestFair, TestRoad, TestStadium} from './test';

export const SCENES: Record<string, React.FC<ShotProps>> = {
	cold: TestRoad,
	stakes: TestStadium,
	roadmap: TestFair,
};
