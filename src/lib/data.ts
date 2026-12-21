import type {
	CertificationItem,
	ContactItem,
	ExperienceItem,
	MenuItem,
	ProjectItem
} from './types';

/**
 * Placeholder portfolio content.
 * Replace entries with your own projects, roles, certifications, and links.
 */

export const IDENTITY = {
	name: 'FaiqRN',
	subtitle: 'software dev'
} as const;

export const MENU_ITEMS: MenuItem[] = [
	{
		id: 'projects',
		label: 'PROJECTS',
		shortSummary: [
			'[01] Project Alpha — Web App',
			'[02] Project Beta — CLI Tool',
			'[03] Project Gamma — API Service',
			'[04] Project Delta — UI System'
		],
		heading: 'Selected Projects',
		subheading: 'Placeholder case studies across web, systems, and developer tooling.'
	},
	{
		id: 'experience',
		label: 'EXPERIENCE',
		shortSummary: [
			'2025 — Web Developer Intern · PT Multi Spunindo Jaya Tbk',
			'2025–2026 — Freelance Web Developer · Zafa Kering Kentang',
			'2022 — Data Entry · PT Pos Indonesia'
		],
		heading: 'Experience',
		subheading: 'Information systems development, freelance work, and data entry experience.'
	},
	{
		id: 'certifications',
		label: 'CERTIFICATIONS',
		shortSummary: [
			'2026 — Database-Driven Mobile App Development',
			'2026 — TOEIC Listening & Reading: 515/990',
			'2024 — Learn Fullstack Engineer'
		],
		heading: 'Certifications',
		subheading: 'Professional certification, English proficiency, and full-stack training.'
	},
	{
		id: 'contact',
		label: 'CONTACT',
		shortSummary: [
			'Email: faiqramzynabighah3014@gmail.com',
			'Phone: 0812-3266-006',
			'GitHub: github.com/FaiqRN',
			'LinkedIn: linkedin.com/in/faiqramzynabighah'
		],
		heading: 'Contact',
		subheading: 'Based in Malang, East Java, Indonesia. Open to opportunities in information technology, especially system development, testing, and implementation.'
	}
];

export const PROJECT_FILTERS = ['All', 'Web', 'Systems', 'Tools', 'Experiments'] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: ProjectItem[] = [
	{
		id: 'project-alpha',
		category: 'Web',
		year: '2025',
		role: 'Lead Developer',
		title: 'Project Alpha (Placeholder)',
		description:
			'Placeholder summary for a responsive web application focused on fast client-side state updates and clean typography.',
		stack: ['SvelteKit', 'TypeScript', 'CSS'],
		sourceUrl: 'https://github.com/example/project-alpha',
		thumbVariant: 'rail',
		slides: [
			{ variant: 'rail', caption: 'Main carriage interface' },
			{ variant: 'grid', caption: 'Responsive layout grid' },
			{ variant: 'wave', caption: 'State update timeline' }
		],
		caseStudy: {
			overview:
				'Placeholder overview describing the product goals, target users, and overall technical scope of Project Alpha.',
			challenge:
				'Placeholder challenge note outlining performance targets, layout constraints, or legacy migration requirements.',
			approach:
				'Placeholder approach detailing modular component boundaries, static pre-rendering, and strict type checking.',
			outcome:
				'Placeholder outcome slot for measurable results once real production metrics are ready to publish.'
		}
	},
	{
		id: 'project-beta',
		category: 'Tools',
		year: '2025',
		role: 'Creator',
		title: 'Project Beta (Placeholder)',
		description:
			'Placeholder description for a lightweight command-line utility built to automate repeatable local workflows.',
		stack: ['TypeScript', 'Node.js', 'CLI'],
		sourceUrl: 'https://github.com/example/project-beta',
		thumbVariant: 'terminal',
		slides: [
			{ variant: 'terminal', caption: 'CLI runner output' },
			{ variant: 'blocks', caption: 'Task pipeline modules' },
			{ variant: 'graph', caption: 'Build timing report' }
		],
		caseStudy: {
			overview:
				'Placeholder overview describing the command-line tool interface and developer experience goals.',
			challenge:
				'Placeholder challenge note covering zero-config execution and predictable error output across platforms.',
			approach:
				'Placeholder approach highlighting pure helper modules, unit test coverage, and minimal dependency footprint.',
			outcome:
				'Placeholder outcome summary for adoption or build-time improvements.'
		}
	},
	{
		id: 'project-gamma',
		category: 'Systems',
		year: '2024',
		role: 'Backend Engineer',
		title: 'Project Gamma (Placeholder)',
		description:
			'Placeholder summary for a backend service handling structured payloads, caching layers, and scheduled jobs.',
		stack: ['Go', 'PostgreSQL', 'Docker'],
		sourceUrl: 'https://github.com/example/project-gamma',
		thumbVariant: 'graph',
		slides: [
			{ variant: 'graph', caption: 'Throughput metrics' },
			{ variant: 'blocks', caption: 'Service architecture' },
			{ variant: 'terminal', caption: 'Job queue logs' }
		],
		caseStudy: {
			overview:
				'Placeholder overview detailing service boundaries, request lifecycle, and operational requirements.',
			challenge:
				'Placeholder challenge describing query latency under burst loads and safe schema evolution.',
			approach:
				'Placeholder approach summarizing indexing strategy, graceful shutdowns, and automated integration checks.',
			outcome:
				'Placeholder outcome slot for reliability and latency measurements.'
		}
	},
	{
		id: 'project-delta',
		category: 'Experiments',
		year: '2024',
		role: 'Developer & Designer',
		title: 'Project Delta (Placeholder)',
		description:
			'Placeholder description for an interactive canvas experiment exploring crisp low-resolution rendering and parallax.',
		stack: ['Canvas 2D', 'Svelte 5', 'SVG'],
		sourceUrl: 'https://github.com/example/project-delta',
		thumbVariant: 'grid',
		slides: [
			{ variant: 'grid', caption: 'Pixel layer study' },
			{ variant: 'wave', caption: 'Frame pacing curve' },
			{ variant: 'rail', caption: 'Viewport parallax preview' }
		],
		caseStudy: {
			overview:
				'Placeholder overview explaining the visual study and motion constraints of Project Delta.',
			challenge:
				'Placeholder challenge covering crisp integer pixel scaling and steady frame pacing on modest laptops.',
			approach:
				'Placeholder approach covering transform-only animations, visibility pausing, and reduced-motion fallbacks.',
			outcome:
				'Placeholder outcome slot for design takeaways and reusable patterns.'
		}
	}
];

