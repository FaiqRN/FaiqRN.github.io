<script lang="ts">
	import { MENU_ITEMS } from '$lib/data';
	import { PALETTE, SEAT_RECTS, rectToPercentStyle } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';
	import { MENU_TRANSLATIONS, UI } from '$lib/i18n';
	import type { SectionId } from '$lib/types';

	let seatButtons = $state<Array<HTMLButtonElement | null>>([null, null, null, null]);
	let focusedIndex = $state<number | null>(null);

	function handleKeydown(e: KeyboardEvent, index: number) {
		const key = e.key.toLowerCase();
		let next = -1;
		if (key === 'arrowright' || key === 'd') {
			next = (index + 1) % MENU_ITEMS.length;
		} else if (key === 'arrowleft' || key === 'a') {
			next = (index - 1 + MENU_ITEMS.length) % MENU_ITEMS.length;
		} else if (key === 'arrowup' || key === 'w') {
			next = Math.max(0, index - 1);
		} else if (key === 'arrowdown' || key === 's') {
			next = Math.min(MENU_ITEMS.length - 1, index + 1);
		}

		if (next !== -1) {
			e.preventDefault();
			seatButtons[next]?.focus();
			appState.hoveredSection = MENU_ITEMS[next].id;
		}
	}

	function selectSection(id: SectionId) {
		appState.openSection(id);
	}

	let ui = $derived(UI[appState.language]);
	let menuItems = $derived(MENU_ITEMS.map((item) => ({
		...item,
		label: MENU_TRANSLATIONS[appState.language][item.id].label
	})));
</script>

<nav aria-label={ui.sections} class="pointer-events-none absolute inset-0">
	{#each menuItems as item, i (item.id)}
		<button
			bind:this={seatButtons[i]}
			type="button"
			class="seat-btn pointer-events-auto group absolute flex min-h-[44px] cursor-pointer flex-col items-center justify-center px-1 text-center transition-colors duration-100 select-none"
			style={`${rectToPercentStyle(SEAT_RECTS[i])}background:${appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i ? PALETTE.dark : 'transparent'};color:${appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i ? PALETTE.bright : PALETTE.dark};border:2px solid ${appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i ? PALETTE.dark : 'transparent'};`}
			aria-current={appState.activeSection === item.id ? 'page' : undefined}
			aria-label={item.label}
			onclick={() => selectSection(item.id)}
			onpointerenter={() => (appState.hoveredSection = item.id)}
			onpointerleave={() => {
				if (focusedIndex !== i && appState.hoveredSection === item.id) {
					appState.hoveredSection = null;
				}
			}}
			onfocus={() => {
				focusedIndex = i;
				appState.hoveredSection = item.id;
			}}
			onblur={() => {
				if (focusedIndex === i) focusedIndex = null;
				if (appState.hoveredSection === item.id && !appState.activeSection) {
					appState.hoveredSection = null;
				}
			}}
			onkeydown={(e) => handleKeydown(e, i)}
		>
			<span class="seat-label flex max-w-full items-center justify-center gap-1.5 whitespace-nowrap font-bold tracking-[0.04em]">
				{#if appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i}
					<svg
						viewBox="0 0 5 7"
						class="pixelated shrink-0"
						style="width:0.5em;height:0.68em;"
						shape-rendering="crispEdges"
						aria-hidden="true"
					>
						<rect x="0" y="0" width="1" height="7" fill={PALETTE.bright} />
						<rect x="1" y="1" width="1" height="5" fill={PALETTE.bright} />
						<rect x="2" y="2" width="1" height="3" fill={PALETTE.bright} />
						<rect x="3" y="3" width="1" height="1" fill={PALETTE.bright} />
					</svg>
				{/if}
				<span class={appState.activeSection === item.id ? 'seat-underline' : ''}>{item.label}</span>
			</span>
		</button>
	{/each}
</nav>

<style>
	.seat-btn {
		border-radius: 0;
	}

	.seat-btn:focus-visible {
		outline: 3px solid var(--c-bright);
		outline-offset: -3px;
		z-index: 12;
	}

	.seat-label {
		/* Generous, crisp Pixelify Sans sizing filling the backrest cushion cleanly */
		font-family: var(--font-pixel);
		font-size: clamp(11px, 1.85vw, 28px);
		line-height: 1;
	}

	@media (max-width: 640px) {
		.seat-label {
			font-size: clamp(7.5px, 2.2vw, 10.5px);
			letter-spacing: -0.02em;
		}
	}

	.seat-underline {
		text-decoration: none;
		border-bottom: 3px solid var(--c-bright);
		padding-bottom: 2px;
	}
</style>
