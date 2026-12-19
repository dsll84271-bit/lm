import timings from './voiceover/timings.json';
import words from './voiceover/words.json';
import {makeEpisode} from '../vkit/engine';
import {DEFS} from './shots';
import {VIEWS} from './views';

// Vertical Story 01: He Drank the Bacteria (1080x1920, 30 fps).
type Wd = [number, number, string];
const E = makeEpisode({timings, words: words as Wd[], defs: DEFS, views: VIEWS, voice: 'vs01/voiceover.wav', music: 'vs01/music.wav'});
export const EpisodeVS01 = E.Ep;
export const VS01_FRAMES = E.frames;
