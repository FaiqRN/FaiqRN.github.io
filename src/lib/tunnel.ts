import { OPENINGS, SCENE_W, type Rect } from './sceneLayout';
import type { TunnelLightingState, TunnelPhase, WindowCaveStatus } from './types';

/**
 * Pure ~40-second physical cave cycle:
 * OPEN (26s) -> ENTERING (3s physical arch sweep) -> TUNNEL (8s dark cave) -> EXITING (3s bright exit arch sweep)
 * Every window, sunlight wipe, ambient dark sweep, and steady cabin lamp glow
 * is derived deterministically from a single cycle position (`tunnelProgress` / mouth X).
 */
export const TUNNEL_TIMING = {
	openMs: 26_000,
	enteringMs: 3_000,
	tunnelMs: 8_000,
	exitingMs: 3_000,
	get totalMs(): number {
		return this.openMs + this.enteringMs + this.tunnelMs + this.exitingMs;
	}
} as const;

/** Cave mouth sweeps from right (+MARGIN) to left (-MARGIN) matching leftward parallax travel */
export const CAVE_SWEEP_START_X = SCENE_W + 44; // 364
export const CAVE_SWEEP_END_X = -44;
export const CAVE_SWEEP_DISTANCE = CAVE_SWEEP_START_X - CAVE_SWEEP_END_X; // 408px
export const CAVE_SWEEP_SPEED_PX_PER_SEC = CAVE_SWEEP_DISTANCE / (TUNNEL_TIMING.enteringMs / 1000); // 136 px/s

/** Single brief transition duration (400ms) when cabin warm lamps switch on/off at carriage center */
export const CABIN_LAMP_TRANSITION_MS = 400;

/** Default CSS-tunable ambient & warm cabin lamp constants */
export const DEFAULT_TUNNEL_AMBIENT_OPACITY = 0.45;
export const DEFAULT_TUNNEL_LAMP_OPACITY = 0.22;

function clamp01(v: number): number {
	return Math.max(0, Math.min(1, v));
}

function getWindowStatus(
	win: Rect,
	phase: TunnelPhase,
	entryEdgeX: number | null,
	exitEdgeX: number | null
): WindowCaveStatus {
	const left = win.x;
	const right = win.x + win.w;
	if (phase === 'OPEN') return 'open';
	if (phase === 'TUNNEL') return 'cave';
	if (phase === 'ENTERING' && entryEdgeX !== null) {
		if (entryEdgeX >= right) return 'open';
		if (entryEdgeX <= left) return 'cave';
		return 'entering';
	}
	if (phase === 'EXITING' && exitEdgeX !== null) {
		if (exitEdgeX >= right) return 'cave';
		if (exitEdgeX <= left) return 'open';
		return 'exiting';
	}
	return 'open';
}

/**
 * Returns the exact moment (in ms from phase start) when the sweeping mouth edge
 * reaches the horizontal center of the carriage (x = 160).
 */
export function getCenterCrossingMs(phaseDurationMs: number): number {
	const u = (CAVE_SWEEP_START_X - SCENE_W / 2) / CAVE_SWEEP_DISTANCE;
	return u * phaseDurationMs;
}

/**
 * Computes steady warm overhead cabin lamp level (0 = open daylight, 1 = dim warm cave lamp).
 * Single smooth 0.4s transition once when the dark/light edge reaches carriage center — ZERO flicker.
 */
export function computeCabinWarmGlow(phase: TunnelPhase, phaseElapsedMs: number): number {
	if (phase === 'OPEN') return 0;
	if (phase === 'TUNNEL') return 1;
	if (phase === 'ENTERING') {
		const crossMs = getCenterCrossingMs(TUNNEL_TIMING.enteringMs);
		return clamp01((phaseElapsedMs - crossMs) / CABIN_LAMP_TRANSITION_MS);
	}
	// EXITING: single smooth fade back to normal when bright arch crosses carriage center
	const crossMs = getCenterCrossingMs(TUNNEL_TIMING.exitingMs);
	return 1 - clamp01((phaseElapsedMs - crossMs) / CABIN_LAMP_TRANSITION_MS);
}

/**
 * Returns whether scene X coordinate `x` is currently blocked by the cave rock/interior.
 * Used by sunlight row clipping so patches disappear cleanly one window at a time.
 */
