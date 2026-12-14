// config/portfolio-artifacts.ts
// Registri artefak interaktif (HTML Stitch Lo-Fi/Hi-Fi, Prototype Embed, & Inspektor Skenario)
// Seluruh fakta bersumber tunggal pada dokumen riset Kelompok 5 (tanpa angka/klaim fiktif).

import type { Locale, LocalizedText } from "./portfolio-content";

export interface BeforeAfterScenario {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  beforeReality: LocalizedText;
  designDecision: LocalizedText;
  measurableShift: LocalizedText;
  evidenceSource: LocalizedText;
}

export interface EmbeddedScreenMap {
  lofiHtml: string;
  hifiHtml: string;
}

export interface ProjectArtifactConfig {
  otherStudyRoute: string;
  otherStudyTitle: LocalizedText;
  otherStudySector: LocalizedText;
  beforeAfterScenarios: BeforeAfterScenario[];
  screenHtmlPaths: Record<string, EmbeddedScreenMap>;
  embedLinks: {
    /**
     * Ganti dengan link Figma Share asli (contoh: https://www.figma.com/proto/XXXX/...)
     * Komponen otomatis membungkusnya menjadi URL embed Figma resmi.
     */
    figmaShareUrl: string;
    /**
     * Bisa berupa path lokal hasil build Vite (mis. "/prototypes/safety-ride/index.html")
     * ATAU URL live Vercel (mis. "https://safety-ride-app.vercel.app").
     */
    livePrototypeUrl: string;
  };
}

