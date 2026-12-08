import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP16_FRAMES, Episode16} from '../episodes/ep16/Episode';
import {Kit16} from '../episodes/ep16/kittest';
import {Thumb16} from '../episodes/ep16/thumb';

// Development entry for Episode 16, kept apart from Root until it is finished.
const Dev16: React.FC = () => (
	<>
		<Composition id="Ep16" component={Episode16} width={1920} height={1080} fps={30} durationInFrames={EP16_FRAMES} />
		<Composition id="Thumb16" component={Thumb16} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'a' as const}} />
		<Composition id="Thumb16b" component={Thumb16} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'b' as const}} />
		<Composition id="Kit16" component={Kit16} width={1920} height={1080} fps={30} durationInFrames={8} />
	</>
);
registerRoot(Dev16);
