// config/team.ts
// Sumber kebenaran peran & kontribusi 3 anggota aktif Kelompok 5 PTI UM

export interface TeamMember {
  id: string;
  name: string;
  role: { id: string; en: string };
  sectorTag: { id: string; en: string };
  focus: { id: string; en: string };
  bio: { id: string; en: string };
  contributions: { id: string[]; en: string[] };
  avatar: string;
  linkedin?: string;
  github?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Muhammad Ashar Farhandika Putra Farial",
    role: {
      id: "Lead UI/UX Designer & System Architect",
      en: "Lead UI/UX Designer & System Architect",
    },
    sectorTag: {
      id: "End-to-End Design & Engineering",
      en: "End-to-End Design & Engineering",
    },
    focus: {
      id: "Memimpin keseluruhan alur perancangan dari riset, arsitektur informasi, wireframe hingga high-fidelity design system (Google Stitch/Figma), working prototype interaktif, serta pengembangan penuh website portofolio & dokumentasi laporan.",
      en: "Led the end-to-end design pipeline from research, information architecture, wireframes, and Google Stitch/Figma design systems to interactive working prototypes and full Next.js portfolio & academic report engineering.",
    },
    bio: {
      id: "Memimpin keseluruhan alur perancangan dari sintesis riset, arsitektur informasi, eksplorasi wireframe hingga high-fidelity design system (Google Stitch/Figma), pembuatan working prototype interaktif, serta pengembangan penuh website portofolio & dokumentasi laporan ini.",
      en: "Led the complete design workflow from research synthesis, information architecture, wireframing, and high-fidelity design systems (Google Stitch/Figma) to interactive working prototypes and full development of this portfolio and academic documentation platform.",
    },
    contributions: {
      id: [
        "Sintesis riset, penyusunan arsitektur informasi, sitemap, dan user flow kedua studi kasus.",
        "Perancangan Lo-Fi Wireframe, Hi-Fi Design System (Google Stitch/Figma), dan Working Prototype React/Vite.",
        "Pengembangan penuh website portofolio Next.js dan dokumentasi laporan akademik Bab 1–5.",
      ],
      en: [
        "Research synthesis, information architecture, sitemaps, and user flows across both case studies.",
        "Lo-Fi wireframes, Hi-Fi Design Systems (Google Stitch/Figma), and interactive React/Vite working prototypes.",
        "Full Next.js portfolio engineering and interactive Chapter 1–5 academic documentation.",
      ],
    },
    avatar: "/team/ashar.jpg",
    github: "https://github.com/asharfrl",
  },
  {
    id: "member-2",
    name: "Ahmad Naufal Rasyad",
    role: {
      id: "Field Researcher — Sektor Pendidikan",
      en: "Field Researcher — Education Sector",
    },
    sectorTag: {
      id: "Riset Lapangan · Portal FPsi UM",
      en: "Field Research · FPsi UM Portal",
    },
    focus: {
      id: "Berperan dalam inisiasi akses narasumber dan pengumpulan data lapangan pada studi kasus Sektor Pendidikan melalui wawancara 3 mahasiswa baru Fakultas Psikologi UM.",
      en: "Initiated participant access and conducted primary field data collection for the Education Sector case study by interviewing 3 freshmen at the Faculty of Psychology UM.",
    },
    bio: {
      id: "Berperan dalam inisiasi akses narasumber dan pengumpulan data lapangan pada studi kasus Sektor Pendidikan—menghubungkan dan mewawancarai 3 mahasiswa baru Fakultas Psikologi UM (Ali, Jadid, dan Dika) untuk memvalidasi kebutuhan nyata pengguna di masa adaptasi kuliah.",
      en: "Spearheaded participant access and field data collection for the Education Sector case study—connecting with and interviewing 3 Faculty of Psychology UM freshmen (Ali, Jadid, and Dika) to validate real user needs during semester-one adaptation.",
    },
    contributions: {
      id: [
        "Inisiasi akses dan koordinasi langsung dengan narasumber mahasiswa baru Fakultas Psikologi UM angkatan 2026.",
        "Pelaksanaan wawancara lapangan untuk menggali 8 pain points layanan informasi akademik fakultas.",
        "Validasi konteks pengalaman mahasiswa baru terkait jadwal Lab Komputer, direktori dosen, dan info lomba.",
      ],
      en: [
        "Initiated access and coordinated directly with 2026-intake freshmen at the Faculty of Psychology UM.",
        "Conducted primary field interviews uncovering 8 academic information pain points.",
        "Validated freshman context around Computer Lab schedules, faculty directory gaps, and competition discovery.",
      ],
    },
    avatar: "/team/naufal.jpeg",
  },
  {
    id: "member-3",
    name: "M. Adib Iqbal",
    role: {
      id: "Problem Ideation & Domain Contributor — Sektor Industri",
      en: "Problem Ideation & Domain Contributor — Industry Sector",
    },
    sectorTag: {
      id: "Ideasi Masalah · Safety Ride",
      en: "Problem Ideation · Safety Ride",
    },
    focus: {
      id: "Berperan dalam mencetuskan ide awal topik dan pemetaan konteks permasalahan lapangan pada studi kasus Sektor Industri (Safety Ride Malang Raya) sebagai fondasi perancangan solusi.",
      en: "Initiated the original topic concept and mapped field problem context for the Industry Sector case study (Safety Ride Greater Malang) as the foundation for solution design.",
    },
    bio: {
      id: "Berperan dalam mencetuskan ide awal topik dan pemetaan konteks permasalahan lapangan pada studi kasus Sektor Industri (Safety Ride Malang Raya), menyoroti urgensi keselamatan pengendara sepeda motor harian dan kerentanan pelajar/komuter sebagai fondasi perancangan solusi.",
      en: "Originated the topic direction and mapped real-world problem framing for the Industry Sector case study (Safety Ride Greater Malang), anchoring the design foundation on daily motorcycle safety and student commuter vulnerability.",
    },
    contributions: {
      id: [
        "Pencetusan ide awal topik keselamatan berkendara sepeda motor harian di wilayah Malang Raya.",
        "Pemetaan konteks permasalahan lapangan (titik rawan, kepatuhan helm, dan jam rawan perjalanan) sebagai pijakan desain.",
        "Kontribusi perumusan ruang lingkup kebutuhan pengendara komuter dan pelajar untuk konsep Safety Ride.",
      ],
      en: [
        "Originated the core topic focused on daily motorcycle road safety across Greater Malang.",
        "Mapped local problem context (blackspot corridors, helmet compliance, and rush-hour risks) to ground solution framing.",
        "Contributed to defining daily commuter and student rider needs for the Safety Ride concept.",
      ],
    },
    avatar: "/team/iqbal.jpeg",
  },
];