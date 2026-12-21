<script lang="ts">
	import { CABIN_LAMPS, PALETTE, SCENE_H, SCENE_W } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';
	import { getTunnelState } from '$lib/tunnel';
	import type { PosterModalId } from '$lib/types';
	import Bottles from './Bottles.svelte';
	import CarriageCanvas from './CarriageCanvas.svelte';
	import Character from './Character.svelte';
	import Parallax from './Parallax.svelte';
	import Poster from './Poster.svelte';
	import SeatMenu from './SeatMenu.svelte';
	import SunlightLayer from './SunlightLayer.svelte';
	import Tunnel from './Tunnel.svelte';
	import WindowOverlay from './WindowOverlay.svelte';

	let viewportW = $state(typeof window !== 'undefined' ? window.innerWidth : 1440);
	let viewportH = $state(typeof window !== 'undefined' ? window.innerHeight : 900);
	let scrollSec = $state(0);
	let posterComp = $state<{ focusPoster: (id: PosterModalId | null) => void } | null>(null);

	export function restorePosterFocus(id: PosterModalId | null) {
		posterComp?.focusPoster(id);
	}

	/**
	 * Viewport sizing math:
	 * - Landscape (ratio >= 1.18): true "cover" fill of 320x176, centered so doors crop at edges
	 *   while windows, bench, 4 menu cushions, posters, and floor bottles stay fully visible.
	 * - Portrait mobile (ratio < 1.18): fit core interior (x=42..278 => 236px wide) cleanly across
	 *   100vw while seamlessly extending the pixel carriage ceiling above and floor below so there
	 *   is ZERO letterboxing and ZERO clipped seat buttons or windows!
	 */
	let frameStyle = $derived.by(() => {
		const ratio = viewportW / Math.max(1, viewportH);
		const sceneRatio = SCENE_W / SCENE_H;

		if (ratio >= 1.18) {
			// True cover mode
			let w: number;
			let h: number;
			if (ratio > sceneRatio) {
				w = viewportW;
				h = viewportW / sceneRatio;
			} else {
				h = viewportH;
				w = viewportH * sceneRatio;
			}
			// Keep vertical framing balanced so posters + floor bottles are never lost
			const offsetY = (viewportH - h) / 2;
			const offsetX = (viewportW - w) / 2;
			return `width:${Math.round(w)}px;height:${Math.round(h)}px;left:${Math.round(offsetX)}px;top:${Math.round(offsetY)}px;`;
		} else {
			// Portrait mobile: crop left/right doors while keeping character, windows, bench, posters & 4 menu seats inside 100vw
			const activeWidthInternal = 252; // x=34..286 (character + bench + stanchions + both windows + both posters)
			const scale = viewportW / activeWidthInternal;
			const w = SCENE_W * scale;
			const h = SCENE_H * scale;
			const offsetX = (viewportW - w) / 2;
			// Slightly lower than dead center so extended ceiling has airy overhead room
			const offsetY = Math.round((viewportH - h) * 0.52);
			return `width:${Math.round(w)}px;height:${Math.round(h)}px;left:${Math.round(offsetX)}px;top:${offsetY}px;`;
		}
	});

	let isPortrait = $derived(viewportW / Math.max(1, viewportH) < 1.18);

	// Track viewport, reduced-motion, and tab visibility
	$effect(() => {
		const updateSize = () => {
			viewportW = window.innerWidth;
			viewportH = window.innerHeight;
		};
		updateSize();

		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		appState.reducedMotion = mq.matches;
		const onMqChange = (e: MediaQueryListEvent) => {
			appState.reducedMotion = e.matches;
			if (e.matches) {
				appState.tunnel = getTunnelState(0, true);
			}
		};

		const onVis = () => {
			appState.tabHidden = document.hidden;
		};

		window.addEventListener('resize', updateSize);
		mq.addEventListener('change', onMqChange);
		document.addEventListener('visibilitychange', onVis);

		return () => {
			window.removeEventListener('resize', updateSize);
			mq.removeEventListener('change', onMqChange);
			document.removeEventListener('visibilitychange', onVis);
		};
	});

	// Single unified rAF loop driving parallax, tunnel cycle, straps, sunlight drift & floor bottles
	// Updates reactive pixel state at ~24Hz to stay razor-smooth while keeping main-thread CPU ultra-light
	$effect(() => {
		let rafId = 0;
		let lastTs = performance.now();
		let elapsedMs = 0;
		let accumMs = 0;
		const stepMs = 42; // ~24 fps — ideal for crisp integer pixel art motion

		const tick = (now: number) => {
			const dt = Math.min(100, Math.max(0, now - lastTs));
			lastTs = now;

			if (!appState.isPaused) {
				elapsedMs += dt;
				accumMs += dt;
				if (accumMs >= stepMs) {
					accumMs %= stepMs;
					scrollSec = elapsedMs / 1000;
					appState.tunnel = getTunnelState(elapsedMs, false);
				}
			}

			rafId = requestAnimationFrame(tick);
		};

		rafId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(rafId);
	});
