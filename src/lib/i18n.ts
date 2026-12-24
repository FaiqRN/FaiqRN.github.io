import type {
	CertificationItem,
	ContactItem,
	ExperienceItem,
	Language,
	ProjectItem,
	SectionId
} from './types';

export const UI = {
	en: {
		about: 'ABOUT ME',
		cv: 'CV',
		back: 'BACK',
		caseStudy: 'Case study',
		source: 'Source',
		open: 'Open',
		copy: 'Copy',
		copied: 'Copied',
		downloadCv: 'Download CV',
		comingSoon: 'Coming Soon',
		valid: 'Valid',
		overview: 'Overview',
		challenge: 'Challenge',
		approach: 'Approach',
		outcome: 'Outcome',
		viewSource: 'View Source',
		switchLanguage: 'Switch language',
		english: 'English',
		indonesian: 'Indonesia',
		sections: 'Portfolio sections',
		contentTabs: 'Content tabs'
	},
	id: {
		about: 'TENTANG SAYA',
		cv: 'CV',
		back: 'KEMBALI',
		caseStudy: 'Studi kasus',
		source: 'Kode sumber',
		open: 'Buka',
		copy: 'Salin',
		copied: 'Tersalin',
		downloadCv: 'Unduh CV',
		comingSoon: 'Segera Hadir',
		valid: 'Berlaku',
		overview: 'Ringkasan',
		challenge: 'Tantangan',
		approach: 'Pendekatan',
		outcome: 'Hasil',
		viewSource: 'Lihat Kode',
		switchLanguage: 'Pilih bahasa',
		english: 'English',
		indonesian: 'Indonesia',
		sections: 'Bagian portofolio',
		contentTabs: 'Tab konten'
	}
} satisfies Record<Language, Record<string, string>>;

export const MENU_TRANSLATIONS: Record<Language, Record<SectionId, { label: string; heading: string; subheading: string }>> = {
	en: {
		projects: {
			label: 'PROJECTS',
			heading: 'Selected Projects',
			subheading: 'A selection of web applications for cooperative operations, inventory optimization, lecturer workload management, and customer satisfaction surveys.'
		},
		experience: {
			label: 'EXPERIENCE',
			heading: 'Experience',
			subheading: 'Information systems development, freelance work, and data entry experience.'
		},
		certifications: {
			label: 'CERTIFICATIONS',
			heading: 'Certifications',
			subheading: 'Professional certification, English proficiency, and full-stack training.'
		},
		contact: {
			label: 'CONTACT',
			heading: 'Contact',
			subheading: 'Based in Malang, East Java, Indonesia. Open to opportunities in information technology, especially system development, testing, and implementation.'
		}
	},
	id: {
		projects: {
			label: 'PROYEK',
			heading: 'Proyek Pilihan',
			subheading: 'Kumpulan aplikasi web untuk operasional koperasi, optimasi persediaan, pengelolaan beban kerja dosen, dan survei kepuasan pelanggan.'
		},
		experience: {
			label: 'PENGALAMAN',
			heading: 'Pengalaman',
			subheading: 'Pengembangan sistem informasi, pekerjaan lepas, dan pengalaman entri data.'
		},
		certifications: {
			label: 'SERTIFIKASI',
			heading: 'Sertifikasi',
			subheading: 'Sertifikasi profesional, kemampuan bahasa Inggris, dan pelatihan full-stack.'
		},
		contact: {
			label: 'KONTAK',
			heading: 'Kontak',
			subheading: 'Berada di Malang, Jawa Timur, Indonesia. Terbuka untuk peluang di bidang teknologi informasi, terutama pengembangan, pengujian, dan implementasi sistem.'
		}
	}
};

export const POSTER_TRANSLATIONS = {
	en: {
		aboutTitle: 'Faiq Ramzy Nabighah',
		aboutKicker: 'Passenger Profile',
		cvTitle: 'Curriculum Vitae',
		cvKicker: 'Summary Sheet',
		cvUpdated: 'Updated 2026'
	},
	id: {
		aboutTitle: 'Faiq Ramzy Nabighah',
		aboutKicker: 'Profil Penumpang',
		cvTitle: 'Daftar Riwayat Hidup',
		cvKicker: 'Ringkasan',
		cvUpdated: 'Diperbarui 2026'
	}
} satisfies Record<Language, Record<string, string>>;

