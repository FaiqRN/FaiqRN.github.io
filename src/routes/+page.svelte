<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import AboutPhotoSlot from '$lib/components/AboutPhotoSlot.svelte';
	import ContentPage from '$lib/components/ContentPage.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Scene from '$lib/components/Scene.svelte';
	import { ABOUT_POSTER, CV_POSTER } from '$lib/data';
	import { PALETTE } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';

	let sceneRef = $state<{ restorePosterFocus: (id: 'about' | 'cv' | null) => void } | null>(null);

	function closePosterModal() {
		const trigger = appState.lastPosterTrigger;
		appState.closePoster();
		queueMicrotask(() => {
			sceneRef?.restorePosterFocus(trigger);
		});
	}

	onMount(() => {
		appState.closePoster();
		appState.closeSection();

		const onPageShow = (e: PageTransitionEvent) => {
			if (e.persisted) {
				appState.closePoster();
				appState.closeSection();
			}
		};

		window.addEventListener('pageshow', onPageShow);
		return () => window.removeEventListener('pageshow', onPageShow);
	});
</script>

<main>
	<h1 class="sr-only">Faiq Ramzy Nabighah - Full-Stack Developer Portfolio</h1>
	<p class="sr-only">
		Faiq Ramzy Nabighah is a full-stack developer from Malang, Indonesia, specializing in Laravel,
		web application development, information systems, requirements analysis, database design,
		testing, deployment, and implementation.
	</p>
</main>

<Scene bind:this={sceneRef} />

{#if appState.activeSection}
	<ContentPage section={appState.activeSection} />
{/if}

<!-- Top-left poster modal: ABOUT ME -->
<Modal
	open={appState.activeModal === 'about'}
	title={ABOUT_POSTER.title}
	kicker={ABOUT_POSTER.kicker}
	onClose={closePosterModal}
>
	<div>
		<div class="flow-root">
			<AboutPhotoSlot src={asset(ABOUT_POSTER.photoUrl)} alt={ABOUT_POSTER.photoAlt} />
			{#each ABOUT_POSTER.paragraphs as p, idx}
				<p
					class={idx < ABOUT_POSTER.paragraphs.length - 1
						? 'm-0 mb-3 leading-relaxed'
						: 'm-0 leading-relaxed'}
					style={`color:${PALETTE.light};`}
				>
					{p}
				</p>
			{/each}
		</div>

		<dl
			class="clear-both mt-5 grid grid-cols-1 gap-3 border-t-2 pt-4 sm:grid-cols-2"
			style={`border-color:${PALETTE.mid};`}
		>
			{#each ABOUT_POSTER.facts as fact}
				<div>
					<dt class="text-xs font-bold tracking-[0.06em] uppercase" style={`color:${PALETTE.mid};`}>
						{fact.label}
					</dt>
					<dd class="m-0 mt-0.5 text-base font-semibold" style={`color:${PALETTE.bright};`}>
						{fact.value}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</Modal>

<!-- Top-right poster modal: CV preview + download -->
<Modal
	open={appState.activeModal === 'cv'}
	title={CV_POSTER.title}
	kicker={`${CV_POSTER.kicker} · ${CV_POSTER.updated}`}
	onClose={closePosterModal}
>
	<div class="space-y-4">
		<p class="m-0 leading-relaxed" style={`color:${PALETTE.light};`}>
			{CV_POSTER.summary}
		</p>

		<div class="space-y-3">
			{#each CV_POSTER.sections as sec}
				<div class="border-2 p-3" style={`border-color:${PALETTE.mid};`}>
					<h3 class="m-0 mb-1.5 text-base font-bold tracking-[0.04em]" style={`color:${PALETTE.bright};`}>
						{sec.heading}
					</h3>
					{#each sec.lines as line}
						<p class="m-0 text-sm leading-relaxed" style={`color:${PALETTE.light};`}>{line}</p>
					{/each}
				</div>
			{/each}
		</div>

		<div
			class="flex flex-wrap items-center justify-end gap-3 border-t-2 pt-4"
			style={`border-color:${PALETTE.mid};`}
		>
			<a
				href={asset(CV_POSTER.pdfUrl)}
				download={CV_POSTER.filename}
				class="inline-flex min-h-[44px] items-center whitespace-nowrap border-2 px-5 py-2 text-base font-bold tracking-[0.04em] no-underline transition-colors duration-100"
				style={`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`}
			>
				Download CV
			</a>
		</div>
	</div>
</Modal>