export const EXPERIENCE: ExperienceItem[] = [
	{
		id: 'exp-msj',
		period: 'Jul 2025 – Dec 2025',
		company: 'PT Multi Spunindo Jaya Tbk',
		location: 'Sidoarjo, East Java',
		role: 'Web Developer Intern',
		summary:
			'Co-developed MSJ Kopkar, an employee cooperative information system built with Laravel 12 and MSJ Framework. The system went into production by the end of the six-month internship.',
		highlights: [
			'Contributed to requirements analysis, ERD design, documentation, implementation, and testing as part of a two-person team.',
			'Built multi-level loan approval, automatic installment and interest calculations, payroll deductions, manual loan settlement, and SHU reports.',
			'Implemented role-based access control for five roles with feature-based dynamic menus.',
			'Digitized processes previously handled with Excel and physical documents for five core cooperative administrators and its members.',
			'Wrote Laravel unit and feature tests plus Web and API automation tests with Katalon Studio; collaborated using Git and GitLab.'
		],
		stack: ['Laravel 12', 'MSJ Framework', 'MySQL', 'Katalon Studio', 'GitLab']
	},
	{
		id: 'exp-zafa',
		period: 'May 2025 – Jun 2025 · Mar 2026 – Jun 2026',
		company: 'UMKM Zafa Kering Kentang',
		location: 'Malang, East Java',
		role: 'Web Developer (Freelance)',
		summary:
			'Co-developed ZafaSys, a web information system for distributing products to 24 partner stores. The system has been in use since July 2025 by five users: the owner, an admin, and three employees.',
		highlights: [
			'Built point-of-sale and partner-store distribution features as part of a two-person team.',
			'Implemented inventory optimization using EOQ, safety stock, and reorder point recommendations.',
			'Built partner-store performance recommendations using Content-Based Filtering, Item-Based Collaborative Filtering, and a Hybrid Recommendation System.',
			'Integrated the Wablas WhatsApp API for customer follow-ups and promotions.',
			'Deployed and configured the application on an Ubuntu VPS with Nginx and Cloudflare.'
		],
		stack: ['Laravel', 'MySQL', 'Redis', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'Wablas']
	},
	{
		id: 'exp-pos',
		period: '2022',
		company: 'PT Pos Indonesia',
		location: 'Malang, East Java',
		role: 'Data Entry (Non-contract)',
		summary: 'Entered data from the POS Indonesia website into Excel.',
		highlights: [
			'Transferred website records into structured Excel files.'
		],
		stack: ['Microsoft Excel', 'Data Entry']
	}
];

