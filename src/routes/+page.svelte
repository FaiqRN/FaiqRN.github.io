<script lang="ts">
	import { onMount } from 'svelte';
	import { asset } from '$app/paths';
	import AboutPhotoSlot from '$lib/components/AboutPhotoSlot.svelte';
	import ContentPage from '$lib/components/ContentPage.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Scene from '$lib/components/Scene.svelte';
	import LanguageSwitch from '$lib/components/LanguageSwitch.svelte';
	import { ABOUT_TRANSLATIONS, CV_TRANSLATIONS, POSTER_TRANSLATIONS, UI } from '$lib/i18n';
	import { ABOUT_POSTER } from '$lib/data';
	import { PALETTE } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';

	const CV_FILES = {
		en: {
			filename: 'CV_Faiq Ramzy Nabighah (English).pdf',
			pdfUrl: 'CV_Faiq Ramzy Nabighah (English).pdf'
		},
		id: {
			filename: 'CV_Faiq Ramzy Nabighah (Indonesia).pdf',
			pdfUrl: 'CV_Faiq Ramzy Nabighah (Indonesia).pdf'
		}
	} as const;

	let sceneRef = $state<{ restorePosterFocus: (id: 'about' | 'cv' | null) => void } | null>(null);
	let ui = $derived(UI[appState.language]);
	let posterText = $derived(POSTER_TRANSLATIONS[appState.language]);
	let aboutText = $derived(ABOUT_TRANSLATIONS[appState.language]);
	let cvText = $derived(CV_TRANSLATIONS[appState.language]);
	let cvFile = $derived(CV_FILES[appState.language]);

	function closePosterModal() {
		const trigger = appState.lastPosterTrigger;
		appState.closePoster();
		queueMicrotask(() => {
			sceneRef?.restorePosterFocus(trigger);
		});
	}

	onMount(() => {
		const savedLanguage = localStorage.getItem('portfolio-language');
		appState.setLanguage(savedLanguage === 'id' ? 'id' : 'en');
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
<LanguageSwitch />

{#if appState.activeSection}
	<ContentPage section={appState.activeSection} />
{/if}

<!-- Top-left poster modal: ABOUT ME -->
<Modal
	open={appState.activeModal === 'about'}
	title={posterText.aboutTitle}
	kicker={posterText.aboutKicker}
	onClose={closePosterModal}
>
	<div>
		<div class="flow-root">
			<AboutPhotoSlot src={asset(ABOUT_POSTER.photoUrl)} alt={aboutText.photoAlt} />
			{#each aboutText.paragraphs as p, idx}
				<p
					class={idx < aboutText.paragraphs.length - 1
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
			{#each aboutText.facts as fact}
				<div>
					<dt class="text-xs font-bold tracking-[0.06em] uppercase" style={`color:${PALETTE.mid};`}>
						{fact[0]}
					</dt>
					<dd class="m-0 mt-0.5 text-base font-semibold" style={`color:${PALETTE.bright};`}>
						{fact[1]}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</Modal>

<!-- Top-right poster modal: CV preview + download -->
<Modal
	open={appState.activeModal === 'cv'}
	title={posterText.cvTitle}
	kicker={`${posterText.cvKicker} · ${posterText.cvUpdated}`}
	onClose={closePosterModal}
>
	<div class="space-y-4">
		<p class="m-0 leading-relaxed" style={`color:${PALETTE.light};`}>
			{cvText.summary}
		</p>

		<div class="space-y-3">
			{#each cvText.sections as sec}
				<div class="border-2 p-3" style={`border-color:${PALETTE.mid};`}>
					<h3 class="m-0 mb-1.5 text-base font-bold tracking-[0.04em]" style={`color:${PALETTE.bright};`}>
						{sec[0]}
					</h3>
					{#each sec.slice(1) as line}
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
				href={asset(cvFile.pdfUrl)}
				download={cvFile.filename}
				class="inline-flex min-h-[44px] items-center whitespace-nowrap border-2 px-5 py-2 text-base font-bold tracking-[0.04em] no-underline transition-colors duration-100"
				style={`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`}
			>
				{ui.downloadCv}
			</a>
		</div>
	</div>
</Modal>
