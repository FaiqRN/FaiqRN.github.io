<script lang="ts">
	import { ALL_OPENINGS, SCENE_H, SCENE_W } from '$lib/sceneLayout';
	import {
		DEFAULT_SUN_CONFIG,
		PATCH_BASE_W,
		PILLAR_SHADOWS,
		SUN_BANDS,
		computeSunDrift,
		getProjectedWindowIntervals,
		getStrapShadowAnchors,
		getWindowPatchBaseXs,
		projectPatchToBand,
		type PatchParallelogram,
		type SunConfig,
		type SurfaceBand
	} from '$lib/sunlight';
	import type { TunnelLightingState } from '$lib/types';

	interface Props {
		scrollSec: number;
		tunnel: TunnelLightingState;
		joltFactor?: number;
		reducedMotion: boolean;
	}

	let { scrollSec, tunnel, joltFactor = 0, reducedMotion }: Props = $props();
	let canvasEl = $state<HTMLCanvasElement | null>(null);

	function readCssSunConfig(): SunConfig {
		if (typeof document === 'undefined') return DEFAULT_SUN_CONFIG;
		const cs = getComputedStyle(document.documentElement);
		const num = (name: string, fallback: number) => {
			const raw = cs.getPropertyValue(name).trim();
			if (!raw) return fallback;
			const parsed = parseFloat(raw);
			return Number.isFinite(parsed) ? parsed : fallback;
		};
		const str = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;

		return {
			angleDeg: num('--sun-angle', DEFAULT_SUN_CONFIG.angleDeg),
			beamColor: str('--sun-beam-color', DEFAULT_SUN_CONFIG.beamColor),
			coreColor: str('--sun-core-color', DEFAULT_SUN_CONFIG.coreColor),
			opacityWall: num('--sun-opacity-wall', DEFAULT_SUN_CONFIG.opacityWall),
			opacitySeat: num('--sun-opacity-seat', DEFAULT_SUN_CONFIG.opacitySeat),
			opacityFloor: num('--sun-opacity-floor', DEFAULT_SUN_CONFIG.opacityFloor),
			coreWall: num('--sun-core-wall', DEFAULT_SUN_CONFIG.coreWall),
			coreSeat: num('--sun-core-seat', DEFAULT_SUN_CONFIG.coreSeat),
			coreFloor: num('--sun-core-floor', DEFAULT_SUN_CONFIG.coreFloor),
			driftSpeedPxPerSec: num('--sun-drift-speed', DEFAULT_SUN_CONFIG.driftSpeedPxPerSec)
		};
	}

	/**
	 * Computes the open-air horizontal interval [start, end) on `band` at row `dy`
	 * by projecting the physical cave mouth edge along the same sun direction.
	 */
	function getOpenAirInterval(
		band: SurfaceBand,
		angleDeg: number,
		dy: number,
		state: TunnelLightingState
	): { start: number; end: number } | null {
		if (state.phase === 'OPEN') return { start: 0, end: SCENE_W };
		if (state.phase === 'TUNNEL') return null;

		const height = band.yBottom - band.yTop;
		const progress = height > 1 ? dy / (height - 1) : 0;
		const slope = Math.tan((Math.max(10, Math.min(40, angleDeg)) * Math.PI) / 180);
		const shiftFactor = slope / Math.tan((22 * Math.PI) / 180);
		const slantDx = Math.round(height * slope * band.slantScale);
		const rowShift = Math.round(band.offsetXFromSill * shiftFactor + slantDx * progress);

		if (state.phase === 'ENTERING' && state.entryEdgeX !== null) {
			const edge = Math.round(state.entryEdgeX + rowShift);
			return edge > 0 ? { start: 0, end: Math.min(SCENE_W, edge) } : null;
		}
		if (state.phase === 'EXITING' && state.exitEdgeX !== null) {
			const edge = Math.round(state.exitEdgeX + rowShift);
			return edge < SCENE_W ? { start: Math.max(0, edge), end: SCENE_W } : null;
		}
		return { start: 0, end: SCENE_W };
	}

	/**
	 * Draws a razor-sharp stair-stepped pixel-art parallelogram clipped strictly to
	 * real projected window glass apertures AND outside the physical cave mouth sweep.
	 */
	function drawPixelParallelogram(
		ctx: CanvasRenderingContext2D,
		patch: PatchParallelogram,
		band: SurfaceBand,
		angleDeg: number,
		state: TunnelLightingState,
		color: string,
		alpha: number,
		coreInsetX = 0
	) {
		const w = patch.width - coreInsetX * 2;
		if (w <= 0 || alpha <= 0.002) return;
		ctx.save();
		ctx.globalAlpha = alpha;
		ctx.fillStyle = color;
		const stepH = 1; // crisp 1px pixel rows at 320x176 internal res
		for (let dy = 0; dy < patch.height; dy += stepH) {
			const openAir = getOpenAirInterval(band, angleDeg, dy, state);
			if (!openAir) continue;
			const progress = patch.height > 1 ? dy / (patch.height - 1) : 0;
			const xStart = Math.round(patch.topX + coreInsetX + patch.slantDx * progress);
			const xEnd = xStart + w;
			const apertures = getProjectedWindowIntervals(band, angleDeg, dy);
			for (const ap of apertures) {
				const ix0 = Math.max(xStart, ap.start, openAir.start);
				const ix1 = Math.min(xEnd, ap.end, openAir.end);
				if (ix1 > ix0) {
					ctx.fillRect(ix0, patch.topY + dy, ix1 - ix0, stepH);
				}
			}
		}
		ctx.restore();
	}

	/**
	 * Punches crisp shadow gap inside a surface band (destination-out),
	 * projecting from sill anchor `sillX` along the exact same sun angle.
	 */
	function punchShadowOnBand(
		ctx: CanvasRenderingContext2D,
		sillX: number,
		shadowWidth: number,
		band: typeof SUN_BANDS.wall,
		angleDeg: number
	) {
		const proj = projectPatchToBand(sillX, shadowWidth, band, angleDeg);
		// Slight narrow width keeps shadow gaps proportional & realistic
		const w = Math.max(2, Math.round(shadowWidth * (band.kind === 'floor' ? 1.1 : 0.9)));
		ctx.save();
		ctx.globalCompositeOperation = 'destination-out';
		ctx.fillStyle = '#000';
		for (let dy = 0; dy < proj.height; dy++) {
			const progress = proj.height > 1 ? dy / (proj.height - 1) : 0;
			const x = Math.round(proj.topX + proj.slantDx * progress);
			ctx.fillRect(x, proj.topY + dy, w, 1);
		}
		ctx.restore();
	}

	/**
	 * Softly fades bottom floor edge & extreme left/right scene borders so moving
	 * patches dissolve smoothly rather than clipping abruptly.
	 */
	function applyEdgeFadeMask(ctx: CanvasRenderingContext2D) {
		ctx.save();
		ctx.globalCompositeOperation = 'destination-in';

		// Horizontal fade envelope (fade out left 0..20px and right 300..320px)
		const hGrad = ctx.createLinearGradient(0, 0, SCENE_W, 0);
		hGrad.addColorStop(0, 'rgba(0,0,0,0)');
		hGrad.addColorStop(0.065, 'rgba(0,0,0,1)');
		hGrad.addColorStop(0.935, 'rgba(0,0,0,1)');
		hGrad.addColorStop(1, 'rgba(0,0,0,0)');
		ctx.fillStyle = hGrad;
		ctx.fillRect(0, 0, SCENE_W, SCENE_H);

		// Bottom floor lip fade (y=168..176 fades softly while keeping y=0..168 fully opaque!)
		const vGrad = ctx.createLinearGradient(0, 0, 0, SCENE_H);
		vGrad.addColorStop(0, 'rgba(0,0,0,1)');
		vGrad.addColorStop(168 / SCENE_H, 'rgba(0,0,0,1)');
		vGrad.addColorStop(1, 'rgba(0,0,0,0.18)');
		ctx.fillStyle = vGrad;
		ctx.fillRect(0, 0, SCENE_W, SCENE_H);

		ctx.restore();
	}

	let lastKey = '';
	let cachedConfig: SunConfig = DEFAULT_SUN_CONFIG;
	let lastConfigReadSec = -10;

	function drawSunlight(
		ctx: CanvasRenderingContext2D,
		t: number,
		jolt: number,
		state: TunnelLightingState
	) {
		// Re-read CSS variables periodically (instant on boot, responsive to live DevTools tweaks)
		if (t === 0 || t - lastConfigReadSec > 0.5 || lastConfigReadSec > t) {
			cachedConfig = readCssSunConfig();
			lastConfigReadSec = t;
		}
		const cfg = cachedConfig;
		const drift = computeSunDrift(t, cfg.driftSpeedPxPerSec, reducedMotion);
		const driftKey = Math.round(drift);
		const strapKey = reducedMotion ? 0 : Math.round(t * 12);
		const caveKey =
			state.entryEdgeX !== null
				? `e:${Math.round(state.entryEdgeX)}`
				: state.exitEdgeX !== null
					? `x:${Math.round(state.exitEdgeX)}`
					: state.phase;
		const key = `${driftKey}:${strapKey}:${caveKey}:${cfg.angleDeg}:${cfg.opacityWall}:${cfg.opacitySeat}:${cfg.opacityFloor}:${jolt.toFixed(1)}`;
		if (key === lastKey) return;
		lastKey = key;

		ctx.clearRect(0, 0, SCENE_W, SCENE_H);
		if (state.phase === 'TUNNEL') return;

		const baseXs = getWindowPatchBaseXs(drift);
		const bands = [
			{
				band: SUN_BANDS.wall,
				baseAlpha: cfg.opacityWall,
				coreAlpha: cfg.coreWall,
				coreInset: 10
			},
			{
				band: SUN_BANDS.seat,
				baseAlpha: cfg.opacitySeat,
				coreAlpha: cfg.coreSeat,
				coreInset: 10
			},
			{
				band: SUN_BANDS.floor,
				baseAlpha: cfg.opacityFloor,
				coreAlpha: cfg.coreFloor,
				coreInset: 11
			}
		];

		// 1. Draw separated angled parallelogram patches per window bay, strictly masked to real windows & outside cave mouth
		for (const bx of baseXs) {
			for (const { band, baseAlpha, coreAlpha, coreInset } of bands) {
				const patch = projectPatchToBand(bx, PATCH_BASE_W, band, cfg.angleDeg);
				if (patch.topX + patch.width + patch.slantDx < -20 || patch.topX > SCENE_W + 20) continue;

				// Base yellow #FFD54A
				drawPixelParallelogram(ctx, patch, band, cfg.angleDeg, state, cfg.beamColor, baseAlpha, 0);
				// Brighter narrower inner core #FFE680 centered inside patch
				drawPixelParallelogram(
					ctx,
					patch,
					band,
					cfg.angleDeg,
					state,
					cfg.coreColor,
					coreAlpha,
					coreInset
				);
			}
		}

		// 2. Cut crisp shadow gaps from fixed center pillar & window frames across all 3 planes
		for (const pillar of PILLAR_SHADOWS) {
			for (const { band } of bands) {
				punchShadowOnBand(ctx, pillar.x, pillar.width, band, cfg.angleDeg);
			}
		}

		// Also project thin frame divider shadows at the leading/trailing edges of each window aperture
		for (const frameX of [58, 260]) {
			for (const { band } of bands) {
				punchShadowOnBand(ctx, frameX, 3, band, cfg.angleDeg);
			}
		}

		// 3. Cut swaying hand strap shadows synchronized to CarriageCanvas pendulum swing
		const strapShadows = getStrapShadowAnchors(t, jolt, reducedMotion);
		for (const sh of strapShadows) {
			punchShadowOnBand(ctx, sh.x - Math.floor(sh.width / 2), sh.width, SUN_BANDS.wall, cfg.angleDeg);
			punchShadowOnBand(ctx, sh.x - Math.floor(sh.width / 2), sh.width, SUN_BANDS.seat, cfg.angleDeg);
			punchShadowOnBand(ctx, sh.x - Math.floor(sh.width / 2), sh.width, SUN_BANDS.floor, cfg.angleDeg);
		}

		// 4. GUARANTEE zero yellow light ever touches ANY window or door glass opening
		ctx.save();
		ctx.globalCompositeOperation = 'destination-out';
		ctx.fillStyle = '#000';
		for (const op of ALL_OPENINGS) {
			ctx.fillRect(op.x, op.y, op.w, op.h);
		}
		ctx.restore();

		// 5. Soft fade at bottom floor lip & extreme side carriage edges (no abrupt cut)
		applyEdgeFadeMask(ctx);
	}

	$effect(() => {
		if (!canvasEl) return;
		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;
		ctx.imageSmoothingEnabled = false;
		drawSunlight(ctx, scrollSec, joltFactor, tunnel);
	});
</script>

<canvas
	bind:this={canvasEl}
	width={SCENE_W}
	height={SCENE_H}
	class="pixelated pointer-events-none absolute inset-0 h-full w-full"
	data-testid="sunlight-layer"
	aria-hidden="true"
></canvas>
