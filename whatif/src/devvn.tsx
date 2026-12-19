import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EpisodeVN02, VN02_FRAMES} from '../episodes/vn02/Episode';
import '../episodes/vkit/engine';

// Development entry for NBA stories.
const DevVN: React.FC = () => <Composition id="VN02" component={EpisodeVN02} width={1080} height={1920} fps={30} durationInFrames={VN02_FRAMES} />;
registerRoot(DevVN);
