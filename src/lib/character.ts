import { getStrapGripX, STRAP_GRIP_Y, STRAP_XS } from './sceneLayout';
import type { TunnelLightingState } from './types';

/** Keep the commuter beside the leftmost yellow hand strap (STRAP_XS[0] = 44). */
export const CHARACTER_ANCHOR_X = 48;
/** Floor baseline Y where shoe soles meet the floor shadow (cleanly behind rolling bottles at y=168..173) */
export const CHARACTER_FOOT_Y = 160;
/** Handle strap index gripped by the character's right hand */
export const CHARACTER_STRAP_INDEX = 0;

export interface CharacterPose {
	/** Integer X of right hand knuckles gripping the yellow handle bar */
	gripX: number;
	/** Fixed Y of bottom yellow grip bar */
	gripY: number;
	/** Horizontal sway offset (px) for torso/upper body */
	bodySwayX: number;
	/** Horizontal sway offset (px) for waist/hips (smaller than torso so feet stay planted) */
	hipSwayX: number;
	/** Subtle vertical breathing/train bounce offset (0 or -1 px) */
	bobY: number;
	/** Right elbow integer X/Y bridging shoulder and swaying grip */
	elbowX: number;
	elbowY: number;
	/** Natural left/right head turn while looking down at the phone (-1 left, 0 center, 1 right) */
	headTurn: -1 | 0 | 1;
	/** Whether the cool-blue phone light should illuminate the character's face in the dark cave */
	phoneGlowOn: boolean;
}

/**
 * Pure helper determining whether a scene X coordinate lies inside the swept cave darkness span.
 */
export function isSceneXInCave(sceneX: number, tunnel: TunnelLightingState): boolean {
	return (
		tunnel.caveDarkEndX > tunnel.caveDarkStartX &&
		sceneX >= tunnel.caveDarkStartX &&
		sceneX <= tunnel.caveDarkEndX
	);
}

/**
 * Computes natural organic left/right head turn state (-1, 0, 1) with long pauses at center
 * so the commuter glances around calmly while reading their phone.
 */
export function computeHeadTurn(t: number, frozen: boolean): -1 | 0 | 1 {
	if (frozen) return 0;
	const cycle = ((t % 9.0) + 9.0) % 9.0;
	if (cycle >= 1.6 && cycle < 3.1) return 1; // glance subtly right
	if (cycle >= 5.2 && cycle < 6.8) return -1; // glance subtly left
	return 0; // looking straight down at phone
}

/**
 * Computes full integer-snapped pose for the standing commuter character.
 * Feet stay planted at CHARACTER_ANCHOR_X, CHARACTER_FOOT_Y while right hand stays locked
 * to the leftmost swaying yellow handle bar.
 */
export function computeCharacterPose(
	t: number,
	joltFactor: number,
	frozen: boolean,
	tunnel: TunnelLightingState
): CharacterPose {
	const jolt = Math.max(0, Math.min(1, joltFactor));
	const gripX = getStrapGripX(CHARACTER_STRAP_INDEX, t, jolt, frozen);
	const gripY = STRAP_GRIP_Y;

	if (frozen) {
		const shoulderX = CHARACTER_ANCHOR_X - 6;
		return {
			gripX: STRAP_XS[CHARACTER_STRAP_INDEX],
			gripY,
			bodySwayX: 0,
			hipSwayX: 0,
			bobY: 0,
			elbowX: Math.round((shoulderX + STRAP_XS[CHARACTER_STRAP_INDEX]) / 2) - 6,
			elbowY: 73,
			headTurn: 0,
			phoneGlowOn: isSceneXInCave(CHARACTER_ANCHOR_X, tunnel)
		};
	}

	// Subtle torso sway synced slightly behind the strap pendulum for realistic inertia
	const bodyWave =
		Math.sin(t * 1.18 - 0.35) * (0.85 + jolt * 1.1) + Math.sin(t * 0.53) * 0.35;
	const bodySwayX = Math.round(bodyWave);
	const hipSwayX = Math.round(bodyWave * 0.45);
	const bobY = Math.sin(t * 2.1) > 0.72 || (jolt > 0.3 && Math.sin(t * 8.5) > 0.5) ? -1 : 0;

	const shoulderX = CHARACTER_ANCHOR_X - 6 + bodySwayX;
	const elbowX = Math.round((shoulderX + gripX) / 2) - 6;
	const elbowY = 73 + Math.round(bobY * 0.5);

	return {
		gripX,
		gripY,
		bodySwayX,
		hipSwayX,
		bobY,
		elbowX,
		elbowY,
		headTurn: computeHeadTurn(t, frozen),
		phoneGlowOn: isSceneXInCave(CHARACTER_ANCHOR_X, tunnel)
	};
}
