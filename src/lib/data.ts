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
	subtitle: 'Open To Work'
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
		subheading:
			'A selection of web applications for cooperative operations, inventory optimization, lecturer workload management, and customer satisfaction surveys.'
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

function projectScreenshots(folder: string, count: number): ProjectItem['slides'] {
	return Array.from({ length: count }, (_, index) => ({
		caption: '',
		image: `assets/screenshots_project/${folder}/${index + 1}.webp`
	}));
}

export const PROJECTS: ProjectItem[] = [
	{
		id: 'project-4',
		category: 'Web',
		context: 'Internship',
		year: '2025',
		role: 'Fullstack Programmer',
		title: 'MSJ Koperasi Karyawan',
		description:
			'Design and develop a Laravel-based employee cooperative information system that digitizes loan applications with a rigorous three-step authorization process.',
		stack: ['Laravel 12', 'MSJ Framework', 'MySql', 'Bootstrap 5/Argon' ,'Katalon Studio', 'GitLab', 'Figma'],
		sourceUrl: 'https://github.com/reysilvaa/MSJ-Koperasi',
		slides: projectScreenshots('MSJ-Koperasi', 24),
		caseStudy: {
			overview:
				'Developed during an internship at PT Multi Spunindo Jaya Tbk together with a colleague to digitize the management of the employee cooperative, which had previously relied on Excel and physical documents.',
			challenge:
				'The application process requires consistent, multi-level approval. Calculations of installments, interest, cooperative surplus, and payroll deductions must be accurate, well-documented, and easily auditable by the cooperative’s board of directors.',
			approach:
				'Developed an application using Laravel’s MVC architecture and designed ERDs for the loan, member, approval, repayment, and SHU modules. Implemented RBAC with five roles, dynamic menus, and calculation validation through manual testing and user demos.',
			outcome:
				'The system was put into production at the end of the internship period. The cooperative’s processes for the five core administrators and members were digitized, making data compilation and audits faster and more structured.'
		}
	},
	{
		id: 'project-3',
		category: 'Web',
		context: 'Freelance',
		year: '2025',
		role: 'Fullstack Developer',
		title: 'ZafaSys',
		description:
			'An MSME distribution information system for managing sales, inventory, partner stores, shipping recommendations, and data-driven performance evaluations',
		stack: ['Laravel 13', 'MySql', 'Redis', 'Bootstrap 5', 'Tailwind CSS 4', 'Vite', 'Leaflet', 'Wablas', 'Github', 'Nginx', 'Cloudflare', 'Vps Ubuntu'],
		sourceUrl: 'https://github.com/FaiqRN/zafa-inventory',
		slides: projectScreenshots('zafasys', 15),
		caseStudy: {
			overview:
				'Developed as a freelance project with a colleague to digitize the distribution of Zafa Kering Kentang’s MSME products to 24 partner stores in Malang City and Malang Regency.',
			challenge:
				'The entire record-keeping process is still done manually using paper-based documents, so the information needs to be re-entered into a digital system so that the data can be processed.',
			approach:
				'Developing a Laravel application with MySQL and Redis for point-of-sale (POS) systems, as well as distribution and inventory management. Implementing EOQ, safety stock, and reorder points for purchase recommendations, as well as content-based and item-based collaborative filtering methods for store ratings.',
			outcome:
				'The app has been used by five users since June 2025. The system provides data-driven inventory recommendations, helps reduce the need for manual estimates, and integrates with the WhatsApp API for follow-ups and promotions.'
		}
	},
	{
		id: 'project-2',
		category: 'Web',
		context: 'Campus',
		year: '2024',
		role: 'Full-stack Developer',
		title: 'Lecturer Workload Management System',
		description:
			'A web-based system for tracking faculty activities and assisting with workload distribution and performance evaluation using the Simple Additive Weighting (SAW) method.',
		stack: ['Laravel 10', 'MySql', 'Blade'],
		sourceUrl: 'https://github.com/FaiqRN/LecturerWorkloadManagementSystem',
		slides: projectScreenshots('Lecture_Workload_Management_System', 5),
		caseStudy: {
			overview:
				'A fifth-semester academic project for the Information Technology Department at the Malang State Polytechnic, designed to track and report on faculty activities in four institutional areas.',
			challenge:
				'Workload distribution must be supported by structured data and consistent performance comparisons over a specific period.',
			approach:
				'Developed an application based on Laravel, JavaScript, MySQL, and Blade for tracking faculty activities. Implemented the Simple Additive Weighting method to generate performance rankings over a six-month period.',
			outcome:
				'The system provides activity tracking, workload reporting, and performance rankings that can help make the faculty evaluation process more measurable.'
		}
	},
	{
		id: 'project-1',
		category: 'Web',
		context: 'Campus',
		year: '2024',
		role: 'UI/UX Designer & Database Administrator',
		title: 'Sistem Survey Kepuasan Pelanggan (SSKP) Polinema',
		description:
			'A customer satisfaction survey system that includes UI/UX design, authentication, survey management, a database, and results analysis.',
		stack: ['PHP native', 'MySql'],
		sourceUrl: 'https://github.com/FaiqRN/SistemSurveyKepuasanPelangganPolinema',
		slides: projectScreenshots('Sistem_Survey_Kepuasan_Pelanggan_Polinema', 5),
		caseStudy: {
			overview:
				'A fourth-semester academic project for the Information Technology Department at the Malang State Polytechnic, designed to design and build a customer satisfaction survey workflow.',
			challenge:
				'The system requires a user-friendly survey interface as well as a database structure capable of supporting authentication, question management, and response analysis.',
			approach:
				'Designing user interfaces and user flows in Figma, then managing a MySQL database and building authentication and survey management features using Native PHP.',
			outcome:
				'Develop structured prototypes and survey platforms that facilitate the management of questions as well as the collection and analysis of customer satisfaction results.'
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
		stack: ['Laravel 13', 'MySQL', 'Redis', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'Wablas']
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
