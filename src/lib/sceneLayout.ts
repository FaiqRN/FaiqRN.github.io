/**
 * Single source of truth for the internal 320x176 pixel carriage geometry.
 * All canvas layers and DOM overlays derive exact percentage positions from here
 * so UI elements stay pixel-locked to the carriage art at every breakpoint.
 */

export const SCENE_W = 320;
export const SCENE_H = 176;

export interface Rect {
	x: number;
	y: number;
	w: number;
	h: number;
}

/** Strict 4-color carriage and UI palette */
export const PALETTE = {
	dark: '#24272B',
	mid: '#89939D',
	light: '#C0C6CC',
	bright: '#E8EAED'
} as const;

/** Natural outdoor pixel-art palette (strictly outside windows & door glass) */
export const OUTSIDE_PALETTE = {
	skyTop: '#6EC1F0',
	skyMid: '#8AD0F4',
	skyHorizon: '#A9DCF7',
	cloudMain: '#FFFFFF',
	cloudShadow: '#DCEBF5',
	buildingFar: '#7F9BB8',
	buildingMid: '#5C7896',
	buildingNear: '#4A6380',
	buildingWindow: '#FFE9A8',
	treeMain: '#3E8E41',
	treeShadow: '#2C6B30',
	pole: '#2B2B33'
} as const;

/** Dark tunnel outside palette (strictly inside windows & door glass) */
export const TUNNEL_PALETTE = {
	wall: '#1B1D22',
	rib: '#3A3F47',
	lamp: '#FFC857',
	lampCore: '#FFF0B8'
} as const;

/** Sunlight palette */
export const SUNLIGHT_PALETTE = {
	beam: '#FFD54A',
	core: '#FFE680'
} as const;

/** Hand strap handle grip palette (plastic ring gripped by hand) */
export const STRAP_GRIP_PALETTE = {
	highlight: '#FFE45E',
	main: '#F4B41A',
	shadow: '#C98A00'
} as const;

/** Openings where outside parallax or tunnel walls are visible */
export const OPENINGS: {
	leftDoorSlit: Rect;
	leftDoorGlass: Rect;
	leftWindow: Rect;
	rightWindow: Rect;
	rightDoorGlass: Rect;
	rightDoorSlit: Rect;
} = {
	leftDoorSlit: { x: 0, y: 50, w: 6, h: 74 },
	leftDoorGlass: { x: 16, y: 50, w: 16, h: 74 },
	leftWindow: { x: 60, y: 46, w: 96, h: 55 },
	rightWindow: { x: 164, y: 46, w: 96, h: 55 },
	rightDoorGlass: { x: 288, y: 50, w: 16, h: 74 },
	rightDoorSlit: { x: 314, y: 50, w: 6, h: 74 }
};

export const ALL_OPENINGS: Rect[] = [
	OPENINGS.leftDoorSlit,
	OPENINGS.leftDoorGlass,
	OPENINGS.leftWindow,
	OPENINGS.rightWindow,
	OPENINGS.rightDoorGlass,
	OPENINGS.rightDoorSlit
];

/** Top ad panels (compact ABOUT ME & CV interactive plaques with clear spacing between ads) */
export const POSTERS = {
	about: { x: 42, y: 12, w: 43, h: 17 } as Rect,
	blankCenter: { x: 136, y: 12, w: 48, h: 17 } as Rect,
	cv: { x: 245, y: 12, w: 33, h: 17 } as Rect
};

/** Illustrated pixel-art subway ad poster slots along the upper frieze */
export const AD_POSTERS = {
	ramen: { x: 2, y: 12, w: 28, h: 17 } as Rect,
	drink: { x: 92, y: 12, w: 32, h: 17 } as Rect,
	metroMap: { x: 136, y: 12, w: 48, h: 17 } as Rect,
	sweets: { x: 196, y: 12, w: 42, h: 17 } as Rect,
	travel: { x: 290, y: 12, w: 28, h: 17 } as Rect
};

/** Overhead handrail and hanging hand straps */
export const HANDRAIL_Y = 33;
export const STRAP_XS = [44, 82, 126, 194, 238, 276] as const;

/** Shared pendulum sway formula so hanging handles and gripping hands never drift apart */
export function getStrapSway(
	index: number,
	t: number,
	jolt: number,
	frozen: boolean
): number {
	if (frozen) return 0;
	const amp = 2.2 + jolt * 2.5;
	return Math.sin(t * (1.35 + (index % 3) * 0.16) + index * 1.15) * amp;
}

/** Integer X position of the horizontal bottom yellow grip bar for a given strap index */
export function getStrapGripX(
	index: number,
	t: number,
	jolt: number,
	frozen: boolean
): number {
	const pivotX = STRAP_XS[index] ?? STRAP_XS[0];
	const sway = getStrapSway(index, t, jolt, frozen);
	return pivotX + Math.round(sway);
}

/** Y coordinate of the top edge of the horizontal bottom yellow grip bar (bar spans y=50..52) */
export const STRAP_GRIP_Y = HANDRAIL_Y + 2 + 8 + 7; // 50

/** Overhead cabin lamp strips */
export const CABIN_LAMPS: Rect[] = [
	{ x: 56, y: 4, w: 44, h: 3 },
	{ x: 138, y: 4, w: 44, h: 3 },
	{ x: 220, y: 4, w: 44, h: 3 }
];

/** Bench & 4 backrest seat cushions (menu items) */
export const BENCH = {
	x: 56,
	y: 104,
	w: 208,
	backrestH: 25,
	seatPanY: 129,
	seatPanH: 12,
	ventY: 141,
	ventH: 10,
	cushionW: 52
} as const;

export const SEAT_RECTS: Rect[] = [0, 1, 2, 3].map((i) => ({
	x: BENCH.x + i * BENCH.cushionW,
	y: BENCH.y,
	w: BENCH.cushionW,
	h: BENCH.backrestH
}));

/** Expanded floor strip (24px / 176px = 13.6% of scene height) */
export const FLOOR = {
	y: 152,
	h: 24,
	minX: 8,
	maxX: 312
} as const;

export function rectToPercentStyle(rect: Rect): string {
	const left = (rect.x / SCENE_W) * 100;
	const top = (rect.y / SCENE_H) * 100;
	const width = (rect.w / SCENE_W) * 100;
	const height = (rect.h / SCENE_H) * 100;
	return `left:${left.toFixed(4)}%;top:${top.toFixed(4)}%;width:${width.toFixed(4)}%;height:${height.toFixed(4)}%;`;
}
