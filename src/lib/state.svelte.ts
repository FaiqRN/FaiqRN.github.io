import type { Language, PosterModalId, SectionId, TunnelLightingState } from './types';
import { getTunnelState } from './tunnel';

/** Global reactive app state powered by Svelte 5 runes */
class AppState {
	language = $state<Language>('en');
	hoveredSection = $state<SectionId | null>(null);
	activeSection = $state<SectionId | null>(null);
	activeModal = $state<PosterModalId | null>(null);
	lastPosterTrigger = $state<PosterModalId | null>(null);
	selectedProjectId = $state<string | null>(null);
	reducedMotion = $state(false);
	tabHidden = $state(false);

	/** Dynamic tunnel lighting state updated by Scene rAF loop */
	tunnel = $state<TunnelLightingState>(getTunnelState(0, false));

	/** Whether motion loops should pause (tab hidden or user prefers reduced motion) */
	isPaused = $derived(this.reducedMotion || this.tabHidden);

	setLanguage(language: Language) {
		this.language = language;
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('portfolio-language', language);
		}
		if (typeof document !== 'undefined') {
			document.documentElement.lang = language;
		}
	}

	openSection(id: SectionId) {
		this.activeModal = null;
		this.selectedProjectId = null;
		this.activeSection = id;
		this.hoveredSection = id;
	}

	closeSection() {
		this.selectedProjectId = null;
		this.activeSection = null;
	}

	openPoster(id: PosterModalId) {
		this.lastPosterTrigger = id;
		this.activeModal = id;
	}

	closePoster() {
		this.activeModal = null;
	}
}

export const appState = new AppState();
