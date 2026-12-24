<script lang="ts">
	import { UI } from '$lib/i18n';
	import { PALETTE } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';

	let ui = $derived(UI[appState.language]);
</script>

<div
	class="language-switch fixed z-50 flex border-2"
	style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
	role="group"
	aria-label={ui.switchLanguage}
>
	<button
		type="button"
		class="language-option cursor-pointer border-0 px-2 py-1.5 text-xs font-bold"
		style={`background:${appState.language === 'en' ? PALETTE.bright : 'transparent'};color:${appState.language === 'en' ? PALETTE.dark : PALETTE.bright};`}
		aria-pressed={appState.language === 'en'}
		onclick={() => appState.setLanguage('en')}
	>
		EN
	</button>
	<button
		type="button"
		class="language-option cursor-pointer border-0 px-2 py-1.5 text-xs font-bold"
		style={`background:${appState.language === 'id' ? PALETTE.bright : 'transparent'};color:${appState.language === 'id' ? PALETTE.dark : PALETTE.bright};`}
		aria-pressed={appState.language === 'id'}
		onclick={() => appState.setLanguage('id')}
	>
		ID
	</button>
</div>

<style>
	.language-switch {
		right: 12px;
		bottom: 12px;
		box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.35);
		font-family: var(--font-pixel);
	}

	.language-option:focus-visible {
		outline: 3px solid var(--c-bright);
		outline-offset: -3px;
	}
</style>
