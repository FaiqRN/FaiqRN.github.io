export type SectionId = 'projects' | 'experience' | 'certifications' | 'contact';

export type PosterModalId = 'about' | 'cv';

export type TunnelPhase = 'OPEN' | 'ENTERING' | 'TUNNEL' | 'EXITING';

export interface MenuItem {
	id: SectionId;
	label: string;
	shortSummary: string[];
	heading: string;
	subheading: string;
}

export type ThumbVariant = 'terminal' | 'grid' | 'rail' | 'graph' | 'wave' | 'blocks';

export interface ProjectSlide {
	variant: ThumbVariant;
	caption: string;
	image?: string;
}

export interface ProjectItem {
	id: string;
	category: 'Web' | 'Systems' | 'Tools' | 'Experiments';
	year: string;
	role: string;
	title: string;
	description: string;
	stack: string[];
	sourceUrl: string;
	caseStudy: {
		overview: string;
		challenge: string;
		approach: string;
		outcome: string;
	};
	thumbVariant: ThumbVariant;
	slides: ProjectSlide[];
}

export interface ExperienceItem {
	id: string;
	period: string;
	company: string;
	location: string;
	role: string;
	summary: string;
	highlights: string[];
	stack: string[];
}

export interface CertificationItem {
	id: string;
	year: string;
	issuer: string;
	title: string;
	validity?: string;
	summary: string;
	skills: string[];
}

export interface ContactItem {
	id: string;
	label: string;
	value: string;
	href: string;
	note: string;
	copyable?: boolean;
}

export type DrinkBrand = 'coca-cola' | 'pepsi' | 'redbull' | 'mountain-dew' | 'fanta' | 'sprite';

export interface BottleConfig {
	id: string;
	kind: 'bottle' | 'can-tall' | 'can-crushed';
	brand: DrinkBrand;
	baseX: number; // internal pixel center X
	y: number; // internal pixel baseline Y
	amplitude: number; // normal max travel px
	joltAmplitude: number; // extra travel during tunnel enter/exit
	speed: number; // radians per second
	phase: number; // initial phase offset
	radius: number; // for rotation proportional to distance
	width: number; // sprite width in internal px
	height: number; // sprite height in internal px
}

export type WindowCaveStatus = 'open' | 'entering' | 'cave' | 'exiting';

export interface TunnelLightingState {
	phase: TunnelPhase;
	cycleMs: number;
	tunnelProgress: number; // 0..1 across full 40s cycle
	phaseProgress: number; // 0..1 within current phase
	/** Physical X coordinate (in 320px scene space) of cave entrance leading edge during ENTERING */
	entryEdgeX: number | null;
	/** Physical X coordinate (in 320px scene space) of cave exit leading edge during EXITING */
	exitEdgeX: number | null;
	/** Horizontal span [startX, endX] of carriage currently in cave ambient darkness */
	caveDarkStartX: number;
	caveDarkEndX: number;
	/** Single steady 0..1 transition for warm dim overhead cabin lamps inside cave (0.4s ramp once) */
	cabinWarmGlow: number;
	/** Per-window physical status derived from mouth X relative to each opening */
	windowStates: {
		leftDoorGlass: WindowCaveStatus;
		leftWindow: WindowCaveStatus;
		rightWindow: WindowCaveStatus;
		rightDoorGlass: WindowCaveStatus;
	};
	joltFactor: number; // 0 .. 1 during entering/exiting
	isJolting: boolean;
}
