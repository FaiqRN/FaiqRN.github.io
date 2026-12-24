<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import {
		CERTIFICATIONS,
		CONTACT_ITEMS,
		EXPERIENCE,
		MENU_ITEMS,
		PROJECTS
	} from '$lib/data';
	import { PALETTE } from '$lib/sceneLayout';
	import { appState } from '$lib/state.svelte';
	import type { SectionId } from '$lib/types';
	import Modal from './Modal.svelte';
	import PixelThumbnail from './PixelThumbnail.svelte';
	import { INDONESIAN_CARD_TRANSLATIONS, MENU_TRANSLATIONS, UI } from '$lib/i18n';

	interface Props {
		section: SectionId;
	}

	let { section }: Props = $props();

	let copiedId = $state<string | null>(null);
	let backBtn = $state<HTMLButtonElement | null>(null);
	let slideIndexes = $state<Record<string, number>>({});

	function setProjectSlide(projectId: string, nextIndex: number) {
		slideIndexes = { ...slideIndexes, [projectId]: nextIndex };
	}

	let ui = $derived(UI[appState.language]);
	let menuItems = $derived(MENU_ITEMS.map((item) => ({
		...item,
		label: MENU_TRANSLATIONS[appState.language][item.id].label,
		heading: MENU_TRANSLATIONS[appState.language][item.id].heading,
		subheading: MENU_TRANSLATIONS[appState.language][item.id].subheading
	})));
	let currentMeta = $derived(menuItems.find((m) => m.id === section) ?? menuItems[0]);

	let localizedProjects = $derived(
		PROJECTS.map((project) =>
			appState.language === 'id'
				? { ...project, ...INDONESIAN_CARD_TRANSLATIONS.projects[project.id] }
				: project
		)
	);
	let localizedExperience = $derived(
		EXPERIENCE.map((item) =>
			appState.language === 'id'
				? { ...item, ...INDONESIAN_CARD_TRANSLATIONS.experience[item.id] }
				: item
		)
	);
	let localizedCertifications = $derived(
		CERTIFICATIONS.map((item) =>
			appState.language === 'id'
				? { ...item, ...INDONESIAN_CARD_TRANSLATIONS.certifications[item.id] }
				: item
		)
	);
	let localizedContacts = $derived(
		CONTACT_ITEMS.map((item) =>
			appState.language === 'id'
				? { ...item, ...INDONESIAN_CARD_TRANSLATIONS.contacts[item.id] }
				: item
		)
	);

	let selectedProject = $derived(
		appState.selectedProjectId
			? localizedProjects.find((p) => p.id === appState.selectedProjectId) ?? null
			: null
	);

	function handleWindowKeydown(e: KeyboardEvent) {
		// Esc closes case study modal first (handled by Modal), otherwise returns to train scene
		if (e.key === 'Escape' && !appState.selectedProjectId && !appState.activeModal) {
			e.preventDefault();
			appState.closeSection();
		}
	}

	async function copyText(id: string, value: string) {
		try {
			await navigator.clipboard.writeText(value);
			copiedId = id;
			setTimeout(() => {
				if (copiedId === id) copiedId = null;
			}, 1800);
		} catch {
			// Fallback ignored gracefully in restricted contexts
		}
	}

	$effect(() => {
		if (section) {
			queueMicrotask(() => backBtn?.focus());
		}
	});
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<div
	transition:fade={{ duration: 180 }}
	class="fixed inset-0 z-30 flex flex-col overflow-hidden"
	style="background:rgba(36, 39, 43, 0.88);"
	data-testid="content-page"
	data-section={section}
