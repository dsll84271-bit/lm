import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP13_FRAMES, Episode13} from '../episodes/ep13/Episode';
import {Thumb13} from '../episodes/ep13/thumb';

// Development entry for Episode 13, kept apart from Root until it is finished.
const Dev13: React.FC = () => (
	<>
		<Composition id="Ep13" component={Episode13} width={1920} height={1080} fps={30} durationInFrames={EP13_FRAMES} />
		<Composition id="Thumb13" component={Thumb13} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'a' as const}} />
		<Composition id="Thumb13b" component={Thumb13} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'b' as const}} />
	</>
);
registerRoot(Dev13);
