import type React from 'react';
import type {ShotProps} from '../../../components/stage';
import {SCENES_A} from './a';
import {SCENES_B} from './b';

export const SCENES: Record<string, React.FC<ShotProps>> = {...SCENES_A, ...SCENES_B};
