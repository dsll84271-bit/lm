import type {BoardItem} from '../../docs-kit/series';
import {I} from './parts';

/** The Case 004 evidence board: the film, then one item per Exhibit. */
export const BOARD: BoardItem[] = [
	{id: 'b0', x: 790, y: 150, w: 340, h: 300, note: 'THE FILM', label: 'Pearl Harbor · 2001 · $140 million', rot: -2},
	{id: 'b1', x: 230, y: 230, w: 400, photo: I('taylorwelch'), label: 'A · the heroes: invented. the deed: real', rot: -4},
	{id: 'b2', x: 1310, y: 220, w: 400, photo: I('opana'), label: 'B · the warning: real, twice', rot: 3},
	{id: 'b3', x: 300, y: 620, w: 400, note: 'HOSPITAL · FDR · GIANT', label: 'C · made up by Hollywood', rot: 3},
	{id: 'b4', x: 1240, y: 620, w: 400, photo: I('miller'), label: 'D · Dorie Miller: real', rot: -3},
];
