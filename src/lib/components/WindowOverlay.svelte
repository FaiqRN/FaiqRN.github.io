<script lang="ts">
	import { fade } from 'svelte/transition';
	import { IDENTITY, MENU_ITEMS } from '$lib/data';
	import { OPENINGS, PALETTE, rectToPercentStyle } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';

	let hoveredItem = $derived(
		appState.hoveredSection
			? MENU_ITEMS.find((m) => m.id === appState.hoveredSection) ?? null
			: null
	);
</script>

<!-- Menu hover preview stays strictly inside the left window opening -->
<div
	class="pointer-events-none absolute flex items-center justify-center overflow-hidden p-2"
	style={rectToPercentStyle(OPENINGS.leftWindow)}
	aria-live="polite"
>
	{#if hoveredItem}
		<div
			transition:fade={{ duration: 120 }}
			class="window-preview flex w-full max-w-[94%] flex-col gap-1 border-2 px-2.5 py-2"
			style={`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`}
			data-testid="window-hover-preview"
		>
			<div
				class="window-preview-title border-b pb-0.5 font-bold tracking-[0.06em]"
				style={`border-color:${PALETTE.mid};`}
			>
				{hoveredItem.label}
			</div>
			<ul class="m-0 flex list-none flex-col gap-0.5 p-0">
				{#each hoveredItem.shortSummary as line}
					<li class="window-preview-line truncate">{line}</li>
				{/each}
			</ul>
		</div>
	{/if}
</div>

<!-- Identity text lives permanently inside the right window opening, strictly above sunlight & tunnel overlay -->
<div
	class="pointer-events-none absolute flex items-center justify-center overflow-hidden p-2"
	style={rectToPercentStyle(OPENINGS.rightWindow)}
	data-testid="window-identity"
>
	<div
		class="flex flex-col items-center justify-center text-center select-none"
		style={`color:${PALETTE.bright};opacity:0.6;`}
	>
		<span class="window-name font-bold tracking-[0.04em]">{IDENTITY.name}</span>
		<span class="window-sub tracking-[0.08em]">{IDENTITY.subtitle}</span>
	</div>
</div>

<style>
	/* Explicitly zero outline, zero glow, zero shadow on default window text */
	.window-name {
		font-family: var(--font-pixel);
		font-size: clamp(16px, 2.9vw, 44px);
		line-height: 1.05;
		text-shadow: none;
	}

	.window-sub {
		font-family: var(--font-pixel);
		font-size: clamp(10px, 1.3vw, 20px);
		line-height: 1.2;
		text-shadow: none;
	}

	.window-preview {
		border-radius: 0;
	}

	.window-preview-title {
		font-size: clamp(10px, 1.15vw, 16px);
		line-height: 1.15;
	}

	.window-preview-line {
		font-size: clamp(9px, 0.98vw, 14px);
		line-height: 1.32;
	}

	@media (max-width: 640px) {
		.window-name {
			font-size: clamp(15px, 4.8vw, 22px);
		}
		.window-sub {
			font-size: clamp(10px, 2.7vw, 13px);
		}
		.window-preview-title {
			font-size: 10px;
		}
		.window-preview-line {
			font-size: 9px;
		}
	}
</style>
