import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {EpisodeTT39, TT39_FRAMES} from '../episodes/tt39/Episode';
import '../episodes/tt39/kit';

// Development entry for the vertical format test.
const DevTT: React.FC = () => <Composition id="TT39" component={EpisodeTT39} width={1080} height={1920} fps={30} durationInFrames={TT39_FRAMES} />;
registerRoot(DevTT);