export const ABOUT_TRANSLATIONS = {
	en: {
		photoAlt: 'Profile photo of FaiqRN',
		paragraphs: [
			"Hello!! My name is Faiq. I graduated from the Malang State Polytechnic in 2026 with a GPA of 3.36. My focus is on requirements analysis and ERD design through to the implementation, testing, and deployment of information systems, particularly applications based on well-structured data.",
			"Two systems I developed are already in active use. At PT Multi Spunindo Jaya Tbk, I developed an employee cooperative system with multi-level approval and a five-role RBAC structure. For UMKM Zafa Kering Kentang, I built ZafaSys, a distribution system for 24 partner stores with inventory optimization and data-driven performance evaluation.",
			"I am currently looking for full-time work or freelance projects and am open to roles as a web developer, mobile developer, backend developer, and full-stack developer."
		],
		facts: [
			['Status', 'Open to Work'],
			['Role', 'Full-Stack Developer'],
			['Focus', 'Web Apps · Mobile Apps · Systems · Tooling'],
			['Base', 'Malang, East Java, Indonesia']
		]
	},
	id: {
		photoAlt: 'Foto profil FaiqRN',
		paragraphs: [
			"Halo!! Nama saya Faiq. Saya lulus dari Politeknik Negeri Malang pada tahun 2026 dengan IPK 3,36. Fokus saya adalah analisis kebutuhan dan perancangan ERD hingga implementasi, pengujian, serta deployment sistem informasi, khususnya aplikasi berbasis data terstruktur.",
			"Dua sistem yang saya kembangkan telah digunakan secara aktif. Di PT Multi Spunindo Jaya Tbk, saya mengembangkan sistem koperasi karyawan dengan persetujuan bertingkat dan lima peran RBAC. Untuk UMKM Zafa Kering Kentang, saya membangun ZafaSys, sistem distribusi untuk 24 toko mitra dengan optimasi persediaan dan evaluasi kinerja berbasis data.",
			"Saat ini saya mencari pekerjaan penuh waktu atau proyek freelance dan terbuka untuk peran web developer, mobile developer, backend developer, serta full-stack developer."
		],
		facts: [
			['Status', 'Terbuka untuk Peluang Kerja'],
			['Peran', 'Pengembang Full-Stack'],
			['Fokus', 'Aplikasi Web · Aplikasi Mobile · Sistem · Perangkat'],
			['Domisili', 'Malang, Jawa Timur, Indonesia']
		]
	}
} satisfies Record<Language, { photoAlt: string; paragraphs: string[]; facts: string[][] }>;

export const CV_TRANSLATIONS = {
	en: {
		summary: 'A graduate of a D-IV program in Business Information Systems with experience in requirements analysis and ERD design through to the implementation, testing, and deployment of information systems.',
		sections: [
			['Core Stack', 'Laravel · Svelte · JavaScript · HTML/CSS · Node.js · PostgreSQL · MySQL', 'Git · Nginx · Cloudflare · CI/CD · Katalon Studio · Ubuntu Server'],
			['Recent Experience', 'Web Developer (Intern) — PT Multi Spunindo Jaya Tbk (Jul 2025 — Dec 2025)', 'Web Developer (Freelance) — UMKM Zafa Kering Kentang (May 2025 — Jun 2025)'],
			['Education', 'D-IV (Bachelor of Applied Science) in Business Information Systems — Politeknik Negeri Malang (2022 — 2026)']
		]
	},
	id: {
		summary: 'Lulusan D-IV Sistem Informasi Bisnis dengan pengalaman analisis kebutuhan dan perancangan ERD hingga implementasi, pengujian, dan deployment sistem informasi.',
		sections: [
			['Keahlian Utama', 'Laravel · Svelte · JavaScript · HTML/CSS · Node.js · PostgreSQL · MySQL', 'Git · Nginx · Cloudflare · CI/CD · Katalon Studio · Ubuntu Server'],
			['Pengalaman Terbaru', 'Pengembang Web (Magang) — PT Multi Spunindo Jaya Tbk (Jul 2025 — Des 2025)', 'Pengembang Web (Freelance) — UMKM Zafa Kering Kentang (Mei 2025 — Jun 2025)'],
			['Pendidikan', 'D-IV Sistem Informasi Bisnis — Politeknik Negeri Malang (2022 — 2026)']
		]
	}
} satisfies Record<Language, { summary: string; sections: string[][] }>;

