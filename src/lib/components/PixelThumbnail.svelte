<script lang="ts">
	import { PALETTE } from '$lib/sceneLayout';
	import type { ProjectSlide } from '$lib/types';

	interface Props {
		slides?: ProjectSlide[];
		index?: number;
		labelPrefix?: string;
		onIndexChange?: (nextIndex: number) => void;
	}

	let { slides = [], index = 0, labelPrefix = 'Project', onIndexChange }: Props = $props();

	let total = $derived(slides.length > 0 ? slides.length : 1);
	let safeIndex = $derived(((index % total) + total) % total);
	let activeSlide = $derived<ProjectSlide | null>(slides.length > 0 ? slides[safeIndex] : null);
	let hasMultiple = $derived(slides.length > 1);

	function step(delta: number) {
		if (!hasMultiple) return;
		const next = (safeIndex + delta + total) % total;
		onIndexChange?.(next);
	}
</script>

<div class="w-full">
	<div
		class="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-2"
		style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
	>
		<div class={hasMultiple ? 'h-full w-full px-11 py-1' : 'h-full w-full'}>
		{#if activeSlide?.image}
			<img
				src={activeSlide.image}
				alt={`${labelPrefix} — ${activeSlide.caption}`}
				draggable="false"
				oncontextmenu={(event) => event.preventDefault()}
				ondragstart={(event) => event.preventDefault()}
				class="project-thumbnail h-full w-full object-contain"
			/>
		{:else}
			<svg viewBox="0 0 64 36" class="pixelated h-full w-full" shape-rendering="crispEdges" aria-hidden="true">
				<rect x="0" y="0" width="64" height="36" fill={PALETTE.dark} />
				<rect x="4" y="5" width="56" height="20" fill={PALETTE.mid} />
				<rect x="6" y="7" width="24" height="16" fill={PALETTE.light} />
				<rect x="34" y="7" width="24" height="16" fill={PALETTE.light} />
				<rect x="6" y="13" width="24" height="2" fill={PALETTE.bright} />
				<rect x="34" y="13" width="24" height="2" fill={PALETTE.bright} />
				<rect x="0" y="27" width="64" height="4" fill={PALETTE.mid} />
				<rect x="6" y="31" width="12" height="3" fill={PALETTE.bright} />
				<rect x="26" y="31" width="12" height="3" fill={PALETTE.bright} />
				<rect x="46" y="31" width="12" height="3" fill={PALETTE.bright} />
			</svg>
		{/if}
		</div>

		{#if hasMultiple}
			<button
				type="button"
				class="nav-arrow absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border-2 text-lg font-bold leading-none transition-colors duration-100"
				style={`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`}
				aria-label={`Previous image for ${labelPrefix}`}
				onclick={() => step(-1)}
			>
				&lt;
			</button>
			<button
				type="button"
				class="nav-arrow absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border-2 text-lg font-bold leading-none transition-colors duration-100"
				style={`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`}
				aria-label={`Next image for ${labelPrefix}`}
				onclick={() => step(1)}
			>
				&gt;
			</button>
			<span
				class="absolute right-2 bottom-2 border px-1.5 py-1 text-xs font-bold leading-none tracking-[0.04em]"
				style={`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`}
				aria-live="polite"
			>
				{safeIndex + 1}/{total}
			</span>
		{/if}
	</div>

	{#if activeSlide?.caption}
		<p class="mt-1.5 mb-0 text-xs tracking-[0.03em]" style={`color:${PALETTE.mid};`}>
			{activeSlide.caption}
		</p>
	{/if}
</div>

<style>
	.nav-arrow {
		border-radius: 0;
		font-family: var(--font-pixel-display);
	}

	.nav-arrow:hover {
		background-color: var(--c-bright) !important;
		color: var(--c-dark) !important;
		border-color: var(--c-bright) !important;
	}

	.project-thumbnail {
		transition: transform 140ms ease;
	}

	.project-thumbnail:hover {
		transform: scale(1.015);
	}

	@media (prefers-reduced-motion: reduce) {
		.project-thumbnail {
			transition: none;
		}

		.project-thumbnail:hover {
			transform: none;
		}
	}
</style>
