import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP15_FRAMES, Episode15} from '../episodes/ep15/Episode';
import {Thumb15} from '../episodes/ep15/thumb';

// Development entry for Episode 15, kept apart from Root until it is finished.
const Dev15: React.FC = () => (
	<>
		<Composition id="Ep15" component={Episode15} width={1920} height={1080} fps={30} durationInFrames={EP15_FRAMES} />
		<Composition id="Thumb15" component={Thumb15} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'a' as const}} />
		<Composition id="Thumb15b" component={Thumb15} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'b' as const}} />
	</>
);
registerRoot(Dev15);