export const INDONESIAN_CARD_TRANSLATIONS: {
	projects: Record<
		string,
		{
			role: string;
			context: string;
			description: string;
			caseStudy: ProjectItem['caseStudy'];
		}
	>;
	experience: Record<
		string,
		Partial<Pick<ExperienceItem, 'period' | 'location' | 'role' | 'summary' | 'highlights'>>
	>;
	certifications: Record<
		string,
		Partial<Pick<CertificationItem, 'issuer' | 'title' | 'validity' | 'summary' | 'skills'>>
	>;
	contacts: Record<string, Partial<Pick<ContactItem, 'note'>>>;
} = {
	projects: {
		'project-4': {
			role: 'Pengembang Full-Stack',
			context: 'Magang',
			description:
				'Merancang dan mengembangkan sistem informasi koperasi karyawan berbasis Laravel untuk mendigitalisasi pengajuan pinjaman dengan proses otorisasi tiga tahap.',
			caseStudy: {
				overview:
					'Dikembangkan selama magang di PT Multi Spunindo Jaya Tbk bersama seorang rekan untuk mendigitalisasi pengelolaan koperasi karyawan yang sebelumnya mengandalkan Excel dan dokumen fisik.',
				challenge:
					'Proses pengajuan memerlukan persetujuan bertingkat yang konsisten. Perhitungan cicilan, bunga, sisa hasil usaha, dan potongan gaji harus akurat, terdokumentasi, serta mudah diaudit oleh pengurus koperasi.',
				approach:
					'Mengembangkan aplikasi dengan arsitektur MVC Laravel dan merancang ERD untuk modul pinjaman, anggota, persetujuan, pembayaran, dan SHU. Menerapkan RBAC dengan lima peran, menu dinamis, serta validasi perhitungan melalui pengujian manual dan demo kepada pengguna.',
				outcome:
					'Sistem mulai digunakan dalam produksi pada akhir masa magang. Proses utama bagi lima pengurus koperasi dan para anggota telah terdigitalisasi sehingga rekap data dan audit menjadi lebih cepat dan terstruktur.'
			}
		},
		'project-3': {
			role: 'Pengembang Full-Stack',
			context: 'Proyek Lepas',
			description:
				'Sistem informasi distribusi UMKM untuk mengelola penjualan, persediaan, toko mitra, rekomendasi pengiriman, dan evaluasi kinerja berbasis data.',
			caseStudy: {
				overview:
					'Dikembangkan sebagai proyek lepas bersama seorang rekan untuk mendigitalisasi distribusi produk UMKM Zafa Kering Kentang ke 24 toko mitra di Kota dan Kabupaten Malang.',
				challenge:
					'Seluruh pencatatan sebelumnya dilakukan secara manual menggunakan dokumen kertas, sehingga data perlu dimasukkan kembali ke sistem digital agar dapat diolah.',
				approach:
					'Mengembangkan aplikasi Laravel dengan MySQL dan Redis untuk sistem kasir (POS), distribusi, dan pengelolaan persediaan. Menerapkan EOQ, stok pengaman, dan titik pemesanan ulang untuk rekomendasi pembelian, serta metode penyaringan berbasis konten dan kolaboratif berbasis item untuk penilaian toko.',
				outcome:
					'Aplikasi telah digunakan oleh lima pengguna sejak Juni 2025. Sistem menyediakan rekomendasi persediaan berbasis data, mengurangi kebutuhan perkiraan manual, serta mengintegrasikan WhatsApp API untuk tindak lanjut dan promosi.'
			}
		},
		'project-2': {
			role: 'Pengembang Full-Stack',
			context: 'Akademik',
			description:
				'Sistem berbasis web untuk melacak kegiatan dosen, membantu pemerataan beban kerja, dan mendukung evaluasi kinerja menggunakan metode Simple Additive Weighting (SAW).',
			caseStudy: {
				overview:
					'Proyek akademik semester lima di Jurusan Teknologi Informasi, Politeknik Negeri Malang, untuk melacak dan melaporkan kegiatan dosen pada empat bidang institusi.',
				challenge:
					'Pemerataan beban kerja perlu didukung data yang terstruktur dan perbandingan kinerja yang konsisten dalam periode tertentu.',
				approach:
					'Mengembangkan aplikasi Laravel, JavaScript, MySQL, dan Blade untuk melacak kegiatan dosen. Menerapkan metode Simple Additive Weighting untuk menghasilkan peringkat kinerja selama periode enam bulan.',
				outcome:
					'Sistem menyediakan pencatatan kegiatan, laporan beban kerja, dan peringkat kinerja dosen agar proses evaluasi menjadi lebih terukur.'
			}
		},
		'project-1': {
			role: 'Desainer UI/UX & Administrator Basis Data',
			context: 'Akademik',
			description:
				'Sistem survei kepuasan pelanggan yang mencakup desain UI/UX, autentikasi, pengelolaan survei, basis data, dan analisis hasil.',
			caseStudy: {
				overview:
					'Proyek akademik semester empat di Jurusan Teknologi Informasi, Politeknik Negeri Malang, untuk merancang dan membangun alur survei kepuasan pelanggan.',
				challenge:
					'Sistem memerlukan antarmuka survei yang mudah digunakan serta struktur basis data yang mendukung autentikasi, pengelolaan pertanyaan, dan analisis jawaban.',
				approach:
					'Merancang antarmuka dan alur pengguna di Figma, mengelola basis data MySQL, serta membangun fitur autentikasi dan pengelolaan survei menggunakan PHP native.',
				outcome:
					'Menghasilkan prototipe dan platform survei terstruktur yang memudahkan pengelolaan pertanyaan serta pengumpulan dan analisis hasil kepuasan pelanggan.'
			}
		}
	},
	experience: {
		'exp-msj': {
			period: 'Jul 2025 – Des 2025',
			location: 'Sidoarjo, Jawa Timur',
			role: 'Pengembang Web (Magang)',
			summary:
				'Bersama seorang rekan mengembangkan MSJ Kopkar, sistem informasi koperasi karyawan berbasis Laravel 12 dan MSJ Framework. Sistem mulai digunakan dalam produksi pada akhir masa magang enam bulan.',
			highlights: [
				'Berkontribusi dalam analisis kebutuhan, perancangan ERD, dokumentasi, implementasi, dan pengujian sebagai bagian dari tim beranggotakan dua orang.',
				'Membangun persetujuan pinjaman bertingkat, perhitungan cicilan dan bunga otomatis, potongan gaji, pelunasan pinjaman manual, serta laporan SHU.',
				'Menerapkan kontrol akses berbasis peran untuk lima peran dengan menu dinamis sesuai fitur.',
				'Mendigitalisasi proses yang sebelumnya dikelola menggunakan Excel dan dokumen fisik bagi lima pengurus inti koperasi dan para anggotanya.',
				'Menulis pengujian unit dan fungsional Laravel serta pengujian otomatis Web dan API dengan Katalon Studio; berkolaborasi menggunakan Git dan GitLab.'
			]
		},
		'exp-zafa': {
			period: 'Mei 2025 – Jun 2025 · Mar 2026 – Jun 2026',
			location: 'Malang, Jawa Timur',
			role: 'Pengembang Web Lepas',
			summary:
				'Bersama seorang rekan mengembangkan ZafaSys, sistem informasi web untuk distribusi produk ke 24 toko mitra. Sistem telah digunakan sejak Juli 2025 oleh lima pengguna: pemilik, admin, dan tiga karyawan.',
			highlights: [
				'Membangun fitur kasir (POS) dan distribusi ke toko mitra sebagai bagian dari tim beranggotakan dua orang.',
				'Menerapkan optimasi persediaan menggunakan EOQ, stok pengaman, dan rekomendasi titik pemesanan ulang.',
				'Membangun rekomendasi kinerja toko mitra menggunakan penyaringan berbasis konten, penyaringan kolaboratif berbasis item, dan sistem rekomendasi hibrida.',
				'Mengintegrasikan WhatsApp API Wablas untuk tindak lanjut pelanggan dan promosi.',
				'Mendeploy dan mengonfigurasi aplikasi di VPS Ubuntu dengan Nginx dan Cloudflare.'
			]
		},
		'exp-pos': {
			location: 'Malang, Jawa Timur',
			role: 'Entri Data (Tenaga Kerja Non-kontrak)',
			summary: 'Memasukkan data dari situs web Pos Indonesia ke dalam Excel.',
			highlights: ['Memindahkan data dari situs web ke berkas Excel yang terstruktur.']
		}
	},
	certifications: {
		'cert-bnsp': {
			issuer: 'Badan Nasional Sertifikasi Profesi (BNSP) · LSP Politeknik Negeri Malang',
			title: 'Pengembangan Aplikasi Seluler Berbasis Basis Data',
			validity: 'Nov 2026 – Nov 2029',
			summary: 'Sertifikat Kompetensi.',
			skills: ['Aplikasi basis data', 'Pengembangan aplikasi seluler']
		},
		'cert-toeic': {
			title: 'TOEIC (Mendengarkan & Membaca)',
			validity: 'Jun 2026 – Jun 2028',
			summary: 'Skor: 515/990 (Mendengarkan 310, Membaca 205).',
			skills: ['Mendengarkan: 310', 'Membaca: 205']
		},
		'cert-fullstack': {
			title: 'Pelatihan Pengembang Full-Stack',
			summary: 'Program pelatihan pengembangan full-stack.',
			skills: ['Pengembangan full-stack']
		}
	},
	contacts: {
		email: {
			note: 'Hubungi saya untuk peluang di bidang teknologi informasi, kolaborasi, atau proyek lepas.'
		},
		github: {
			note: 'Lihat repositori sumber dan proyek pengembangan saya.'
		},
		linkedin: {
			note: 'Terhubung dengan saya untuk membahas peluang profesional.'
		}
	}
};
