<script lang="ts">
	import { SCENE_H, SCENE_W } from '$lib/sceneLayout';
	import type { TunnelLightingState } from '$lib/types';

	interface Props {
		scrollSec: number;
		tunnel: TunnelLightingState;
	}

	let { scrollSec, tunnel }: Props = $props();
	let canvasEl = $state<HTMLCanvasElement | null>(null);

	const CAVE_WALL = '#1B1D22';
	const CAVE_RIB = '#2A2D33';
	const CAVE_SHADOW = '#131519';
	const ROCK_RIM = '#3A3F47';
	const ROCK_MID = '#2A2D33';

	/** Deterministic irregular horizontal inset for rocky cave arch rim per 4px block row */
	const ARCH_PROFILE: Array<{ y: number; h: number; inset: number; rimW: number }> = [
		{ y: 40, h: 6, inset: 34, rimW: 10 },
		{ y: 46, h: 6, inset: 24, rimW: 10 },
		{ y: 52, h: 6, inset: 16, rimW: 9 },
		{ y: 58, h: 6, inset: 10, rimW: 8 },
		{ y: 64, h: 8, inset: 5, rimW: 8 },
		{ y: 72, h: 10, inset: 2, rimW: 8 },
		{ y: 82, h: 10, inset: 0, rimW: 8 },
		{ y: 92, h: 10, inset: 1, rimW: 8 },
		{ y: 102, h: 8, inset: 4, rimW: 8 },
		{ y: 110, h: 8, inset: 8, rimW: 9 },
		{ y: 118, h: 12, inset: 4, rimW: 11 }
	];

	function drawCaveInteriorRegion(
		ctx: CanvasRenderingContext2D,
		startX: number,
		endX: number,
		t: number
	) {
		const sx = Math.max(0, Math.floor(startX));
		const ex = Math.min(SCENE_W, Math.ceil(endX));
		if (ex <= sx) return;

		ctx.save();
		ctx.beginPath();
		ctx.rect(sx, 40, ex - sx, 90);
		ctx.clip();

		// Solid dark cave rock interior (zero yellow lamps, zero flash)
		ctx.fillStyle = CAVE_WALL;
		ctx.fillRect(sx, 40, ex - sx, 90);

		// Low-contrast horizontal rock strata seams
		ctx.fillStyle = CAVE_RIB;
		ctx.fillRect(sx, 58, ex - sx, 1);
		ctx.fillRect(sx, 86, ex - sx, 1);
		ctx.fillRect(sx, 114, ex - sx, 2);

		// Slow-scrolling low-contrast vertical ribs & irregular stone cracks (#2A2D33)
		const ribSpacing = 48;
		const ribShift = Math.floor(t * 42) % ribSpacing;
		for (let x = -ribShift; x < SCENE_W + ribSpacing; x += ribSpacing) {
			if (x + 12 < sx || x - 2 > ex) continue;
			ctx.fillStyle = CAVE_RIB;
			ctx.fillRect(x, 40, 3, 90);
			ctx.fillStyle = CAVE_SHADOW;
			ctx.fillRect(x + 3, 40, 2, 90);

			// Subtle stepped pixel fissure / crack detail
			const crackSeed = Math.floor(x / ribSpacing) & 1;
			const cy = crackSeed === 0 ? 64 : 78;
			ctx.fillStyle = CAVE_SHADOW;
			ctx.fillRect(x + 14, cy, 1, 8);
			ctx.fillRect(x + 15, cy + 7, 1, 6);
			ctx.fillRect(x + 16, cy + 12, 1, 5);
			ctx.fillStyle = CAVE_RIB;
			ctx.fillRect(x + 15, cy, 1, 6);
			ctx.fillRect(x + 16, cy + 7, 1, 5);
		}

		ctx.restore();
	}

	/**
	 * Draws the physical pixel-art rocky cave mouth arch sprite.
	 * - `side === 'entry'`: solid dark stone + jagged arch rim faces RIGHT, curving open to sky on LEFT.
	 * - `side === 'exit'`: solid dark stone + jagged arch rim faces LEFT, curving open to sky on RIGHT.
	 */
	function drawCaveArchSprite(
		ctx: CanvasRenderingContext2D,
		edgeX: number,
		side: 'entry' | 'exit'
	) {
		const ex = Math.round(edgeX);
		for (let i = 0; i < ARCH_PROFILE.length; i++) {
			const row = ARCH_PROFILE[i];
			const jag = (i % 2 === 0 ? 2 : -1);
			if (side === 'entry') {
				const rockStart = ex - row.inset - jag;
				// Solid hillside stone mass behind arch edge blending seamlessly into cave interior
				ctx.fillStyle = CAVE_WALL;
				ctx.fillRect(rockStart + row.rimW, row.y, 44, row.h);
				// Irregular layered mid-tone rock blocks
				ctx.fillStyle = ROCK_MID;
				ctx.fillRect(rockStart + 2, row.y, row.rimW + 3, row.h);
				// Crisp beveled stone arch rim edge facing open sky
				ctx.fillStyle = ROCK_RIM;
				ctx.fillRect(rockStart, row.y, 4, row.h);
				ctx.fillStyle = CAVE_SHADOW;
				ctx.fillRect(rockStart - 1, row.y, 1, row.h);
				// Stepped overhang boulder block highlight at top
				if (i <= 2) {
					ctx.fillStyle = ROCK_RIM;
					ctx.fillRect(rockStart + 4, row.y, 14 - i * 3, 2);
				}
			} else {
				const rockEnd = ex + row.inset + jag;
				// Solid stone mass extending leftward into dark cave interior
				ctx.fillStyle = CAVE_WALL;
				ctx.fillRect(rockEnd - row.rimW - 44, row.y, 44, row.h);
				// Irregular layered mid-tone rock blocks
				ctx.fillStyle = ROCK_MID;
				ctx.fillRect(rockEnd - row.rimW - 5, row.y, row.rimW + 3, row.h);
				// Crisp beveled stone arch rim facing bright blue exit sky on the RIGHT
				ctx.fillStyle = ROCK_RIM;
				ctx.fillRect(rockEnd - 4, row.y, 4, row.h);
				ctx.fillStyle = CAVE_SHADOW;
				ctx.fillRect(rockEnd, row.y, 1, row.h);
				if (i <= 2) {
					ctx.fillStyle = ROCK_RIM;
					ctx.fillRect(rockEnd - 18 + i * 3, row.y, 14 - i * 3, 2);
				}
			}
		}

		// Heavy overhanging brow rock ridge across the top edge of the window openings
		if (side === 'entry') {
			ctx.fillStyle = CAVE_WALL;
			ctx.fillRect(ex - 26, 40, 74, 8);
			ctx.fillStyle = ROCK_MID;
			ctx.fillRect(ex - 24, 42, 68, 4);
			ctx.fillStyle = ROCK_RIM;
			ctx.fillRect(ex - 22, 46, 40, 2);
		} else {
			ctx.fillStyle = CAVE_WALL;
			ctx.fillRect(ex - 48, 40, 74, 8);
			ctx.fillStyle = ROCK_MID;
			ctx.fillRect(ex - 44, 42, 68, 4);
			ctx.fillStyle = ROCK_RIM;
			ctx.fillRect(ex - 18, 46, 40, 2);
		}
	}

	let lastKey = '';

	function drawTunnelLayer(ctx: CanvasRenderingContext2D, t: number, state: TunnelLightingState) {
		const ribShift = Math.floor(t * 42) % 48;
		const edgeKey =
			state.entryEdgeX !== null
				? `e:${Math.round(state.entryEdgeX)}`
				: state.exitEdgeX !== null
					? `x:${Math.round(state.exitEdgeX)}`
					: state.phase;
		const key = state.phase === 'OPEN' ? 'open' : `${edgeKey}:${ribShift}`;
		if (key === lastKey) return;
		lastKey = key;

		ctx.clearRect(0, 0, SCENE_W, SCENE_H);
		if (state.phase === 'OPEN') return;

		if (state.phase === 'ENTERING' && state.entryEdgeX !== null) {
			drawCaveInteriorRegion(ctx, state.entryEdgeX, SCENE_W, t);
			drawCaveArchSprite(ctx, state.entryEdgeX, 'entry');
		} else if (state.phase === 'TUNNEL') {
			drawCaveInteriorRegion(ctx, 0, SCENE_W, t);
		} else if (state.phase === 'EXITING' && state.exitEdgeX !== null) {
			drawCaveInteriorRegion(ctx, 0, state.exitEdgeX, t);
			drawCaveArchSprite(ctx, state.exitEdgeX, 'exit');
		}
	}

	$effect(() => {
		if (!canvasEl) return;
		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;
		ctx.imageSmoothingEnabled = false;
		drawTunnelLayer(ctx, scrollSec, tunnel);
	});
</script>

<canvas
	bind:this={canvasEl}
	width={SCENE_W}
	height={SCENE_H}
	class="pixelated pointer-events-none absolute inset-0 h-full w-full"
	data-testid="tunnel-layer"
	aria-hidden="true"
></canvas>
