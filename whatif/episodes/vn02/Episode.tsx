import timings from './voiceover/timings.json';
import words from './voiceover/words.json';
import {makeEpisode} from '../vkit/engine';
import {DEFS} from './shots';
import {VIEWS} from './views';

// NBA Story 02: Luka vs Wemby, the moving goalposts (1080x1920, 30 fps).
type Wd = [number, number, string];
const E = makeEpisode({timings, words: words as Wd[], defs: DEFS, views: VIEWS, voice: 'vn02/voiceover.wav', music: 'vn02/music.wav', tail: 0.8});
export const EpisodeVN02 = E.Ep;
export const VN02_FRAMES = E.frames;
