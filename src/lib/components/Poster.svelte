<script lang="ts">
	import { PALETTE, POSTERS, rectToPercentStyle } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';
	import type { PosterModalId } from '$lib/types';
	import { UI } from '$lib/i18n';

	let aboutBtn = $state<HTMLButtonElement | null>(null);
	let cvBtn = $state<HTMLButtonElement | null>(null);
	let ui = $derived(UI[appState.language]);

	export function focusPoster(id: PosterModalId | null) {
		if (id === 'about') aboutBtn?.focus();
		if (id === 'cv') cvBtn?.focus();
	}
</script>

<div class="pointer-events-none absolute inset-0">
	<!-- Compact top-left interactive plaque: ABOUT ME -->
	<button
		bind:this={aboutBtn}
		type="button"
		class="poster-btn pointer-events-auto absolute flex cursor-pointer items-center justify-center border-2 px-1 text-center font-bold tracking-[0.05em] transition-colors duration-100 select-none"
		style={`${rectToPercentStyle(POSTERS.about)}background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.dark};`}
		aria-label={appState.language === 'id' ? 'Buka Tentang Saya' : 'Open About Me'}
		aria-haspopup="dialog"
		onclick={() => appState.openPoster('about')}
	>
		<span class="poster-text whitespace-nowrap">{ui.about}</span>
	</button>

	<!-- Compact top-right interactive plaque: CV -->
	<button
		bind:this={cvBtn}
		type="button"
		class="poster-btn pointer-events-auto absolute flex cursor-pointer items-center justify-center border-2 px-1 text-center font-bold tracking-[0.12em] transition-colors duration-100 select-none"
		style={`${rectToPercentStyle(POSTERS.cv)}background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.dark};`}
		aria-label="Open CV preview"
		aria-haspopup="dialog"
		onclick={() => appState.openPoster('cv')}
	>
		<span class="poster-text whitespace-nowrap">CV</span>
	</button>
</div>

<style>
	.poster-btn {
		border-radius: 0;
		box-shadow: inset 0 0 0 2px var(--c-light);
	}

	.poster-btn:hover {
		background-color: var(--c-dark) !important;
		color: var(--c-bright) !important;
		box-shadow: inset 0 0 0 2px var(--c-mid);
		z-index: 12;
	}

	.poster-btn:focus-visible {
		outline: 3px solid var(--c-bright);
		outline-offset: 2px;
		z-index: 12;
	}

	.poster-text {
		font-family: var(--font-pixel);
		font-size: clamp(9px, 1.75vw, 26px);
		line-height: 1;
	}

	@media (max-width: 640px) {
		.poster-text {
			font-size: clamp(7px, 2.15vw, 11px);
		}
	}
</style>
