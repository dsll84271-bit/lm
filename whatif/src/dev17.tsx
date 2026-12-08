import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EP17_FRAMES, Episode17} from '../episodes/ep17/Episode';
import {Thumb17} from '../episodes/ep17/thumb';

// Development entry for Episode 17: quick stills and the thumbnails.
const Dev17: React.FC = () => (
	<>
		<Composition id="Ep17" component={Episode17} width={1920} height={1080} fps={30} durationInFrames={EP17_FRAMES} />
		<Composition id="Thumb17" component={Thumb17} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'a' as const}} />
		<Composition id="Thumb17b" component={Thumb17} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={{variant: 'b' as const}} />
	</>
);
registerRoot(Dev17);
