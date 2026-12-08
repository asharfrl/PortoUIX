export type Locale = "id" | "en";

export interface TeamMember {
  name: string;
  role: Record<Locale, string>;
}

export interface CaseStudy {
  slug: string;
  sector: Record<Locale, string>;
  sectorBlurb: Record<Locale, string>;
  status: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  stats: { value: string; label: Record<Locale, string> }[];
  problems: Record<Locale, string[]>;
  features: Record<Locale, string[]>;
  tags: Record<Locale, string[]>;
  cta: Record<Locale, string>;
}

export const team = {
  heading: { id: "Tim Desainer", en: "Design Team" },
  subheading: {
    id: "Tiga desainer Kelompok 5 di balik studi kasus industri dan pendidikan ini.",
    en: "The three designers of Group 5 behind these industry and education case studies.",
  },
  members: [
    { name: "Muhammad Ashar Farhandika Putra Farial", role: { id: "UI/UX Designer", en: "UI/UX Designer" } },
    { name: "Ahmad Naufal Rasyad", role: { id: "UI/UX Designer", en: "UI/UX Designer" } },
    { name: "M. Adib Iqbal", role: { id: "UI/UX Designer", en: "UI/UX Designer" } },
  ] satisfies TeamMember[],
  cta: { id: "Kenali Tim Kami", en: "Meet the Team" },
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "safety-ride",
    sector: { id: "Sektor Industri", en: "Industry Sector" },
    sectorBlurb: {
      id: "Studi kasus UI/UX di bidang industri: aplikasi keselamatan berkendara untuk pengendara sepeda motor di Malang.",
      en: "An industry UI/UX case study: a riding-safety app for motorcyclists in Malang.",
    },
    status: { id: "Tahap Konsep", en: "Concept Stage" },
    title: {
      id: "Safety Ride: Pendamping Keselamatan Berkendara di Malang",
      en: "Safety Ride: A Riding-Safety Companion for Malang",
    },
    summary: {
      id: "Kecelakaan di Kota Malang naik 62% pada 2026 (316 kejadian per 11 Oktober), dan sepeda motor paling banyak terlibat. Safety Ride mendampingi pengendara sebelum, selama, dan sesudah perjalanan lewat peta titik rawan, rute dengan skor keselamatan, cek kendaraan dan lingkungan, peringatan suara singkat, serta laporan kondisi jalan dari pengguna.",
      en: "Road crashes in Malang City rose 62% in 2026 (316 incidents as of 11 October), with motorcycles involved most often. Safety Ride supports riders before, during and after each trip with a hazard-spot map, routes ranked by a safety score, vehicle and environment checks, short voice alerts, and road reports from users.",
    },
    stats: [
      { value: "+62%", label: { id: "Kecelakaan di Kota Malang, Jan–11 Okt 2026 vs 2025", en: "Crashes in Malang City, Jan–11 Oct 2026 vs 2025" } },
      { value: "148", label: { id: "Korban pelajar dan mahasiswa, kelompok terbanyak 2026", en: "Student victims, the largest group in 2026" } },
      { value: "±75%", label: { id: "Pelanggaran tanpa helm, Operasi Patuh Semeru 2025 (Kab. Malang)", en: "No-helmet violations, Operasi Patuh Semeru 2025 (Malang Regency)" } },
    ],
    problems: {
      id: [
        "Titik rawan belum tersaji sebagai peta yang bisa dipakai saat memilih rute.",
        "Perilaku berisiko masih dominan, terutama tidak memakai helm.",
        "Pelajar, mahasiswa, dan jam 06.00–09.00 serta 18.00–21.00 paling rentan.",
        "Cek kendaraan dan lingkungan sebelum berangkat belum menjadi kebiasaan.",
        "Data kecelakaan tidak seragam antar sumber dan tidak real-time.",
      ],
      en: [
        "Hazard spots are not yet shown as a map riders can use when choosing a route.",
        "Risky behaviour still dominates, especially riding without a helmet.",
        "Students and the 06:00–09:00 and 18:00–21:00 hours are the most vulnerable.",
        "Checking the vehicle and conditions before setting off is not yet a habit.",
        "Crash data differs between sources and is not real-time.",
      ],
    },
    features: {
      id: [
        "Peta titik rawan",
        "Rute paling aman (skor keselamatan)",
        "Peringatan jalan berbahaya",
        "Monitoring perilaku berkendara",
        "Cek kendaraan sebelum berangkat",
        "Pengecekan lingkungan",
        "Laporan kecelakaan berbasis lokasi",
        "Informasi kondisi jalan real-time",
        "Edukasi keselamatan",
      ],
      en: [
        "Hazard-spot map",
        "Safest route (safety score)",
        "Dangerous-road alerts",
        "Riding-behaviour monitoring",
        "Pre-ride vehicle check",
        "Environment check",
        "Location-based crash reporting",
        "Real-time road conditions",
        "Safety education",
      ],
    },
    tags: {
      id: ["Keselamatan Berkendara", "Peta Titik Rawan", "Laporan Berbasis Lokasi", "Desain Aplikasi Mobile"],
      en: ["Riding Safety", "Hazard Mapping", "Location-Based Reporting", "Mobile App Design"],
    },
    cta: { id: "Lihat Studi Kasus Lengkap →", en: "View Full Case Study →" },
  },
  {
    slug: "portal-psikologi-um",
    sector: { id: "Sektor Pendidikan", en: "Education Sector" },
    sectorBlurb: {
      id: "Studi kasus UI/UX di bidang pendidikan: layanan informasi akademik untuk mahasiswa Fakultas Psikologi UM.",
      en: "An education UI/UX case study: academic information services for students of the Faculty of Psychology, UM.",
    },
    status: { id: "Riset Pengguna Selesai", en: "User Research Completed" },
    title: {
      id: "Portal Informasi & Layanan Akademik Fakultas Psikologi UM",
      en: "Academic Information & Services Portal, Faculty of Psychology UM",
    },
    summary: {
      id: "Wawancara dengan tiga mahasiswa baru Fakultas Psikologi UM menemukan bahwa informasi fakultas tersebar di website yang jarang diperbarui, kertas di kelas, dosen, grup WhatsApp, Instagram BEM, SIPEJAR, dan Google Drive. Kami merancang portal terpusat bergaya papan pengumuman digital (e-mading) yang berisi event fakultas, notifikasi perubahan jadwal, denah ruangan, direktori dosen, dan kalender lomba.",
      en: "Interviews with three first-year students at UM's Faculty of Psychology found that faculty information is spread across a rarely updated website, paper notes in class, lecturers, WhatsApp groups, the student union's Instagram, SIPEJAR and Google Drive. We are designing a single portal, styled as a digital notice board, with faculty events, schedule-change alerts, a room map, a lecturer directory and a competition calendar.",
    },
    stats: [
      { value: "3", label: { id: "Narasumber mahasiswa angkatan 2026", en: "Student interviewees, 2026 intake" } },
      { value: "8", label: { id: "Masalah (pain points) teridentifikasi", en: "Pain points identified" } },
      { value: "4", label: { id: "Solusi digital usulan pengguna", en: "Digital solutions proposed by users" } },
    ],
    problems: {
      id: [
        "Website fakultas ada, tetapi informasinya lambat diperbarui.",
        "Jadwal lab komputer bentrok dengan penelitian, dan status unit komputer tidak diketahui.",
        "Perubahan ruangan masih dicatat di kertas dan hanya diumumkan dosen.",
        "Direktori dosen usang: foto tidak sesuai, dosen baru belum terdata.",
        "Kebisingan dari bengkel Teknik Mesin di sebelah gedung.",
        "Materi dan tugas terpecah antara SIPEJAR, WhatsApp, dan Google Drive.",
        "Presensi tidak seragam: SIAKAD dan tanda tangan kertas.",
        "Alur praktikum dengan subjek anak (kerja sama SD/TPA) tidak dijelaskan ke mahasiswa baru.",
      ],
      en: [
        "The faculty website exists, but its information is updated slowly.",
        "Computer-lab bookings clash with research use, and working units are not listed.",
        "Room changes are still noted on paper and announced only by lecturers.",
        "The lecturer directory is outdated: wrong photos, new lecturers missing.",
        "Noise from the neighbouring Mechanical Engineering workshop.",
        "Course material and assignments are split across SIPEJAR, WhatsApp and Google Drive.",
        "Attendance is inconsistent: SIAKAD for some classes, paper signatures for others.",
        "Practicum procedures involving child participants (via primary-school/TPA partners) are not explained to new students.",
      ],
    },
    features: {
      id: [
        "Portal event fakultas real-time, denah ruangan, dan direktori dosen mutakhir",
        "Notifikasi perubahan atau pembatalan jadwal kuliah, minimal 1 jam sebelumnya",
        "Kalender lomba akademik (KTI/esai) per bulan",
        "Filter lomba berdasarkan rumpun ilmu atau jurusan",
      ],
      en: [
        "Real-time faculty events, room map and up-to-date lecturer directory",
        "Alerts for class changes or cancellations, at least 1 hour ahead",
        "Monthly calendar of academic competitions (papers and essays)",
        "Competition filter by field of study or department",
      ],
    },
    tags: {
      id: ["Riset Pengguna", "Wawancara", "Portal Akademik", "E-Mading Digital"],
      en: ["User Research", "Interviews", "Academic Portal", "Digital Notice Board"],
    },
    cta: { id: "Lihat Studi Kasus Lengkap →", en: "View Full Case Study →" },
  },
];