export const CERTIFICATIONS: CertificationItem[] = [
	{
		id: 'cert-bnsp',
		year: '2026',
		issuer: 'Indonesian Professional Certification Authority (BNSP) · LSP Politeknik Negeri Malang',
		title: 'Database-Driven Mobile Application Development',
		validity: 'Nov 2026 – Nov 2029',
		summary: 'Certificate of Competence.',
		skills: ['Database-driven apps', 'Mobile application development']
	},
	{
		id: 'cert-toeic',
		year: '2026',
		issuer: 'Politeknik Negeri Malang (ETS)',
		title: 'TOEIC Listening & Reading',
		validity: 'Jun 2026 – Jun 2028',
		summary: 'Score: 515/990 (Listening 310, Reading 205).',
		skills: ['Listening: 310', 'Reading: 205']
	},
	{
		id: 'cert-fullstack',
		year: '2024',
		issuer: 'Dot Indonesia · Nortis Academy',
		title: 'Learn Fullstack Engineer',
		summary: 'Full-stack engineering training program.',
		skills: ['Full-stack engineering']
	}
];

export const CONTACT_ITEMS: ContactItem[] = [
	{
		id: 'email',
		label: 'Email',
		value: 'faiqramzynabighah3014@gmail.com',
		href: 'mailto:faiqramzynabighah3014@gmail.com',
		note: 'Reach out about information technology opportunities, collaborations, or freelance projects.',
		copyable: true
	},
	{
		id: 'phone',
		label: 'Phone',
		value: '0812-3266-006',
		href: 'https://wa.me/628123266006',
		note: 'Message me on WhatsApp.',
		copyable: true
	},
	{
		id: 'github',
		label: 'GitHub',
		value: 'github.com/FaiqRN',
		href: 'https://github.com/FaiqRN',
		note: 'View my source repositories and development projects.'
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		value: 'linkedin.com/in/faiqramzynabighah',
		href: 'https://linkedin.com/in/faiqramzynabighah',
		note: 'Connect with me about professional opportunities.'
	}
];

export const ABOUT_POSTER = {
	title: 'Faiq Ramzy Nabighah',
	kicker: 'Passenger Profile',
	photoUrl: 'assets/Pp.webp',
	photoAlt: 'Profile photo of FaiqRN',
	paragraphs: [
		"Hello!! My name is Faiq. I graduated from the Malang State Polytechnic in 2026 with a GPA of 3.36. My focus is on requirements analysis and ERD design through to the implementation, testing, and deployment of information systems, particularly applications based on well-structured data. I hold a BNSP competency certification for the “Database-Based Mobile Application Development” scheme through the Malang State Polytechnic LSP. I also hold a TOEIC Listening & Reading certification with a score of 515.",
		"Two systems I developed that are already in active use. At PT Multi Spunindo Jaya Tbk, I developed an employee cooperative system with multi-level approval and a five-role RBAC structure, replacing Excel-based processes and physical documents for the cooperative’s management and members. For the SME Zafa Kering Kentang, I built ZafaSys—a distribution system for 24 partner stores equipped with an inventory optimization module (EOQ, safety stock, reorder point) as well as a data-driven partner store performance evaluation module using Content-Based Filtering, Item-Based Collaborative Filtering, and a Hybrid Recommendation System.",
		"I am currently looking for full-time work or freelance projects and am open to roles as a web developer, mobile developer, backend developer, and full-stack developer.",	],
	facts: [
		{ label: 'Status', value: 'Open to Work' },
		{ label: 'Role', value: 'Full-Stack Developer' },
		{ label: 'Focus', value: 'Web Apps · Mobile Apps · Systems · Tooling' },
		{ label: 'Base', value: 'Malang, East Java, Indonesia' }
	]
} as const;

export const CV_POSTER = {
	title: 'Curriculum Vitae',
	kicker: 'Summary Sheet',
	updated: 'Updated 2026',
	filename: 'CV_Faiq Ramzy Nabighah (Indonesia).pdf',
	pdfUrl: 'CV_Faiq Ramzy Nabighah (Indonesia).pdf',
	summary:
		'A graduate of a D-IV program in Business Information Systems with experience in requirements analysis and ERD design through to the implementation, testing, and deployment of information systems, particularly applications based on well-structured data.',
	sections: [
		{
			heading: 'Core Stack',
			lines: ['Laravel · Svelte · JavaScript · HTML/CSS · Node.js · PostgreSQL · MySQL' , 'Git · Nginx · Cloudflare · CI/CD · Katalon Studio · Ubuntu Server']
		},
		{
			heading: 'Recent Experience',
			lines: [
				'Web Developer (intern) — PT Multi Spunindo Jaya Tbk (Jul 2025 — Des 2025)',
				'Web Developer (Freelance) — MSMEs Zafa Kering Kentang  (Mei 2025 — Jun 2025)'
			]
		},
		{
			heading: 'Education',
			lines: ['D-IV (Bachelor of Applied Science) in Business Information Systems  — Politeknik Negeri Malang (2022 — 2026)']
		}
	]
} as const;
