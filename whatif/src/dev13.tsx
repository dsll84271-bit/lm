import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP13_FRAMES, Episode13} from '../episodes/ep13/Episode';

// Development entry for Episode 13, kept apart from Root until it is finished.
const Dev13: React.FC = () => <Composition id="Ep13" component={Episode13} width={1920} height={1080} fps={30} durationInFrames={EP13_FRAMES} />;
registerRoot(Dev13);
