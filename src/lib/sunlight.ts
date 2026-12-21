import { BENCH, FLOOR, OPENINGS, SCENE_H, SCENE_W, STRAP_XS } from './sceneLayout';

/**
 * Pure physical sunlight geometry for the 320x176 subway carriage.
 * Single sun direction (`angleDeg` from vertical) projects 3 distinct,
 * disconnected parallelogram patches onto upright backrest/wall, seat pan, and floor.
 * Zero light ever touches window or door glass openings.
 */

export interface SunConfig {
	angleDeg: number; // 18-25 deg from vertical
	beamColor: string;
	coreColor: string;
	opacityWall: number; // 0.12-0.18
	opacitySeat: number; // ~0.25
	opacityFloor: number; // 0.35-0.40
	coreWall: number;
	coreSeat: number;
	coreFloor: number;
	driftSpeedPxPerSec: number; // 4-8 px/s internal resolution
}

export const DEFAULT_SUN_CONFIG: SunConfig = {
	angleDeg: 22,
	beamColor: '#FFD54A',
	coreColor: '#FFE680',
	opacityWall: 0.08,
	opacitySeat: 0.15,
	opacityFloor: 0.22,
	coreWall: 0.04,
	coreSeat: 0.08,
	coreFloor: 0.15,
	driftSpeedPxPerSec: 6
};

export type SurfaceKind = 'wall' | 'seat' | 'floor';

export interface SurfaceBand {
	kind: SurfaceKind;
	yTop: number;
	yBottom: number;
	offsetXFromSill: number; // horizontal step jump at surface transition
	extraWidth: number; // floor patches elongate slightly horizontally
	slantScale: number; // multiplier on tan(angle) reflecting plane tilt vs vertical
}

/**
 * Disconnected surface bands with intentional unlit gaps:
 * - Seat seam break at y=128..129 (1px unlit corner)
 * - Bench front overhang shadow break at y=140..152 (12px unlit vent recess!)
 */
export const SUN_BANDS: Record<SurfaceKind, SurfaceBand> = {
	wall: {
		kind: 'wall',
		yTop: OPENINGS.leftWindow.y + OPENINGS.leftWindow.h, // y = 101 (strictly below glass!)
		yBottom: BENCH.seatPanY - 1, // y = 128 (breaks before seat pan)
		offsetXFromSill: 0,
		extraWidth: 0,
		slantScale: 1
	},
	seat: {
		kind: 'seat',
		yTop: BENCH.seatPanY, // y = 129
		yBottom: BENCH.ventY - 1, // y = 140 (breaks at bench overhang!)
		offsetXFromSill: 11,
		extraWidth: 2,
		slantScale: 1
	},
	floor: {
		kind: 'floor',
		yTop: FLOOR.y, // y = 152 (main lit plane)
		yBottom: SCENE_H, // y = 176 (fades out gently before bottom edge)
		offsetXFromSill: 22,
		extraWidth: 6,
		slantScale: 1
	}
};

/** Exact window-to-window structural pitch (164 - 60 = 104px) for seamless looping */
export const WINDOW_PITCH = OPENINGS.rightWindow.x - OPENINGS.leftWindow.x; // 104
export const WINDOW_GLASS_W = OPENINGS.leftWindow.w; // 96
/**
 * Focused sun patch base width per window aperture.
 * Combined with strict projection clipping to real window glass apertures,
 * keeps total lit floor area around 31% (<= 40%) with wide unlit gray gaps.
 */
export const PATCH_BASE_W = 44;
export const PATCH_CENTER_OFFSET = Math.round((WINDOW_GLASS_W - PATCH_BASE_W) / 2); // 26

export interface XInterval {
	start: number;
	end: number;
}

/**
 * Returns the horizontal pixel intervals [start, end) on `band` at row `dy`
 * that actually receive sunlight projected from a real window glass aperture.
 * Pixels outside these intervals (solid doors, outer walls, center pillar) stay unlit.
 */
export function getProjectedWindowIntervals(
	band: SurfaceBand,
	angleDeg: number,
	dy: number
): XInterval[] {
	const height = band.yBottom - band.yTop;
	const progress = height > 1 ? dy / (height - 1) : 0;
	const slope = angleToSlope(angleDeg);
	const shiftFactor = slope / Math.tan((22 * Math.PI) / 180);
	const slantDx = Math.round(height * slope * band.slantScale);
	const rowShift = Math.round(band.offsetXFromSill * shiftFactor + slantDx * progress);

	const clampMin = band.kind === 'wall' || band.kind === 'seat' ? BENCH.x : 0;
	const clampMax = band.kind === 'wall' || band.kind === 'seat' ? BENCH.x + BENCH.w : SCENE_W;

	const intervals: XInterval[] = [];
	for (const win of [OPENINGS.leftWindow, OPENINGS.rightWindow]) {
		const start = Math.max(clampMin, win.x + rowShift);
		const end = Math.min(clampMax, win.x + win.w + rowShift);
		if (end > start) {
			intervals.push({ start, end });
		}
	}
	return intervals;
}

