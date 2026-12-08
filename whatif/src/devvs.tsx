import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EpisodeVS01, VS01_FRAMES} from '../episodes/vs01/Episode';
import '../episodes/vkit/engine';

// Development entry for vertical stories.
const DevVS: React.FC = () => <Composition id="VS01" component={EpisodeVS01} width={1080} height={1920} fps={30} durationInFrames={VS01_FRAMES} />;
registerRoot(DevVS);
