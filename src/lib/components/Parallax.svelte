<script lang="ts">
	import { OUTSIDE_PALETTE, SCENE_H, SCENE_W } from '$lib/sceneLayout';

	interface Props {
		scrollSec: number;
	}

	let { scrollSec }: Props = $props();
	let canvasEl = $state<HTMLCanvasElement | null>(null);

	// Deterministic building silhouettes for distant & closer city layers
	const FAR_BUILDINGS = [
		{ x: 0, w: 22, h: 46 },
		{ x: 24, w: 16, h: 36 },
		{ x: 42, w: 28, h: 52 },
		{ x: 72, w: 18, h: 42 },
		{ x: 92, w: 24, h: 50 },
		{ x: 118, w: 15, h: 34 },
		{ x: 135, w: 30, h: 54 },
		{ x: 168, w: 20, h: 44 },
		{ x: 190, w: 26, h: 51 },
		{ x: 218, w: 18, h: 38 },
		{ x: 238, w: 32, h: 47 },
		{ x: 272, w: 22, h: 52 },
		{ x: 296, w: 24, h: 40 }
	];

	const NEAR_BUILDINGS = [
		{ x: 0, w: 30, h: 46, shade: 0, wins: 3 },
		{ x: 34, w: 22, h: 36, shade: 1, wins: 2 },
		{ x: 60, w: 34, h: 52, shade: 1, wins: 4 },
		{ x: 100, w: 26, h: 40, shade: 0, wins: 2 },
		{ x: 130, w: 32, h: 48, shade: 1, wins: 3 },
		{ x: 168, w: 24, h: 38, shade: 0, wins: 2 },
		{ x: 196, w: 38, h: 51, shade: 1, wins: 4 },
		{ x: 240, w: 28, h: 42, shade: 0, wins: 3 },
		{ x: 272, w: 24, h: 34, shade: 1, wins: 2 },
		{ x: 300, w: 20, h: 44, shade: 0, wins: 2 }
	];

	const CLOUDS = [
		{ x: 14, y: 52, w: 36, h: 9 },
		{ x: 88, y: 56, w: 28, h: 8 },
		{ x: 158, y: 50, w: 42, h: 10 },
		{ x: 238, y: 54, w: 32, h: 8 },
		{ x: 292, y: 51, w: 24, h: 7 }
	];

	const TREES = [
		{ x: 6, r: 9 },
		{ x: 24, r: 10 },
		{ x: 48, r: 8 },
		{ x: 66, r: 11 },
		{ x: 92, r: 9 },
		{ x: 114, r: 8 },
		{ x: 136, r: 11 },
		{ x: 162, r: 9 },
		{ x: 184, r: 10 },
		{ x: 210, r: 8 },
		{ x: 232, r: 11 },
		{ x: 256, r: 9 },
		{ x: 278, r: 10 },
		{ x: 302, r: 9 }
	];

	let lastDrawKey = '';

	function drawParallax(ctx: CanvasRenderingContext2D, t: number) {
		const cloudShift = Math.floor(t * 7) % SCENE_W;
		const farShift = Math.floor(t * 18) % SCENE_W;
		const nearShift = Math.floor(t * 38) % SCENE_W;
		const treeShift = Math.floor(t * 68) % SCENE_W;
		const poleSpacing = 120;
		const poleShift = Math.floor(t * 155) % poleSpacing;
		const key = `${cloudShift}:${farShift}:${nearShift}:${treeShift}:${poleShift}`;
		if (key === lastDrawKey) return;
		lastDrawKey = key;

		const horizonY = 122;

		// 1. Banded pixel sky (zero smooth gradients)
		ctx.fillStyle = OUTSIDE_PALETTE.skyTop;
		ctx.fillRect(0, 40, SCENE_W, 24);
		ctx.fillStyle = OUTSIDE_PALETTE.skyMid;
		ctx.fillRect(0, 64, SCENE_W, 22);
		ctx.fillStyle = OUTSIDE_PALETTE.skyHorizon;
		ctx.fillRect(0, 86, SCENE_W, 44);

		// 2. Clouds (slowest parallax)
		for (const c of CLOUDS) {
			for (let wrap = -1; wrap <= 1; wrap++) {
				const cx = c.x - cloudShift + wrap * SCENE_W;
				if (cx + c.w < 0 || cx > SCENE_W) continue;
				// Upper bright puffs
				ctx.fillStyle = OUTSIDE_PALETTE.cloudMain;
				ctx.fillRect(cx + 4, c.y, c.w - 8, c.h - 2);
				ctx.fillRect(cx + 8, c.y - 3, c.w - 18, 4);
				ctx.fillRect(cx, c.y + 2, c.w, c.h - 4);
				// Underside shadow band
				ctx.fillStyle = OUTSIDE_PALETTE.cloudShadow;
				ctx.fillRect(cx + 1, c.y + c.h - 3, c.w - 2, 3);
			}
		}

		// 3. Distant city skyline
		ctx.fillStyle = OUTSIDE_PALETTE.buildingFar;
		for (const b of FAR_BUILDINGS) {
			for (let wrap = -1; wrap <= 1; wrap++) {
				const bx = b.x - farShift + wrap * SCENE_W;
				if (bx + b.w < 0 || bx > SCENE_W) continue;
				ctx.fillRect(bx, horizonY - b.h, b.w, b.h + 10);
				// Roof step detail
				ctx.fillRect(bx + 3, horizonY - b.h - 3, b.w - 6, 3);
			}
		}

		// 4. Closer city buildings with tiny warm pixel windows
		for (const b of NEAR_BUILDINGS) {
			for (let wrap = -1; wrap <= 1; wrap++) {
				const bx = b.x - nearShift + wrap * SCENE_W;
				if (bx + b.w < 0 || bx > SCENE_W) continue;
				const topY = horizonY - b.h + 6;
				ctx.fillStyle =
					b.shade === 0 ? OUTSIDE_PALETTE.buildingMid : OUTSIDE_PALETTE.buildingNear;
				ctx.fillRect(bx, topY, b.w, b.h + 6);
				// Subtle parapet highlight edge
				ctx.fillStyle = OUTSIDE_PALETTE.buildingFar;
				ctx.fillRect(bx, topY, b.w, 2);

				// Tiny yellow windows in crisp pixel grid
				ctx.fillStyle = OUTSIDE_PALETTE.buildingWindow;
				for (let wy = topY + 5; wy < horizonY + 2; wy += 6) {
					for (let wx = bx + 4; wx < bx + b.w - 5; wx += 6) {
						// Deterministic lit/unlit pattern
						if (((wx + wy + b.wins) & 3) !== 0) {
							ctx.fillRect(wx, wy, 3, 3);
						}
					}
				}
			}
		}

		// 5. Dense pixel tree line (faster)
		// Solid hedgerow base so no gap shows under trunks in door windows
		ctx.fillStyle = OUTSIDE_PALETTE.treeShadow;
		ctx.fillRect(0, 108, SCENE_W, 24);
		ctx.fillStyle = OUTSIDE_PALETTE.treeMain;
		ctx.fillRect(0, 102, SCENE_W, 9);

		for (const tr of TREES) {
			for (let wrap = -1; wrap <= 1; wrap++) {
				const tx = tr.x - treeShift + wrap * SCENE_W;
				if (tx + tr.r < -4 || tx - tr.r > SCENE_W + 4) continue;
				const base = 104;
				// Shaded lower canopy
				ctx.fillStyle = OUTSIDE_PALETTE.treeShadow;
				ctx.fillRect(tx - tr.r, base - tr.r + 3, tr.r * 2, tr.r + 6);
				ctx.fillRect(tx - tr.r + 2, base - tr.r, tr.r * 2 - 4, 4);
				// Sunlit upper-left canopy crown
				ctx.fillStyle = OUTSIDE_PALETTE.treeMain;
				ctx.fillRect(tx - tr.r + 1, base - tr.r + 1, tr.r * 2 - 5, tr.r - 1);
				ctx.fillRect(tx - tr.r + 3, base - tr.r - 2, tr.r * 2 - 9, 4);
			}
		}

		// Trackside embankment rail edge visible through tall door glass
		ctx.fillStyle = '#3B4248';
		ctx.fillRect(0, 118, SCENE_W, 10);
		ctx.fillStyle = '#566068';
		ctx.fillRect(0, 118, SCENE_W, 2);

		// 6. Electric poles & catenary power cables (fastest foreground parallax)
		ctx.fillStyle = OUTSIDE_PALETTE.pole;

		// Drooping catenary pixel wires spanning between consecutive poles
		for (let i = -1; i <= 3; i++) {
			const x0 = i * poleSpacing - poleShift;
			const x1 = x0 + poleSpacing;
			const wireYTop = 58;
			const wireYBot = 67;
			for (let x = x0; x < x1; x += 4) {
				if (x + 4 < 0 || x > SCENE_W) continue;
				const u = (x - x0) / poleSpacing;
				const sag = Math.round(4 * u * (1 - u) * 7);
				ctx.fillRect(x, wireYTop + sag, 4, 1);
				ctx.fillRect(x, wireYBot + Math.round(sag * 0.7), 4, 1);
			}
			// Vertical pole mast & crossbar
			if (x0 + 6 >= 0 && x0 - 6 <= SCENE_W) {
				ctx.fillRect(x0 - 1, 44, 3, 86);
				ctx.fillRect(x0 - 6, 56, 13, 2);
				ctx.fillRect(x0 - 5, 65, 11, 2);
			}
		}
	}

	$effect(() => {
		if (!canvasEl) return;
		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;
		ctx.imageSmoothingEnabled = false;
		drawParallax(ctx, scrollSec);
	});
</script>

<canvas
	bind:this={canvasEl}
	width={SCENE_W}
	height={SCENE_H}
	class="pixelated pointer-events-none absolute inset-0 h-full w-full"
	aria-hidden="true"
></canvas>