>
	<!-- Fixed pixel top bar: Back left, tabs center -->
	<header
		class="shrink-0 border-b-4 px-3 py-3 sm:px-6"
		style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
	>
		<div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
			<button
				bind:this={backBtn}
				type="button"
				class="min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-3 py-1.5 text-sm font-bold tracking-[0.06em] transition-colors duration-100 sm:text-base"
				style={`background:${PALETTE.mid};color:${PALETTE.dark};border-color:${PALETTE.bright};`}
				onclick={() => appState.closeSection()}
			>
				{ui.back} [ESC]
			</button>

			<nav aria-label={ui.contentTabs} class="flex flex-wrap items-center gap-1.5 sm:gap-2">
				{#each menuItems as tab (tab.id)}
					<button
						type="button"
						class="min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-2.5 py-1.5 text-xs font-bold tracking-[0.04em] transition-colors duration-100 sm:px-3.5 sm:text-sm"
						style={`background:${tab.id === section ? PALETTE.bright : PALETTE.dark};color:${tab.id === section ? PALETTE.dark : PALETTE.bright};border-color:${tab.id === section ? PALETTE.bright : PALETTE.mid};`}
						aria-current={tab.id === section ? 'page' : undefined}
						onclick={() => appState.openSection(tab.id)}
					>
						{tab.label}
					</button>
				{/each}
			</nav>
		</div>
	</header>

	<!-- Scrollable main section area -->
	<main class="pixel-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8">
		<div
			in:scale={{ start: 0.985, duration: 180 }}
			class="mx-auto w-full max-w-6xl"
		>
			<!-- Section Header -->
			<div
				class="mb-6 border-b-2 pb-4"
				style={`border-color:${PALETTE.mid};`}
			>
				<h1 class="m-0 text-3xl font-bold tracking-[0.03em] sm:text-4xl" style={`color:${PALETTE.bright};`}>
					{currentMeta.heading}
				</h1>
				<p class="mt-1 mb-0 max-w-2xl text-base leading-relaxed" style={`color:${PALETTE.light};`}>
					{currentMeta.subheading}
				</p>
			</div>

			{#if section === 'projects'}
				<!-- 2-column card grid (1 column on mobile) -->
				<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
					{#each localizedProjects as project (project.id)}
						<article
							class="project-card flex flex-col border-4 p-4"
							style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
						>
							<PixelThumbnail
								slides={project.slides}
								index={slideIndexes[project.id] ?? 0}
								labelPrefix={project.title}
								onIndexChange={(next) => setProjectSlide(project.id, next)}
							/>

							<div class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm" style={`color:${PALETTE.light};`}>
								<span>{project.year}</span>
								<span aria-hidden="true">·</span>
								<span>{project.category}</span>
								<span aria-hidden="true">·</span>
								<span>{project.context}</span>
								<span aria-hidden="true">·</span>
								<span>{project.role}</span>
							</div>

							<h2 class="mt-1.5 mb-2 text-2xl font-bold leading-snug" style={`color:${PALETTE.bright};`}>
								{project.title}
							</h2>

							<p class="m-0 flex-1 text-base leading-relaxed" style={`color:${PALETTE.light};`}>
								{project.description}
							</p>

							<p class="mt-3 mb-4 text-sm tracking-[0.02em]" style={`color:${PALETTE.mid};`}>
								{project.stack.join(' · ')}
							</p>

							<div class="mt-auto flex flex-wrap items-center gap-3 border-t-2 pt-3" style={`border-color:${PALETTE.mid};`}>
								<button
									type="button"
									class="project-action-primary min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em] transition-colors duration-100"
									style={`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`}
									onclick={() => (appState.selectedProjectId = project.id)}
								>
									{ui.caseStudy}
								</button>
								<a
									href={project.sourceUrl}
									target="_blank"
									rel="noreferrer"
									class="project-action-secondary inline-flex min-h-[40px] items-center whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em] no-underline transition-colors duration-100"
									style={`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.mid};`}
								>
									{ui.source}
								</a>
							</div>
						</article>
					{/each}
				</div>
			{:else if section === 'experience'}
				<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
					<article
						class="flex min-h-64 items-center justify-center border-4 border-dashed p-5"
						style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
					>
						<h2 class="m-0 text-2xl font-bold" style={`color:${PALETTE.mid};`}>
							{ui.comingSoon}
						</h2>
					</article>
					{#each localizedExperience as exp (exp.id)}
						<article
							class="flex flex-col border-4 p-5"
							style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
						>
							<div class="flex flex-wrap items-center gap-x-2 text-sm" style={`color:${PALETTE.light};`}>
								<span>{exp.period}</span>
								<span aria-hidden="true">·</span>
								<span>{exp.location}</span>
							</div>

							<h2 class="mt-1.5 mb-0.5 text-2xl font-bold" style={`color:${PALETTE.bright};`}>
								{exp.role}
							</h2>
							<p class="m-0 text-base font-semibold" style={`color:${PALETTE.mid};`}>
								{exp.company}
							</p>

							<p class="mt-3 mb-3 text-base leading-relaxed" style={`color:${PALETTE.light};`}>
								{exp.summary}
							</p>

							<ul class="m-0 flex-1 list-square space-y-1.5 pl-5 text-sm leading-relaxed" style={`color:${PALETTE.light};`}>
								{#each exp.highlights as h}
									<li>{h}</li>
								{/each}
							</ul>

							<p class="mt-4 mb-0 border-t-2 pt-3 text-sm" style={`border-color:${PALETTE.mid};color:${PALETTE.mid};`}>
								{exp.stack.join(' · ')}
							</p>
						</article>
					{/each}
				</div>
			{:else if section === 'certifications'}
				<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
					{#each localizedCertifications as cert (cert.id)}
						<article
							class="flex flex-col border-4 p-5"
							style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
						>
							<div class="flex flex-wrap items-center gap-x-2 text-sm" style={`color:${PALETTE.light};`}>
								<span>{cert.year}</span>
								<span aria-hidden="true">·</span>
								<span>{cert.issuer}</span>
							</div>

							<h2 class="mt-1.5 mb-1 text-2xl font-bold leading-snug" style={`color:${PALETTE.bright};`}>
								{cert.title}
							</h2>
							{#if cert.validity}
								<p class="m-0 text-sm" style={`color:${PALETTE.mid};`}>
									{ui.valid}: {cert.validity}
								</p>
							{/if}

							<p class="mt-3 mb-4 flex-1 text-base leading-relaxed" style={`color:${PALETTE.light};`}>
								{cert.summary}
							</p>

							<p class="m-0 border-t-2 pt-3 text-sm" style={`border-color:${PALETTE.mid};color:${PALETTE.mid};`}>
								{cert.skills.join(' · ')}
							</p>
						</article>
					{/each}
				</div>
			{:else if section === 'contact'}
				<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
					{#each localizedContacts as contact (contact.id)}
						<article
							class="flex flex-col border-4 p-5"
							style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
						>
							<p class="m-0 text-sm font-bold tracking-[0.06em] uppercase" style={`color:${PALETTE.mid};`}>
								{contact.label}
							</p>
							<h2 class="mt-1 mb-2 break-all text-2xl font-bold" style={`color:${PALETTE.bright};`}>
								{contact.value}
							</h2>
							<p class="m-0 flex-1 text-base leading-relaxed" style={`color:${PALETTE.light};`}>
								{contact.note}
							</p>

							<div class="mt-4 flex flex-wrap items-center gap-3 border-t-2 pt-3" style={`border-color:${PALETTE.mid};`}>
								<a
									href={contact.href}
									target={contact.href.startsWith('http') ? '_blank' : undefined}
									rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
									class="inline-flex min-h-[40px] items-center whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em] no-underline"
									style={`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`}
								>
									{ui.open}
								</a>
								{#if contact.copyable}
									<button
										type="button"
										class="min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em]"
										style={`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.mid};`}
										onclick={() => copyText(contact.id, contact.value)}
									>
										{copiedId === contact.id ? ui.copied : ui.copy}
									</button>
								{/if}
							</div>

						</article>
					{/each}
				</div>
			{/if}
		</div>
	</main>
</div>


<!-- Case study modal for selected project -->
<Modal
	open={selectedProject !== null}
	title={selectedProject?.title ?? ''}
	kicker={selectedProject ? `${selectedProject.year} · ${selectedProject.category} · ${selectedProject.context} · ${selectedProject.role}` : ''}
	onClose={() => (appState.selectedProjectId = null)}
	maxWidthClass="max-w-2xl"
>
	{#if selectedProject}
		<div class="space-y-4">
			<PixelThumbnail
				slides={selectedProject.slides}
				index={slideIndexes[selectedProject.id] ?? 0}
				labelPrefix={selectedProject.title}
				onIndexChange={(next) => setProjectSlide(selectedProject.id, next)}
			/>

			<div>
				<h3 class="m-0 mb-1 text-lg font-bold" style={`color:${PALETTE.bright};`}>{ui.overview}</h3>
				<p class="m-0" style={`color:${PALETTE.light};`}>{selectedProject.caseStudy.overview}</p>
			</div>
			<div>
				<h3 class="m-0 mb-1 text-lg font-bold" style={`color:${PALETTE.bright};`}>{ui.challenge}</h3>
				<p class="m-0" style={`color:${PALETTE.light};`}>{selectedProject.caseStudy.challenge}</p>
			</div>
			<div>
				<h3 class="m-0 mb-1 text-lg font-bold" style={`color:${PALETTE.bright};`}>{ui.approach}</h3>
				<p class="m-0" style={`color:${PALETTE.light};`}>{selectedProject.caseStudy.approach}</p>
			</div>
			<div>
				<h3 class="m-0 mb-1 text-lg font-bold" style={`color:${PALETTE.bright};`}>{ui.outcome}</h3>
				<p class="m-0" style={`color:${PALETTE.light};`}>{selectedProject.caseStudy.outcome}</p>
			</div>

			<div class="flex flex-wrap items-center justify-between gap-3 border-t-2 pt-4" style={`border-color:${PALETTE.mid};`}>
				<span class="text-sm" style={`color:${PALETTE.mid};`}>{selectedProject.stack.join(' · ')}</span>
				<a
					href={selectedProject.sourceUrl}
					target="_blank"
					rel="noreferrer"
					class="inline-flex min-h-[40px] items-center whitespace-nowrap border-2 px-4 py-1.5 text-sm font-bold no-underline"
					style={`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`}
				>
					{ui.viewSource}
				</a>
			</div>
		</div>
	{/if}
</Modal>

<style>
	.list-square {
		list-style-type: square;
	}

	.project-card {
		border-radius: 0;
		transition:
			border-color 100ms ease,
			box-shadow 100ms ease,
			transform 100ms ease;
	}

	.project-card:hover,
	.project-card:focus-within {
		border-color: var(--c-bright) !important;
		box-shadow: inset 0 0 0 2px var(--c-mid);
		transform: translateY(-2px);
	}

	.project-action-primary:hover,
	.project-action-secondary:hover {
		background-color: var(--c-mid) !important;
		color: var(--c-dark) !important;
		border-color: var(--c-bright) !important;
	}

	.project-action-secondary:hover {
		background-color: var(--c-bright) !important;
	}

	@media (prefers-reduced-motion: reduce) {
		.project-card {
			transition: none;
		}

		.project-card:hover,
		.project-card:focus-within {
			transform: none;
		}
	}
</style>
