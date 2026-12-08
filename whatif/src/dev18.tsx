import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP18_FRAMES, Episode18} from '../episodes/ep18/Episode';
import {Thumb18} from '../episodes/ep18/thumb';

// Development entry for Episode 18: quick stills and the thumbnails.
const Dev18: React.FC = () => (
	<>
		<Composition id="Ep18" component={Episode18} width={1920} height={1080} fps={30} durationInFrames={EP18_FRAMES} />
		<Composition id="Thumb18" component={Thumb18} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'a' as const}} />
		<Composition id="Thumb18b" component={Thumb18} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'b' as const}} />
	</>
);
registerRoot(Dev18);
