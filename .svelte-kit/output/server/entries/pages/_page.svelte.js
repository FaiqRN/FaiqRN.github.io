import { a as ensure_array_like, c as attr, d as escape_html, i as derived, l as clsx, n as attr_style, r as bind_props, t as attr_class } from "../../chunks/server2.js";
import "../../chunks/index-server.js";
import { pt as asset } from "../../chunks/internal.js";
/** Strict 4-color carriage and UI palette */
var PALETTE = {
	dark: "#24272B",
	mid: "#89939D",
	light: "#C0C6CC",
	bright: "#E8EAED"
};
/** Openings where outside parallax or tunnel walls are visible */
var OPENINGS = {
	leftDoorSlit: {
		x: 0,
		y: 50,
		w: 6,
		h: 74
	},
	leftDoorGlass: {
		x: 16,
		y: 50,
		w: 16,
		h: 74
	},
	leftWindow: {
		x: 60,
		y: 46,
		w: 96,
		h: 55
	},
	rightWindow: {
		x: 164,
		y: 46,
		w: 96,
		h: 55
	},
	rightDoorGlass: {
		x: 288,
		y: 50,
		w: 16,
		h: 74
	},
	rightDoorSlit: {
		x: 314,
		y: 50,
		w: 6,
		h: 74
	}
};
OPENINGS.leftDoorSlit, OPENINGS.leftDoorGlass, OPENINGS.leftWindow, OPENINGS.rightWindow, OPENINGS.rightDoorGlass, OPENINGS.rightDoorSlit;
/** Top ad panels (compact ABOUT ME & CV interactive plaques with clear spacing between ads) */
var POSTERS = {
	about: {
		x: 42,
		y: 12,
		w: 43,
		h: 17
	},
	blankCenter: {
		x: 136,
		y: 12,
		w: 48,
		h: 17
	},
	cv: {
		x: 245,
		y: 12,
		w: 33,
		h: 17
	}
};
/** Overhead cabin lamp strips */
var CABIN_LAMPS = [
	{
		x: 56,
		y: 4,
		w: 44,
		h: 3
	},
	{
		x: 138,
		y: 4,
		w: 44,
		h: 3
	},
	{
		x: 220,
		y: 4,
		w: 44,
		h: 3
	}
];
/** Bench & 4 backrest seat cushions (menu items) */
var BENCH = {
	x: 56,
	y: 104,
	w: 208,
	backrestH: 25,
	seatPanY: 129,
	seatPanH: 12,
	ventY: 141,
	ventH: 10,
	cushionW: 52
};
var SEAT_RECTS = [
	0,
	1,
	2,
	3
].map((i) => ({
	x: BENCH.x + i * BENCH.cushionW,
	y: BENCH.y,
	w: BENCH.cushionW,
	h: BENCH.backrestH
}));
/** Expanded floor strip (24px / 176px = 13.6% of scene height) */
var FLOOR = {
	y: 152,
	h: 24,
	minX: 8,
	maxX: 312
};
function rectToPercentStyle(rect) {
	const left = rect.x / 320 * 100;
	const top = rect.y / 176 * 100;
	const width = rect.w / 320 * 100;
	const height = rect.h / 176 * 100;
	return `left:${left.toFixed(4)}%;top:${top.toFixed(4)}%;width:${width.toFixed(4)}%;height:${height.toFixed(4)}%;`;
}
// src/lib/components/AboutPhotoSlot.svelte
function AboutPhotoSlot($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { src = asset("assets/Pp.webp"), alt = "Profile photo" } = $$props;
		$$renderer.push(`<div class="photo-slot float-left mr-4 mb-3 w-[112px] sm:w-[148px]"><div class="relative flex aspect-[15/16] w-full items-center justify-center overflow-hidden border-2"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}>`);
		if (src) $$renderer.push(`<!--[0--><img${attr("src", src)}${attr("alt", alt)} draggable="false" class="block h-full w-full object-cover"/>`);
		else $$renderer.push(`<!--[-1--><div class="flex h-full w-full flex-col items-center justify-center gap-2 p-2 select-none" aria-label="Photo placeholder"><svg viewBox="0 0 24 24" class="pixelated h-11 w-11 shrink-0 sm:h-14 sm:w-14" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="2" width="20" height="20"${attr("fill", PALETTE.dark)}></rect><rect x="9" y="5" width="6" height="6"${attr("fill", PALETTE.mid)}></rect><rect x="10" y="6" width="4" height="4"${attr("fill", PALETTE.light)}></rect><rect x="6" y="13" width="12" height="7"${attr("fill", PALETTE.mid)}></rect><rect x="7" y="14" width="10" height="5"${attr("fill", PALETTE.light)}></rect></svg> <span class="text-[10px] font-bold leading-none tracking-[0.08em] uppercase"${attr_style(`color:${PALETTE.mid};`)}>Photo</span></div>`);
		$$renderer.push(`<!--]--></div></div>`);
	});
}
// src/lib/data.ts
/**
* Placeholder portfolio content.
* Replace entries with your own projects, roles, certifications, and links.
*/
var IDENTITY = {
	name: "FaiqRN",
	subtitle: "Open To Work"
};
var MENU_ITEMS = [
	{
		id: "projects",
		label: "PROJECTS",
		shortSummary: [
			"[01] MSJ Koperasi Karyawan",
			"[02] ZafaSys",
			"[03] Lecturer Workload Management",
			"[04] SSKP Polinema"
		],
		heading: "Selected Projects",
		subheading: "A selection of web applications for cooperative operations, inventory optimization, lecturer workload management, and customer satisfaction surveys."
	},
	{
		id: "experience",
		label: "EXPERIENCE",
		shortSummary: [
			"2025 — Web Developer Intern · PT Multi Spunindo Jaya Tbk",
			"2025–2026 — Freelance Web Developer · Zafa Kering Kentang",
			"2022 — Data Entry · PT Pos Indonesia"
		],
		heading: "Experience",
		subheading: "Information systems development, freelance work, and data entry experience."
	},
	{
		id: "certifications",
		label: "CERTIFICATIONS",
		shortSummary: [
			"2026 — Database-Driven Mobile App Development",
			"2026 — TOEIC Listening & Reading: 515/990",
			"2024 — Learn Fullstack Engineer"
		],
		heading: "Certifications",
		subheading: "Professional certification, English proficiency, and full-stack training."
	},
	{
		id: "contact",
		label: "CONTACT",
		shortSummary: [
			"Email: faiqramzynabighah3014@gmail.com",
			"GitHub: github.com/FaiqRN",
			"LinkedIn: linkedin.com/in/faiqramzynabighah"
		],
		heading: "Contact",
		subheading: "Based in Malang, East Java, Indonesia. Open to opportunities in information technology, especially system development, testing, and implementation."
	}
];
function projectScreenshots(folder, count) {
	return Array.from({ length: count }, (_, index) => ({
		caption: "",
		image: `assets/screenshots_project/${folder}/${index + 1}.webp`
	}));
}
var PROJECTS = [
	{
		id: "project-4",
		category: "Web",
		context: "Internship",
		year: "2025",
		role: "Fullstack Programmer",
		title: "MSJ Koperasi Karyawan",
		description: "Design and develop a Laravel-based employee cooperative information system that digitizes loan applications with a rigorous three-step authorization process.",
		stack: [
			"Laravel 12",
			"MSJ Framework",
			"MySql",
			"Bootstrap 5/Argon",
			"Katalon Studio",
			"GitLab",
			"Figma"
		],
		sourceUrl: "https://github.com/reysilvaa/MSJ-Koperasi",
		slides: projectScreenshots("MSJ-Koperasi", 24),
		caseStudy: {
			overview: "Developed during an internship at PT Multi Spunindo Jaya Tbk together with a colleague to digitize the management of the employee cooperative, which had previously relied on Excel and physical documents.",
			challenge: "The application process requires consistent, multi-level approval. Calculations of installments, interest, cooperative surplus, and payroll deductions must be accurate, well-documented, and easily auditable by the cooperative’s board of directors.",
			approach: "Developed an application using Laravel’s MVC architecture and designed ERDs for the loan, member, approval, repayment, and SHU modules. Implemented RBAC with five roles, dynamic menus, and calculation validation through manual testing and user demos.",
			outcome: "The system was put into production at the end of the internship period. The cooperative’s processes for the five core administrators and members were digitized, making data compilation and audits faster and more structured."
		}
	},
	{
		id: "project-3",
		category: "Web",
		context: "Freelance",
		year: "2025",
		role: "Fullstack Developer",
		title: "ZafaSys",
		description: "An MSME distribution information system for managing sales, inventory, partner stores, shipping recommendations, and data-driven performance evaluations",
		stack: [
			"Laravel 13",
			"MySql",
			"Redis",
			"Bootstrap 5",
			"Tailwind CSS 4",
			"Vite",
			"Leaflet",
			"Wablas",
			"Github",
			"Nginx",
			"Cloudflare",
			"Vps Ubuntu"
		],
		sourceUrl: "https://github.com/FaiqRN/zafa-inventory",
		slides: projectScreenshots("zafasys", 15),
		caseStudy: {
			overview: "Developed as a freelance project with a colleague to digitize the distribution of Zafa Kering Kentang’s MSME products to 24 partner stores in Malang City and Malang Regency.",
			challenge: "The entire record-keeping process is still done manually using paper-based documents, so the information needs to be re-entered into a digital system so that the data can be processed.",
			approach: "Developing a Laravel application with MySQL and Redis for point-of-sale (POS) systems, as well as distribution and inventory management. Implementing EOQ, safety stock, and reorder points for purchase recommendations, as well as content-based and item-based collaborative filtering methods for store ratings.",
			outcome: "The app has been used by five users since June 2025. The system provides data-driven inventory recommendations, helps reduce the need for manual estimates, and integrates with the WhatsApp API for follow-ups and promotions."
		}
	},
	{
		id: "project-2",
		category: "Web",
		context: "Campus",
		year: "2024",
		role: "Full-stack Developer",
		title: "Lecturer Workload Management System",
		description: "A web-based system for tracking faculty activities and assisting with workload distribution and performance evaluation using the Simple Additive Weighting (SAW) method.",
		stack: [
			"Laravel 10",
			"MySql",
			"Blade"
		],
		sourceUrl: "https://github.com/FaiqRN/LecturerWorkloadManagementSystem",
		slides: projectScreenshots("Lecture_Workload_Management_System", 5),
		caseStudy: {
			overview: "A fifth-semester academic project for the Information Technology Department at the Malang State Polytechnic, designed to track and report on faculty activities in four institutional areas.",
			challenge: "Workload distribution must be supported by structured data and consistent performance comparisons over a specific period.",
			approach: "Developed an application based on Laravel, JavaScript, MySQL, and Blade for tracking faculty activities. Implemented the Simple Additive Weighting method to generate performance rankings over a six-month period.",
			outcome: "The system provides activity tracking, workload reporting, and performance rankings that can help make the faculty evaluation process more measurable."
		}
	},
	{
		id: "project-1",
		category: "Web",
		context: "Campus",
		year: "2024",
		role: "UI/UX Designer & Database Administrator",
		title: "Sistem Survey Kepuasan Pelanggan (SSKP) Polinema",
		description: "A customer satisfaction survey system that includes UI/UX design, authentication, survey management, a database, and results analysis.",
		stack: ["PHP native", "MySql"],
		sourceUrl: "https://github.com/FaiqRN/SistemSurveyKepuasanPelangganPolinema",
		slides: projectScreenshots("Sistem_Survey_Kepuasan_Pelanggan_Polinema", 5),
		caseStudy: {
			overview: "A fourth-semester academic project for the Information Technology Department at the Malang State Polytechnic, designed to design and build a customer satisfaction survey workflow.",
			challenge: "The system requires a user-friendly survey interface as well as a database structure capable of supporting authentication, question management, and response analysis.",
			approach: "Designing user interfaces and user flows in Figma, then managing a MySQL database and building authentication and survey management features using Native PHP.",
			outcome: "Develop structured prototypes and survey platforms that facilitate the management of questions as well as the collection and analysis of customer satisfaction results."
		}
	}
];
var EXPERIENCE = [
	{
		id: "exp-msj",
		period: "Jul 2025 – Dec 2025",
		company: "PT Multi Spunindo Jaya Tbk",
		location: "Sidoarjo, East Java",
		role: "Web Developer Intern",
		summary: "Co-developed MSJ Kopkar, an employee cooperative information system built with Laravel 12 and MSJ Framework. The system went into production by the end of the six-month internship.",
		highlights: [
			"Contributed to requirements analysis, ERD design, documentation, implementation, and testing as part of a two-person team.",
			"Built multi-level loan approval, automatic installment and interest calculations, payroll deductions, manual loan settlement, and SHU reports.",
			"Implemented role-based access control for five roles with feature-based dynamic menus.",
			"Digitized processes previously handled with Excel and physical documents for five core cooperative administrators and its members.",
			"Wrote Laravel unit and feature tests plus Web and API automation tests with Katalon Studio; collaborated using Git and GitLab."
		],
		stack: [
			"Laravel 12",
			"MSJ Framework",
			"MySQL",
			"Katalon Studio",
			"GitLab"
		]
	},
	{
		id: "exp-zafa",
		period: "May 2025 – Jun 2025 · Mar 2026 – Jun 2026",
		company: "UMKM Zafa Kering Kentang",
		location: "Malang, East Java",
		role: "Web Developer (Freelance)",
		summary: "Co-developed ZafaSys, a web information system for distributing products to 24 partner stores. The system has been in use since July 2025 by five users: the owner, an admin, and three employees.",
		highlights: [
			"Built point-of-sale and partner-store distribution features as part of a two-person team.",
			"Implemented inventory optimization using EOQ, safety stock, and reorder point recommendations.",
			"Built partner-store performance recommendations using Content-Based Filtering, Item-Based Collaborative Filtering, and a Hybrid Recommendation System.",
			"Integrated the Wablas WhatsApp API for customer follow-ups and promotions.",
			"Deployed and configured the application on an Ubuntu VPS with Nginx and Cloudflare."
		],
		stack: [
			"Laravel 13",
			"MySQL",
			"Redis",
			"Bootstrap",
			"Tailwind CSS",
			"JavaScript",
			"Wablas"
		]
	},
	{
		id: "exp-pos",
		period: "2022",
		company: "PT Pos Indonesia",
		location: "Malang, East Java",
		role: "Data Entry (Non-contract)",
		summary: "Entered data from the POS Indonesia website into Excel.",
		highlights: ["Transferred website records into structured Excel files."],
		stack: ["Microsoft Excel", "Data Entry"]
	}
];
var CERTIFICATIONS = [
	{
		id: "cert-bnsp",
		year: "2026",
		issuer: "Indonesian Professional Certification Authority (BNSP) · LSP Politeknik Negeri Malang",
		title: "Database-Driven Mobile Application Development",
		validity: "Nov 2026 – Nov 2029",
		summary: "Certificate of Competence.",
		skills: ["Database-driven apps", "Mobile application development"]
	},
	{
		id: "cert-toeic",
		year: "2026",
		issuer: "Politeknik Negeri Malang (ETS)",
		title: "TOEIC Listening & Reading",
		validity: "Jun 2026 – Jun 2028",
		summary: "Score: 515/990 (Listening 310, Reading 205).",
		skills: ["Listening: 310", "Reading: 205"]
	},
	{
		id: "cert-fullstack",
		year: "2024",
		issuer: "Dot Indonesia · Nortis Academy",
		title: "Learn Fullstack Engineer",
		summary: "Full-stack engineering training program.",
		skills: ["Full-stack engineering"]
	}
];
var CONTACT_ITEMS = [
	{
		id: "email",
		label: "Email",
		value: "faiqramzynabighah3014@gmail.com",
		href: "mailto:faiqramzynabighah3014@gmail.com",
		note: "Reach out about information technology opportunities, collaborations, or freelance projects.",
		copyable: true
	},
	{
		id: "github",
		label: "GitHub",
		value: "github.com/FaiqRN",
		href: "https://github.com/FaiqRN",
		note: "View my source repositories and development projects."
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		value: "linkedin.com/in/faiqramzynabighah",
		href: "https://linkedin.com/in/faiqramzynabighah",
		note: "Connect with me about professional opportunities."
	}
];
var ABOUT_POSTER = {
	title: "Faiq Ramzy Nabighah",
	kicker: "Passenger Profile",
	photoUrl: "assets/Pp.webp",
	photoAlt: "Profile photo of FaiqRN",
	paragraphs: [
		"Hello!! My name is Faiq. I graduated from the Malang State Polytechnic in 2026 with a GPA of 3.36. My focus is on requirements analysis and ERD design through to the implementation, testing, and deployment of information systems, particularly applications based on well-structured data. I hold a BNSP competency certification for the “Database-Based Mobile Application Development” scheme through the Malang State Polytechnic LSP. I also hold a TOEIC Listening & Reading certification with a score of 515.",
		"Two systems I developed that are already in active use. At PT Multi Spunindo Jaya Tbk, I developed an employee cooperative system with multi-level approval and a five-role RBAC structure, replacing Excel-based processes and physical documents for the cooperative’s management and members. For the SME Zafa Kering Kentang, I built ZafaSys—a distribution system for 24 partner stores equipped with an inventory optimization module (EOQ, safety stock, reorder point) as well as a data-driven partner store performance evaluation module using Content-Based Filtering, Item-Based Collaborative Filtering, and a Hybrid Recommendation System.",
		"I am currently looking for full-time work or freelance projects and am open to roles as a web developer, mobile developer, backend developer, and full-stack developer."
	],
	facts: [
		{
			label: "Status",
			value: "Open to Work"
		},
		{
			label: "Role",
			value: "Full-Stack Developer"
		},
		{
			label: "Focus",
			value: "Web Apps · Mobile Apps · Systems · Tooling"
		},
		{
			label: "Base",
			value: "Malang, East Java, Indonesia"
		}
	]
};
// src/lib/tunnel.ts
/**
* Pure ~40-second physical cave cycle:
* OPEN (26s) -> ENTERING (3s physical arch sweep) -> TUNNEL (8s dark cave) -> EXITING (3s bright exit arch sweep)
* Every window, sunlight wipe, ambient dark sweep, and steady cabin lamp glow
* is derived deterministically from a single cycle position (`tunnelProgress` / mouth X).
*/
var TUNNEL_TIMING = {
	openMs: 26e3,
	enteringMs: 3e3,
	tunnelMs: 8e3,
	exitingMs: 3e3,
	get totalMs() {
		return this.openMs + this.enteringMs + this.tunnelMs + this.exitingMs;
	}
};
/** Cave mouth sweeps from right (+MARGIN) to left (-MARGIN) matching leftward parallax travel */
var CAVE_SWEEP_START_X = 364;
var CAVE_SWEEP_DISTANCE = CAVE_SWEEP_START_X - -44;
CAVE_SWEEP_DISTANCE / (TUNNEL_TIMING.enteringMs / 1e3);
function clamp01(v) {
	return Math.max(0, Math.min(1, v));
}
function getWindowStatus(win, phase, entryEdgeX, exitEdgeX) {
	const left = win.x;
	const right = win.x + win.w;
	if (phase === "OPEN") return "open";
	if (phase === "TUNNEL") return "cave";
	if (phase === "ENTERING" && entryEdgeX !== null) {
		if (entryEdgeX >= right) return "open";
		if (entryEdgeX <= left) return "cave";
		return "entering";
	}
	if (phase === "EXITING" && exitEdgeX !== null) {
		if (exitEdgeX >= right) return "cave";
		if (exitEdgeX <= left) return "open";
		return "exiting";
	}
	return "open";
}
/**
* Returns the exact moment (in ms from phase start) when the sweeping mouth edge
* reaches the horizontal center of the carriage (x = 160).
*/
function getCenterCrossingMs(phaseDurationMs) {
	return (CAVE_SWEEP_START_X - 160) / CAVE_SWEEP_DISTANCE * phaseDurationMs;
}
/**
* Computes steady warm overhead cabin lamp level (0 = open daylight, 1 = dim warm cave lamp).
* Single smooth 0.4s transition once when the dark/light edge reaches carriage center — ZERO flicker.
*/
function computeCabinWarmGlow(phase, phaseElapsedMs) {
	if (phase === "OPEN") return 0;
	if (phase === "TUNNEL") return 1;
	if (phase === "ENTERING") return clamp01((phaseElapsedMs - getCenterCrossingMs(TUNNEL_TIMING.enteringMs)) / 400);
	return 1 - clamp01((phaseElapsedMs - getCenterCrossingMs(TUNNEL_TIMING.exitingMs)) / 400);
}
function getTunnelState(elapsedMs, reducedMotion = false) {
	if (reducedMotion) return {
		phase: "OPEN",
		cycleMs: 0,
		tunnelProgress: 0,
		phaseProgress: 0,
		entryEdgeX: null,
		exitEdgeX: null,
		caveDarkStartX: 320,
		caveDarkEndX: 320,
		cabinWarmGlow: 0,
		windowStates: {
			leftDoorGlass: "open",
			leftWindow: "open",
			rightWindow: "open",
			rightDoorGlass: "open"
		},
		joltFactor: 0,
		isJolting: false
	};
	const total = TUNNEL_TIMING.totalMs;
	const safeMs = (elapsedMs % total + total) % total;
	const tunnelProgress = safeMs / total;
	const openEnd = TUNNEL_TIMING.openMs;
	const enteringEnd = openEnd + TUNNEL_TIMING.enteringMs;
	const tunnelEnd = enteringEnd + TUNNEL_TIMING.tunnelMs;
	let phase;
	let phaseElapsedMs;
	let phaseProgress;
	let entryEdgeX = null;
	let exitEdgeX = null;
	let caveDarkStartX = 320;
	let caveDarkEndX = 320;
	let joltFactor = 0;
	if (safeMs < openEnd) {
		phase = "OPEN";
		phaseElapsedMs = safeMs;
		phaseProgress = safeMs / TUNNEL_TIMING.openMs;
	} else if (safeMs < enteringEnd) {
		phase = "ENTERING";
		phaseElapsedMs = safeMs - openEnd;
		phaseProgress = phaseElapsedMs / TUNNEL_TIMING.enteringMs;
		entryEdgeX = CAVE_SWEEP_START_X - phaseProgress * CAVE_SWEEP_DISTANCE;
		caveDarkStartX = Math.max(0, Math.min(320, Math.round(entryEdgeX)));
		caveDarkEndX = 320;
		joltFactor = Math.sin(phaseProgress * Math.PI);
	} else if (safeMs < tunnelEnd) {
		phase = "TUNNEL";
		phaseElapsedMs = safeMs - enteringEnd;
		phaseProgress = phaseElapsedMs / TUNNEL_TIMING.tunnelMs;
		caveDarkStartX = 0;
		caveDarkEndX = 320;
	} else {
		phase = "EXITING";
		phaseElapsedMs = safeMs - tunnelEnd;
		phaseProgress = phaseElapsedMs / TUNNEL_TIMING.exitingMs;
		exitEdgeX = CAVE_SWEEP_START_X - phaseProgress * CAVE_SWEEP_DISTANCE;
		caveDarkStartX = 0;
		caveDarkEndX = Math.max(0, Math.min(320, Math.round(exitEdgeX)));
		joltFactor = Math.sin(phaseProgress * Math.PI);
	}
	return {
		phase,
		cycleMs: safeMs,
		tunnelProgress,
		phaseProgress,
		entryEdgeX,
		exitEdgeX,
		caveDarkStartX,
		caveDarkEndX,
		cabinWarmGlow: computeCabinWarmGlow(phase, phaseElapsedMs),
		windowStates: {
			leftDoorGlass: getWindowStatus(OPENINGS.leftDoorGlass, phase, entryEdgeX, exitEdgeX),
			leftWindow: getWindowStatus(OPENINGS.leftWindow, phase, entryEdgeX, exitEdgeX),
			rightWindow: getWindowStatus(OPENINGS.rightWindow, phase, entryEdgeX, exitEdgeX),
			rightDoorGlass: getWindowStatus(OPENINGS.rightDoorGlass, phase, entryEdgeX, exitEdgeX)
		},
		joltFactor,
		isJolting: joltFactor > .15
	};
}
// src/lib/state.svelte.ts
var AppState = class {
	language = "en";
	hoveredSection = null;
	activeSection = null;
	activeModal = null;
	lastPosterTrigger = null;
	selectedProjectId = null;
	reducedMotion = false;
	tabHidden = false;
	/** Dynamic tunnel lighting state updated by Scene rAF loop */
	tunnel = getTunnelState(0, false);
	#isPaused = derived(() => this.reducedMotion || this.tabHidden);
	get isPaused() {
		return this.#isPaused();
	}
	set isPaused($$value) {
		return this.#isPaused($$value);
	}
	setLanguage(language) {
		this.language = language;
		if (typeof localStorage !== "undefined") localStorage.setItem("portfolio-language", language);
		if (typeof document !== "undefined") document.documentElement.lang = language;
	}
	openSection(id) {
		this.activeModal = null;
		this.selectedProjectId = null;
		this.activeSection = id;
		this.hoveredSection = id;
	}
	closeSection() {
		this.selectedProjectId = null;
		this.activeSection = null;
	}
	openPoster(id) {
		this.lastPosterTrigger = id;
		this.activeModal = id;
	}
	closePoster() {
		this.activeModal = null;
	}
};
var appState = new AppState();
// src/lib/components/Modal.svelte
function Modal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open, title, kicker, onClose, children, maxWidthClass = "max-w-xl" } = $$props;
		const titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}`;
		if (open) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 flex items-center justify-center p-4" style="background:rgba(36, 39, 43, 0.78);" role="presentation"><div role="dialog" aria-modal="true"${attr("aria-labelledby", titleId)}${attr_class(`pixel-scroll relative flex max-h-[88dvh] w-full flex-col overflow-y-auto border-4 ${maxWidthClass}`)}${attr_style(`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.bright};box-shadow:0 0 0 4px ${PALETTE.dark};`)}><div class="flex items-start justify-between gap-4 border-b-4 px-5 py-4"${attr_style(`background:${PALETTE.mid};color:${PALETTE.dark};border-color:${PALETTE.dark};`)}><div class="min-w-0">`);
			if (kicker) $$renderer.push(`<!--[0--><p class="m-0 text-xs font-semibold tracking-[0.08em] uppercase">${escape_html(kicker)}</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <h2${attr("id", titleId)} class="m-0 text-2xl font-bold leading-tight">${escape_html(title)}</h2></div> <button type="button" class="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-2 text-lg font-bold transition-colors duration-100"${attr_style(`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.dark};`)} aria-label="Close modal">X</button></div> <div class="px-5 py-5 text-base leading-relaxed">`);
			children($$renderer);
			$$renderer.push(`<!----></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/PixelThumbnail.svelte
function PixelThumbnail($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { slides = [], index = 0, labelPrefix = "Project", onIndexChange } = $$props;
		let total = derived(() => slides.length > 0 ? slides.length : 1);
		let safeIndex = derived(() => (index % total() + total()) % total());
		let activeSlide = derived(() => slides.length > 0 ? slides[safeIndex()] : null);
		let hasMultiple = derived(() => slides.length > 1);
		$$renderer.push(`<div class="w-full"><div class="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-2"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}><div${attr_class(clsx(hasMultiple() ? "h-full w-full px-11 py-1" : "h-full w-full"))}>`);
		if (activeSlide()?.image) $$renderer.push(`<!--[0--><img${attr("src", activeSlide().image)}${attr("alt", `${labelPrefix} — ${activeSlide().caption}`)} draggable="false" class="project-thumbnail h-full w-full object-contain svelte-tiyy3o"/>`);
		else $$renderer.push(`<!--[-1--><svg viewBox="0 0 64 36" class="pixelated h-full w-full" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="64" height="36"${attr("fill", PALETTE.dark)}></rect><rect x="4" y="5" width="56" height="20"${attr("fill", PALETTE.mid)}></rect><rect x="6" y="7" width="24" height="16"${attr("fill", PALETTE.light)}></rect><rect x="34" y="7" width="24" height="16"${attr("fill", PALETTE.light)}></rect><rect x="6" y="13" width="24" height="2"${attr("fill", PALETTE.bright)}></rect><rect x="34" y="13" width="24" height="2"${attr("fill", PALETTE.bright)}></rect><rect x="0" y="27" width="64" height="4"${attr("fill", PALETTE.mid)}></rect><rect x="6" y="31" width="12" height="3"${attr("fill", PALETTE.bright)}></rect><rect x="26" y="31" width="12" height="3"${attr("fill", PALETTE.bright)}></rect><rect x="46" y="31" width="12" height="3"${attr("fill", PALETTE.bright)}></rect></svg>`);
		$$renderer.push(`<!--]--></div> `);
		if (hasMultiple()) $$renderer.push(`<!--[0--><button type="button" class="nav-arrow absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border-2 text-lg font-bold leading-none transition-colors duration-100 svelte-tiyy3o"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`)}${attr("aria-label", `Previous image for ${labelPrefix}`)}>&lt;</button> <button type="button" class="nav-arrow absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border-2 text-lg font-bold leading-none transition-colors duration-100 svelte-tiyy3o"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`)}${attr("aria-label", `Next image for ${labelPrefix}`)}>></button> <span class="absolute right-2 bottom-2 border px-1.5 py-1 text-xs font-bold leading-none tracking-[0.04em]"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`)} aria-live="polite">${escape_html(safeIndex() + 1)}/${escape_html(total())}</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (activeSlide()?.caption) $$renderer.push(`<!--[0--><p class="mt-1.5 mb-0 text-xs tracking-[0.03em]"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(activeSlide().caption)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/i18n.ts
var UI = {
	en: {
		about: "ABOUT ME",
		cv: "CV",
		back: "BACK",
		caseStudy: "Case study",
		source: "Source",
		open: "Open",
		copy: "Copy",
		copied: "Copied",
		downloadCv: "Download CV",
		comingSoon: "Coming Soon",
		valid: "Valid",
		overview: "Overview",
		challenge: "Challenge",
		approach: "Approach",
		outcome: "Outcome",
		viewSource: "View Source",
		switchLanguage: "Switch language",
		english: "English",
		indonesian: "Indonesia",
		sections: "Portfolio sections",
		contentTabs: "Content tabs"
	},
	id: {
		about: "TENTANG SAYA",
		cv: "CV",
		back: "KEMBALI",
		caseStudy: "Studi kasus",
		source: "Kode sumber",
		open: "Buka",
		copy: "Salin",
		copied: "Tersalin",
		downloadCv: "Unduh CV",
		comingSoon: "Segera Hadir",
		valid: "Berlaku",
		overview: "Ringkasan",
		challenge: "Tantangan",
		approach: "Pendekatan",
		outcome: "Hasil",
		viewSource: "Lihat Kode",
		switchLanguage: "Pilih bahasa",
		english: "English",
		indonesian: "Indonesia",
		sections: "Bagian portofolio",
		contentTabs: "Tab konten"
	}
};
var MENU_TRANSLATIONS = {
	en: {
		projects: {
			label: "PROJECTS",
			heading: "Selected Projects",
			subheading: "A selection of web applications for cooperative operations, inventory optimization, lecturer workload management, and customer satisfaction surveys."
		},
		experience: {
			label: "EXPERIENCE",
			heading: "Experience",
			subheading: "Information systems development, freelance work, and data entry experience."
		},
		certifications: {
			label: "CERTIFICATIONS",
			heading: "Certifications",
			subheading: "Professional certification, English proficiency, and full-stack training."
		},
		contact: {
			label: "CONTACT",
			heading: "Contact",
			subheading: "Based in Malang, East Java, Indonesia. Open to opportunities in information technology, especially system development, testing, and implementation."
		}
	},
	id: {
		projects: {
			label: "PROYEK",
			heading: "Proyek Pilihan",
			subheading: "Kumpulan aplikasi web untuk operasional koperasi, optimasi persediaan, pengelolaan beban kerja dosen, dan survei kepuasan pelanggan."
		},
		experience: {
			label: "PENGALAMAN",
			heading: "Pengalaman",
			subheading: "Pengembangan sistem informasi, pekerjaan lepas, dan pengalaman entri data."
		},
		certifications: {
			label: "SERTIFIKASI",
			heading: "Sertifikasi",
			subheading: "Sertifikasi profesional, kemampuan bahasa Inggris, dan pelatihan full-stack."
		},
		contact: {
			label: "KONTAK",
			heading: "Kontak",
			subheading: "Berada di Malang, Jawa Timur, Indonesia. Terbuka untuk peluang di bidang teknologi informasi, terutama pengembangan, pengujian, dan implementasi sistem."
		}
	}
};
var POSTER_TRANSLATIONS = {
	en: {
		aboutTitle: "Faiq Ramzy Nabighah",
		aboutKicker: "Passenger Profile",
		cvTitle: "Curriculum Vitae",
		cvKicker: "Summary Sheet",
		cvUpdated: "Updated 2026"
	},
	id: {
		aboutTitle: "Faiq Ramzy Nabighah",
		aboutKicker: "Profil Penumpang",
		cvTitle: "Daftar Riwayat Hidup",
		cvKicker: "Ringkasan",
		cvUpdated: "Diperbarui 2026"
	}
};
var ABOUT_TRANSLATIONS = {
	en: {
		photoAlt: "Profile photo of FaiqRN",
		paragraphs: [
			"Hello!! My name is Faiq. I graduated from the Malang State Polytechnic in 2026 with a GPA of 3.36. My focus is on requirements analysis and ERD design through to the implementation, testing, and deployment of information systems, particularly applications based on well-structured data.",
			"Two systems I developed are already in active use. At PT Multi Spunindo Jaya Tbk, I developed an employee cooperative system with multi-level approval and a five-role RBAC structure. For UMKM Zafa Kering Kentang, I built ZafaSys, a distribution system for 24 partner stores with inventory optimization and data-driven performance evaluation.",
			"I am currently looking for full-time work or freelance projects and am open to roles as a web developer, mobile developer, backend developer, and full-stack developer."
		],
		facts: [
			["Status", "Open to Work"],
			["Role", "Full-Stack Developer"],
			["Focus", "Web Apps · Mobile Apps · Systems · Tooling"],
			["Base", "Malang, East Java, Indonesia"]
		]
	},
	id: {
		photoAlt: "Foto profil FaiqRN",
		paragraphs: [
			"Halo!! Nama saya Faiq. Saya lulus dari Politeknik Negeri Malang pada tahun 2026 dengan IPK 3,36. Fokus saya adalah analisis kebutuhan dan perancangan ERD hingga implementasi, pengujian, serta deployment sistem informasi, khususnya aplikasi berbasis data terstruktur.",
			"Dua sistem yang saya kembangkan telah digunakan secara aktif. Di PT Multi Spunindo Jaya Tbk, saya mengembangkan sistem koperasi karyawan dengan persetujuan bertingkat dan lima peran RBAC. Untuk UMKM Zafa Kering Kentang, saya membangun ZafaSys, sistem distribusi untuk 24 toko mitra dengan optimasi persediaan dan evaluasi kinerja berbasis data.",
			"Saat ini saya mencari pekerjaan penuh waktu atau proyek freelance dan terbuka untuk peran web developer, mobile developer, backend developer, serta full-stack developer."
		],
		facts: [
			["Status", "Terbuka untuk Peluang Kerja"],
			["Peran", "Pengembang Full-Stack"],
			["Fokus", "Aplikasi Web · Aplikasi Mobile · Sistem · Perangkat"],
			["Domisili", "Malang, Jawa Timur, Indonesia"]
		]
	}
};
var CV_TRANSLATIONS = {
	en: {
		summary: "A graduate of a D-IV program in Business Information Systems with experience in requirements analysis and ERD design through to the implementation, testing, and deployment of information systems.",
		sections: [
			[
				"Core Stack",
				"Laravel · Svelte · JavaScript · HTML/CSS · Node.js · PostgreSQL · MySQL",
				"Git · Nginx · Cloudflare · CI/CD · Katalon Studio · Ubuntu Server"
			],
			[
				"Recent Experience",
				"Web Developer (Intern) — PT Multi Spunindo Jaya Tbk (Jul 2025 — Dec 2025)",
				"Web Developer (Freelance) — UMKM Zafa Kering Kentang (May 2025 — Jun 2025)"
			],
			["Education", "D-IV (Bachelor of Applied Science) in Business Information Systems — Politeknik Negeri Malang (2022 — 2026)"]
		]
	},
	id: {
		summary: "Lulusan D-IV Sistem Informasi Bisnis dengan pengalaman analisis kebutuhan dan perancangan ERD hingga implementasi, pengujian, dan deployment sistem informasi.",
		sections: [
			[
				"Keahlian Utama",
				"Laravel · Svelte · JavaScript · HTML/CSS · Node.js · PostgreSQL · MySQL",
				"Git · Nginx · Cloudflare · CI/CD · Katalon Studio · Ubuntu Server"
			],
			[
				"Pengalaman Terbaru",
				"Pengembang Web (Magang) — PT Multi Spunindo Jaya Tbk (Jul 2025 — Des 2025)",
				"Pengembang Web (Freelance) — UMKM Zafa Kering Kentang (Mei 2025 — Jun 2025)"
			],
			["Pendidikan", "D-IV Sistem Informasi Bisnis — Politeknik Negeri Malang (2022 — 2026)"]
		]
	}
};
var INDONESIAN_CARD_TRANSLATIONS = {
	projects: {
		"project-4": {
			role: "Pengembang Full-Stack",
			context: "Magang",
			description: "Merancang dan mengembangkan sistem informasi koperasi karyawan berbasis Laravel untuk mendigitalisasi pengajuan pinjaman dengan proses otorisasi tiga tahap.",
			caseStudy: {
				overview: "Dikembangkan selama magang di PT Multi Spunindo Jaya Tbk bersama seorang rekan untuk mendigitalisasi pengelolaan koperasi karyawan yang sebelumnya mengandalkan Excel dan dokumen fisik.",
				challenge: "Proses pengajuan memerlukan persetujuan bertingkat yang konsisten. Perhitungan cicilan, bunga, sisa hasil usaha, dan potongan gaji harus akurat, terdokumentasi, serta mudah diaudit oleh pengurus koperasi.",
				approach: "Mengembangkan aplikasi dengan arsitektur MVC Laravel dan merancang ERD untuk modul pinjaman, anggota, persetujuan, pembayaran, dan SHU. Menerapkan RBAC dengan lima peran, menu dinamis, serta validasi perhitungan melalui pengujian manual dan demo kepada pengguna.",
				outcome: "Sistem mulai digunakan dalam produksi pada akhir masa magang. Proses utama bagi lima pengurus koperasi dan para anggota telah terdigitalisasi sehingga rekap data dan audit menjadi lebih cepat dan terstruktur."
			}
		},
		"project-3": {
			role: "Pengembang Full-Stack",
			context: "Proyek Lepas",
			description: "Sistem informasi distribusi UMKM untuk mengelola penjualan, persediaan, toko mitra, rekomendasi pengiriman, dan evaluasi kinerja berbasis data.",
			caseStudy: {
				overview: "Dikembangkan sebagai proyek lepas bersama seorang rekan untuk mendigitalisasi distribusi produk UMKM Zafa Kering Kentang ke 24 toko mitra di Kota dan Kabupaten Malang.",
				challenge: "Seluruh pencatatan sebelumnya dilakukan secara manual menggunakan dokumen kertas, sehingga data perlu dimasukkan kembali ke sistem digital agar dapat diolah.",
				approach: "Mengembangkan aplikasi Laravel dengan MySQL dan Redis untuk sistem kasir (POS), distribusi, dan pengelolaan persediaan. Menerapkan EOQ, stok pengaman, dan titik pemesanan ulang untuk rekomendasi pembelian, serta metode penyaringan berbasis konten dan kolaboratif berbasis item untuk penilaian toko.",
				outcome: "Aplikasi telah digunakan oleh lima pengguna sejak Juni 2025. Sistem menyediakan rekomendasi persediaan berbasis data, mengurangi kebutuhan perkiraan manual, serta mengintegrasikan WhatsApp API untuk tindak lanjut dan promosi."
			}
		},
		"project-2": {
			role: "Pengembang Full-Stack",
			context: "Akademik",
			description: "Sistem berbasis web untuk melacak kegiatan dosen, membantu pemerataan beban kerja, dan mendukung evaluasi kinerja menggunakan metode Simple Additive Weighting (SAW).",
			caseStudy: {
				overview: "Proyek akademik semester lima di Jurusan Teknologi Informasi, Politeknik Negeri Malang, untuk melacak dan melaporkan kegiatan dosen pada empat bidang institusi.",
				challenge: "Pemerataan beban kerja perlu didukung data yang terstruktur dan perbandingan kinerja yang konsisten dalam periode tertentu.",
				approach: "Mengembangkan aplikasi Laravel, JavaScript, MySQL, dan Blade untuk melacak kegiatan dosen. Menerapkan metode Simple Additive Weighting untuk menghasilkan peringkat kinerja selama periode enam bulan.",
				outcome: "Sistem menyediakan pencatatan kegiatan, laporan beban kerja, dan peringkat kinerja dosen agar proses evaluasi menjadi lebih terukur."
			}
		},
		"project-1": {
			role: "Desainer UI/UX & Administrator Basis Data",
			context: "Akademik",
			description: "Sistem survei kepuasan pelanggan yang mencakup desain UI/UX, autentikasi, pengelolaan survei, basis data, dan analisis hasil.",
			caseStudy: {
				overview: "Proyek akademik semester empat di Jurusan Teknologi Informasi, Politeknik Negeri Malang, untuk merancang dan membangun alur survei kepuasan pelanggan.",
				challenge: "Sistem memerlukan antarmuka survei yang mudah digunakan serta struktur basis data yang mendukung autentikasi, pengelolaan pertanyaan, dan analisis jawaban.",
				approach: "Merancang antarmuka dan alur pengguna di Figma, mengelola basis data MySQL, serta membangun fitur autentikasi dan pengelolaan survei menggunakan PHP native.",
				outcome: "Menghasilkan prototipe dan platform survei terstruktur yang memudahkan pengelolaan pertanyaan serta pengumpulan dan analisis hasil kepuasan pelanggan."
			}
		}
	},
	experience: {
		"exp-msj": {
			period: "Jul 2025 – Des 2025",
			location: "Sidoarjo, Jawa Timur",
			role: "Pengembang Web (Magang)",
			summary: "Bersama seorang rekan mengembangkan MSJ Kopkar, sistem informasi koperasi karyawan berbasis Laravel 12 dan MSJ Framework. Sistem mulai digunakan dalam produksi pada akhir masa magang enam bulan.",
			highlights: [
				"Berkontribusi dalam analisis kebutuhan, perancangan ERD, dokumentasi, implementasi, dan pengujian sebagai bagian dari tim beranggotakan dua orang.",
				"Membangun persetujuan pinjaman bertingkat, perhitungan cicilan dan bunga otomatis, potongan gaji, pelunasan pinjaman manual, serta laporan SHU.",
				"Menerapkan kontrol akses berbasis peran untuk lima peran dengan menu dinamis sesuai fitur.",
				"Mendigitalisasi proses yang sebelumnya dikelola menggunakan Excel dan dokumen fisik bagi lima pengurus inti koperasi dan para anggotanya.",
				"Menulis pengujian unit dan fungsional Laravel serta pengujian otomatis Web dan API dengan Katalon Studio; berkolaborasi menggunakan Git dan GitLab."
			]
		},
		"exp-zafa": {
			period: "Mei 2025 – Jun 2025 · Mar 2026 – Jun 2026",
			location: "Malang, Jawa Timur",
			role: "Pengembang Web Lepas",
			summary: "Bersama seorang rekan mengembangkan ZafaSys, sistem informasi web untuk distribusi produk ke 24 toko mitra. Sistem telah digunakan sejak Juli 2025 oleh lima pengguna: pemilik, admin, dan tiga karyawan.",
			highlights: [
				"Membangun fitur kasir (POS) dan distribusi ke toko mitra sebagai bagian dari tim beranggotakan dua orang.",
				"Menerapkan optimasi persediaan menggunakan EOQ, stok pengaman, dan rekomendasi titik pemesanan ulang.",
				"Membangun rekomendasi kinerja toko mitra menggunakan penyaringan berbasis konten, penyaringan kolaboratif berbasis item, dan sistem rekomendasi hibrida.",
				"Mengintegrasikan WhatsApp API Wablas untuk tindak lanjut pelanggan dan promosi.",
				"Mendeploy dan mengonfigurasi aplikasi di VPS Ubuntu dengan Nginx dan Cloudflare."
			]
		},
		"exp-pos": {
			location: "Malang, Jawa Timur",
			role: "Entri Data (Tenaga Kerja Non-kontrak)",
			summary: "Memasukkan data dari situs web Pos Indonesia ke dalam Excel.",
			highlights: ["Memindahkan data dari situs web ke berkas Excel yang terstruktur."]
		}
	},
	certifications: {
		"cert-bnsp": {
			issuer: "Badan Nasional Sertifikasi Profesi (BNSP) · LSP Politeknik Negeri Malang",
			title: "Pengembangan Aplikasi Seluler Berbasis Basis Data",
			validity: "Nov 2026 – Nov 2029",
			summary: "Sertifikat Kompetensi.",
			skills: ["Aplikasi basis data", "Pengembangan aplikasi seluler"]
		},
		"cert-toeic": {
			title: "TOEIC (Mendengarkan & Membaca)",
			validity: "Jun 2026 – Jun 2028",
			summary: "Skor: 515/990 (Mendengarkan 310, Membaca 205).",
			skills: ["Mendengarkan: 310", "Membaca: 205"]
		},
		"cert-fullstack": {
			title: "Pelatihan Pengembang Full-Stack",
			summary: "Program pelatihan pengembangan full-stack.",
			skills: ["Pengembangan full-stack"]
		}
	},
	contacts: {
		email: { note: "Hubungi saya untuk peluang di bidang teknologi informasi, kolaborasi, atau proyek lepas." },
		github: { note: "Lihat repositori sumber dan proyek pengembangan saya." },
		linkedin: { note: "Terhubung dengan saya untuk membahas peluang profesional." }
	}
};
// src/lib/components/ContentPage.svelte
function ContentPage($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { section } = $$props;
		let copiedId = null;
		let slideIndexes = {};
		function setProjectSlide(projectId, nextIndex) {
			slideIndexes = {
				...slideIndexes,
				[projectId]: nextIndex
			};
		}
		let ui = derived(() => UI[appState.language]);
		let menuItems = derived(() => MENU_ITEMS.map((item) => ({
			...item,
			label: MENU_TRANSLATIONS[appState.language][item.id].label,
			heading: MENU_TRANSLATIONS[appState.language][item.id].heading,
			subheading: MENU_TRANSLATIONS[appState.language][item.id].subheading
		})));
		let currentMeta = derived(() => menuItems().find((m) => m.id === section) ?? menuItems()[0]);
		let localizedProjects = derived(() => PROJECTS.map((project) => appState.language === "id" ? {
			...project,
			...INDONESIAN_CARD_TRANSLATIONS.projects[project.id]
		} : project));
		let localizedExperience = derived(() => EXPERIENCE.map((item) => appState.language === "id" ? {
			...item,
			...INDONESIAN_CARD_TRANSLATIONS.experience[item.id]
		} : item));
		let localizedCertifications = derived(() => CERTIFICATIONS.map((item) => appState.language === "id" ? {
			...item,
			...INDONESIAN_CARD_TRANSLATIONS.certifications[item.id]
		} : item));
		let localizedContacts = derived(() => CONTACT_ITEMS.map((item) => appState.language === "id" ? {
			...item,
			...INDONESIAN_CARD_TRANSLATIONS.contacts[item.id]
		} : item));
		let selectedProject = derived(() => appState.selectedProjectId ? localizedProjects().find((p) => p.id === appState.selectedProjectId) ?? null : null);
		$$renderer.push(`<div class="fixed inset-0 z-30 flex flex-col overflow-hidden" style="background:rgba(36, 39, 43, 0.88);" data-testid="content-page"${attr("data-section", section)}><header class="shrink-0 border-b-4 px-3 py-3 sm:px-6"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}><div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3"><button type="button" class="min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-3 py-1.5 text-sm font-bold tracking-[0.06em] transition-colors duration-100 sm:text-base"${attr_style(`background:${PALETTE.mid};color:${PALETTE.dark};border-color:${PALETTE.bright};`)}>${escape_html(ui().back)} [ESC]</button> <nav${attr("aria-label", ui().contentTabs)} class="flex flex-wrap items-center gap-1.5 sm:gap-2"><!--[-->`);
		const each_array = ensure_array_like(menuItems());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let tab = each_array[$$index];
			$$renderer.push(`<button type="button" class="min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-2.5 py-1.5 text-xs font-bold tracking-[0.04em] transition-colors duration-100 sm:px-3.5 sm:text-sm"${attr_style(`background:${tab.id === section ? PALETTE.bright : PALETTE.dark};color:${tab.id === section ? PALETTE.dark : PALETTE.bright};border-color:${tab.id === section ? PALETTE.bright : PALETTE.mid};`)}${attr("aria-current", tab.id === section ? "page" : void 0)}>${escape_html(tab.label)}</button>`);
		}
		$$renderer.push(`<!--]--></nav></div></header> <main class="pixel-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8"><div class="mx-auto w-full max-w-6xl"><div class="mb-6 border-b-2 pb-4"${attr_style(`border-color:${PALETTE.mid};`)}><h1 class="m-0 text-3xl font-bold tracking-[0.03em] sm:text-4xl"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(currentMeta().heading)}</h1> <p class="mt-1 mb-0 max-w-2xl text-base leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(currentMeta().subheading)}</p></div> `);
		if (section === "projects") {
			$$renderer.push(`<!--[0--><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
			const each_array_1 = ensure_array_like(localizedProjects());
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let project = each_array_1[$$index_1];
				$$renderer.push(`<article class="project-card flex flex-col border-4 p-4 svelte-1nodsya"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}>`);
				PixelThumbnail($$renderer, {
					slides: project.slides,
					index: slideIndexes[project.id] ?? 0,
					labelPrefix: project.title,
					onIndexChange: (next) => setProjectSlide(project.id, next)
				});
				$$renderer.push(`<!----> <div class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm"${attr_style(`color:${PALETTE.light};`)}><span>${escape_html(project.year)}</span> <span aria-hidden="true">·</span> <span>${escape_html(project.category)}</span> <span aria-hidden="true">·</span> <span>${escape_html(project.context)}</span> <span aria-hidden="true">·</span> <span>${escape_html(project.role)}</span></div> <h2 class="mt-1.5 mb-2 text-2xl font-bold leading-snug"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(project.title)}</h2> <p class="m-0 flex-1 text-base leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(project.description)}</p> <p class="mt-3 mb-4 text-sm tracking-[0.02em]"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(project.stack.join(" · "))}</p> <div class="mt-auto flex flex-wrap items-center gap-3 border-t-2 pt-3"${attr_style(`border-color:${PALETTE.mid};`)}><button type="button" class="project-action-primary min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em] transition-colors duration-100 svelte-1nodsya"${attr_style(`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`)}>${escape_html(ui().caseStudy)}</button> <a${attr("href", project.sourceUrl)} target="_blank" rel="noreferrer" class="project-action-secondary inline-flex min-h-[40px] items-center whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em] no-underline transition-colors duration-100 svelte-1nodsya"${attr_style(`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.mid};`)}>${escape_html(ui().source)}</a></div></article>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else if (section === "experience") {
			$$renderer.push(`<!--[1--><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><article class="flex min-h-64 items-center justify-center border-4 border-dashed p-5"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}><h2 class="m-0 text-2xl font-bold"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(ui().comingSoon)}</h2></article> <!--[-->`);
			const each_array_2 = ensure_array_like(localizedExperience());
			for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
				let exp = each_array_2[$$index_3];
				$$renderer.push(`<article class="flex flex-col border-4 p-5"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}><div class="flex flex-wrap items-center gap-x-2 text-sm"${attr_style(`color:${PALETTE.light};`)}><span>${escape_html(exp.period)}</span> <span aria-hidden="true">·</span> <span>${escape_html(exp.location)}</span></div> <h2 class="mt-1.5 mb-0.5 text-2xl font-bold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(exp.role)}</h2> <p class="m-0 text-base font-semibold"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(exp.company)}</p> <p class="mt-3 mb-3 text-base leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(exp.summary)}</p> <ul class="m-0 flex-1 list-square space-y-1.5 pl-5 text-sm leading-relaxed svelte-1nodsya"${attr_style(`color:${PALETTE.light};`)}><!--[-->`);
				const each_array_3 = ensure_array_like(exp.highlights);
				for (let $$index_2 = 0, $$length = each_array_3.length; $$index_2 < $$length; $$index_2++) {
					let h = each_array_3[$$index_2];
					$$renderer.push(`<li>${escape_html(h)}</li>`);
				}
				$$renderer.push(`<!--]--></ul> <p class="mt-4 mb-0 border-t-2 pt-3 text-sm"${attr_style(`border-color:${PALETTE.mid};color:${PALETTE.mid};`)}>${escape_html(exp.stack.join(" · "))}</p></article>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else if (section === "certifications") {
			$$renderer.push(`<!--[2--><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
			const each_array_4 = ensure_array_like(localizedCertifications());
			for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
				let cert = each_array_4[$$index_4];
				$$renderer.push(`<article class="flex flex-col border-4 p-5"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}><div class="flex flex-wrap items-center gap-x-2 text-sm"${attr_style(`color:${PALETTE.light};`)}><span>${escape_html(cert.year)}</span> <span aria-hidden="true">·</span> <span>${escape_html(cert.issuer)}</span></div> <h2 class="mt-1.5 mb-1 text-2xl font-bold leading-snug"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(cert.title)}</h2> `);
				if (cert.validity) $$renderer.push(`<!--[0--><p class="m-0 text-sm"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(ui().valid)}: ${escape_html(cert.validity)}</p>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <p class="mt-3 mb-4 flex-1 text-base leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(cert.summary)}</p> <p class="m-0 border-t-2 pt-3 text-sm"${attr_style(`border-color:${PALETTE.mid};color:${PALETTE.mid};`)}>${escape_html(cert.skills.join(" · "))}</p></article>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else if (section === "contact") {
			$$renderer.push(`<!--[3--><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
			const each_array_5 = ensure_array_like(localizedContacts());
			for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
				let contact = each_array_5[$$index_5];
				$$renderer.push(`<article class="flex flex-col border-4 p-5"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)}><p class="m-0 text-sm font-bold tracking-[0.06em] uppercase"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(contact.label)}</p> <h2 class="mt-1 mb-2 break-all text-2xl font-bold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(contact.value)}</h2> <p class="m-0 flex-1 text-base leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(contact.note)}</p> <div class="mt-4 flex flex-wrap items-center gap-3 border-t-2 pt-3"${attr_style(`border-color:${PALETTE.mid};`)}><a${attr("href", contact.href)}${attr("target", contact.href.startsWith("http") ? "_blank" : void 0)}${attr("rel", contact.href.startsWith("http") ? "noreferrer" : void 0)} class="inline-flex min-h-[40px] items-center whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em] no-underline"${attr_style(`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`)}>${escape_html(ui().open)}</a> `);
				if (contact.copyable) $$renderer.push(`<!--[0--><button type="button" class="min-h-[40px] cursor-pointer whitespace-nowrap border-2 px-3.5 py-1.5 text-sm font-bold tracking-[0.04em]"${attr_style(`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.mid};`)}>${escape_html(copiedId === contact.id ? ui().copied : ui().copy)}</button>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div></article>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></main></div> `);
		Modal($$renderer, {
			open: selectedProject() !== null,
			title: selectedProject()?.title ?? "",
			kicker: selectedProject() ? `${selectedProject().year} · ${selectedProject().category} · ${selectedProject().context} · ${selectedProject().role}` : "",
			onClose: () => appState.selectedProjectId = null,
			maxWidthClass: "max-w-2xl",
			children: ($$renderer) => {
				if (selectedProject()) {
					$$renderer.push(`<!--[0--><div class="space-y-4">`);
					PixelThumbnail($$renderer, {
						slides: selectedProject().slides,
						index: slideIndexes[selectedProject().id] ?? 0,
						labelPrefix: selectedProject().title,
						onIndexChange: (next) => setProjectSlide(selectedProject().id, next)
					});
					$$renderer.push(`<!----> <div><h3 class="m-0 mb-1 text-lg font-bold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(ui().overview)}</h3> <p class="m-0"${attr_style(`color:${PALETTE.light};`)}>${escape_html(selectedProject().caseStudy.overview)}</p></div> <div><h3 class="m-0 mb-1 text-lg font-bold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(ui().challenge)}</h3> <p class="m-0"${attr_style(`color:${PALETTE.light};`)}>${escape_html(selectedProject().caseStudy.challenge)}</p></div> <div><h3 class="m-0 mb-1 text-lg font-bold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(ui().approach)}</h3> <p class="m-0"${attr_style(`color:${PALETTE.light};`)}>${escape_html(selectedProject().caseStudy.approach)}</p></div> <div><h3 class="m-0 mb-1 text-lg font-bold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(ui().outcome)}</h3> <p class="m-0"${attr_style(`color:${PALETTE.light};`)}>${escape_html(selectedProject().caseStudy.outcome)}</p></div> <div class="flex flex-wrap items-center justify-between gap-3 border-t-2 pt-4"${attr_style(`border-color:${PALETTE.mid};`)}><span class="text-sm"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(selectedProject().stack.join(" · "))}</span> <a${attr("href", selectedProject().sourceUrl)} target="_blank" rel="noreferrer" class="inline-flex min-h-[40px] items-center whitespace-nowrap border-2 px-4 py-1.5 text-sm font-bold no-underline"${attr_style(`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`)}>${escape_html(ui().viewSource)}</a></div></div>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!---->`);
	});
}
// src/lib/bottles.ts
/**
* 6 pixel-art drink bottles & cans resting on the expanded floor strip (y=152..176).
* Strictly bounded inside FLOOR.minX..FLOOR.maxX.
*/
var FLOOR_BOTTLES = [
	{
		id: "bottle-cola",
		kind: "bottle",
		brand: "coca-cola",
		baseX: 54,
		y: 170,
		amplitude: 14,
		joltAmplitude: 9,
		speed: .72,
		phase: .2,
		radius: 3.5,
		width: 14,
		height: 7
	},
	{
		id: "can-pepsi",
		kind: "can-tall",
		brand: "pepsi",
		baseX: 102,
		y: 173,
		amplitude: 13,
		joltAmplitude: 9,
		speed: .96,
		phase: 1.7,
		radius: 2.5,
		width: 10,
		height: 6
	},
	{
		id: "can-redbull",
		kind: "can-tall",
		brand: "redbull",
		baseX: 146,
		y: 168,
		amplitude: 11,
		joltAmplitude: 8,
		speed: .58,
		phase: 3.1,
		radius: 2.4,
		width: 10,
		height: 6
	},
	{
		id: "bottle-dew",
		kind: "bottle",
		brand: "mountain-dew",
		baseX: 192,
		y: 172,
		amplitude: 14,
		joltAmplitude: 10,
		speed: .84,
		phase: 4.2,
		radius: 3.5,
		width: 14,
		height: 7
	},
	{
		id: "can-fanta",
		kind: "can-crushed",
		brand: "fanta",
		baseX: 236,
		y: 169,
		amplitude: 12,
		joltAmplitude: 8,
		speed: 1.02,
		phase: 2.3,
		radius: 2.4,
		width: 9,
		height: 5
	},
	{
		id: "can-sprite",
		kind: "can-tall",
		brand: "sprite",
		baseX: 274,
		y: 171,
		amplitude: 12,
		joltAmplitude: 9,
		speed: 1.12,
		phase: 5.4,
		radius: 2.5,
		width: 10,
		height: 6
	}
];
/**
* Computes pure bottle/can pose for a given elapsed time and tunnel jolt factor.
* Guarantees the sprite stays completely inside the floor strip.
*/
function computeBottlePose(bottle, elapsedSec, joltFactor = 0, reducedMotion = false) {
	if (reducedMotion) return {
		id: bottle.id,
		x: bottle.baseX,
		offsetX: 0,
		angleDeg: 0
	};
	const clampedJolt = Math.max(0, Math.min(1, joltFactor));
	const baseWave = Math.sin(elapsedSec * bottle.speed + bottle.phase);
	const secondaryWobble = Math.sin(elapsedSec * bottle.speed * 2.6 + bottle.phase * 1.3) * .25;
	const joltJitter = clampedJolt > 0 ? Math.sin(elapsedSec * 9.5 + bottle.phase * 3.1) * bottle.joltAmplitude * clampedJolt : 0;
	const rawOffset = baseWave * bottle.amplitude + secondaryWobble * 3 + joltJitter;
	const halfW = bottle.width / 2;
	const minCenter = FLOOR.minX + halfW;
	const maxCenter = FLOOR.maxX - halfW;
	const clampedX = Math.max(minCenter, Math.min(maxCenter, bottle.baseX + rawOffset));
	const actualOffset = clampedX - bottle.baseX;
	const angleDeg = Math.max(-14, Math.min(14, actualOffset / bottle.radius * 2.2));
	return {
		id: bottle.id,
		x: clampedX,
		offsetX: actualOffset,
		angleDeg
	};
}
// src/lib/components/Bottles.svelte
function Bottles($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { scrollSec, joltFactor, reducedMotion } = $$props;
		let poses = derived(() => FLOOR_BOTTLES.map((b) => ({
			bottle: b,
			pose: computeBottlePose(b, scrollSec, joltFactor, reducedMotion)
		})));
		$$renderer.push(`<div class="pointer-events-none absolute inset-0" aria-hidden="true"><!--[-->`);
		const each_array = ensure_array_like(poses());
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let { bottle, pose } = each_array[$$index];
			$$renderer.push(`<div class="absolute will-change-transform"${attr_style(`left:${((bottle.baseX - bottle.width / 2) / 320 * 100).toFixed(4)}%;top:${((bottle.y - bottle.height) / 176 * 100).toFixed(4)}%;width:${(bottle.width / 320 * 100).toFixed(4)}%;height:${(bottle.height / 176 * 100).toFixed(4)}%;transform-origin:50% 60%;transform:translate3d(${(pose.offsetX / bottle.width * 100).toFixed(2)}%, 0, 0);`)}><div class="absolute right-[4%] bottom-[-8%] left-[4%] h-[22%]"${attr_style(`background:${PALETTE.dark};opacity:0.35;`)}></div> <div class="relative h-full w-full will-change-transform"${attr_style(`transform:rotate(${pose.angleDeg.toFixed(1)}deg);`)}>`);
			if (bottle.brand === "coca-cola") $$renderer.push(`<!--[0--><svg viewBox="0 0 14 7" class="pixelated h-full w-full" shape-rendering="crispEdges"><rect x="0" y="2" width="1" height="3"${attr("fill", PALETTE.dark)}></rect><rect x="1" y="1" width="9" height="5"${attr("fill", PALETTE.dark)}></rect><rect x="10" y="2" width="3" height="3"${attr("fill", PALETTE.dark)}></rect><rect x="2" y="2" width="7" height="3" fill="#4A1C16"></rect><rect x="2" y="2" width="7" height="1" fill="#7C3428"></rect><rect x="10" y="3" width="2" height="1" fill="#63261D"></rect><rect x="4" y="2" width="4" height="3" fill="#D62828"></rect><rect x="4" y="3" width="4" height="1" fill="#FFFFFF"></rect><rect x="5" y="2" width="2" height="1" fill="#EF4444"></rect><rect x="12" y="2" width="1" height="3" fill="#D62828"></rect><rect x="12" y="2" width="1" height="1" fill="#FCA5A5"></rect><rect x="2" y="2" width="1" height="1" fill="#FFFFFF"></rect></svg>`);
			else if (bottle.brand === "mountain-dew") $$renderer.push(`<!--[1--><svg viewBox="0 0 14 7" class="pixelated h-full w-full" shape-rendering="crispEdges"><rect x="0" y="2" width="1" height="3"${attr("fill", PALETTE.dark)}></rect><rect x="1" y="1" width="9" height="5"${attr("fill", PALETTE.dark)}></rect><rect x="10" y="2" width="3" height="3"${attr("fill", PALETTE.dark)}></rect><rect x="2" y="2" width="7" height="3" fill="#3F7D20"></rect><rect x="2" y="2" width="7" height="1" fill="#80B918"></rect><rect x="10" y="3" width="2" height="1" fill="#55A630"></rect><rect x="4" y="2" width="4" height="3" fill="#9EF01A"></rect><rect x="5" y="3" width="2" height="1" fill="#D62828"></rect><rect x="4" y="4" width="4" height="1" fill="#1F510D"></rect><rect x="12" y="2" width="1" height="3" fill="#55A630"></rect><rect x="12" y="2" width="1" height="1" fill="#CCFF33"></rect><rect x="2" y="2" width="1" height="1" fill="#ECFFB8"></rect></svg>`);
			else if (bottle.brand === "pepsi") $$renderer.push(`<!--[2--><svg viewBox="0 0 10 6" class="pixelated h-full w-full" shape-rendering="crispEdges"><rect x="1" y="0" width="8" height="6"${attr("fill", PALETTE.dark)}></rect><rect x="0" y="1" width="1" height="4"${attr("fill", PALETTE.dark)}></rect><rect x="9" y="1" width="1" height="4"${attr("fill", PALETTE.dark)}></rect><rect x="2" y="1" width="6" height="4" fill="#0052A5"></rect><rect x="2" y="1" width="6" height="1" fill="#2563EB"></rect><rect x="2" y="4" width="6" height="1" fill="#003066"></rect><rect x="4" y="1" width="2" height="1" fill="#E31837"></rect><rect x="4" y="2" width="2" height="1" fill="#FFFFFF"></rect><rect x="4" y="3" width="2" height="1" fill="#003066"></rect><rect x="1" y="1" width="1" height="4" fill="#D1D5DB"></rect><rect x="8" y="1" width="1" height="4" fill="#9CA3AF"></rect><rect x="0" y="2" width="1" height="2" fill="#E5E7EB"></rect></svg>`);
			else if (bottle.brand === "redbull") $$renderer.push(`<!--[3--><svg viewBox="0 0 10 6" class="pixelated h-full w-full" shape-rendering="crispEdges"><rect x="1" y="0" width="8" height="6"${attr("fill", PALETTE.dark)}></rect><rect x="0" y="1" width="1" height="4"${attr("fill", PALETTE.dark)}></rect><rect x="9" y="1" width="1" height="4"${attr("fill", PALETTE.dark)}></rect><rect x="2" y="1" width="3" height="2" fill="#1D4ED8"></rect><rect x="5" y="1" width="3" height="2" fill="#E5E7EB"></rect><rect x="2" y="3" width="3" height="2" fill="#CBD5E1"></rect><rect x="5" y="3" width="3" height="2" fill="#1E3A8A"></rect><rect x="4" y="2" width="2" height="1" fill="#DC2626"></rect><rect x="4" y="3" width="1" height="1" fill="#F59E0B"></rect><rect x="1" y="1" width="1" height="4" fill="#F3F4F6"></rect><rect x="8" y="1" width="1" height="4" fill="#94A3B8"></rect><rect x="0" y="2" width="1" height="2" fill="#FFFFFF"></rect></svg>`);
			else if (bottle.brand === "fanta") $$renderer.push(`<!--[4--><svg viewBox="0 0 9 5" class="pixelated h-full w-full" shape-rendering="crispEdges"><rect x="1" y="0" width="7" height="5"${attr("fill", PALETTE.dark)}></rect><rect x="0" y="1" width="1" height="3"${attr("fill", PALETTE.dark)}></rect><rect x="8" y="1" width="1" height="3"${attr("fill", PALETTE.dark)}></rect><rect x="1" y="1" width="7" height="3" fill="#F97316"></rect><rect x="2" y="1" width="5" height="1" fill="#FDBA74"></rect><rect x="1" y="3" width="7" height="1" fill="#C2410C"></rect><rect x="3" y="2" width="2" height="1" fill="#0284C7"></rect><rect x="5" y="2" width="1" height="1" fill="#FFFFFF"></rect><rect x="6" y="1" width="1" height="2" fill="#9A3412"></rect><rect x="0" y="1" width="1" height="2" fill="#E5E7EB"></rect></svg>`);
			else $$renderer.push(`<!--[-1--><svg viewBox="0 0 10 6" class="pixelated h-full w-full" shape-rendering="crispEdges"><rect x="1" y="0" width="8" height="6"${attr("fill", PALETTE.dark)}></rect><rect x="0" y="1" width="1" height="4"${attr("fill", PALETTE.dark)}></rect><rect x="9" y="1" width="1" height="4"${attr("fill", PALETTE.dark)}></rect><rect x="2" y="1" width="6" height="4" fill="#16A34A"></rect><rect x="2" y="1" width="6" height="1" fill="#4ADE80"></rect><rect x="2" y="4" width="6" height="1" fill="#14532D"></rect><rect x="4" y="2" width="3" height="1" fill="#FFFFFF"></rect><rect x="5" y="3" width="2" height="1" fill="#FACC15"></rect><rect x="1" y="1" width="1" height="4" fill="#D1D5DB"></rect><rect x="8" y="1" width="1" height="4" fill="#9CA3AF"></rect><rect x="0" y="2" width="1" height="2" fill="#E5E7EB"></rect></svg>`);
			$$renderer.push(`<!--]--></div></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/lib/components/CarriageCanvas.svelte
function CarriageCanvas($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { scrollSec, cabinWarmGlow, joltFactor, reducedMotion } = $$props;
		$$renderer.push(`<canvas${attr("width", 320)}${attr("height", 176)} class="pixelated pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"></canvas>`);
	});
}
// src/lib/components/Character.svelte
function Character($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { mode, scrollSec, joltFactor, reducedMotion, tunnel } = $$props;
		$$renderer.push(`<canvas${attr("width", 320)}${attr("height", 176)} class="pixelated pointer-events-none absolute inset-0 h-full w-full"${attr("data-testid", mode === "body" ? "character-body" : "phone-face-glow")} aria-hidden="true"></canvas>`);
	});
}
// src/lib/components/Parallax.svelte
function Parallax($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { scrollSec } = $$props;
		$$renderer.push(`<canvas${attr("width", 320)}${attr("height", 176)} class="pixelated pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"></canvas>`);
	});
}
// src/lib/components/Poster.svelte
function Poster($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let ui = derived(() => UI[appState.language]);
		function focusPoster(id) {}
		$$renderer.push(`<div class="pointer-events-none absolute inset-0"><button type="button" class="poster-btn pointer-events-auto absolute flex cursor-pointer items-center justify-center border-2 px-1 text-center font-bold tracking-[0.05em] transition-colors duration-100 select-none svelte-z5yxtz"${attr_style(`${rectToPercentStyle(POSTERS.about)}background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.dark};`)}${attr("aria-label", appState.language === "id" ? "Buka Tentang Saya" : "Open About Me")} aria-haspopup="dialog"><span class="poster-text whitespace-nowrap svelte-z5yxtz">${escape_html(ui().about)}</span></button> <button type="button" class="poster-btn pointer-events-auto absolute flex cursor-pointer items-center justify-center border-2 px-1 text-center font-bold tracking-[0.12em] transition-colors duration-100 select-none svelte-z5yxtz"${attr_style(`${rectToPercentStyle(POSTERS.cv)}background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.dark};`)} aria-label="Open CV preview" aria-haspopup="dialog"><span class="poster-text whitespace-nowrap svelte-z5yxtz">CV</span></button></div>`);
		bind_props($$props, { focusPoster });
	});
}
// src/lib/components/SeatMenu.svelte
function SeatMenu($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let focusedIndex = null;
		let ui = derived(() => UI[appState.language]);
		let menuItems = derived(() => MENU_ITEMS.map((item) => ({
			...item,
			label: MENU_TRANSLATIONS[appState.language][item.id].label
		})));
		$$renderer.push(`<nav${attr("aria-label", ui().sections)} class="pointer-events-none absolute inset-0"><!--[-->`);
		const each_array = ensure_array_like(menuItems());
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let item = each_array[i];
			$$renderer.push(`<button type="button" class="seat-btn pointer-events-auto group absolute flex min-h-[44px] cursor-pointer flex-col items-center justify-center px-1 text-center transition-colors duration-100 select-none svelte-12gajv2"${attr_style(`${rectToPercentStyle(SEAT_RECTS[i])}background:${appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i ? PALETTE.dark : "transparent"};color:${appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i ? PALETTE.bright : PALETTE.dark};border:2px solid ${appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i ? PALETTE.dark : "transparent"};`)}${attr("aria-current", appState.activeSection === item.id ? "page" : void 0)}${attr("aria-label", item.label)}><span class="seat-label flex max-w-full items-center justify-center gap-1.5 whitespace-nowrap font-bold tracking-[0.04em] svelte-12gajv2">`);
			if (appState.activeSection === item.id || appState.hoveredSection === item.id || focusedIndex === i) $$renderer.push(`<!--[0--><svg viewBox="0 0 5 7" class="pixelated shrink-0" style="width:0.5em;height:0.68em;" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="1" height="7"${attr("fill", PALETTE.bright)}></rect><rect x="1" y="1" width="1" height="5"${attr("fill", PALETTE.bright)}></rect><rect x="2" y="2" width="1" height="3"${attr("fill", PALETTE.bright)}></rect><rect x="3" y="3" width="1" height="1"${attr("fill", PALETTE.bright)}></rect></svg>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <span${attr_class(clsx(appState.activeSection === item.id ? "seat-underline" : ""), "svelte-12gajv2")}>${escape_html(item.label)}</span></span></button>`);
		}
		$$renderer.push(`<!--]--></nav>`);
	});
}
OPENINGS.leftWindow.y + OPENINGS.leftWindow.h, BENCH.seatPanY - 1, BENCH.seatPanY, BENCH.ventY - 1, FLOOR.y;
OPENINGS.rightWindow.x - OPENINGS.leftWindow.x;
var WINDOW_GLASS_W = OPENINGS.leftWindow.w;
Math.round((WINDOW_GLASS_W - 44) / 2);
// src/lib/components/SunlightLayer.svelte
function SunlightLayer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { scrollSec, tunnel, joltFactor = 0, reducedMotion } = $$props;
		$$renderer.push(`<canvas${attr("width", 320)}${attr("height", 176)} class="pixelated pointer-events-none absolute inset-0 h-full w-full" data-testid="sunlight-layer" aria-hidden="true"></canvas>`);
	});
}
// src/lib/components/Tunnel.svelte
function Tunnel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { scrollSec, tunnel } = $$props;
		$$renderer.push(`<canvas${attr("width", 320)}${attr("height", 176)} class="pixelated pointer-events-none absolute inset-0 h-full w-full" data-testid="tunnel-layer" aria-hidden="true"></canvas>`);
	});
}
// src/lib/components/WindowOverlay.svelte
function WindowOverlay($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let hoveredItem = derived(() => appState.hoveredSection ? MENU_ITEMS.find((m) => m.id === appState.hoveredSection) ?? null : null);
		$$renderer.push(`<div class="pointer-events-none absolute flex items-center justify-center overflow-hidden p-2"${attr_style(rectToPercentStyle(OPENINGS.leftWindow))} aria-live="polite">`);
		if (hoveredItem()) {
			$$renderer.push(`<!--[0--><div class="window-preview flex w-full max-w-[94%] flex-col gap-1 border-2 px-2.5 py-2 svelte-mru1fs"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};color:${PALETTE.bright};`)} data-testid="window-hover-preview"><div class="window-preview-title border-b pb-0.5 font-bold tracking-[0.06em] svelte-mru1fs"${attr_style(`border-color:${PALETTE.mid};`)}>${escape_html(hoveredItem().label)}</div> <ul class="m-0 flex list-none flex-col gap-0.5 p-0"><!--[-->`);
			const each_array = ensure_array_like(hoveredItem().shortSummary);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let line = each_array[$$index];
				$$renderer.push(`<li class="window-preview-line truncate svelte-mru1fs">${escape_html(line)}</li>`);
			}
			$$renderer.push(`<!--]--></ul></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="pointer-events-none absolute flex items-center justify-center overflow-hidden p-2"${attr_style(rectToPercentStyle(OPENINGS.rightWindow))} data-testid="window-identity"><div class="flex flex-col items-center justify-center text-center select-none"${attr_style(`color:${PALETTE.bright};opacity:0.6;`)}><span class="window-name font-bold tracking-[0.04em] svelte-mru1fs">${escape_html(IDENTITY.name)}</span> <span class="window-sub tracking-[0.08em] svelte-mru1fs">${escape_html(IDENTITY.subtitle)}</span></div></div>`);
	});
}
// src/lib/components/Scene.svelte
function Scene($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let viewportW = typeof window !== "undefined" ? window.innerWidth : 1440;
		let viewportH = typeof window !== "undefined" ? window.innerHeight : 900;
		let scrollSec = 0;
		function restorePosterFocus(id) {}
		/**
		* Viewport sizing math:
		* - Landscape (ratio >= 1.18): true "cover" fill of 320x176, centered so doors crop at edges
		*   while windows, bench, 4 menu cushions, posters, and floor bottles stay fully visible.
		* - Portrait mobile (ratio < 1.18): fit core interior (x=42..278 => 236px wide) cleanly across
		*   100vw while seamlessly extending the pixel carriage ceiling above and floor below so there
		*   is ZERO letterboxing and ZERO clipped seat buttons or windows!
		*/
		let frameStyle = derived(() => {
			const ratio = viewportW / Math.max(1, viewportH);
			const sceneRatio = 320 / 176;
			if (ratio >= 1.18) {
				let w;
				let h;
				if (ratio > sceneRatio) {
					w = viewportW;
					h = viewportW / sceneRatio;
				} else {
					h = viewportH;
					w = viewportH * sceneRatio;
				}
				const offsetY = (viewportH - h) / 2;
				const offsetX = (viewportW - w) / 2;
				return `width:${Math.round(w)}px;height:${Math.round(h)}px;left:${Math.round(offsetX)}px;top:${Math.round(offsetY)}px;`;
			} else {
				const scale = viewportW / 252;
				const w = 320 * scale;
				const h = 176 * scale;
				const offsetX = (viewportW - w) / 2;
				const offsetY = Math.round((viewportH - h) * .52);
				return `width:${Math.round(w)}px;height:${Math.round(h)}px;left:${Math.round(offsetX)}px;top:${offsetY}px;`;
			}
		});
		let isPortrait = derived(() => viewportW / Math.max(1, viewportH) < 1.18);
		$$renderer.push(`<section class="relative h-[100dvh] w-screen overflow-hidden"${attr_style(`background:${PALETTE.light};`)} data-testid="train-scene"${attr("data-tunnel-phase", appState.tunnel.phase)} aria-label="Interactive subway carriage portfolio">`);
		if (isPortrait()) $$renderer.push(`<!--[0--><div class="pointer-events-none absolute inset-x-0 top-0 h-1/2"${attr_style(`background:linear-gradient(to bottom, ${PALETTE.mid} 0%, ${PALETTE.mid} 24%, ${PALETTE.light} 24%, ${PALETTE.light} 100%);`)} aria-hidden="true"></div> <div class="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"${attr_style(`background:linear-gradient(to bottom, ${PALETTE.light} 0%, ${PALETTE.light} 68%, ${PALETTE.mid} 68%, ${PALETTE.mid} 72%, ${PALETTE.light} 72%, ${PALETTE.light} 100%);`)} aria-hidden="true"></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div${attr_class(clsx([
			"relative h-full w-full will-change-transform",
			!appState.isPaused && !appState.tunnel.isJolting && "carriage-vibrate",
			!appState.isPaused && appState.tunnel.isJolting && "carriage-vibrate-jolt",
			appState.isPaused && "paused-motion"
		]))}><div class="absolute overflow-hidden"${attr_style(frameStyle())} data-testid="carriage-stage"><div class="absolute inset-0 z-[1]">`);
		Parallax($$renderer, { scrollSec });
		$$renderer.push(`<!----></div> <div class="absolute inset-0 z-[2]">`);
		Tunnel($$renderer, {
			scrollSec,
			tunnel: appState.tunnel
		});
		$$renderer.push(`<!----></div> <div class="absolute inset-0 z-[3]">`);
		CarriageCanvas($$renderer, {
			scrollSec,
			cabinWarmGlow: appState.tunnel.cabinWarmGlow,
			joltFactor: appState.tunnel.joltFactor,
			reducedMotion: appState.reducedMotion
		});
		$$renderer.push(`<!----></div> <div class="pointer-events-none absolute inset-0 z-[4]">`);
		Character($$renderer, {
			mode: "body",
			scrollSec,
			joltFactor: appState.tunnel.joltFactor,
			reducedMotion: appState.reducedMotion,
			tunnel: appState.tunnel
		});
		$$renderer.push(`<!----></div> <div class="absolute inset-0 z-[4]">`);
		Bottles($$renderer, {
			scrollSec,
			joltFactor: appState.tunnel.joltFactor,
			reducedMotion: appState.reducedMotion
		});
		$$renderer.push(`<!----></div> <div class="pointer-events-none absolute inset-0 z-[5]">`);
		SunlightLayer($$renderer, {
			scrollSec,
			tunnel: appState.tunnel,
			joltFactor: appState.tunnel.joltFactor,
			reducedMotion: appState.reducedMotion
		});
		$$renderer.push(`<!----></div> `);
		if (appState.tunnel.caveDarkEndX > appState.tunnel.caveDarkStartX) $$renderer.push(`<!--[0--><div class="pointer-events-none absolute inset-y-0 z-[6]"${attr_style(`left:${(appState.tunnel.caveDarkStartX / 320 * 100).toFixed(4)}%;width:${((appState.tunnel.caveDarkEndX - appState.tunnel.caveDarkStartX) / 320 * 100).toFixed(4)}%;background:${PALETTE.dark};opacity:var(--tunnel-ambient-opacity, 0.45);`)} data-testid="tunnel-ambient-sweep" aria-hidden="true"></div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (appState.tunnel.cabinWarmGlow > .01) {
			$$renderer.push(`<!--[0--><div class="pointer-events-none absolute inset-0 z-[7]"${attr_style(`opacity:calc(var(--tunnel-lamp-opacity, 0.18) * ${appState.tunnel.cabinWarmGlow.toFixed(3)});`)} data-testid="cabin-lamp-glow" aria-hidden="true"><!--[-->`);
			const each_array = ensure_array_like(CABIN_LAMPS);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let lamp = each_array[$$index];
				$$renderer.push(`<div class="absolute"${attr_style(`left:${((lamp.x - 6) / 320 * 100).toFixed(4)}%;top:${(2 / 176 * 100).toFixed(4)}%;width:${((lamp.w + 12) / 320 * 100).toFixed(4)}%;height:${(9 / 176 * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);`)}></div>`);
			}
			$$renderer.push(`<!--]--> <div class="absolute inset-x-0"${attr_style(`top:${(10 / 176 * 100).toFixed(4)}%;height:${(29 / 176 * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);opacity:0.45;`)}></div> <div class="absolute"${attr_style(`left:${17.5.toFixed(4)}%;top:${(104 / 176 * 100).toFixed(4)}%;width:${65 .toFixed(4)}%;height:${(37 / 176 * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);opacity:0.32;`)}></div> <div class="absolute inset-x-0"${attr_style(`top:${(152 / 176 * 100).toFixed(4)}%;height:${(24 / 176 * 100).toFixed(4)}%;background:var(--tunnel-lamp-color, #ffe9a8);opacity:0.42;`)}></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="pointer-events-none absolute inset-0 z-[8]">`);
		Character($$renderer, {
			mode: "glow",
			scrollSec,
			joltFactor: appState.tunnel.joltFactor,
			reducedMotion: appState.reducedMotion,
			tunnel: appState.tunnel
		});
		$$renderer.push(`<!----></div> <div class="absolute inset-0 z-[10]">`);
		WindowOverlay($$renderer, {});
		$$renderer.push(`<!----> `);
		Poster($$renderer, {});
		$$renderer.push(`<!----> `);
		SeatMenu($$renderer, {});
		$$renderer.push(`<!----></div></div></div></section>`);
		bind_props($$props, { restorePosterFocus });
	});
}
// src/lib/components/LanguageSwitch.svelte
function LanguageSwitch($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let ui = derived(() => UI[appState.language]);
		$$renderer.push(`<div class="language-switch fixed z-50 flex border-2 svelte-oq8zre"${attr_style(`background:${PALETTE.dark};border-color:${PALETTE.mid};`)} role="group"${attr("aria-label", ui().switchLanguage)}><button type="button" class="language-option cursor-pointer border-0 px-2 py-1.5 text-xs font-bold svelte-oq8zre"${attr_style(`background:${appState.language === "en" ? PALETTE.bright : "transparent"};color:${appState.language === "en" ? PALETTE.dark : PALETTE.bright};`)}${attr("aria-pressed", appState.language === "en")}>EN</button> <button type="button" class="language-option cursor-pointer border-0 px-2 py-1.5 text-xs font-bold svelte-oq8zre"${attr_style(`background:${appState.language === "id" ? PALETTE.bright : "transparent"};color:${appState.language === "id" ? PALETTE.dark : PALETTE.bright};`)}${attr("aria-pressed", appState.language === "id")}>ID</button></div>`);
	});
}
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const CV_FILES = {
			en: {
				filename: "CV_Faiq Ramzy Nabighah (English).pdf",
				pdfUrl: "CV_Faiq Ramzy Nabighah (English).pdf"
			},
			id: {
				filename: "CV_Faiq Ramzy Nabighah (Indonesia).pdf",
				pdfUrl: "CV_Faiq Ramzy Nabighah (Indonesia).pdf"
			}
		};
		let ui = derived(() => UI[appState.language]);
		let posterText = derived(() => POSTER_TRANSLATIONS[appState.language]);
		let aboutText = derived(() => ABOUT_TRANSLATIONS[appState.language]);
		let cvText = derived(() => CV_TRANSLATIONS[appState.language]);
		let cvFile = derived(() => CV_FILES[appState.language]);
		function closePosterModal() {
			appState.lastPosterTrigger;
			appState.closePoster();
			queueMicrotask(() => {});
		}
		$$renderer.push(`<main><h1 class="sr-only">Faiq Ramzy Nabighah - Full-Stack Developer Portfolio</h1> <p class="sr-only">Faiq Ramzy Nabighah is a full-stack developer from Malang, Indonesia, specializing in Laravel,
		web application development, information systems, requirements analysis, database design,
		testing, deployment, and implementation.</p></main> `);
		Scene($$renderer, {});
		$$renderer.push(`<!----> `);
		LanguageSwitch($$renderer, {});
		$$renderer.push(`<!----> `);
		if (appState.activeSection) {
			$$renderer.push("<!--[0-->");
			ContentPage($$renderer, { section: appState.activeSection });
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		Modal($$renderer, {
			open: appState.activeModal === "about",
			title: posterText().aboutTitle,
			kicker: posterText().aboutKicker,
			onClose: closePosterModal,
			children: ($$renderer) => {
				$$renderer.push(`<div><div class="flow-root">`);
				AboutPhotoSlot($$renderer, {
					src: asset(ABOUT_POSTER.photoUrl),
					alt: aboutText().photoAlt
				});
				$$renderer.push(`<!----> <!--[-->`);
				const each_array = ensure_array_like(aboutText().paragraphs);
				for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
					let p = each_array[idx];
					$$renderer.push(`<p${attr_class(clsx(idx < aboutText().paragraphs.length - 1 ? "m-0 mb-3 leading-relaxed" : "m-0 leading-relaxed"))}${attr_style(`color:${PALETTE.light};`)}>${escape_html(p)}</p>`);
				}
				$$renderer.push(`<!--]--></div> <dl class="clear-both mt-5 grid grid-cols-1 gap-3 border-t-2 pt-4 sm:grid-cols-2"${attr_style(`border-color:${PALETTE.mid};`)}><!--[-->`);
				const each_array_1 = ensure_array_like(aboutText().facts);
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let fact = each_array_1[$$index_1];
					$$renderer.push(`<div><dt class="text-xs font-bold tracking-[0.06em] uppercase"${attr_style(`color:${PALETTE.mid};`)}>${escape_html(fact[0])}</dt> <dd class="m-0 mt-0.5 text-base font-semibold"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(fact[1])}</dd></div>`);
				}
				$$renderer.push(`<!--]--></dl></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Modal($$renderer, {
			open: appState.activeModal === "cv",
			title: posterText().cvTitle,
			kicker: `${posterText().cvKicker} · ${posterText().cvUpdated}`,
			onClose: closePosterModal,
			children: ($$renderer) => {
				$$renderer.push(`<div class="space-y-4"><p class="m-0 leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(cvText().summary)}</p> <div class="space-y-3"><!--[-->`);
				const each_array_2 = ensure_array_like(cvText().sections);
				for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
					let sec = each_array_2[$$index_3];
					$$renderer.push(`<div class="border-2 p-3"${attr_style(`border-color:${PALETTE.mid};`)}><h3 class="m-0 mb-1.5 text-base font-bold tracking-[0.04em]"${attr_style(`color:${PALETTE.bright};`)}>${escape_html(sec[0])}</h3> <!--[-->`);
					const each_array_3 = ensure_array_like(sec.slice(1));
					for (let $$index_2 = 0, $$length = each_array_3.length; $$index_2 < $$length; $$index_2++) {
						let line = each_array_3[$$index_2];
						$$renderer.push(`<p class="m-0 text-sm leading-relaxed"${attr_style(`color:${PALETTE.light};`)}>${escape_html(line)}</p>`);
					}
					$$renderer.push(`<!--]--></div>`);
				}
				$$renderer.push(`<!--]--></div> <div class="flex flex-wrap items-center justify-end gap-3 border-t-2 pt-4"${attr_style(`border-color:${PALETTE.mid};`)}><a${attr("href", asset(cvFile().pdfUrl))}${attr("download", cvFile().filename)} class="inline-flex min-h-[44px] items-center whitespace-nowrap border-2 px-5 py-2 text-base font-bold tracking-[0.04em] no-underline transition-colors duration-100"${attr_style(`background:${PALETTE.bright};color:${PALETTE.dark};border-color:${PALETTE.bright};`)}>${escape_html(ui().downloadCv)}</a></div></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map