export interface PatchParallelogram {
	kind: SurfaceKind;
	topX: number;
	topY: number;
	height: number;
	width: number;
	slantDx: number;
}

/** Computes horizontal drift in internal px, wrapping seamlessly modulo WINDOW_PITCH */
export function computeSunDrift(
	scrollSec: number,
	speedPxPerSec = DEFAULT_SUN_CONFIG.driftSpeedPxPerSec,
	reducedMotion = false
): number {
	if (reducedMotion || speedPxPerSec === 0) return 0;
	// Move leftward (matching parallax train travel direction) with seamless modulo wrap
	const raw = (scrollSec * speedPxPerSec) % WINDOW_PITCH;
	return -raw;
}

/** Computes tangent slope from angleDeg measured from vertical */
export function angleToSlope(angleDeg: number): number {
	const clamped = Math.max(10, Math.min(40, angleDeg));
	return Math.tan((clamped * Math.PI) / 180);
}

/**
 * Generates repeating window-width patches across the carriage width
 * so at every instant the spacing & base width match the real glass windows.
 */
export function getWindowPatchBaseXs(driftPx: number): number[] {
	// Anchor centered inside left window (x=60+31=91), repeating every WINDOW_PITCH (104px)
	const anchor = OPENINGS.leftWindow.x + PATCH_CENTER_OFFSET;
	const wrappedShift = ((driftPx % WINDOW_PITCH) + WINDOW_PITCH) % WINDOW_PITCH;
	const baseXs: number[] = [];
	for (let x = anchor + wrappedShift - WINDOW_PITCH * 2; x < SCENE_W + WINDOW_PITCH; x += WINDOW_PITCH) {
		baseXs.push(x);
	}
	return baseXs;
}

/**
 * Projects a single glass aperture onto one disconnected surface plane
 * (wall/backrest, seat pan, or floor).
 */
export function projectPatchToBand(
	baseX: number,
	baseWidth: number,
	band: SurfaceBand,
	angleDeg: number
): PatchParallelogram {
	const slope = angleToSlope(angleDeg);
	const height = band.yBottom - band.yTop;
	const shiftFactor = slope / Math.tan((22 * Math.PI) / 180); // normalize offsets to 22deg default
	const topX = Math.round(baseX + band.offsetXFromSill * shiftFactor);
	const width = Math.round(baseWidth + band.extraWidth * shiftFactor);
	const slantDx = Math.round(height * slope * band.slantScale);

	return {
		kind: band.kind,
		topX,
		topY: band.yTop,
		height,
		width,
		slantDx
	};
}

/**
 * Computes swaying X offset for hand strap `index`, matching CarriageCanvas.svelte
 * pendulum formula exactly so cast shadows move in lockstep with the physical straps.
 */
export function computeStrapShadowOffsetX(
	index: number,
	scrollSec: number,
	joltFactor = 0,
	reducedMotion = false
): number {
	if (reducedMotion) return 0;
	const amp = 2.2 + joltFactor * 2.5;
	return Math.sin(scrollSec * (1.35 + (index % 3) * 0.16) + index * 1.15) * amp;
}

/** Returns shadow strip X positions cast by the 6 hanging straps at the window sill */
export function getStrapShadowAnchors(
	scrollSec: number,
	joltFactor = 0,
	reducedMotion = false
): Array<{ x: number; width: number }> {
	return STRAP_XS.map((strapX, i) => {
		const sway = computeStrapShadowOffsetX(i, scrollSec, joltFactor, reducedMotion);
		return {
			x: Math.round(strapX + sway),
			width: 4 // delicate swaying triangular handle shadow notch
		};
	});
}

/** Center pillar & vertical window frame shadow dividers */
export const PILLAR_SHADOWS: Array<{ x: number; width: number }> = [
	{ x: 156, width: 8 } // center pillar separating left & right big windows
];

/** Door glass patches below door glass bottom (y=124), only hitting lower door & floor threshold */
export function getDoorFloorPatches(driftPx: number, angleDeg: number): PatchParallelogram[] {
	const slope = angleToSlope(angleDeg);
	const band = SUN_BANDS.floor;
	const height = band.yBottom - band.yTop;
	const localDrift = driftPx * 0.25;
	const slantDx = Math.round(height * slope * band.slantScale);
	const shiftFactor = slope / Math.tan((22 * Math.PI) / 180);

	return [OPENINGS.leftDoorGlass, OPENINGS.rightDoorGlass].map((door) => ({
		kind: 'floor',
		topX: Math.round(door.x + localDrift + 12 * shiftFactor),
		topY: band.yTop,
		height,
		width: Math.round(door.w + 8 * shiftFactor),
		slantDx
	}));
}