</script>

<section
	class="relative h-[100dvh] w-screen overflow-hidden"
	style={`background:${PALETTE.light};`}
	data-testid="train-scene"
	data-tunnel-phase={appState.tunnel.phase}
	aria-label="Interactive subway carriage portfolio"
>
	<!-- Seamless extended ceiling & floor fill for tall portrait mobile screens (zero letterboxing) -->
	{#if isPortrait}
		<div
			class="pointer-events-none absolute inset-x-0 top-0 h-1/2"
			style={`background:linear-gradient(to bottom, ${PALETTE.mid} 0%, ${PALETTE.mid} 24%, ${PALETTE.light} 24%, ${PALETTE.light} 100%);`}
			aria-hidden="true"
		></div>
		<div
			class="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
			style={`background:linear-gradient(to bottom, ${PALETTE.light} 0%, ${PALETTE.light} 68%, ${PALETTE.mid} 68%, ${PALETTE.mid} 72%, ${PALETTE.light} 72%, ${PALETTE.light} 100%);`}
			aria-hidden="true"
		></div>
	{/if}

	<!-- Subtle carriage vibration wrapper (frozen on reduced-motion or tab hidden) -->
	<div
		class={[
			'relative h-full w-full will-change-transform',
			!appState.isPaused && !appState.tunnel.isJolting && 'carriage-vibrate',
			!appState.isPaused && appState.tunnel.isJolting && 'carriage-vibrate-jolt',
			appState.isPaused && 'paused-motion'
		]}
	>
		<!-- Exact 320x176 pixel carriage stage -->
		<div
			class="absolute overflow-hidden"
			style={frameStyle}
			data-testid="carriage-stage"
		>
			<!-- Layer 1: Natural-color outdoor parallax scenery (visible through window & door cutouts) -->
			<div class="absolute inset-0 z-[1]">
				<Parallax {scrollSec} />
			</div>

			<!-- Layer 2: Physical rocky cave mouth/exit arch + calm dark cave stone wall (zero yellow lamps) -->
			<div class="absolute inset-0 z-[2]">
				<Tunnel {scrollSec} tunnel={appState.tunnel} />
			</div>

			<!-- Layer 3: Strict 4-color pixel carriage interior with clear glass cutouts, swinging straps & steady ceiling lamps -->
			<div class="absolute inset-0 z-[3]">
				<CarriageCanvas
					{scrollSec}
					cabinWarmGlow={appState.tunnel.cabinWarmGlow}
					joltFactor={appState.tunnel.joltFactor}
					reducedMotion={appState.reducedMotion}
				/>
			</div>

			<!-- Layer 4: Standing commuter character gripping left yellow handle + rolling floor bottles -->
			<div class="pointer-events-none absolute inset-0 z-[4]">
				<Character
					mode="body"
					{scrollSec}
					joltFactor={appState.tunnel.joltFactor}
					reducedMotion={appState.reducedMotion}
					tunnel={appState.tunnel}
				/>
			</div>
			<div class="absolute inset-0 z-[4]">
				<Bottles
					{scrollSec}
					joltFactor={appState.tunnel.joltFactor}
					reducedMotion={appState.reducedMotion}
				/>
			</div>

			<!-- Layer 5: Hard-edged yellow pixel parallelogram sunlight beams (wiped sharply by cave mouth) -->
			<div class="pointer-events-none absolute inset-0 z-[5]">
				<SunlightLayer
					{scrollSec}
					tunnel={appState.tunnel}
					joltFactor={appState.tunnel.joltFactor}
					reducedMotion={appState.reducedMotion}
				/>
			</div>

			<!-- Layer 6: Crisp sweeping ambient cave darkness edge synced to physical cave mouth position -->
			{#if appState.tunnel.caveDarkEndX > appState.tunnel.caveDarkStartX}
				<div
					class="pointer-events-none absolute inset-y-0 z-[6]"
					style={`left:${((appState.tunnel.caveDarkStartX / SCENE_W) * 100).toFixed(4)}%;width:${(((appState.tunnel.caveDarkEndX - appState.tunnel.caveDarkStartX) / SCENE_W) * 100).toFixed(4)}%;background:${PALETTE.dark};opacity:var(--tunnel-ambient-opacity, 0.45);`}
					data-testid="tunnel-ambient-sweep"
					aria-hidden="true"
				></div>
			{/if}

			<!-- Layer 7: Steady low-intensity warm white ceiling lamp light inside cave (zero flicker, crisp pixel planes, below UI) -->
			{#if appState.tunnel.cabinWarmGlow > 0.01}
				<div
					class="pointer-events-none absolute inset-0 z-[7]"
					style={`opacity:calc(var(--tunnel-lamp-opacity, 0.18) * ${appState.tunnel.cabinWarmGlow.toFixed(3)});`}
					data-testid="cabin-lamp-glow"
					aria-hidden="true"
				>
					<!-- Crisp tight warm halo directly under each ceiling lamp strip -->
					{#each CABIN_LAMPS as lamp}
						<div
							class="absolute"
							style={`left:${(((lamp.x - 6) / SCENE_W) * 100).toFixed(4)}%;top:${((2 / SCENE_H) * 100).toFixed(4)}%;width:${(((lamp.w + 12) / SCENE_W) * 100).toFixed(4)}%;height:${((9 / SCENE_H) * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);`}
						></div>
					{/each}
					<!-- Gentle cohesive ceiling-to-wall warm wash (never splits posters awkwardly) -->
					<div
						class="absolute inset-x-0"
						style={`top:${((10 / SCENE_H) * 100).toFixed(4)}%;height:${((29 / SCENE_H) * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);opacity:0.45;`}
					></div>
					<!-- Soft cohesive bench warm band (keeps all 4 menu cushions evenly legible, zero glass wash) -->
					<div
						class="absolute"
						style={`left:${((56 / SCENE_W) * 100).toFixed(4)}%;top:${((104 / SCENE_H) * 100).toFixed(4)}%;width:${((208 / SCENE_W) * 100).toFixed(4)}%;height:${((37 / SCENE_H) * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);opacity:0.32;`}
					></div>
					<!-- Subtle warm floor sheen across cabin floor -->
					<div
						class="absolute inset-x-0"
						style={`top:${((152 / SCENE_H) * 100).toFixed(4)}%;height:${((24 / SCENE_H) * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);opacity:0.42;`}
					></div>
				</div>
			{/if}

			<!-- Layer 8: Cool-blue phone screen light illuminating character face inside dark cave -->
			<div class="pointer-events-none absolute inset-0 z-[8]">
				<Character
					mode="glow"
					{scrollSec}
					joltFactor={appState.tunnel.joltFactor}
					reducedMotion={appState.reducedMotion}
					tunnel={appState.tunnel}
				/>
			</div>

			<!-- Layer 10: All interactive UI & text ABOVE sunlight, dark tunnel overlay & phone glow -->
			<div class="absolute inset-0 z-[10]">
				<WindowOverlay />
				<Poster bind:this={posterComp} />
				<SeatMenu />
			</div>
		</div>
	</div>
</section>