export const portfolioArtifacts: Record<string, ProjectArtifactConfig> = {
  "safety-ride": {
    otherStudyRoute: "/portfolio/pendidikan",
    otherStudyTitle: {
      id: "Portal Informasi & Layanan Akademik Fakultas Psikologi UM",
      en: "Academic Information & Services Portal, Faculty of Psychology UM",
    },
    otherStudySector: { id: "Sektor Pendidikan", en: "Education Sector" },
    beforeAfterScenarios: [
      {
        id: "sr-sc-1",
        tag: { id: "Skenario 01 · Pemilihan Rute Jam Rawan", en: "Scenario 01 · Peak-Hour Routing" },
        title: {
          id: "Memilih Rute Aman di Jam Rawan 06.00–09.00 & 18.00–21.00",
          en: "Choosing Safer Corridors During 06:00–09:00 & 18:00–21:00",
        },
        beforeReality: {
          id: "Pengendara motor hanya melihat rute tercepat di peta biasa, tanpa mengetahui ruas rawan seperti koridor Jl. Kolonel Soegiono, kepadatan truk, minimnya penerangan, atau genangan hujan—padahal kecelakaan malam (18.00–21.00) melonjak +153%.",
          en: "Riders see only the fastest route on standard maps without visibility into hazardous corridors (such as Jl. Kolonel Soegiono), truck traffic, poor lighting, or puddles—despite a +153% surge in 18:00–21:00 crashes.",
        },
        designDecision: {
          id: "Menampilkan Peta Titik Rawan per koridor dengan filter jam rawan dan kartu perbandingan langsung Rute Paling Aman (Skor 88/100) vs Rute Tercepat (Skor 61/100) berbasis penerangan, truk, dan cuaca.",
          en: "Surfaces a corridor-level Blackspot Heatmap with rush-hour filters and side-by-side Safe Route (88/100) vs. Fastest Route (61/100) cards factoring lighting, trucks, and weather.",
        },
        measurableShift: {
          id: "Fokus keputusan bergeser dari sekadar hemat 3 menit menjadi transparansi skor keselamatan 0–100 sebelum mesin dinyalakan.",
          en: "Shifts route choice from saving 3 minutes to transparent 0–100 safety scoring before ignition.",
        },
        evidenceSource: {
          id: "Data Satlantas Polresta Malang Kota (Jan–11 Okt 2026): 316 kejadian (+62%), 148 korban pelajar/mahasiswa.",
          en: "Satlantas Polresta Malang Kota (Jan–Oct 11, 2026): 316 crashes (+62%), 148 student victims.",
        },
      },
      {
        id: "sr-sc-2",
        tag: { id: "Skenario 02 · Persiapan Kendaraan & Cuaca", en: "Scenario 02 · Pre-Ride Readiness" },
        title: {
          id: "Membentuk Kebiasaan Cek Motor & Lingkungan dalam 2 Menit",
          en: "Building a 2-Minute Vehicle & Environment Habit",
        },
        beforeReality: {
          id: "Pengecekan kelaikan kendaraan (ban, rem, lampu, oli, BBM) sering terlewat saat terburu-buru; edukasi masih mengandalkan penyuluhan tatap muka (mis. Pasar Karangploso) dan faktor cuaca/jalan rusak tidak tercantum di data resmi.",
          en: "Vehicle checks (tires, brakes, lights, oil, fuel) are routinely skipped when rushing; outreach relies on offline events and official crash records omit weather/road conditions.",
        },
        designDecision: {
          id: "Menggabungkan daftar periksa 6 poin bertarget sentuh 54px dengan ringkasan Pengecekan Lingkungan (prakiraan BMKG, jarak pandang, genangan, zona sekolah/pasar) di layar Beranda sebelum navigasi dimulai.",
          en: "Pairs a 6-point 54px touch checklist with an Environmental Readiness summary (BMKG weather, visibility, puddles, school/market zones) on the Home screen before routing.",
        },
        measurableShift: {
          id: "Item gagal langsung memunculkan saran perbaikan ringkas tanpa memaksa pengguna meninggalkan alur keberangkatan.",
          en: "Failed checks surface instant maintenance tips without blocking the departure flow.",
        },
        evidenceSource: {
          id: "Dokumen Konsep Safety Ride (22 Okt 2026) — Rumusan Masalah 4 & Prinsip Cegah Sebelum Berangkat.",
          en: "Safety Ride Concept Brief (Oct 22, 2026) — Problem 4 & Prevent-Before-Riding Principle.",
        },
      },
      {
        id: "sr-sc-3",
        tag: { id: "Skenario 03 · Kredibilitas Laporan & Helm", en: "Scenario 03 · Report Trust & Helmets" },
        title: {
          id: "Memisahkan Data Resmi vs Laporan Warga & Edukasi Non-Menghukum",
          en: "Separating Official vs. Crowd Data & Supportive Helmet Nudges",
        },
        beforeReality: {
          id: "Data kecelakaan Malang berbeda antar rilis instansi (mis. meninggal Kab. Malang 2025: 111 Polres vs 217 BPS) dan tidak real-time; sementara ±75% pelanggaran Operasi Patuh Semeru 2025 adalah motor tanpa helm.",
          en: "Malang crash records diverge across releases (e.g. 2025 Malang Regency deaths: 111 Polres vs. 217 BPS) and lack live updates; ±75% of Operasi Patuh Semeru 2025 violations were helmetless riders.",
        },
        designDecision: {
          id: "Tombol melingkar 64px Coral Red khusus 1-Tap Hazard Report menempelkan lencana tegas '✓ Verified · Polresta/Dishub' vs '⏱ Community · Pending', dilengkapi ringkasan skor pasca-berkendara yang suportif.",
          en: "A dedicated 64px Coral Red 1-Tap Hazard Report trigger attaches clear '✓ Verified · Polresta/Dishub' vs. '⏱ Community · Pending' badges alongside supportive post-ride feedback.",
        },
        measurableShift: {
          id: "Pengguna melapor bahaya jalan dalam 1 ketukan tanpa mengaburkan batas antara data resmi kepolisian dan laporan komunitas.",
          en: "Enables 1-tap hazard reporting without blurring official police records and community reports.",
        },
        evidenceSource: {
          id: "Operasi Patuh Semeru 2025 (5.232 dari 6.988 pelanggaran tanpa helm) & Audit Kualitas Data Malang.",
          en: "Operasi Patuh Semeru 2025 (5,232 of 6,988 helmetless violations) & Malang Data Quality Audit.",
        },
      },
    ],
    screenHtmlPaths: {
      "sr-screen-1": {
        lofiHtml: "/artifacts/industri/lofi/01-home-preride.html",
        hifiHtml: "/artifacts/industri/hifi/01-home-preride.html",
      },
      "sr-screen-2": {
        lofiHtml: "/artifacts/industri/lofi/02-blackspot-map.html",
        hifiHtml: "/artifacts/industri/hifi/02-blackspot-map.html",
      },
      "sr-screen-3": {
        lofiHtml: "/artifacts/industri/lofi/03-active-hud.html",
        hifiHtml: "/artifacts/industri/hifi/03-active-hud.html",
      },
      "sr-screen-4": {
        lofiHtml: "/artifacts/industri/lofi/04-road-report.html",
        hifiHtml: "/artifacts/industri/hifi/04-road-report.html",
      },
      "sr-screen-5": {
        lofiHtml: "/artifacts/industri/lofi/05-postride-learn.html",
        hifiHtml: "/artifacts/industri/hifi/05-postride-learn.html",
      },
    },
    embedLinks: {
      figmaShareUrl: "https://www.figma.com/",
      livePrototypeUrl: "/prototypes/safety-ride/index.html",
    },
  },

  "portal-psikologi-um": {
    otherStudyRoute: "/portfolio/industri",
    otherStudyTitle: {
      id: "Safety Ride: Pendamping Keselamatan Berkendara di Malang",
      en: "Safety Ride: A Riding-Safety Companion for Malang",
    },
    otherStudySector: { id: "Sektor Industri", en: "Industry Sector" },
    beforeAfterScenarios: [
      {
        id: "fp-sc-1",
        tag: { id: "Skenario 01 · Jadwal Kelas & Lab Komputer", en: "Scenario 01 · Class & Computer Lab" },
        title: {
          id: "Mengakhiri Catatan Kertas & Bentrok Lab Komputer Mendadak",
          en: "Ending Paper Room Logs & Sudden Computer Lab Clashes",
        },
        beforeReality: {
          id: "Perubahan ruangan ditulis manual di kertas depan kelas dan diinfo mendadak; Lab Komputer sering bentrok penelitian dan sebagian PC tidak berfungsi sehingga maba kos jauh terlanjur datang tanpa persiapan laptop.",
          en: "Room changes were logged on classroom paper sheets and announced late; the Computer Lab clashed with research bookings and broken PCs forced sudden moves without laptop notice.",
        },
        designDecision: {
          id: "Alert Banner Institutional Navy (#1B3B82) untuk notifikasi perubahan kelas minimal H-1 jam di puncak E-Mading, ditambah peta kursi PC Lab Komputer real-time (Mint Siap Pakai vs Reserved/Offline) dan catatan bawa laptop.",
          en: "Pinned Institutional Navy (#1B3B82) H-1 hour class-change banner atop E-Mading, paired with live Computer Lab PC seat grids (Mint Ready vs. Reserved/Offline) and laptop advisories.",
        },
        measurableShift: {
          id: "Mahasiswa baru langsung mengetahui ruang pengganti dan status PC sebelum berangkat dari kos.",
          en: "Freshmen confirm relocated rooms and working PC counts before leaving their boarding house.",
        },
        evidenceSource: {
          id: "Wawancara Jadid & Dika (Angkatan 2026): “Kalau kelas tidak jadi/diundur, minimal 1 jam sebelumnya biar yang kos jauh nggak terlanjur datang.”",
          en: "Interview with Jadid & Dika (2026 intake): requested H-1 hour class-change alerts and live Lab PC visibility.",
        },
      },
      {
        id: "fp-sc-2",
        tag: { id: "Skenario 02 · E-Mading & Kalender Lomba", en: "Scenario 02 · E-Mading & Competitions" },
        title: {
          id: "Menyatukan Info Event & Lomba KTI/Esai per Rumpun Psikologi",
          en: "Centralizing Faculty Events & Track-Filtered KTI/Essay Contests",
        },
        beforeReality: {
          id: "Website fakultas lambat diperbarui; info lomba tersebar di Instagram BEM dan broadcast WhatsApp kakak tingkat sehingga cepat tertimbun dan tidak jelas relevansinya dengan Psikologi.",
          en: "The faculty website lagged; competition notices were buried across BEM Instagram and senior WhatsApp broadcasts without discipline filtering.",
        },
        designDecision: {
          id: "Merancang papan E-Mading Digital bergaya Swiss Editorial dengan timestamp pembaruan jelas, Kalender Lomba bulanan (KTI/esai), dan filter 5 rumpun ilmu (Klinis, Pendidikan, PIO, Sosial, Perkembangan).",
          en: "Designed a Swiss Editorial Digital E-Mading with explicit update timestamps, a monthly KTI/essay calendar, and 5 psychology-track filters.",
        },
        measurableShift: {
          id: "Maba menemukan lomba relevan untuk bekal portofolio skripsi dalam 2 klik tanpa menyisir grup chat.",
          en: "Freshmen locate thesis-building competitions in 2 clicks instead of scrolling buried chats.",
        },
        evidenceSource: {
          id: "Wawancara Ali & Jadid (Angkatan 2026): “Kayak semacam mading, cuman ada di website gitu” + filter lomba sesuai jurusan Psikologi.",
          en: "Interview with Ali & Jadid (2026 intake): envisioned a website notice board (E-Mading) with monthly psychology-track competition filters.",
        },
      },
      {
        id: "fp-sc-3",
        tag: { id: "Skenario 03 · Direktori Dosen & Transparansi Batasan", en: "Scenario 03 · Faculty Directory & Scope" },
        title: {
          id: "Direktori Dosen Mutakhir & Panduan Maba untuk Kendala Kebijakan",
          en: "Verified Lecturer Directory & Honest Freshmen Policy Guide",
        },
        beforeReality: {
          id: "Foto dosen di web lama tidak sesuai dan dosen baru belum terdata sehingga PJ bertanya ke kakak tingkat; maba juga bingung soal praktikum anak SD/TPA, presensi SIAKAD vs kertas, SIPEJAR/Drive, dan kebisingan bengkel Teknik Mesin.",
          en: "Outdated faculty photos and missing new lecturers forced class reps to ask seniors; freshmen were also confused by SD/TPA child practicums, SIAKAD vs. paper attendance, SIPEJAR/Drive splits, and workshop noise.",
        },
        designDecision: {
          id: "Menyediakan Direktori Dosen Terverifikasi (kontak resmi UM & jadwal bimbingan) serta halaman khusus Panduan Akademik & FAQ Maba yang menjelaskan SOP praktikum dan batas wewenang portal secara jujur.",
          en: "Built a Verified Faculty Directory (official UM emails & office hours) alongside a dedicated Freshmen Academic Guide & FAQ explaining practicum SOPs and honest scope boundaries.",
        },
        measurableShift: {
          id: "Mengurangi ketergantungan PJ pada jaringan informal sambil menjaga kejujuran cakupan solusi terhadap kebijakan fisik/universitas.",
          en: "Reduces reliance on informal senior networks while keeping physical/policy constraints transparently scoped.",
        },
        evidenceSource: {
          id: "Wawancara Ali, Jadid, & Dika (Angkatan 2026) — Pain Points #4, #5, #6, #7, dan #8.",
          en: "Interviews with Ali, Jadid, & Dika (2026 intake) — Pain Points #4, #5, #6, #7, and #8.",
        },
      },
    ],
    screenHtmlPaths: {
      "fp-screen-1-desktop": {
        lofiHtml: "/artifacts/pendidikan/lofi/desktop/01-emading.html",
        hifiHtml: "/artifacts/pendidikan/hifi/desktop/01-emading.html",
      },
      "fp-screen-2-desktop": {
        lofiHtml: "/artifacts/pendidikan/lofi/desktop/02-labs-directory.html",
        hifiHtml: "/artifacts/pendidikan/hifi/desktop/02-labs-directory.html",
      },
      "fp-screen-3-desktop": {
        lofiHtml: "/artifacts/pendidikan/lofi/desktop/03-map-guide.html",
        hifiHtml: "/artifacts/pendidikan/hifi/desktop/03-map-guide.html",
      },
      "fp-screen-1-tablet": {
        lofiHtml: "/artifacts/pendidikan/lofi/tablet/01-emading.html",
        hifiHtml: "/artifacts/pendidikan/hifi/tablet/01-emading.html",
      },
      "fp-screen-2-tablet": {
        lofiHtml: "/artifacts/pendidikan/lofi/tablet/02-labs-directory.html",
        hifiHtml: "/artifacts/pendidikan/hifi/tablet/02-labs-directory.html",
      },
      "fp-screen-3-tablet": {
        lofiHtml: "/artifacts/pendidikan/lofi/tablet/03-map-guide.html",
        hifiHtml: "/artifacts/pendidikan/hifi/tablet/03-map-guide.html",
      },
      "fp-screen-1-mobile": {
        lofiHtml: "/artifacts/pendidikan/lofi/mobile/01-emading.html",
        hifiHtml: "/artifacts/pendidikan/hifi/mobile/01-emading.html",
      },
      "fp-screen-2-mobile": {
        lofiHtml: "/artifacts/pendidikan/lofi/mobile/02-labs-directory.html",
        hifiHtml: "/artifacts/pendidikan/hifi/mobile/02-labs-directory.html",
      },
      "fp-screen-3-mobile": {
        lofiHtml: "/artifacts/pendidikan/lofi/mobile/03-map-guide.html",
        hifiHtml: "/artifacts/pendidikan/hifi/mobile/03-map-guide.html",
      },
    },
    embedLinks: {
      figmaShareUrl: "https://www.figma.com/",
      livePrototypeUrl: "/prototypes/portal-psikologi/index.html",
    },
  },
};

export function toFigmaEmbedUrl(shareUrl: string): string | null {
  if (!shareUrl || shareUrl === "https://www.figma.com/" || shareUrl === "https://www.figma.com") {
    return null;
  }
  if (shareUrl.includes("figma.com/embed")) return shareUrl;
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(shareUrl)}`;
}