export function isSceneXInCave(x: number, state: TunnelLightingState): boolean {
	if (state.phase === 'OPEN') return false;
	if (state.phase === 'TUNNEL') return true;
	if (state.phase === 'ENTERING' && state.entryEdgeX !== null) {
		return x >= state.entryEdgeX;
	}
	if (state.phase === 'EXITING' && state.exitEdgeX !== null) {
		return x < state.exitEdgeX;
	}
	return false;
}

export function getTunnelState(elapsedMs: number, reducedMotion = false): TunnelLightingState {
	if (reducedMotion) {
		return {
			phase: 'OPEN',
			cycleMs: 0,
			tunnelProgress: 0,
			phaseProgress: 0,
			entryEdgeX: null,
			exitEdgeX: null,
			caveDarkStartX: SCENE_W,
			caveDarkEndX: SCENE_W,
			cabinWarmGlow: 0,
			windowStates: {
				leftDoorGlass: 'open',
				leftWindow: 'open',
				rightWindow: 'open',
				rightDoorGlass: 'open'
			},
			joltFactor: 0,
			isJolting: false
		};
	}

	const total = TUNNEL_TIMING.totalMs;
	const safeMs = ((elapsedMs % total) + total) % total;
	const tunnelProgress = safeMs / total;

	const openEnd = TUNNEL_TIMING.openMs;
	const enteringEnd = openEnd + TUNNEL_TIMING.enteringMs;
	const tunnelEnd = enteringEnd + TUNNEL_TIMING.tunnelMs;

	let phase: TunnelPhase;
	let phaseElapsedMs: number;
	let phaseProgress: number;
	let entryEdgeX: number | null = null;
	let exitEdgeX: number | null = null;
	let caveDarkStartX = SCENE_W;
	let caveDarkEndX = SCENE_W;
	let joltFactor = 0;

	if (safeMs < openEnd) {
		phase = 'OPEN';
		phaseElapsedMs = safeMs;
		phaseProgress = safeMs / TUNNEL_TIMING.openMs;
	} else if (safeMs < enteringEnd) {
		phase = 'ENTERING';
		phaseElapsedMs = safeMs - openEnd;
		phaseProgress = phaseElapsedMs / TUNNEL_TIMING.enteringMs;
		// Linear physical travel right -> left at foreground speed
		entryEdgeX = CAVE_SWEEP_START_X - phaseProgress * CAVE_SWEEP_DISTANCE;
		caveDarkStartX = Math.max(0, Math.min(SCENE_W, Math.round(entryEdgeX)));
		caveDarkEndX = SCENE_W;
		joltFactor = Math.sin(phaseProgress * Math.PI);
	} else if (safeMs < tunnelEnd) {
		phase = 'TUNNEL';
		phaseElapsedMs = safeMs - enteringEnd;
		phaseProgress = phaseElapsedMs / TUNNEL_TIMING.tunnelMs;
		caveDarkStartX = 0;
		caveDarkEndX = SCENE_W;
	} else {
		phase = 'EXITING';
		phaseElapsedMs = safeMs - tunnelEnd;
		phaseProgress = phaseElapsedMs / TUNNEL_TIMING.exitingMs;
		exitEdgeX = CAVE_SWEEP_START_X - phaseProgress * CAVE_SWEEP_DISTANCE;
		caveDarkStartX = 0;
		caveDarkEndX = Math.max(0, Math.min(SCENE_W, Math.round(exitEdgeX)));
		joltFactor = Math.sin(phaseProgress * Math.PI);
	}

	return {
		phase,
		cycleMs: safeMs,
		tunnelProgress,
		phaseProgress,
		entryEdgeX,
		exitEdgeX,
		caveDarkStartX,
		caveDarkEndX,
		cabinWarmGlow: computeCabinWarmGlow(phase, phaseElapsedMs),
		windowStates: {
			leftDoorGlass: getWindowStatus(OPENINGS.leftDoorGlass, phase, entryEdgeX, exitEdgeX),
			leftWindow: getWindowStatus(OPENINGS.leftWindow, phase, entryEdgeX, exitEdgeX),
			rightWindow: getWindowStatus(OPENINGS.rightWindow, phase, entryEdgeX, exitEdgeX),
			rightDoorGlass: getWindowStatus(OPENINGS.rightDoorGlass, phase, entryEdgeX, exitEdgeX)
		},
		joltFactor,
		isJolting: joltFactor > 0.15
	};
}
