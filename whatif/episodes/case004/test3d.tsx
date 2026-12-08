import React from 'react';
import {Harbour3D} from './Harbour3D';
export const HARBOUR_TEST_FRAMES = 300;
export const HarbourTest: React.FC = () => <Harbour3D d={300} cam={{from: [-30, 80, -120], to: [-20, 34, 70], look: [0, 0, 0], lookTo: [6, 2, 16]}} planesAt={20} fireAt={150} />;
