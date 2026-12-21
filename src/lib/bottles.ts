import { FLOOR } from './sceneLayout';
import type { BottleConfig } from './types';

/**
 * 6 pixel-art drink bottles & cans resting on the expanded floor strip (y=152..176).
 * Strictly bounded inside FLOOR.minX..FLOOR.maxX.
 */
export const FLOOR_BOTTLES: BottleConfig[] = [
	{
		id: 'bottle-cola',
		kind: 'bottle',
		brand: 'coca-cola',
		baseX: 54,
		y: 170,
		amplitude: 14,
		joltAmplitude: 9,
		speed: 0.72,
		phase: 0.2,
		radius: 3.5,
		width: 14,
		height: 7
	},
	{
		id: 'can-pepsi',
		kind: 'can-tall',
		brand: 'pepsi',
		baseX: 102,
		y: 173,
		amplitude: 13,
		joltAmplitude: 9,
		speed: 0.96,
		phase: 1.7,
		radius: 2.5,
		width: 10,
		height: 6
	},
	{
		id: 'can-redbull',
		kind: 'can-tall',
		brand: 'redbull',
		baseX: 146,
		y: 168,
		amplitude: 11,
		joltAmplitude: 8,
		speed: 0.58,
		phase: 3.1,
		radius: 2.4,
		width: 10,
		height: 6
	},
	{
		id: 'bottle-dew',
		kind: 'bottle',
		brand: 'mountain-dew',
		baseX: 192,
		y: 172,
		amplitude: 14,
		joltAmplitude: 10,
		speed: 0.84,
		phase: 4.2,
		radius: 3.5,
		width: 14,
		height: 7
	},
	{
		id: 'can-fanta',
		kind: 'can-crushed',
		brand: 'fanta',
		baseX: 236,
		y: 169,
		amplitude: 12,
		joltAmplitude: 8,
		speed: 1.02,
		phase: 2.3,
		radius: 2.4,
		width: 9,
		height: 5
	},
	{
		id: 'can-sprite',
		kind: 'can-tall',
		brand: 'sprite',
		baseX: 274,
		y: 171,
		amplitude: 12,
		joltAmplitude: 9,
		speed: 1.12,
		phase: 5.4,
		radius: 2.5,
		width: 10,
		height: 6
	}
];

export interface BottlePose {
	id: string;
	x: number; // clamped center X in internal px
	offsetX: number; // delta from baseX in internal px
	angleDeg: number; // subtle rolling rotation
}

/**
 * Computes pure bottle/can pose for a given elapsed time and tunnel jolt factor.
 * Guarantees the sprite stays completely inside the floor strip.
 */
export function computeBottlePose(
	bottle: BottleConfig,
	elapsedSec: number,
	joltFactor = 0,
	reducedMotion = false
): BottlePose {
	if (reducedMotion) {
		return {
			id: bottle.id,
			x: bottle.baseX,
			offsetX: 0,
			angleDeg: 0
		};
	}

	const clampedJolt = Math.max(0, Math.min(1, joltFactor));
	const baseWave = Math.sin(elapsedSec * bottle.speed + bottle.phase);
	const secondaryWobble = Math.sin(elapsedSec * bottle.speed * 2.6 + bottle.phase * 1.3) * 0.25;
	const joltJitter =
		clampedJolt > 0
			? Math.sin(elapsedSec * 9.5 + bottle.phase * 3.1) * bottle.joltAmplitude * clampedJolt
			: 0;

	const rawOffset = baseWave * bottle.amplitude + secondaryWobble * 3 + joltJitter;
	const halfW = bottle.width / 2;
	const minCenter = FLOOR.minX + halfW;
	const maxCenter = FLOOR.maxX - halfW;
	const clampedX = Math.max(minCenter, Math.min(maxCenter, bottle.baseX + rawOffset));
	const actualOffset = clampedX - bottle.baseX;

	// Gentle rocking/rolling angle coupled to horizontal displacement
	const angleDeg = Math.max(-14, Math.min(14, (actualOffset / bottle.radius) * 2.2));

	return {
		id: bottle.id,
		x: clampedX,
		offsetX: actualOffset,
		angleDeg
	};
}
