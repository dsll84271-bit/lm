import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP14_FRAMES, Episode14} from '../episodes/ep14/Episode';
import {Thumb14} from '../episodes/ep14/thumb';

// Development entry for Episode 14, kept apart from Root until it is finished.
const Dev14: React.FC = () => (
	<>
		<Composition id="Ep14" component={Episode14} width={1920} height={1080} fps={30} durationInFrames={EP14_FRAMES} />
		<Composition id="Thumb14" component={Thumb14} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'a' as const}} />
		<Composition id="Thumb14b" component={Thumb14} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'b' as const}} />
	</>
);
registerRoot(Dev14);
