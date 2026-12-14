// config/portfolio-content.ts
// Kelompok 5 UI/UX — S1 Pendidikan Teknik Informatika, Universitas Negeri Malang
// Single Source of Truth: Ide_Aspek_Industri.pdf, (Fix)Transkrip 2 Tabel.pdf,
// safety_ride_design_system.md, faculty_of_psychology_um_design_system.md, & Struktur Laporan New.docx

export type Locale = "id" | "en";
export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export interface TeamMember {
  name: string;
  role: LocalizedText;
  focus: LocalizedText;
}

export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  usage: LocalizedText;
}

export interface TypographyToken {
  role: string;
  fontFamily: string;
  size: string;
  weight: string;
  tracking?: string;
  sample: LocalizedText;
}

export interface ButtonSpec {
  variant: "primary" | "secondary";
  name: LocalizedText;
  label: LocalizedText;
  bgHex: string;
  textHex: string;
  borderHex?: string;
  radius: string;
  specs: LocalizedText;
}

export interface UserFlowStep {
  id: string;
  type: "start" | "end" | "page" | "decision" | "interaction";
  label: LocalizedText;
  detail?: LocalizedText;
  lookBack?: LocalizedText;
}

export interface ScreenArtifact {
  id: string;
  name: LocalizedText;
  viewport: "mobile" | "tablet" | "desktop";
  dimensions: string;
  lofiImage: string;
  hifiImage: string;
  summary: LocalizedText;
  lofiBlocks: LocalizedList;
  hifiHighlights: LocalizedList;
}

export interface AcademicReport {
  overview: {
    course: LocalizedText;
    lecturer: string;
    program: LocalizedText;
    group: LocalizedText;
    duration: LocalizedText;
    summary: LocalizedText;
    tools: { name: string; purpose: LocalizedText }[];
  };
  background: {
    context: LocalizedList;
    designQuestions: LocalizedList;
  };
  research: {
    approach: LocalizedText;
    primaryCollection: {
      title: LocalizedText;
      details: LocalizedList;
    };
    secondaryCollection: {
      title: LocalizedText;
      details: LocalizedList;
      competitiveAnalysis: {
        competitor: string;
        strength: LocalizedText;
        gap: LocalizedText;
      }[];
    };
    analysisPipeline: {
      stage: LocalizedText;
      items: LocalizedList;
    }[];
    defineMatrix: {
      pov: LocalizedText;
      hmw: LocalizedText;
      researchQuestion: LocalizedText;
    }[];
  };
  solution: {
    featureDecisions: {
      feature: LocalizedText;
      rationale: LocalizedText;
    }[];
    scopeRestraints: {
      item: LocalizedText;
      reason: LocalizedText;
    }[];
    sitemap: {
      root: string;
      branches: {
        title: LocalizedText;
        children: LocalizedList;
      }[];
    };
    userFlows: {
      title: LocalizedText;
      description: LocalizedText;
      steps: UserFlowStep[];
    }[];
    designSystem: {
      systemName: string;
      aestheticNote: LocalizedText;
      primaryColors: ColorToken[];
      secondaryColors: ColorToken[];
      neutralColors: ColorToken[];
      typography: TypographyToken[];
      iconography: {
        library: string;
        guidelines: LocalizedList;
        categories: LocalizedList;
      };
      buttons: ButtonSpec[];
    };
    screens: ScreenArtifact[];
    prototypeLinks: {
      figmaUrl: string;
      figmaLabel: LocalizedText;
      liveDemoUrl: string;
      liveDemoLabel: LocalizedText;
      embedNote: LocalizedText;
    };
  };
  testing: {
    statusBadge: LocalizedText;
    statusNote: LocalizedText;
    metrics: {
      name: string;
      target: string;
      description: LocalizedText;
    }[];
    tasks: {
      code: string;
      scenario: LocalizedText;
      successCriteria: LocalizedText;
      metricFocus: LocalizedText;
    }[];
    iterations: {
      area: LocalizedText;
      before: LocalizedText;
      after: LocalizedText;
      userRationale: LocalizedText;
    }[];
  };
  futureImpact: {
    points: {
      dimension: LocalizedText;
      description: LocalizedText;
    }[];
  };
  references: string[];
  appendices: {
    interviewGuide: LocalizedList;
    observationSheet: LocalizedList;
    susInstrument: string[];
  };
}

export interface CaseStudy {
  slug: string;
  route: string;
  sector: LocalizedText;
  sectorBlurb: LocalizedText;
  status: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  stats: { value: string; label: LocalizedText }[];
  problems: LocalizedList;
  features: LocalizedList;
  tags: LocalizedList;
  cta: LocalizedText;
  report: AcademicReport;
}

export const team = {
  heading: { id: "Tim Desainer", en: "Design Team" },
  subheading: {
    id: "Tiga desainer aktif Kelompok 5 di balik studi kasus sektor industri dan pendidikan ini.",
    en: "The three active designers of Group 5 behind these industry and education case studies.",
  },
  members: [
    {
      name: "Muhammad Ashar Farhandika Putra Farial",
      role: { id: "UI/UX Designer & Frontend Architect", en: "UI/UX Designer & Frontend Architect" },
      focus: {
        id: "Riset pengguna, arsitektur informasi, ekstraksi Design System, dan integrasi prototipe ke Next.js.",
        en: "User research, information architecture, Design System extraction, and Next.js prototype integration.",
      },
    },
    {
      name: "Ahmad Naufal Rasyad",
      role: { id: "UI/UX Designer (Interaction & Visual)", en: "UI/UX Designer (Interaction & Visual)" },
      focus: {
        id: "Perancangan alur interaksi, Lo-Fi wireframe lintas viewport, dan eksplorasi visual Hi-Fi.",
        en: "Interaction design, multi-viewport Lo-Fi wireframing, and Hi-Fi visual exploration.",
      },
    },
    {
      name: "M. Adib Iqbal",
      role: { id: "UI/UX Designer (Prototyping & Testing)", en: "UI/UX Designer (Prototyping & Testing)" },
      focus: {
        id: "Wawancara lapangan, penyusunan prototipe interaktif, protokol usability testing, dan evaluasi iterasi.",
        en: "Field interviews, interactive prototyping, usability testing protocols, and iteration evaluation.",
      },
    },
  ] satisfies TeamMember[],
  cta: { id: "Kenali Tim Kami", en: "Meet the Team" },
};

const standardSusItems: string[] = [
  "1. Saya berpikir akan sering menggunakan sistem ini.",
  "2. Saya merasa sistem ini terlalu rumit padahal seharusnya bisa dibuat lebih sederhana.",
  "3. Saya merasa sistem ini mudah digunakan.",
  "4. Saya merasa membutuhkan bantuan orang teknis untuk dapat menggunakan sistem ini.",
  "5. Saya menemukan berbagai fungsi dalam sistem ini terintegrasi dengan baik.",
  "6. Saya merasa terlalu banyak inkonsistensi dalam sistem ini.",
  "7. Saya membayangkan kebanyakan orang akan belajar menggunakan sistem ini dengan sangat cepat.",
  "8. Saya merasa sistem ini sangat merepotkan saat digunakan.",
  "9. Saya merasa sangat percaya diri saat menggunakan sistem ini.",
  "10. Saya perlu mempelajari banyak hal sebelum dapat menggunakan sistem ini.",
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "safety-ride",
    route: "/portfolio/industri",
    sector: { id: "Sektor Industri", en: "Industry Sector" },
    sectorBlurb: {
      id: "Studi kasus UI/UX di bidang industri: aplikasi pendamping keselamatan berkendara untuk pengendara sepeda motor harian di Malang Raya.",
      en: "An industry UI/UX case study: a riding-safety companion app for daily motorcyclists in Greater Malang.",
    },
    status: { id: "Prototipe & Siap Uji", en: "Prototype & Test-Ready" },
    title: {
      id: "Safety Ride: Pendamping Keselamatan Berkendara di Malang",
      en: "Safety Ride: A Riding-Safety Companion for Malang",
    },
    summary: {
      id: "Kecelakaan di Kota Malang naik 62% pada 2026 (316 kejadian per 11 Oktober) dengan 148 korban pelajar dan mahasiswa. Safety Ride mendampingi pengendara sepeda motor sebelum, selama, dan sesudah perjalanan lewat cek kendaraan 2 menit, pengecekan lingkungan, peta titik rawan, rute dengan skor keselamatan, peringatan suara singkat, laporan satu ketukan, dan edukasi keselamatan.",
      en: "Road crashes in Malang City rose 62% in 2026 (316 incidents as of 11 October) with 148 student victims. Safety Ride supports daily motorcyclists before, during, and after every trip via a 2-minute vehicle check, environmental check, blackspot heatmap, safety-scored routes, short voice alerts, 1-tap reporting, and road safety education.",
    },
    stats: [
      {
        value: "+62%",
        label: {
          id: "Kenaikan kecelakaan Kota Malang (316 kejadian, Jan–11 Okt 2026 vs 2025)",
          en: "Rise in Malang City crashes (316 incidents, Jan–11 Oct 2026 vs 2025)",
        },
      },
      {
        value: "148",
        label: {
          id: "Korban pelajar & mahasiswa, kelompok terbesar 2026 (jam 18.00–21.00 naik +153%)",
          en: "Student victims, largest 2026 group (18:00–21:00 surged +153%)",
        },
      },
      {
        value: "±75%",
        label: {
          id: "Pelanggaran tanpa helm di Kab. Malang (5.232 dari 6.988, Operasi Patuh Semeru 2025)",
          en: "Helmetless violations in Malang Regency (5,232 of 6,988, Operasi Patuh Semeru 2025)",
        },
      },
    ],
    problems: {
      id: [
        "Titik rawan belum tersaji sebagai peta yang bisa dipakai saat memilih rute (hanya muncul lewat pernyataan insidental polisi).",
        "Perilaku berisiko masih dominan, terutama tidak memakai helm (±75% pelanggaran di Kab. Malang).",
        "Pelajar, mahasiswa (148 korban), serta jam 06.00–09.00 (50 kejadian) dan 18.00–21.00 (+153%) paling rentan.",
        "Cek kendaraan dan pengecekan kondisi lingkungan sebelum berangkat belum menjadi kebiasaan rutin.",
        "Data kecelakaan tidak seragam antar sumber (Polres vs BPS vs rilis berita) dan tidak tersedia real-time.",
      ],
      en: [
        "Blackspots are not yet mapped into an actionable route-selection view (only announced sporadically by police).",
        "Risky riding behaviour remains dominant, led by helmetless riding (±75% of violations in Malang Regency).",
        "Students (148 casualties) and the 06:00–09:00 (50 incidents) and 18:00–21:00 (+153%) windows are most vulnerable.",
        "Pre-ride vehicle inspection and environmental checks are not yet habitual before departure.",
        "Crash records are inconsistent across official releases and lack real-time road status updates.",
      ],
    },
    features: {
      id: [
        "Peta Titik Rawan (heatmap per ruas jalan, filter jam rawan & sepeda motor)",
        "Rute Paling Aman (perbandingan Rute Aman vs Tercepat dengan skor 0–100)",
        "Peringatan Jalan Berbahaya (notifikasi suara singkat minim distraksi)",
        "Monitoring Perilaku Berkendara (kecepatan, pengereman mendadak, penggunaan ponsel)",
        "Pre-Ride Check 2 Menit (ban, rem, lampu, oli, BBM, pengingat servis)",
        "Pengecekan Lingkungan (cuaca BMKG, jarak pandang, penerangan, genangan, zona sekolah/pasar)",
        "Laporan Kecelakaan & Kondisi Jalan Satu Ketukan (foto, lokasi, status Terverifikasi/Belum)",
        "Informasi Kondisi Jalan Real-Time (banjir, penutupan jalan, kemacetan, kecelakaan baru)",
        "Edukasi Keselamatan (materi singkat, kuis, tantangan helm & batas kecepatan)",
      ],
      en: [
        "Accident Blackspot Heatmap (corridor-level heatmap with peak-hour & motorcycle filters)",
        "Safest Route Recommendation (Safe vs Fastest route comparison with 0–100 safety score)",
        "Hazardous Road Warnings (concise eyes-free voice alerts)",
        "Riding Behavior Monitoring (speed, hard braking, phone usage with weekly summary)",
        "2-Minute Pre-Ride Vehicle Check (tires, brakes, lights, oil, fuel, service reminders)",
        "Environmental Condition Check (BMKG weather, visibility, lighting, puddles, school/market zones)",
        "1-Tap Location-Based Accident Report (photo, GPS, Verified/Unverified status badge)",
        "Real-Time Road Conditions (flooding, closures, traffic, newly reported incidents)",
        "Student Road Safety Education (bite-sized modules, quizzes, helmet & speed habits)",
      ],
    },
    tags: {
      id: ["Keselamatan Berkendara", "Peta Titik Rawan", "Airy Daylight UI", "Mobile App 390×844"],
      en: ["Riding Safety", "Blackspot Heatmap", "Airy Daylight UI", "Mobile App 390×844"],
    },
    cta: { id: "Lihat Laporan & Studi Kasus Lengkap →", en: "View Full Report & Case Study →" },
    report: {
      overview: {
        course: { id: "Mata Kuliah Desain UI/UX", en: "UI/UX Design Course" },
        lecturer: "Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
        program: {
          id: "S1 Pendidikan Teknik Informatika (Semester 5) — Universitas Negeri Malang",
          en: "B.Ed. Informatics Engineering Education (Semester 5) — Universitas Negeri Malang",
        },
        group: { id: "Kelompok 5 (3 Anggota Aktif)", en: "Group 5 (3 Active Members)" },
        duration: { id: "Oktober – Desember 2026 (10 Minggu)", en: "October – December 2026 (10 Weeks)" },
        summary: {
          id: "Safety Ride adalah rancangan aplikasi mobile pendamping keselamatan berkendara bagi pengendara sepeda motor harian di Malang Raya (pelajar, mahasiswa, dan pekerja komuter). Studi kasus ini mencakup rangkaian Design Thinking secara menyeluruh: Empathize berbasis audit data kepolisian dan analisis kompetitor, Define melalui POV–HMW–Research Question, Ideate dan perancangan Lo-Fi hingga Hi-Fi Design System (Airy Daylight Spatial Safety), pembangunan Working Prototype React/Vite, serta perumusan protokol Usability Testing (T1–T6) dan iterasi antarmuka.",
          en: "Safety Ride is a mobile road-safety companion designed for daily motorcyclists in Greater Malang (students and commuters). This case study spans the full Design Thinking cycle: Empathize via police crash data audits and competitive benchmarking, Define via POV–HMW–Research Questions, Ideate through Lo-Fi wireframes and the Hi-Fi Airy Daylight Spatial Safety Design System, a React/Vite working prototype, and a structured Usability Testing (T1–T6) and iteration plan.",
        },
        tools: [
          { name: "Google Stitch", purpose: { id: "Eksplorasi Lo-Fi Wireframe, Hi-Fi Mockup & Design System", en: "Lo-Fi Wireframes, Hi-Fi Mockups & Design System" } },
          { name: "Figma", purpose: { id: "Penyempurnaan komponen, alur klik, & validasi desain", en: "Component refinement, clickable flows & design handoff" } },
          { name: "Google AI Studio (React/Vite)", purpose: { id: "Pengembangan Working Interactive Prototype", en: "Working Interactive Prototype implementation" } },
          { name: "Next.js & Tailwind CSS", purpose: { id: "Dokumentasi laporan interaktif portofolio Kelompok 5", en: "Interactive portfolio & academic report platform" } },
        ],
      },
      background: {
        context: {
          id: [
            "Data Satlantas Polresta Malang Kota (1 Januari–11 Oktober 2026 dibanding periode sama 2025) mencatat lonjakan kejadian kecelakaan sebesar +62% (dari 188 menjadi 316 kejadian), korban meninggal naik +24% (49 menjadi 61 orang), dan korban luka ringan naik +64% (273 menjadi 448 orang), dengan keterlibatan sepeda motor naik +57% (261 menjadi 409 kejadian, Jan–Sep).",
            "Kelompok pelajar dan mahasiswa menjadi korban terbanyak pada 2026 (148 orang), sementara kejadian pada jam rawan pagi (06.00–09.00) mencapai 50 kasus (+32%) dan jam rawan malam (18.00–21.00) melonjak +153% (17 menjadi 43 kasus).",
            "Di Kabupaten Malang, Operasi Patuh Semeru (14–27 Juli 2025) mencatat 5.232 dari 6.988 pelanggaran (±75%) merupakan pengendara motor tanpa helm. Di sisi lain, penyuluhan cek kendaraan laik jalan masih mengandalkan kegiatan tatap muka (seperti di Pasar Karangploso, 25 Mei 2026) dan kajian ITN Malang (data 2019) menyoroti ketiadaan sistem pemetaan daerah rawan yang mudah dibaca pengendara.",
            "Catatan Kualitas Data: Angka kecelakaan antar rilis resmi masih berbeda (misalnya korban meninggal Kab. Malang 2025 tercatat 111 di Polres dan 217 di BPS; Kota Malang 2025 berbeda antara rilis Humas Polri, Satlantas, dan Radar Malang) serta belum tersedia koordinat titik rawan resmi maupun faktor lingkungan per kejadian.",
          ],
          en: [
            "Satlantas Polresta Malang Kota data (Jan 1–Oct 11, 2026 vs. 2025) shows a +62% surge in crashes (188 to 316 incidents), +24% fatalities (49 to 61), and +64% minor injuries (273 to 448), with motorcycle involvement rising +57% (261 to 409, Jan–Sep).",
            "High school and university students accounted for the highest casualties in 2026 (148 victims), with morning peak hours (06:00–09:00) reaching 50 incidents (+32%) and evening peak hours (18:00–21:00) jumping +153% (17 to 43).",
            "In Malang Regency, Operasi Patuh Semeru (July 14–27, 2025) logged 5,232 helmetless violations out of 6,988 (±75%). Vehicle-readiness campaigns remain largely offline (e.g., Pasar Karangploso, May 25, 2026), while an ITN Malang study noted the absence of an accessible hazard-mapping system for riders.",
            "Data Quality Transparency: Official figures diverge across releases (e.g., 2025 Malang Regency fatalities listed as 111 by Polres vs. 217 by BPS) and no official coordinate-level blackspot registry or environmental breakdown is publicly published.",
          ],
        },
        designQuestions: {
          id: [
            "Bagaimana merancang aplikasi seluler yang membantu pengendara motor di Malang menghindari titik rawan, mengurangi perilaku berisiko, serta memeriksa kendaraan dan lingkungan sebelum berangkat?",
            "Bagaimana menyajikan titik rawan dan perbandingan rute berdasarkan skor keselamatan agar mudah dipindai pengendara sebelum menyalakan mesin?",
            "Bagaimana mendorong kepatuhan helm, batas kecepatan, dan pengecekan 2 menit tanpa terasa menggurui atau menghukum?",
            "Bagaimana memungkinkan laporan lokasi satu ketukan dari pengguna melengkapi data resmi secara transparan tanpa mengklaim menggantikan data instansi?",
          ],
          en: [
            "How can a mobile app help Malang motorcyclists avoid blackspots, reduce risky behaviour, and inspect their vehicle and route environment before departure?",
            "How should corridor-level blackspots and safety-scored routes be visualized for instant pre-ride decision-making?",
            "How can helmet use, speed discipline, and a 2-minute pre-ride check be encouraged constructively without feeling punitive?",
            "How can 1-tap community road reports supplement official records transparently without falsely replacing institutional data?",
          ],
        },
      },
      research: {
        approach: {
          id: "Pendekatan kualitatif berbasis studi dokumentasi data kecelakaan lokal Malang Raya, observasi pola berkendara harian pelajar/mahasiswa/komuter, serta analisis komparatif aplikasi navigasi dan keselamatan eksisting. Tidak digunakan survei kuantitatif internal agar seluruh angka tetap bersumber pada data resmi kepolisian dan media lokal yang terverifikasi.",
          en: "A qualitative approach combining local Malang crash-data documentation, daily student/commuter riding observation, and comparative benchmarking of existing navigation and safety apps. No fabricated internal surveys are introduced; all metrics strictly reference verified police and local press releases.",
        },
        primaryCollection: {
          title: { id: "Data Primer (Observasi Konteks & Validasi Kebutuhan Pengendara)", en: "Primary Data (Contextual Observation & Rider Needs)" },
          details: {
            id: [
              "Sasaran utama: pengendara sepeda motor harian di Malang Raya (pelajar SMA, mahasiswa kampus, dan pekerja komuter lintas Kota–Kabupaten Malang).",
              "Pemetaan rutinitas 6 tahap perjalanan: kondisi sebelum berangkat (ban, rem, lampu, oli, BBM, hujan/genangan), saat memilih rute di jam rawan 06.00–09.00 & 18.00–21.00, saat berkendara minim distraksi, hingga evaluasi pasca-perjalanan.",
              "Validasi ergonomi layar luar ruangan: pengendara membutuhkan target sentuh besar (48–64px), kontras tinggi di bawah sinar matahari Malang, dan instruksi suara singkat agar mata tetap tertuju ke jalan.",
            ],
            en: [
              "Primary target: daily motorcyclists in Greater Malang (high schoolers, university students, and Malang City–Regency commuters).",
              "6-stage trip mapping: pre-ride readiness (tires, brakes, lights, oil, fuel, rain/puddles), route selection during 06:00–09:00 and 18:00–21:00 rush hours, low-distraction riding alerts, and post-ride review.",
              "Outdoor ergonomics audit: riders require large 48–64px touch targets, daylight-readable contrast, and brief voice alerts to keep eyes on the road.",
            ],
          },
        },
        secondaryCollection: {
          title: { id: "Data Sekunder (Audit Data Kecelakaan & Competitive Analysis)", en: "Secondary Data (Crash Data Audit & Competitive Analysis)" },
          details: {
            id: [
              "Rekap data Satlantas Polresta Malang Kota & Polres Malang via TIMES Indonesia, Malang TIMES, Metro TV, Tribrata News, Radar Malang, JatimTIMES, dan kajian ITN Malang (diakses 22 Oktober 2026).",
              "Audit pola antarmuka referensi aplikasi keselamatan berkendara: navigasi kontras tinggi, tombol lapor cepat berbasis kategori, serta widget cuaca/kondisi jalan—dengan penyesuaian total ke konteks bahasa, satuan km/j, dan ruas jalan Malang.",
            ],
            en: [
              "Satlantas Polresta Malang Kota & Polres Malang figures via TIMES Indonesia, Malang TIMES, Metro TV, Tribrata News, Radar Malang, JatimTIMES, and ITN Malang study (accessed Oct 22, 2026).",
              "Competitive UI pattern audit of riding-safety apps: high-contrast navigation cues, 1-tap category hazard reporting, and weather widgets—fully localized to Indonesian, km/h, and Malang road corridors.",
            ],
          },
          competitiveAnalysis: [
            {
              competitor: "Google Maps",
              strength: { id: "Routing tercepat sangat akurat, estimasi kemacetan kuat, cakupan jalan luas.", en: "Accurate fastest routing, strong traffic estimation, broad road coverage." },
              gap: { id: "Tidak menyediakan skor keselamatan rute, peta titik rawan kecelakaan, cek kendaraan 2 menit, maupun edukasi helm.", en: "Lacks route safety scores, accident blackspot heatmaps, 2-minute pre-ride checks, and helmet education." },
            },
            {
              competitor: "Waze",
              strength: { id: "Pelaporan komunitas real-time sangat cepat untuk kemacetan, polisi, dan bahaya jalan.", en: "Fast community real-time reporting for traffic, police, and road hazards." },
              gap: { id: "Berorientasi mobil; tidak memisahkan status laporan Terverifikasi instansi vs Belum Terverifikasi serta tidak punya panduan pra-berkendara motor.", en: "Car-centric; does not separate Official Verified vs Community Pending reports and lacks motorcycle pre-ride checks." },
            },
            {
              competitor: "Aplikasi Referensi Komunitas Motor (Luar Negeri)",
              strength: { id: "Pola tombol aksi melingkar ramah ibu jari, instruksi belok besar, dan kategori lapor cepat.", en: "Thumb-friendly circular action cluster, large turn indicators, and quick hazard categories." },
              gap: { id: "Konteks non-lokal (mph, fitur sosial/rekreasi), belum menjawab konteks pelajar Malang, jam rawan lokal, dan ketidakseragaman data daerah.", en: "Non-local context (mph, recreational touring focus), unsuited for Malang student commuting, local peak hours, and data verification gaps." },
            },
          ],
        },
        analysisPipeline: [
          {
            stage: { id: "1. Temuan Lapangan & Data", en: "1. Field & Data Findings" },
            items: {
              id: [
                "Lonjakan kecelakaan +62% (316 kasus) dan +153% pada pukul 18.00–21.00.",
                "148 korban berasal dari kelompok pelajar dan mahasiswa.",
                "±75% pelanggaran di Kab. Malang berupa berkendara tanpa helm.",
                "Rilis data antar instansi tidak seragam dan tidak menyediakan faktor cuaca/jalan rusak.",
              ],
              en: [
                "+62% crash increase (316 cases) and +153% spike during 18:00–21:00.",
                "148 casualties are high school and university students.",
                "±75% of Malang Regency violations involve riding without a helmet.",
                "Official releases diverge and omit environmental factors like rain or road damage.",
              ],
            },
          },
          {
            stage: { id: "2. Klaster Affinity Diagram", en: "2. Affinity Diagram Clusters" },
            items: {
              id: [
                "Klaster Pra-Berkendara: cek ban/rem/lampu sering terlewat; cuaca & genangan mengejutkan di jalan.",
                "Klaster Navigasi Risiko: pengguna hanya tahu rute tercepat, bukan ruas rawan seperti koridor Jl. Kolonel Soegiono.",
                "Klaster Perilaku & Kebiasaan: abai helm di jarak dekat, terburu-buru di jam sibuk, distraksi layar.",
                "Klaster Transparansi Data: laporan warga campur aduk tanpa penanda verifikasi resmi.",
              ],
              en: [
                "Pre-Ride Cluster: skipped tire/brake/light checks; sudden rain and road puddles.",
                "Risk Navigation Cluster: riders see fastest paths only, not blackspot corridors like Jl. Kolonel Soegiono.",
                "Behaviour Cluster: skipping helmets on short trips, rush-hour speeding, screen distraction.",
                "Data Transparency Cluster: unverified crowd posts mixed without clear official verification tags.",
              ],
            },
          },
          {
            stage: { id: "3. Hasil Observasi & Prinsip Rancangan", en: "3. Observation Synthesis & Design Principles" },
            items: {
              id: [
                "Prinsip 1 — Cegah Sebelum Berangkat: checklist 2 menit, cek lingkungan, & pilih rute aman sebelum mesin menyala.",
                "Prinsip 2 — Peringatan Singkat di Jalan: audio singkat & pill kontras tinggi tanpa mengalihkan pandangan.",
                "Prinsip 3 — Belajar dari Laporan: laporan 1 ketukan berstatus jelas + ringkasan skor pasca-perjalanan.",
              ],
              en: [
                "Principle 1 — Prevent Before Riding: 2-minute check, environment summary, and safe route selection before ignition.",
                "Principle 2 — Brief On-Road Alerts: short voice prompts & high-contrast pills without screen distraction.",
                "Principle 3 — Learn From Reports: 1-tap verified/unverified reporting + constructive post-ride score.",
              ],
            },
          },
        ],
        defineMatrix: [
          {
            pov: {
              id: "Pelajar dan mahasiswa komuter motor di Malang (148 korban pada 2026) membutuhkan informasi titik rawan dan perbandingan rute aman sebelum berangkat, karena aplikasi peta biasa hanya memprioritaskan kecepatan di jam rawan 06.00–09.00 dan 18.00–21.00.",
              en: "Student motorcyclists in Malang (148 casualties in 2026) need corridor-level blackspot visibility and safe-route comparisons before departing, because standard maps prioritize speed even during 06:00–09:00 and 18:00–21:00 rush hours.",
            },
            hmw: {
              id: "Bagaimana kita menyajikan peta titik rawan per ruas jalan dan skor keselamatan rute (0–100) agar pengendara langsung dapat membandingkan Rute Aman vs Rute Tercepat sebelum berkendara?",
              en: "How might we present corridor-level blackspot heatmaps and 0–100 safety scores so riders can instantly compare Safe vs. Fastest routes before starting?",
            },
            researchQuestion: {
              id: "Indikator risiko apa (titik rawan, truk, penerangan, cuaca) dan format skor apa yang paling cepat dipahami pengendara motor saat memilih rute aman dibanding rute tercepat?",
              en: "Which risk factors (blackspots, trucks, lighting, weather) and score visualisations enable riders to choose a safer route fastest?",
            },
          },
          {
            pov: {
              id: "Pengendara motor harian sering melewatkan pemeriksaan kelaikan kendaraan dan kondisi cuaca karena terburu-buru berangkat sekolah/kuliah/kerja, sementara edukasi kepolisian masih mengandalkan penyuluhan tatap muka.",
              en: "Daily riders skip vehicle readiness and weather checks when rushing to school or work, while police safety outreach still relies on offline sessions.",
            },
            hmw: {
              id: "Bagaimana kita membuat pengecekan kendaraan (ban, rem, lampu, oli, BBM, servis) dan pengecekan lingkungan (BMKG, genangan, sekolah/pasar) cukup ringkas diselesaikan dalam 2 menit sebelum berangkat?",
              en: "How might we compress vehicle inspection (tires, brakes, lights, oil, fuel, service) and environmental checks into a routine 2-minute pre-ride flow?",
            },
            researchQuestion: {
              id: "Bagaimana urutan item daftar periksa dan umpan balik saran perbaikan agar pengguna rutin menyelesaikan Pre-Ride Check tanpa merasa terhambat?",
              en: "What checklist sequence and corrective feedback prompt encourage habitual Pre-Ride Check completion without friction?",
            },
          },
          {
            pov: {
              id: "Pengendara roda dua di Malang Raya masih didominasi perilaku berisiko (sekitar ±75% pelanggaran tanpa helm di Kab. Malang) dan rentan terdistraksi layar ponsel saat melaju di jalan.",
              en: "Motorcyclists in Greater Malang exhibit high-risk habits (±75% helmetless violations in Malang Regency) and face screen-distraction risks while riding.",
            },
            hmw: {
              id: "Bagaimana kita memberikan peringatan bahaya berbasis suara di jalan serta umpan balik skor perilaku dan edukasi helm yang terasa suportif tanpa terkesan menghukum?",
              en: "How might we deliver eyes-free voice hazard alerts alongside supportive riding-score feedback and helmet education that never feel punitive?",
            },
            researchQuestion: {
              id: "Format peringatan suara di jalan dan saran perbaikan pasca-perjalanan seperti apa yang efektif mendorong kepatuhan helm dan pengereman halus bagi pelajar/mahasiswa?",
              en: "What voice-alert timing and post-ride single-action tips best motivate helmet compliance and smoother braking among student riders?",
            },
          },
          {
            pov: {
              id: "Data kecelakaan dan kondisi jalan di Malang tidak seragam antar sumber resmi serta tidak real-time, sehingga pengendara terlambat mengetahui banjir, jalan rusak, atau kecelakaan baru.",
              en: "Crash and road-hazard data across Malang are inconsistent between sources and lack real-time updates, leaving riders blind to sudden flooding or incidents.",
            },
            hmw: {
              id: "Bagaimana kita merancang pelaporan insiden satu ketukan berbasis lokasi dengan pembeda status Terverifikasi instansi vs Belum Terverifikasi komunitas secara transparan?",
              en: "How might we design 1-tap location-based hazard reporting that transparently separates Official Verified entries from Unverified community reports?",
            },
            researchQuestion: {
              id: "Seberapa cepat pengguna dapat mengirim laporan bahaya satu ketukan dan apakah lencana verifikasi cukup jelas mencegah salah tafsir terhadap data resmi?",
              en: "How rapidly can users submit a 1-tap hazard report, and do verification badges clearly distinguish crowd reports from official police data?",
            },
          },
        ],
      },
      solution: {
        featureDecisions: [
          {
            feature: { id: "Pre-Ride Check 2 Menit & Pengecekan Lingkungan (Layar 1)", en: "2-Minute Pre-Ride Check & Environment Check (Screen 1)" },
            rationale: { id: "Menutup Masalah 4 secara langsung: menyatukan 6 cek kendaraan dengan cuaca BMKG, penerangan, genangan, dan kepadatan sekolah/pasar sebelum mesin menyala.", en: "Directly resolves Problem 4 by pairing the 6-point vehicle checklist with BMKG weather, visibility, puddles, and school/market zones before departure." },
          },
          {
            feature: { id: "Peta Titik Rawan & Perbandingan Rute Aman vs Tercepat (Layar 2)", en: "Blackspot Heatmap & Safe vs. Fastest Route Comparison (Screen 2)" },
            rationale: { id: "Menjawab Masalah 1 & 3 melalui heatmap per ruas jalan (tanpa mengarang koordinat resmi), filter jam 06.00–09.00 & 18.00–21.00, serta skor keselamatan 0–100.", en: "Addresses Problems 1 & 3 using corridor-level heatmaps (no fabricated official coordinates), rush-hour filters, and transparent 0–100 route safety scores." },
          },
          {
            feature: { id: "Active Ride HUD & Voice Hazard Alert (Layar 3)", en: "Active Ride HUD & Voice Hazard Alert (Screen 3)" },
            rationale: { id: "Menerapkan prinsip peringatan singkat di jalan dengan speedometer tabular 48px, pill peringatan kontras tinggi, dan klaster tombol melingkar ramah ibu jari.", en: "Implements eyes-free safety via a 48px tabular speedometer, high-contrast warning pills, and a thumb-zone circular control cluster." },
          },
          {
            feature: { id: "Laporan Insiden Satu Ketukan & Status Verifikasi (Layar 4)", en: "1-Tap Incident Report & Source Verification Badges (Screen 4)" },
            rationale: { id: "Menjawab Masalah 5 dengan tombol merah koral 64px khusus lapor cepat dan pembeda tegas antara Verified · Polresta/Dishub dan Community · Pending.", en: "Addresses Problem 5 via a dedicated 64px coral-red 1-tap trigger and explicit separation of Official Verified vs. Community Pending entries." },
          },
          {
            feature: { id: "Skor Perilaku Pasca-Berkendara & Edukasi Pelajar (Layar 5)", en: "Post-Ride Behavior Score & Student Education (Screen 5)" },
            rationale: { id: "Menjawab Masalah 2 & 3 secara konstruktif: ringkasan kecepatan, pengereman, distraksi ponsel, 1 saran spesifik, dan tantangan kebiasaan helm.", en: "Constructively addresses Problems 2 & 3 with speed/braking/phone metrics, one actionable tip, and student helmet-habit challenges." },
          },
        ],
        scopeRestraints: [
          {
            item: { id: "Deteksi Benturan Otomatis & SOS Dispatch Otomatis", en: "Automated Crash Detection & Emergency Dispatch" },
            reason: { id: "Termasuk usulan tahap lanjut di dokumen konsep; tombol merah koral di MVP dibatasi tegas untuk Laporan Bahaya Satu Ketukan agar tidak menjanjikan pengiriman darurat tanpa validasi sensor & mitra resmi.", en: "Classified as a future-phase proposal; the coral-red trigger in MVP is strictly scoped to 1-Tap Hazard Reporting without unvalidated sensor crash detection." },
          },
          {
            item: { id: "Koordinat Titik Rawan Resmi Instansi", en: "Official Coordinate-Level Blackspot Registry" },
            reason: { id: "Satlantas Polresta Malang Kota & Polres Malang belum mempublikasikan daftar koordinat resmi terbuka; peta menampilkan zona koridor/ruas jalan (seperti Jl. Kolonel Soegiono) plus laporan komunitas berlabel.", en: "Official coordinate lists are not publicly released; the map strictly represents corridor-level risk zones plus labeled community reports." },
          },
          {
            item: { id: "Mode Jam Rawan Otomatis, Mode Pelajar Berbagi ke Orang Tua, & Dasbor Instansi (Satlantas/Dishub)", en: "Auto Rush-Hour Mode, Parent-Sharing Student Mode & Agency B2G Dashboard" },
            reason: { id: "Dipisahkan ke Tahap 3 pengembangan setelah uji coba versi awal di kampus/sekolah dan penjajakan kerja sama mitra resmi selesai.", en: "Deferred to Phase 3 pending initial campus/school pilot testing and formal Satlantas/Dishub partnership agreements." },
          },
        ],
        sitemap: {
          root: "Safety Ride (Mobile App — 390×844)",
          branches: [
            {
              title: { id: "1. Autentikasi & Privasi", en: "1. Auth & Privacy" },
              children: {
                id: ["Masuk / Daftar Pelajar & Komuter", "Persetujuan Opt-In GPS & Akselerometer", "Pengaturan Profil Motor & Kontak Darurat"],
                en: ["Student & Commuter Sign-In / Sign-Up", "Explicit GPS & Accelerometer Opt-In", "Vehicle Profile & Emergency Contacts"],
              },
            },
            {
              title: { id: "2. Beranda (Pre-Ride Hub)", en: "2. Home (Pre-Ride Hub)" },
              children: {
                id: ["Pre-Ride Check 2 Menit (6 Item)", "Saran Perbaikan & Pengingat Servis", "Pengecekan Lingkungan (BMKG & Jalan)"],
                en: ["2-Minute Pre-Ride Check (6 Items)", "Maintenance Tips & Service Reminder", "Environment Check (BMKG & Road Status)"],
              },
            },
            {
              title: { id: "3. Peta & Navigasi Aman", en: "3. Map & Safe Navigation" },
              children: {
                id: ["Heatmap Titik Rawan & Filter Jam", "Perbandingan Rute Aman vs Tercepat", "Active Ride HUD & Peringatan Suara"],
                en: ["Blackspot Heatmap & Peak-Hour Filters", "Safe vs. Fastest Route Comparison", "Active Ride HUD & Voice Hazard Alerts"],
              },
            },
            {
              title: { id: "4. Lapor Satu Ketukan", en: "4. 1-Tap Report" },
              children: {
                id: ["Kategori Insiden (Kecelakaan/Genangan/Rusak/Macet)", "Foto & Lokasi GPS Otomatis", "Lencana Status Terverifikasi / Belum"],
                en: ["Incident Picker (Crash/Flood/Damage/Jam)", "Optional Photo & Auto GPS Location", "Official Verified / Community Pending Badge"],
              },
            },
            {
              title: { id: "5. Edukasi & Profil Skor", en: "5. Learn & Behavior Profile" },
              children: {
                id: ["Ringkasan Skor Pasca-Perjalanan", "Statistik Mingguan & 1 Saran Perbaikan", "Modul Singkat, Kuis & Tantangan Helm"],
                en: ["Post-Ride Behavior Summary", "Weekly Trends & 1 Priority Tip", "Short Modules, Quizzes & Helmet Challenges"],
              },
            },
          ],
        },
        userFlows: [
          {
            title: { id: "Alur A — Autentikasi & Persiapan Pra-Berkendara (Langkah 1–3)", en: "Flow A — Authentication & Pre-Ride Preparation (Steps 1–3)" },
            description: {
              id: "Mencakup gerbang autentikasi, persetujuan privasi sensor, cek kendaraan 2 menit, pengecekan lingkungan, dan pemilihan rute aman dengan jalur look-back wajib pada setiap percabangan Decision.",
              en: "Covers authentication, sensor privacy opt-in, 2-minute vehicle inspection, environmental review, and safe-route selection with mandatory look-back loops on every Decision node.",
            },
            steps: [
              { id: "sr-a1", type: "start", label: { id: "Start: Buka Aplikasi Safety Ride", en: "Start: Launch Safety Ride App" } },
              { id: "sr-a2", type: "page", label: { id: "Page: Layar Masuk / Daftar Akun", en: "Page: Sign In / Register Screen" } },
              {
                id: "sr-a3",
                type: "decision",
                label: { id: "Decision: Kredensial Valid & Izin GPS/Sensor Disetujui?", en: "Decision: Valid Credentials & GPS/Sensor Consent?" },
                lookBack: {
                  id: "Look-back (Tidak): Tampilkan pesan galat / penjelasan privasi anonimisasi → kembali ke Layar Masuk & Izin.",
                  en: "Look-back (No): Show inline error / anonymization notice → return to Sign-In & Consent.",
                },
              },
              { id: "sr-a4", type: "page", label: { id: "Page: Beranda & Pre-Ride Check (2 Menit)", en: "Page: Home & 2-Minute Pre-Ride Check" } },
              { id: "sr-a5", type: "interaction", label: { id: "Interaction: Centang 6 Komponen (Ban, Rem, Lampu, Oli, BBM, Servis)", en: "Interaction: Inspect 6 Items (Tires, Brakes, Lights, Oil, Fuel, Service)" } },
              {
                id: "sr-a6",
                type: "decision",
                label: { id: "Decision: Semua Komponen Laik Jalan?", en: "Decision: All Vehicle Items Roadworthy?" },
                lookBack: {
                  id: "Look-back (Ada Gagal): Munculkan saran perbaikan (mis. isi BBM / cek rem) → pengguna periksa ulang item sebelum lanjut.",
                  en: "Look-back (Failed Item): Display corrective advice (e.g. Low Fuel / Brake Check) → re-verify item before proceeding.",
                },
              },
              { id: "sr-a7", type: "page", label: { id: "Page: Ringkasan Lingkungan & Peta Titik Rawan", en: "Page: Environment Check & Blackspot Map" } },
              { id: "sr-a8", type: "interaction", label: { id: "Interaction: Filter Jam Rawan & Bandingkan Rute Aman (88) vs Tercepat (61)", en: "Interaction: Filter Peak Hours & Compare Safe (88) vs. Fastest (61) Route" } },
              { id: "sr-a9", type: "end", label: { id: "End: Mulai Navigasi Rute Terpilih", en: "End: Start Selected Safe Route" } },
            ],
          },
          {
            title: { id: "Alur B — Active Ride HUD, Lapor 1 Ketukan & Tinjauan Skor (Langkah 4–6)", en: "Flow B — Active Ride HUD, 1-Tap Report & Post-Ride Review (Steps 4–6)" },
            description: {
              id: "Alur saat berkendara minim distraksi, pelaporan bahaya satu ketukan saat berhenti aman, hingga peninjauan skor perilaku dan edukasi keselamatan.",
              en: "Low-distraction riding flow, 1-tap hazard reporting when safely stopped, and post-ride score & safety education review.",
            },
            steps: [
              { id: "sr-b1", type: "start", label: { id: "Start: Mode Berkendara Aktif (HUD)", en: "Start: Active Ride HUD Started" } },
              { id: "sr-b2", type: "page", label: { id: "Page: Layar Active Ride HUD + Peringatan Suara Singkat", en: "Page: Active Ride HUD + Short Voice Alerts" } },
              {
                id: "sr-b3",
                type: "decision",
                label: { id: "Decision: Temukan Bahaya / Insiden di Jalan?", en: "Decision: Encounter Road Hazard / Incident?" },
                lookBack: {
                  id: "Look-back (Ya → Lapor): Ketuk tombol merah koral 64px (saat berhenti aman) → pilih kategori & kirim berstatus 'Belum Terverifikasi' → kembali ke Layar HUD.",
                  en: "Look-back (Yes → Report): Tap 64px coral button (when stopped) → pick category & submit as 'Community Pending' → return to HUD.",
                },
              },
              { id: "sr-b4", type: "interaction", label: { id: "Interaction: Geser 'Akhiri Perjalanan' Saat Tiba di Tujuan", en: "Interaction: 'Swipe to End Ride' Upon Arrival" } },
              { id: "sr-b5", type: "page", label: { id: "Page: Ringkasan Skor Perilaku & Edukasi Keselamatan", en: "Page: Post-Ride Behavior Score & Student Education" } },
              { id: "sr-b6", type: "end", label: { id: "End: Perjalanan Tercatat & Saran Tersimpan", en: "End: Trip Logged & Improvement Tip Saved" } },
            ],
          },
        ],
        designSystem: {
          systemName: "Safety Ride — Airy Daylight Spatial Safety",
          aestheticNote: {
            id: "Antarmuka peta siang hari yang terang, bersih, dan mudah dipindai sekilas di luar ruangan Malang—menggunakan pill melayang putih murni, target sentuh 48–64px, dan pengkodean risiko redundan (warna + ikon + skor numerik).",
            en: "Bright, daylight-first spatial safety UI built for instant outdoor glanceability in Malang—combining pure-white floating pills, 48–64px touch targets, and redundant risk encoding (color + icon + numeric score).",
          },
          primaryColors: [
            { name: "Brand Cobalt (Primary)", token: "--brand-cobalt", hex: "#2563EB", usage: { id: "CTA utama rute aman, pill Pre-Ride Check-In, beacon lokasi pengendara, dan tab navigasi aktif.", en: "Primary Safe Route CTA, Pre-Ride Check-In pill, active rider beacon, and active tab state." } },
            { name: "Cobalt Soft (Primary Tint)", token: "--brand-cobalt-soft", hex: "#EFF6FF", usage: { id: "Latar chip edukasi terpilih, badge rute aktif, dan tombol kontrol melingkar saat aktif.", en: "Selected education chips, active route badges, and toggled circular HUD controls." } },
          ],
          secondaryColors: [
            { name: "Safe Emerald (Secondary Safe)", token: "--safe-emerald", hex: "#059669", usage: { id: "Jalur Rute Aman, teks ● Live Updates, centang sumber Terverifikasi Polresta/Dishub, dan skor tinggi.", en: "Safe Route polyline, ● Live Updates label, Official Verified checkmarks, and high safety scores." } },
            { name: "Safe Mint Surface", token: "--safe-mint-bg", hex: "#E6F9F0", usage: { id: "Latar badge ● Live Tracking, status ✓ Ready pada checklist, dan kartu Rute Aman.", en: "● Live Tracking pill surface, ✓ Ready checklist status, and Safe Route card tint." } },
            { name: "Danger Coral (Secondary Alert)", token: "--danger-coral", hex: "#FF3B30", usage: { id: "Tombol melingkar 64px khusus 1-Tap Hazard Report, inti titik rawan kritis, dan titik notifikasi.", en: "Hero 64px circular 1-Tap Hazard Report trigger, critical blackspot core markers, and unread dots." } },
            { name: "Warn Amber (Secondary Caution)", token: "--warn-amber", hex: "#D97706", usage: { id: "Jalur Rute Tercepat berisiko, ikon jam rawan, serta chip laporan komunitas Belum Terverifikasi (#FEF3C7).", en: "Riskier Fastest Route polyline, peak-hour caution icons, and Community Pending chips (#FEF3C7)." } },
          ],
          neutralColors: [
            { name: "Daylight Canvas", token: "--bg-canvas", hex: "#F6F8FB", usage: { id: "Latar utama layar non-peta (Beranda, Lapor, Edukasi).", en: "Primary non-map screen canvas (Home, Report, Learn)." } },
            { name: "Pure Surface", token: "--bg-surface", hex: "#FFFFFF", usage: { id: "Floating location pill, kartu checklist, tombol melingkar, bottom sheet.", en: "Floating location pills, checklist cards, circular controls, bottom sheets." } },
            { name: "Hairline Border", token: "--border-hairline", hex: "#E6ECF2", usage: { id: "Garis pembatas 1px pada kartu, baris checklist, dan pill melayang.", en: "Crisp 1px borders on cards, checklist rows, and floating pills." } },
            { name: "Primary Ink", token: "--text-primary", hex: "#0F172A", usage: { id: "Judul layar, angka speedometer 48px, nama ruas jalan (rasio kontras 18.1:1).", en: "Screen titles, 48px speedometer numerals, street names (18.1:1 contrast ratio)." } },
            { name: "Map Land & Park", token: "--map-park", hex: "#CFF4DD", usage: { id: "Area taman/kampus peta siang (#F4F6F8 daratan, #A7E8F8 sungai, #6B8BA4 arteri).", en: "Daylight map campus/park zones (#F4F6F8 land, #A7E8F8 water, #6B8BA4 arteries)." } },
          ],
          typography: [
            { role: "HUD Speedometer", fontFamily: "Plus Jakarta Sans", size: "48px / 52px", weight: "700", tracking: "-0.02em", sample: { id: "38 km/j", en: "38 km/h" } },
            { role: "Screen Greeting / Title", fontFamily: "Plus Jakarta Sans", size: "20–22px / 26px", weight: "700", tracking: "-0.02em", sample: { id: "Halo, Pengendara Malang", en: "Hi, Malang Rider" } },
            { role: "Location Bar & Row Label", fontFamily: "Inter", size: "14px / 20px", weight: "600", sample: { id: "Jl. Veteran, Lowokwaru · 06:45 WIB", en: "Jl. Veteran, Lowokwaru · 06:45 WIB" } },
            { role: "Status Pill (Tabular)", fontFamily: "Inter", size: "11.5px / 15px", weight: "600", sample: { id: "● Live Updates · Skor 88/100", en: "● Live Updates · Score 88/100" } },
          ],
          iconography: {
            library: "Lucide Icons / Material Symbols (2px stroke, flat 2D)",
            guidelines: {
              id: [
                "Ukuran standar 20px di dalam lingkaran aksi 50×50px dan 24px pada tombol hero 64×64px.",
                "Selalu dipasangkan dengan teks atau angka eksplisit (✓, ⚠, shield-check) untuk pengkodean risiko redundan.",
                "Menggunakan kontras tinggi (#0F172A di atas #FFFFFF; #FFFFFF di atas #2563EB atau #FF3B30).",
              ],
              en: [
                "Standard 20px inside 50×50px floating circles and 24px inside the 64×64px hero Report trigger.",
                "Always paired with text or numeric cues (✓, ⚠, shield-check) for redundant risk encoding.",
                "High-contrast fills (#0F172A on #FFFFFF; #FFFFFF on #2563EB or #FF3B30).",
              ],
            },
            categories: {
              id: ["Navigasi & Peta (MapPin, Navigation, ShieldCheck)", "Checklist Motor (Gauge, Wrench, Fuel, Sun)", "Peringatan & Lapor (AlertTriangle, Volume2, Camera)", "Edukasi & Profil (Award, BookOpen, User)"],
              en: ["Navigation & Map (MapPin, Navigation, ShieldCheck)", "Vehicle Check (Gauge, Wrench, Fuel, Sun)", "Alerts & Reporting (AlertTriangle, Volume2, Camera)", "Education & Profile (Award, BookOpen, User)"],
            },
          },
          buttons: [
            {
              variant: "primary",
              name: { id: "Primary — Route & Action CTA", en: "Primary — Route & Action CTA" },
              label: { id: "Mulai Rute Paling Aman (Skor 88)", en: "Start Safest Route (Score 88)" },
              bgHex: "#2563EB",
              textHex: "#FFFFFF",
              radius: "12px – 14px",
              specs: { id: "Tinggi min. 52px, Brand Cobalt #2563EB, dipakai untuk konfirmasi aksi utama pra-berkendara & navigasi.", en: "Min height 52px, Brand Cobalt #2563EB, used for primary pre-ride & navigation actions." },
            },
            {
              variant: "primary",
              name: { id: "Primary Critical — 1-Tap Hazard Trigger", en: "Primary Critical — 1-Tap Hazard Trigger" },
              label: { id: "Lapor Bahaya 1 Ketukan", en: "1-Tap Hazard Report" },
              bgHex: "#FF3B30",
              textHex: "#FFFFFF",
              radius: "9999px (64×64px Circle)",
              specs: { id: "Lingkaran 64×64px dengan halo 4px rgba(255,59,48,0.14); khusus pelaporan bahaya/insiden satu ketukan.", en: "64×64px hero circle with 4px halo rgba(255,59,48,0.14); dedicated to 1-tap hazard reporting." },
            },
            {
              variant: "secondary",
              name: { id: "Secondary — Floating Quick Pill", en: "Secondary — Floating Quick Pill" },
              label: { id: "Pre-Ride Check · 6/6 Siap", en: "Pre-Ride Check · 6/6 Ready" },
              bgHex: "#FFFFFF",
              textHex: "#2563EB",
              borderHex: "#E6ECF2",
              radius: "9999px",
              specs: { id: "Latar putih murni #FFFFFF dengan border 1px #E6ECF2, teks Cobalt #2563EB untuk aksi cepat sekunder di atas peta.", en: "Pure white #FFFFFF with 1px #E6ECF2 border and Cobalt #2563EB label for secondary map actions." },
            },
            {
              variant: "secondary",
              name: { id: "Secondary — Circular HUD Control", en: "Secondary — Circular HUD Control" },
              label: { id: "Filter Peta / Audio Alert", en: "Map Layers / Audio Alert" },
              bgHex: "#FFFFFF",
              textHex: "#0F172A",
              borderHex: "#CBD5E1",
              radius: "9999px (50×50px)",
              specs: { id: "Lingkaran 50×50px ramah ibu jari untuk toggle suara, lapisan titik rawan, dan zoom peta.", en: "50×50px thumb-zone circles for audio alert toggle, blackspot layers, and map zoom." },
            },
          ],
        },
        screens: [
          {
            id: "sr-screen-1",
            name: { id: "01. Beranda & Pre-Ride Check 2 Menit", en: "01. Home & 2-Minute Pre-Ride Check" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/industri/lofi/01-home-preride.png",
            hifiImage: "/case-studies/industri/hifi/01-home-preride.png",
            summary: { id: "Daftar periksa kendaraan 6 poin (ban, rem, lampu, oli, BBM, servis) dipasangkan dengan ringkasan cuaca BMKG Malang & kesiapan jalan.", en: "6-point vehicle checklist (tires, brakes, lights, oil, fuel, service) paired with Malang BMKG weather and road-readiness summary." },
            lofiBlocks: {
              id: ["Header sapaan + indikator jam rawan", "Kartu ringkasan cuaca & jarak pandang", "Daftar checklist 6 baris + status kanan", "CTA penuh menuju Peta Rute Aman"],
              en: ["Greeting header + peak-hour indicator", "Weather & visibility summary card", "6-row checklist + right status pills", "Full-width CTA to Safe Route Map"],
            },
            hifiHighlights: {
              id: ["Baris checklist tinggi 54px dengan badge ✓ Good (#E6F9F0) & ⚠ Low (#FEF3C7)", "Saran perbaikan muncul otomatis pada item yang gagal", "CTA Brand Cobalt #2563EB kontras tinggi siang hari"],
              en: ["54px checklist rows with ✓ Good (#E6F9F0) & ⚠ Low (#FEF3C7) badges", "Automatic maintenance advice on failed checks", "Daylight high-contrast Brand Cobalt #2563EB CTA"],
            },
          },
          {
            id: "sr-screen-2",
            name: { id: "02. Peta Titik Rawan & Perbandingan Rute", en: "02. Blackspot Heatmap & Safe Route Comparison" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/industri/lofi/02-blackspot-map.png",
            hifiImage: "/case-studies/industri/hifi/02-blackspot-map.png",
            summary: { id: "Heatmap titik rawan koridor Malang dengan filter jam rawan (06.00–09.00 & 18.00–21.00) dan kartu perbandingan Rute Aman vs Tercepat.", en: "Malang corridor blackspot heatmap with peak-hour filters (06:00–09:00 & 18:00–21:00) and Safe vs. Fastest route cards." },
            lofiBlocks: {
              id: ["Floating location pill + filter jam", "Kanvas peta zona rawan & dua garis rute", "Bottom sheet perbandingan 2 kartu rute", "Tombol mulai navigasi aman"],
              en: ["Floating location pill + rush-hour chips", "Corridor heatmap canvas & dual routes", "Bottom sheet comparing 2 route cards", "Start safe navigation CTA"],
            },
            hifiHighlights: {
              id: ["Peta siang #F4F6F8 + jalur Aman Emerald #059669 (Skor 88) vs Tercepat Amber #D97706 (Skor 61)", "Lencana verifikasi ✓ Polresta/Dishub vs ⏱ Komunitas", "Chip filter jam 06.00–09.00 & 18.00–21.00"],
              en: ["Daylight #F4F6F8 map + Emerald #059669 Safe Route (88) vs. Amber #D97706 Fastest (61)", "Official Verified vs. Community Pending badges", "06:00–09:00 & 18:00–21:00 filter chips"],
            },
          },
          {
            id: "sr-screen-3",
            name: { id: "03. Active Ride HUD & Voice Hazard Alert", en: "03. Active Ride HUD & Voice Hazard Alert" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/industri/lofi/03-active-hud.png",
            hifiImage: "/case-studies/industri/hifi/03-active-hud.png",
            summary: { id: "Tampilan berkendara minim distraksi dengan speedometer 48px, pill peringatan suara, dan klaster tombol melingkar berpusat pada 1-Tap Report.", en: "Low-distraction riding HUD with 48px speedometer, voice hazard pill, and a circular thumb cluster centered on 1-Tap Report." },
            lofiBlocks: {
              id: ["Banner peringatan bahaya + indikator audio", "Angka kecepatan besar + instruksi belok", "Klaster lingkaran bawah + tombol lapor tengah", "Kapsul 'Swipe to End Ride'"],
              en: ["Hazard alert banner + audio indicator", "Large speed readout + turn direction", "Bottom circular cluster + center report button", "'Swipe to End Ride' capsule"],
            },
            hifiHighlights: {
              id: ["Speedometer tabular 48px Plus Jakarta Sans", "Pill bahaya Amber #FEF3C7 / #92400E + status ● Live Audio", "Tombol hero Coral #FF3B30 64×64px + proteksi geser akhiri perjalanan"],
              en: ["48px Plus Jakarta Sans tabular speedometer", "Amber #FEF3C7 / #92400E hazard pill + ● Live Audio badge", "64×64px Coral #FF3B30 hero trigger + deliberate swipe-to-end guard"],
            },
          },
          {
            id: "sr-screen-4",
            name: { id: "04. Lapor Insiden 1 Ketukan & Kondisi Jalan", en: "04. 1-Tap Incident & Real-Time Road Report" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/industri/lofi/04-road-report.png",
            hifiImage: "/case-studies/industri/hifi/04-road-report.png",
            summary: { id: "Formulir pelaporan satu ketukan berbasis GPS dengan 4 kategori bahaya, foto opsional, dan label status verifikasi transparan.", en: "GPS-based 1-tap report sheet with 4 hazard tiles, optional photo capture, and transparent verification status labels." },
            lofiBlocks: {
              id: ["Deteksi ruas jalan GPS otomatis", "Grid 2×2 tombol kategori bahaya besar", "Slot foto opsional & keterangan status", "Feed laporan terkini + tombol darurat kontak"],
              en: ["Auto GPS street detection bar", "2×2 large hazard category tiles", "Optional photo slot & verification notice", "Live incident feed + emergency contact button"],
            },
            hifiHighlights: {
              id: ["4 ubin sentuh besar (Kecelakaan, Genangan, Jalan Rusak, Macet/Tutup)", "Pembeda visual tegas Verified Official (#E6F9F0) vs Community Pending (#FEF3C7)", "Akses kontak darurat terpisah di bagian bawah"],
              en: ["4 large touch tiles (Crash, Flood, Road Damage, Closure/Traffic)", "Clear Official Verified (#E6F9F0) vs. Community Pending (#FEF3C7) tags", "Separated emergency contact action section"],
            },
          },
          {
            id: "sr-screen-5",
            name: { id: "05. Skor Pasca-Berkendara & Edukasi Pelajar", en: "05. Post-Ride Behavior Score & Student Education" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/industri/lofi/05-postride-learn.png",
            hifiImage: "/case-studies/industri/hifi/05-postride-learn.png",
            summary: { id: "Ringkasan perilaku berkendara (kecepatan, pengereman, ponsel), 1 saran perbaikan spesifik, serta modul & tantangan helm untuk pelajar/mahasiswa.", en: "Riding behaviour summary (speed, braking, phone use), one priority tip, plus bite-sized student modules and helmet challenges." },
            lofiBlocks: {
              id: ["Kartu skor perjalanan + metrik 3 perilaku", "Kotak 1 saran perbaikan terprioritas", "Tantangan kebiasaan helm & kecepatan", "Daftar modul edukasi & kuis singkat"],
              en: ["Trip score card + 3 behaviour metrics", "1 priority improvement tip box", "Helmet & speed habit challenge card", "Short safety modules & quick quizzes"],
            },
            hifiHighlights: {
              id: ["Nada umpan balik suportif non-menghukum menargetkan ±75% pelanggaran helm", "Kartu progres mingguan dengan angka tabular", "Chip kategori edukasi Cobalt Soft #EFF6FF"],
              en: ["Supportive non-punitive feedback addressing ±75% helmetless violations", "Weekly trend cards with tabular numerals", "Cobalt Soft #EFF6FF learning topic chips"],
            },
          },
        ],
        prototypeLinks: {
          figmaUrl: "https://www.figma.com/",
          figmaLabel: { id: "Buka Prototype Figma — Safety Ride", en: "Open Figma Prototype — Safety Ride" },
          liveDemoUrl: "/prototypes/safety-ride/index.html",
          liveDemoLabel: { id: "Jalankan Live Demo React/Vite (Safety Ride)", en: "Launch React/Vite Live Demo (Safety Ride)" },
          embedNote: {
            id: "Working Prototype React/Vite telah dibundel dan disematkan langsung di /prototypes/safety-ride/index.html. Anda dapat mengganti figmaUrl dengan tautan publik Figma.",
            en: "The React/Vite Working Prototype is bundled and embedded directly at /prototypes/safety-ride/index.html. You can replace figmaUrl with your public Figma link.",
          },
        },
      },
      testing: {
        statusBadge: { id: "Protokol Siap — Menunggu Sesi Uji Partisipan", en: "Protocol Ready — Awaiting Participant Sessions" },
        statusNote: {
          id: "Seluruh skenario tugas (T1–T6), metrik pengukuran, dan kuesioner SUS telah disiapkan untuk uji kegunaan dengan 5–8 pengendara motor harian (pelajar/mahasiswa/komuter Malang). Belum ada skor SUS partisipan yang diklaim hingga sesi uji selesai dilaksanakan; tabel iterasi di bawah mencatat penyempurnaan visual berbasis evaluasi desain internal dari Lo-Fi ke Hi-Fi & Prototipe.",
          en: "All task scenarios (T1–T6), success metrics, and the SUS instrument are finalized for usability testing with 5–8 daily Malang motorcyclists. No participant SUS scores are claimed prior to live testing; the iteration table below logs visual refinements made from Lo-Fi review to Hi-Fi & Prototype.",
        },
        metrics: [
          { name: "Task Completion Rate", target: ">= 90%", description: { id: "Persentase partisipan menyelesaikan T1–T6 tanpa bantuan moderator.", en: "Percentage of participants completing T1–T6 unassisted." } },
          { name: "Time on Task", target: "<= 120 dtk (T1)", description: { id: "Durasi penyelesaian Pre-Ride Check sesuai prinsip 2 menit dan < 15 detik untuk Lapor 1 Ketukan.", en: "Pre-Ride Check within the 2-minute target and < 15s for 1-Tap Hazard Reporting." } },
          { name: "Error Rate", target: "<= 1 error/tugas", description: { id: "Kesalahan klik pada pembeda rute aman vs tercepat atau salah tafsir status verifikasi laporan.", en: "Misclicks comparing Safe vs. Fastest routes or misreading verification badges." } },
          { name: "SUS Score", target: ">= 68 (Grade C+/B)", description: { id: "Skor System Usability Scale (10 butir skala Likert 1–5) dihitung pasca-sesi pengujian.", en: "System Usability Scale (10-item Likert 1–5) computed post-session." } },
        ],
        tasks: [
          { code: "T1", scenario: { id: "Selesaikan Pre-Ride Check 2 menit dan temukan saran perbaikan pada komponen BBM/ban yang berstatus peringatan.", en: "Complete the 2-minute Pre-Ride Check and locate maintenance advice on a flagged fuel/tire item." }, successCriteria: { id: "Semua 6 item diperiksa & saran perbaikan terbaca dalam <= 120 detik.", en: "All 6 items checked & advice identified within <= 120s." }, metricFocus: { id: "Time on Task & Completion", en: "Time on Task & Completion" } },
          { code: "T2", scenario: { id: "Periksa kesiapan lingkungan (cuaca BMKG & genangan) untuk perjalanan pukul 06.45 WIB menuju kampus.", en: "Inspect environmental readiness (BMKG weather & puddles) for a 06:45 WIB campus commute." }, successCriteria: { id: "Pengguna menyebutkan status hujan/genangan & zona padat sekolah/pasar dengan benar.", en: "User accurately reads rain/puddle status & school/market zones." }, metricFocus: { id: "Comprehension & Completion", en: "Comprehension & Completion" } },
          { code: "T3", scenario: { id: "Aktifkan filter jam rawan 18.00–21.00 di peta, lalu bandingkan dan pilih Rute Paling Aman.", en: "Enable the 18:00–21:00 peak-hour filter on the map, then compare and select the Safest Route." }, successCriteria: { id: "Filter aktif dan pengguna mampu menjelaskan selisih skor keselamatan (88 vs 61).", en: "Filter applied and user explains the 88 vs. 61 safety score difference." }, metricFocus: { id: "Completion & Error Rate", en: "Completion & Error Rate" } },
          { code: "T4", scenario: { id: "Saat simulasi Active Ride HUD, kenali peringatan bahaya di depan dan pastikan audio alert aktif tanpa keluar layar.", en: "In Active Ride HUD simulation, recognize the upcoming hazard warning and confirm audio alerts without leaving HUD." }, successCriteria: { id: "Pengguna mengenali jarak bahaya & status audio dalam < 5 detik.", en: "User recognizes hazard distance & audio status in < 5s." }, metricFocus: { id: "Glanceability & Error Rate", en: "Glanceability & Error Rate" } },
          { code: "T5", scenario: { id: "Laporkan kondisi genangan air dengan satu ketukan dan verifikasi label status laporan Anda di daftar.", en: "Submit a 1-tap flood/puddle report and confirm its verification status badge in the feed." }, successCriteria: { id: "Laporan terkirim < 15 detik & pengguna mengenali status 'Belum Terverifikasi'.", en: "Submitted in < 15s & user identifies 'Community Pending' status." }, metricFocus: { id: "Time on Task & Trust Clarity", en: "Time on Task & Trust Clarity" } },
          { code: "T6", scenario: { id: "Akhiri perjalanan, baca 1 saran perbaikan perilaku, dan buka tantangan kepatuhan helm pelajar.", en: "End the ride, read the 1 priority behaviour tip, and open the student helmet challenge." }, successCriteria: { id: "Pengguna menemukan skor perjalanan, 1 saran spesifik, dan modul tantangan helm.", en: "User locates trip score, 1 actionable tip, and helmet challenge." }, metricFocus: { id: "Completion & SUS", en: "Completion & SUS" } },
        ],
        iterations: [
          {
            area: { id: "Hierarki Visual Peta & Kontras Siang Hari", en: "Map Visual Hierarchy & Daylight Contrast" },
            before: { id: "Konsep awal mencampur tema gelap ekstrem dengan kontrol kecil yang menyulitkan keterbacaan di bawah sinar matahari siang Malang.", en: "Early concept mixed dark surfaces with compact controls that reduced outdoor glare legibility in Malang." },
            after: { id: "Bertransformasi ke Airy Daylight Spatial Safety (#F6F8FB / #FFFFFF, peta #F4F6F8, tinta #0F172A rasio 18.1:1) dengan tombol melingkar 50–64px.", en: "Refined to Airy Daylight Spatial Safety (#F6F8FB / #FFFFFF, #F4F6F8 map, 18.1:1 ink contrast) with 50–64px circular controls." },
            userRationale: { id: "Mayoritas perjalanan pelajar/komuter berlangsung pada pagi–sore cerah dan jam sibuk senja dengan pengoperasian satu tangan.", en: "Most student/commuter trips occur in bright daylight or dusk rush hours requiring 1-handed reachability." },
          },
          {
            area: { id: "Kejelasan Fungsi Tombol Merah Koral & Batasan Fitur", en: "Coral-Red Trigger Clarity & Scope Discipline" },
            before: { id: "Pada referensi aplikasi luar, tombol merah dan banner atas mengisyaratkan deteksi benturan & SOS otomatis yang belum tervalidasi di MVP.", en: "External reference layouts implied unvalidated auto-crash detection and automated SOS dispatch." },
            after: { id: "Tombol merah koral 64px dikhususkan untuk '1-Tap Hazard Report' berlabel eksplisit, sedangkan kontak darurat dipisah di panel bawah.", en: "Dedicated the 64px coral button exclusively to '1-Tap Hazard Report', separating manual emergency contacts below." },
            userRationale: { id: "Menjaga kejujuran fungsi produk agar pengguna tidak bergantung pada fitur darurat otomatis yang belum tersedia.", en: "Prevents false safety expectations by keeping automated crash detection strictly out of MVP." },
          },
          {
            area: { id: "Transparansi Sumber Data Kecelakaan", en: "Crash Data Source Transparency" },
            before: { id: "Pin bahaya di Lo-Fi awal hanya berupa ikon segitiga tanpa penanda sumber maupun tingkat kebenaran laporan.", en: "Initial Lo-Fi hazard pins displayed uniform warning triangles with no source attribution." },
            after: { id: "Ditambahkan lencana ganda: ✓ Verified · Polresta/Dishub (#E6F9F0) vs ⏱ Community · Pending (#FEF3C7) beserta timestamp.", en: "Added dual badges: ✓ Verified · Polresta/Dishub (#E6F9F0) vs. ⏱ Community · Pending (#FEF3C7) with timestamps." },
            userRationale: { id: "Menjawab temuan perbedaan data antar sumber resmi di Malang sekaligus membangun kepercayaan pengguna pada peta.", en: "Addresses cross-agency data discrepancies in Malang while building map trust." },
          },
        ],
      },
      futureImpact: {
        points: [
          {
            dimension: { id: "Dampak Fungsionalisasi bagi Pengendara", en: "Functional Impact for Daily Riders" },
            description: { id: "Membentuk kebiasaan preventif 2 menit sebelum berangkat (cek motor & cuaca) serta mengalihkan pilihan rute dari sekadar tercepat menuju rute dengan skor keselamatan tertinggi pada jam rawan 06.00–09.00 dan 18.00–21.00.", en: "Instills a 2-minute preventive pre-ride routine and shifts route habits from fastest-only to highest safety score during 06:00–09:00 and 18:00–21:00 rush hours." },
          },
          {
            dimension: { id: "Dampak Implementasi Komunitas Kampus & Sekolah", en: "Campus & School Implementation Impact" },
            description: { id: "Uji coba bertahap pada komunitas pelajar dan mahasiswa di Kota Malang berpotensi menekan kelompok korban terbesar (148 orang pada 2026) dan mendorong kepatuhan helm lewat pendekatan tantangan kebiasaan positif.", en: "Phased pilots across Malang schools and universities directly target the largest casualty group (148 victims in 2026) and foster helmet compliance via constructive habit challenges." },
          },
          {
            dimension: { id: "Dampak Pengembangan & Kemitraan Instansi", en: "Development & Institutional Partnership Impact" },
            description: { id: "Pada Tahap 3, agregasi laporan terverifikasi yang telah dianonimisasi dapat diekspor ke Dasbor Instansi bagi Satlantas Polresta Malang Kota, Polres Malang, dan Dishub untuk penanganan titik rawan serta penerangan jalan berbasis bukti.", en: "In Phase 3, anonymized verified reports can power a B2G Agency Dashboard for Satlantas Polresta Malang Kota, Polres Malang, and Dishub to prioritize blackspot remediation." },
          },
        ],
      },
      references: [
        "ITN Malang. (2019). Pemetaan daerah rawan kecelakaan di Kota Malang. Institut Teknologi Nasional Malang.",
        "JatimTIMES. (2026, Mei 25). Satlantas Polres Malang rutin gelar edukasi keselamatan berkendara di Pasar Karangploso. JatimTIMES.",
        "Malang TIMES. (2026, Oktober). Kecelakaan di Kota Malang naik 62 persen sepanjang 2026. Malang TIMES.",
        "Metro TV. (2025, Juli). Polres Malang catat 6.988 pelanggaran pada Operasi Patuh Semeru 2025. Metro TV News.",
        "TIMES Indonesia. (2026, Oktober). Angka kecelakaan Kota Malang tembus 316 kejadian hingga 11 Oktober 2026. TIMES Indonesia.",
        "Tribrata News. (2025, Februari). Operasi Keselamatan Semeru 2025 Kota Malang dan pemetaan ruas rawan Jalan Kolonel Soegiono. Polresta Malang Kota.",
        "Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. In P. W. Jordan et al. (Eds.), Usability Evaluation in Industry (pp. 189–194). Taylor & Francis.",
      ],
      appendices: {
        interviewGuide: {
          id: [
            "1. Seberapa sering Anda mengendarai sepeda motor di Malang dan jam berapa perjalanan paling rutin Anda lakukan?",
            "2. Hal apa saja yang biasanya Anda periksa pada motor atau cuaca sebelum berangkat? Apa yang membuat Anda sering melewatkannya?",
            "3. Ketika memilih jalan menuju kampus/tempat kerja, faktor apa yang paling Anda pertimbangkan (waktu tempuh, kepadatan, penerangan, jalan rusak)?",
            "4. Pernahkah Anda mendadak menemui genangan, jalan rusak, atau titik rawan di malam hari? Bagaimana Anda mendapatkan informasi kondisi jalan saat ini?",
            "5. Bagaimana pendapat Anda jika aplikasi memberi skor perilaku berkendara dan pengingat helm setelah perjalanan selesai?",
          ],
          en: [
            "1. How often do you commute by motorcycle in Malang and during which hours?",
            "2. What vehicle or weather checks do you perform before leaving, and what causes you to skip them?",
            "3. When choosing a route, how do you weigh speed against lighting, heavy trucks, or road surface quality?",
            "4. Have you unexpectedly encountered puddles, road damage, or hazard zones at dusk? Where do you currently check road conditions?",
            "5. How would you feel about receiving a post-ride safety score and helmet reminder?",
          ],
        },
        observationSheet: {
          id: [
            "Identitas Partisipan (Anonim): P1–P8 | Profil: Pelajar / Mahasiswa / Pekerja Komuter | Perangkat Uji: Smartphone 390×844.",
            "Kolom Pencatatan per Tugas (T1–T6): Status (Sukses / Sukses dengan Bantuan / Gagal), Durasi (detik), Jumlah Error, Ekspresi/Think-Aloud, dan Catatan Hambatan UI.",
            "Fokus Observasi Kritis: Kecepatan membaca skor rute (88 vs 61), reaksi terhadap lencana Terverifikasi vs Belum Terverifikasi, dan kenyamanan jangkauan ibu jari pada tombol Lapor 64px.",
          ],
          en: [
            "Participant ID (Anonymized): P1–P8 | Profile: Student / Commuter | Test Device: 390×844 Smartphone.",
            "Per-Task Log (T1–T6): Outcome (Pass / Assisted / Fail), Duration (s), Error Count, Think-Aloud Quotes, and UI Friction Notes.",
            "Critical Focus: Comprehension speed of 88 vs. 61 route scores, reaction to Official vs. Community badges, and thumb reach on the 64px Report trigger.",
          ],
        },
        susInstrument: standardSusItems,
      },
    },
  },
  {
    slug: "portal-psikologi-um",
    route: "/portfolio/pendidikan",
    sector: { id: "Sektor Pendidikan", en: "Education Sector" },
    sectorBlurb: {
      id: "Studi kasus UI/UX di bidang pendidikan: portal E-Mading digital & layanan informasi akademik untuk mahasiswa Fakultas Psikologi UM.",
      en: "An education UI/UX case study: a digital E-Mading academic portal for students of the Faculty of Psychology, UM.",
    },
    status: { id: "Prototipe & Siap Uji", en: "Prototype & Test-Ready" },
    title: {
      id: "Portal Informasi & Layanan Akademik Fakultas Psikologi UM",
      en: "Academic Information & Services Portal, Faculty of Psychology UM",
    },
    summary: {
      id: "Wawancara mendalam dengan 3 mahasiswa baru Fakultas Psikologi UM angkatan 2026 (Ali, Jadid, Dika) menemukan informasi fakultas terpecah di website yang lambat diperbarui, catatan kertas kelas, WhatsApp, Instagram BEM, SIPEJAR, dan Google Drive. Kami merancang portal terpusat bergaya E-Mading Digital (Swiss Editorial) dengan jadwal ruang & status PC Lab Komputer real-time, notifikasi perubahan kelas minimal H-1 jam, direktori dosen mutakhir, denah ruang, kalender lomba KTI/esai per rumpun ilmu, serta Panduan Akademik/FAQ transparan.",
      en: "In-depth interviews with three 2026 freshmen at UM's Faculty of Psychology (Ali, Jadid, Dika) revealed fragmented faculty information across a slow website, paper room notes, WhatsApp, BEM Instagram, SIPEJAR, and Google Drive. We designed a centralized Swiss Editorial E-Mading portal uniting real-time room/lab PC availability, H-1 hour class-change alerts, an up-to-date lecturer directory, a campus room map, a monthly KTI/essay competition calendar filtered by psychology tracks, and a transparent Freshmen Academic Guide/FAQ.",
    },
    stats: [
      {
        value: "3",
        label: {
          id: "Narasumber mahasiswa baru Psikologi UM angkatan 2026 (Ali, Jadid, Dika)",
          en: "2026 intake Faculty of Psychology UM freshmen interviewees (Ali, Jadid, Dika)",
        },
      },
      {
        value: "8",
        label: {
          id: "Pain points teridentifikasi (4 diselesaikan fitur portal, 4 diakomodasi di Panduan/FAQ)",
          en: "Pain points identified (4 solved by portal UI, 4 addressed via Guide/FAQ)",
        },
      },
      {
        value: "4",
        label: {
          id: "Solusi digital prioritas usulan langsung pengguna dalam format E-Mading",
          en: "Core user-proposed digital solutions structured as an E-Mading board",
        },
      },
    ],
    problems: {
      id: [
        "Website resmi fakultas sudah ada, tetapi pembaruan informasi berita dan event lambat.",
        "Jadwal Lab Komputer bentrok dengan kegiatan penelitian, dan status kelayakan unit PC tidak diketahui.",
        "Perubahan jadwal/ruangan masih dicatat manual di kertas ruang kelas dan hanya diumumkan informal oleh dosen.",
        "Direktori dosen di website usang (foto tidak sesuai, dosen baru belum terdata) sehingga PJ harus bertanya ke kakak tingkat.",
        "Kebisingan dari bengkel Teknik Mesin di sebelah gedung mengganggu kenyamanan kuliah (kendala fisik).",
        "Materi dan pengumpulan tugas terpecah antara SIPEJAR, WhatsApp, dan Google Drive pribadi dosen (kebijakan).",
        "Sistem presensi tidak seragam antara SIAKAD dan lembar tanda tangan kertas fisik (kebijakan).",
        "Alur praktikum dengan subjek anak (kerja sama SD/TPA) belum dijelaskan ke mahasiswa baru (prosedur fakultas).",
      ],
      en: [
        "The official faculty website exists, but news and event content updates slowly.",
        "Computer Lab schedules clash with research bookings, and working PC counts are unknown.",
        "Room changes are still recorded manually on classroom paper sheets and announced informally by lecturers.",
        "The lecturer directory is outdated (mismatched photos, missing new faculty), forcing class reps to ask seniors.",
        "Noise from the neighbouring Mechanical Engineering workshop disrupts lectures (physical constraint).",
        "Course materials and submissions are fragmented across SIPEJAR, WhatsApp, and personal Google Drives (policy).",
        "Attendance tracking is inconsistent between digital SIAKAD and physical paper sheets (policy).",
        "Practicum procedures involving child participants (SD/TPA partnerships) are not explained to freshmen (procedure).",
      ],
    },
    features: {
      id: [
        "E-Mading Digital & Portal Event Fakultas Real-Time dengan timestamp pembaruan jelas",
        "Sistem Jadwal Ruang & Status Lab Komputer Real-Time (okupansi kuliah/penelitian & jumlah unit PC siap pakai)",
        "Notifikasi Perubahan / Pembatalan Jadwal Kuliah Minimal H-1 Jam",
        "Denah Ruangan Kampus & Direktori Profil/Kontak Dosen Mutakhir Terverifikasi",
        "Kalender Lomba Akademik Bulanan (KTI/Esai) dengan Filter 5 Rumpun Ilmu Psikologi",
        "Panduan Akademik & FAQ Mahasiswa Baru (alur praktikum anak SD/TPA, ekosistem SIPEJAR/SIAKAD, eskalasi sarpras)",
      ],
      en: [
        "Real-Time Digital E-Mading & Faculty Event Board with explicit update timestamps",
        "Real-Time Room & Computer Lab Availability (lecture vs. research status & ready PC counts)",
        "Schedule Change & Cancellation Alerts at least 1 Hour Ahead (H-1 Jam)",
        "Interactive Campus Room Map & Verified Up-to-Date Lecturer Directory",
        "Monthly Academic Competition Calendar (KTI/Essays) with 5 Psychology Track Filters",
        "Freshmen Academic Guide & FAQ (SD/TPA child-practicum SOP, SIPEJAR/SIAKAD guide, facilities escalation)",
      ],
    },
    tags: {
      id: ["Riset Pengguna", "E-Mading Digital", "Swiss Editorial UI", "Responsive Web 1440×900"],
      en: ["User Research", "Digital E-Mading", "Swiss Editorial UI", "Responsive Web 1440×900"],
    },
    cta: { id: "Lihat Laporan & Studi Kasus Lengkap →", en: "View Full Report & Case Study →" },
    report: {
      overview: {
        course: { id: "Mata Kuliah Desain UI/UX", en: "UI/UX Design Course" },
        lecturer: "Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
        program: {
          id: "S1 Pendidikan Teknik Informatika (Semester 5) — Universitas Negeri Malang",
          en: "B.Ed. Informatics Engineering Education (Semester 5) — Universitas Negeri Malang",
        },
        group: { id: "Kelompok 5 (3 Anggota Aktif)", en: "Group 5 (3 Active Members)" },
        duration: { id: "Oktober – Desember 2026 (10 Minggu)", en: "October – December 2026 (10 Weeks)" },
        summary: {
          id: "Portal Informasi & Layanan Akademik Fakultas Psikologi UM adalah rancangan web responsif bergaya E-Mading Digital untuk menyatukan informasi akademik yang selama ini tersebar di berbagai kanal informal. Proyek ini berjalan penuh dari wawancara mendalam terhadap 3 mahasiswa baru angkatan 2026 (Empathize), sintesis 8 pain points dan matriks POV–HMW–Research Question (Define), perancangan 9 frame Lo-Fi & Hi-Fi lintas Desktop/Tablet/Mobile dengan Swiss Editorial Design System (Ideate & Prototype), aplikasi Working Prototype React/Vite, hingga skenario Usability Testing T1–T6 dan rencana iterasi.",
          en: "The Faculty of Psychology UM Academic Portal is a responsive Digital E-Mading web platform consolidating fragmented academic information. The case study progresses from in-depth interviews with three 2026 freshmen (Empathize), 8 pain points and POV–HMW–Research Question synthesis (Define), 9 Lo-Fi & Hi-Fi frames across Desktop/Tablet/Mobile with the Swiss Editorial Design System (Ideate & Prototype), a React/Vite working prototype, through T1–T6 Usability Testing and iteration planning.",
        },
        tools: [
          { name: "Wawancara Semi-Terstruktur", purpose: { id: "Pengumpulan data primer narasumber maba Psikologi UM", en: "Primary semi-structured freshman interviews" } },
          { name: "Google Stitch", purpose: { id: "Lo-Fi & Hi-Fi lintas Desktop (1440), Tablet, Mobile + Design System", en: "Desktop/Tablet/Mobile Lo-Fi & Hi-Fi screens + Design System" } },
          { name: "Figma", purpose: { id: "Validasi sistem komponen & alur prototipe interaktif", en: "Component system refinement & interactive prototype flows" } },
          { name: "Google AI Studio (React/Vite)", purpose: { id: "Pembangunan Working Prototype Portal FPsi UM", en: "Working React/Vite portal prototype" } },
        ],
      },
      background: {
        context: {
          id: [
            "Mahasiswa baru Fakultas Psikologi UM angkatan 2026 yang baru 3–4 bulan beradaptasi di Malang masih menyebut diri 'kupu-kupu' (kuliah–pulang) dan belum memiliki jaringan organisasi internal, sehingga sangat bergantung pada kanal resmi fakultas, PJ mata kuliah, dan kakak tingkat.",
            "Hasil wawancara menemukan informasi fakultas terpecah di sedikitnya 7 kanal tidak terhubung: website resmi fakultas yang lambat diperbarui, catatan kertas di ruang kelas, pengumuman lisan dosen, grup WhatsApp, Instagram BEM, SIPEJAR, dan Google Drive.",
            "Akibatnya, mahasiswa kerap mengalami bentrok jadwal Lab Komputer dengan kegiatan penelitian, ketidakjelasan unit PC yang berfungsi, perubahan ruang mendadak bagi penghuni kos jauh, direktori dosen dengan foto/data usang, serta tertimbunnya info lomba KTI/esai di media sosial.",
            "Selain kendala layanan informasi, ditemukan pula 4 kendala fisik dan kebijakan (kebisingan bengkel Teknik Mesin, variasi penggunaan SIPEJAR/WA/Drive, presensi SIAKAD vs kertas, serta minimnya penjelasan alur praktikum subjek anak SD/TPA) yang perlu dipisahkan secara jujur dalam batasan solusi desain.",
          ],
          en: [
            "First-year Faculty of Psychology UM students (2026 intake, 3–4 months in Malang) lack internal organizational networks and depend heavily on official channels, class reps, and seniors.",
            "Interviews revealed faculty information fragmented across at least 7 disconnected channels: a slowly updated website, paper classroom schedules, verbal lecturer notices, WhatsApp groups, BEM Instagram, SIPEJAR, and Google Drive.",
            "Freshmen face Computer Lab clashes with research bookings, unclear working PC counts, sudden room changes wasting commute time, outdated lecturer directories, and buried KTI/essay competition posts.",
            "Four additional physical and policy constraints (Mechanical Engineering workshop noise, fragmented SIPEJAR/WA/Drive workflows, SIAKAD vs. paper attendance, and unexplained SD/TPA child-practicum procedures) require transparent scope boundaries.",
          ],
        },
        designQuestions: {
          id: [
            "Bagaimana menyatukan pengumuman event, jadwal ruang/Lab Komputer, denah kampus, direktori dosen, dan kalender lomba ke dalam satu papan E-Mading digital yang cepat dipindai mahasiswa baru?",
            "Bagaimana menghadirkan transparansi status unit PC Lab Komputer dan notifikasi perubahan/pembatalan kelas minimal H-1 jam agar mahasiswa kos jauh tidak datang sia-sia?",
            "Bagaimana menyusun kalender lomba KTI/esai bulanan dengan filter rumpun ilmu Psikologi agar mahasiswa baru mudah membangun portofolio menuju skripsi?",
            "Bagaimana mengakomodasi 4 kendala fisik dan kebijakan secara transparan dalam Panduan Akademik/FAQ tanpa mengklaim aplikasi mampu menyelesaikan kebijakan kampus?",
          ],
          en: [
            "How can faculty events, room/lab schedules, campus maps, lecturer directories, and competition calendars be unified into one scannable digital E-Mading?",
            "How can Computer Lab PC readiness and H-1 hour class-change alerts prevent wasted commutes for freshmen living far from campus?",
            "How can a monthly KTI/essay calendar with psychology-track filters help freshmen build portfolios toward their thesis?",
            "How can physical and policy pain points be transparently documented in a Freshmen Guide/FAQ without overclaiming software fixes?",
          ],
        },
      },
      research: {
        approach: {
          id: "Pendekatan riset kualitatif menggunakan wawancara semi-terstruktur langsung terhadap pengguna sasaran (data primer) yang dipadukan dengan analisis kanal digital eksisting fakultas dan portal akademik kampus lain (data sekunder). Seluruh temuan bersumber murni dari transkrip wawancara tanpa tambahan angka survei kuantitatif fiktif.",
          en: "A qualitative research approach combining semi-structured user interviews (primary data) with an audit of existing faculty channels and peer academic portals (secondary data). All findings derive strictly from interview transcripts with zero fabricated survey metrics.",
        },
        primaryCollection: {
          title: { id: "Data Primer (Wawancara Mendalam 3 Mahasiswa Baru Angkatan 2026)", en: "Primary Data (In-Depth Interviews with 3 Freshmen, 2026 Intake)" },
          details: {
            id: [
              "Narasumber 1 — Ali (Psikologi angkatan 2026, 3–4 bulan di Malang, volunteer kepanitiaan BEM & UKM fakultas): menyoroti website lambat diperbarui, direktori dosen usang, fragmentasi SIPEJAR–WA–Drive, kebingungan praktikum anak SD/TPA, serta mengusulkan kalender lomba KTI/esai bulanan dengan filter jurusan.",
              "Narasumber 2 — Jadid (sekelas dengan Ali, di Malang sejak Agustus, UKM futsal/sepak bola, non-organisasi): mengalami bentrok Lab Komputer dengan penelitian, unit PC tidak semua berfungsi, catatan perubahan ruang di kertas, kebisingan bengkel Teknik Mesin, presensi ganda, serta mengusulkan konsep 'E-Mading di website' berisi event, denah, dan dosen.",
              "Narasumber 3 — Dika (sekelas dengan Ali, UKM olahraga): mengandalkan grup WA & PJ mata kuliah dan mengusulkan notifikasi perubahan/pembatalan jadwal minimal H-1 jam agar penghuni kos jauh tidak terlanjur datang.",
            ],
            en: [
              "Interviewee 1 — Ali (2026 intake, 3–4 months in Malang, BEM volunteer): highlighted slow website updates, outdated lecturer directory, SIPEJAR–WA–Drive fragmentation, child-practicum confusion, and proposed a monthly KTI/essay calendar with department filters.",
              "Interviewee 2 — Jadid (same class, futsal/football club): reported Computer Lab clashes with research, broken PCs, paper room notes, Mechanical Engineering workshop noise, dual attendance, and proposed a website 'E-Mading' with events, room map, and lecturer directory.",
              "Interviewee 3 — Dika (same class, sports club): relied on WhatsApp/class reps and proposed class-change/cancellation alerts at least 1 hour ahead to save commute time for distant boarding-house students.",
            ],
          },
        },
        secondaryCollection: {
          title: { id: "Data Sekunder (Audit Kanal Eksisting & Competitive Analysis)", en: "Secondary Data (Channel Audit & Competitive Analysis)" },
          details: {
            id: [
              "Audit ekosistem informasi eksisting mahasiswa FPsi UM: website resmi fakultas, Instagram BEM Psikologi, grup WhatsApp kelas, SIPEJAR, dan SIAKAD.",
              "Pembandingan layanan informasi ruangan fakultas lain di lingkungan UM (seperti yang disinggung pewawancara/narasumber terkait portal penjadwalan ruang Fakultas Teknik) serta standar papan akademik modern.",
            ],
            en: [
              "Audit of existing FPsi UM student channels: faculty website, BEM Instagram, class WhatsApp groups, SIPEJAR, and SIAKAD.",
              "Benchmarking room-scheduling portals at peer faculties (including UM Engineering room visibility noted during interviews) and modern academic dashboards.",
            ],
          },
          competitiveAnalysis: [
            {
              competitor: "Website Resmi Fakultas Eksisting",
              strength: { id: "Menjadi kanal resmi institusi dan memuat arsip artikel/jurnal fakultas.", en: "Official institutional source hosting faculty news and journal archives." },
              gap: { id: "Pembaruan konten lambat, belum memuat status ruang/Lab Komputer real-time, direktori dosen belum mutakhir, tanpa kalender lomba terfilter.", en: "Slow content updates, no real-time room/lab PC availability, outdated lecturer directory, no filtered competition calendar." },
            },
            {
              competitor: "Instagram BEM & Grup WhatsApp",
              strength: { id: "Distribusi pengumuman cepat dan dekat dengan keseharian mahasiswa.", en: "Fast announcement reach aligned with daily student communication." },
              gap: { id: "Informasi lomba dan perubahan kelas cepat tertimbun pesan/algoritma, tidak terstruktur per bulan atau per rumpun ilmu.", en: "Competition and schedule notices get buried by chat/feeds with no monthly calendar or track filtering." },
            },
            {
              competitor: "SIPEJAR & SIAKAD UM",
              strength: { id: "Platform resmi universitas untuk KRS, nilai, presensi digital, dan perkuliahan daring.", en: "Official university platforms for enrollment, grades, digital attendance, and LMS." },
              gap: { id: "Tidak dirancang sebagai papan e-mading fakultas, denah ruang fisik, status PC lab, atau direktori lomba akademik.", en: "Not designed as a faculty e-mading, physical room map, lab PC tracker, or academic competition hub." },
            },
          ],
        },
        analysisPipeline: [
          {
            stage: { id: "1. Transkrip User Interview (Ali, Jadid, Dika)", en: "1. User Interview Transcripts (Ali, Jadid, Dika)" },
            items: {
              id: [
                "Ketiga narasumber semester 1 baru mengakses Lab Komputer (mata kuliah statistika) sebagai satu-satunya fasilitas lab.",
                "Perubahan ruangan diketahui reaktif dari dosen atau kertas tempelan kelas.",
                "Info lomba KTI/esai sangat dibutuhkan sebagai modal skripsi namun tersebar di IG BEM & broadcast kakak tingkat.",
              ],
              en: [
                "All three freshmen used the Computer Lab (for statistics) as their sole lab facility in semester 1.",
                "Room changes were learned reactively from lecturers or classroom paper notes.",
                "KTI/essay competition info is valued as thesis preparation but buried in BEM Instagram & senior broadcasts.",
              ],
            },
          },
          {
            stage: { id: "2. Klaster Affinity Diagram (8 Pain Points)", en: "2. Affinity Diagram Clusters (8 Pain Points)" },
            items: {
              id: [
                "Klaster Informasi & Event: Website out-of-date (#1) + direktori dosen usang (#4) + info lomba tersebar.",
                "Klaster Ruang & Lab: Bentrok jadwal Lab Komputer & kesiapan unit PC (#2) + penjadwalan manual kertas (#3).",
                "Klaster Kebijakan & Lingkungan Kampus: Kebisingan bengkel Teknik Mesin (#5), fragmentasi SIPEJAR/WA/Drive (#6), presensi SIAKAD vs kertas (#7), dan transparansi praktikum anak SD/TPA (#8).",
              ],
              en: [
                "Info & Events Cluster: Outdated website (#1), outdated lecturer directory (#4), scattered competition posts.",
                "Rooms & Labs Cluster: Lab booking clashes & broken PCs (#2), manual paper room scheduling (#3).",
                "Campus Policy & Physical Cluster: Mechanical workshop noise (#5), SIPEJAR/WA/Drive split (#6), SIAKAD vs. paper attendance (#7), and unexplained SD/TPA child practicum (#8).",
              ],
            },
          },
          {
            stage: { id: "3. Hasil Riset & 4 Solusi Utama", en: "3. Research Findings & 4 Core Solutions" },
            items: {
              id: [
                "Model mental yang diharapkan pengguna adalah 'E-Mading Digital' di website yang mudah dipindai dalam sekali lihat.",
                "Empat fitur prioritas langsung menjawab pain points #1–#4, sedangkan pain points #5–#8 diakomodasi jujur di halaman Panduan Akademik & FAQ Maba.",
              ],
              en: [
                "Users envisioned a structured, scannable 'Digital E-Mading' notice board on the web.",
                "Four priority features directly solve pain points #1–#4, while #5–#8 are honestly accommodated inside the Freshmen Academic Guide & FAQ.",
              ],
            },
          },
        ],
        defineMatrix: [
          {
            pov: {
              id: "Mahasiswa baru Psikologi UM (semester 1, belum tergabung organisasi) membutuhkan papan informasi digital resmi yang selalu mutakhir, karena website lama lambat diperbarui dan direktori dosen tidak akurat sehingga memaksa PJ bertanya ke kakak tingkat.",
              en: "First-year Psychology UM students without organizational networks need an up-to-date official notice board, because the legacy website lags and the lecturer directory has wrong photos and missing new faculty.",
            },
            hmw: {
              id: "Bagaimana kita menyatukan event fakultas real-time, denah ruangan, dan direktori profil/kontak dosen terverifikasi ke dalam antarmuka E-Mading Digital yang rapi dan mudah dipindai?",
              en: "How might we unify real-time faculty events, a campus room map, and a verified lecturer directory into one scannable Digital E-Mading?",
            },
            researchQuestion: {
              id: "Struktur tata letak papan informasi dan atribut profil dosen apa yang paling cepat membantu mahasiswa baru mengenali ruangan dan menghubungi dosen resmi?",
              en: "Which notice-board layout and lecturer profile fields help freshmen locate rooms and official lecturer contacts fastest?",
            },
          },
          {
            pov: {
              id: "Mahasiswa baru yang tinggal di kos jauh dan menggunakan Lab Komputer untuk mata kuliah statistika membutuhkan kepastian jadwal ruang dan status unit PC sebelum berangkat, karena bentrok penelitian dan catatan kertas memicu perubahan kelas mendadak.",
              en: "Freshmen commuting from distant boarding houses who use the Computer Lab for statistics need advance room and PC-readiness clarity, because research clashes and paper logs cause sudden class relocations.",
            },
            hmw: {
              id: "Bagaimana kita menampilkan okupansi ruang & jumlah unit PC Lab Komputer siap pakai secara real-time sekaligus mengirim notifikasi perubahan/pembatalan kelas minimal H-1 jam?",
              en: "How might we display real-time room occupancy and working Lab PC counts alongside H-1 hour class-change/cancellation alerts?",
            },
            researchQuestion: {
              id: "Indikator visual ketersediaan unit PC dan format peringatan H-1 jam seperti apa yang paling jelas mencegah mahasiswa datang sia-sia atau lupa membawa laptop pribadi?",
              en: "Which PC-readiness indicators and H-1 hour alert formats best prevent wasted commutes and inform students when to bring personal laptops?",
            },
          },
          {
            pov: {
              id: "Mahasiswa baru yang ingin aktif membangun portofolio KTI/esai menuju skripsi membutuhkan katalog lomba yang terkurasi, karena info di Instagram BEM dan grup WhatsApp cepat tertimbun dan tidak terfilter per jurusan.",
              en: "Freshmen aiming to build KTI/essay portfolios for their thesis need a curated competition hub, because BEM Instagram posts and WhatsApp broadcasts get buried and lack discipline filters.",
            },
            hmw: {
              id: "Bagaimana kita merancang kalender lomba akademik bulanan dengan filter rumpun ilmu Psikologi (Klinis, Pendidikan, PIO, Sosial, Perkembangan) yang langsung menunjukkan relevansi dan tenggat?",
              en: "How might we design a monthly academic competition calendar with 5 Psychology track filters that immediately highlight relevance and deadlines?",
            },
            researchQuestion: {
              id: "Apakah kombinasi kalender bulanan dan chip filter rumpun ilmu mempercepat mahasiswa baru menemukan lomba KTI/esai yang sesuai dibandingkan menelusuri media sosial?",
              en: "Does pairing a monthly calendar with psychology-track filter chips help freshmen discover relevant KTI/essay competitions faster than social feeds?",
            },
          },
          {
            pov: {
              id: "Mahasiswa baru mengalami kebingungan terhadap alur praktikum observasi anak (SD/TPA), variasi penggunaan SIPEJAR/Drive, presensi SIAKAD/kertas, serta kebisingan bengkel Teknik Mesin di sebelah gedung.",
              en: "Freshmen feel confused by SD/TPA child-observation practicums, inconsistent SIPEJAR/Drive/attendance methods, and noise from the neighbouring Mechanical Engineering workshop.",
            },
            hmw: {
              id: "Bagaimana kita menyediakan halaman Panduan Akademik & FAQ Maba yang transparan menjelaskan prosedur fakultas dan jalur eskalasi sarpras tanpa menjanjikan solusi teknis di luar cakupan portal?",
              en: "How might we provide a transparent Freshmen Academic Guide & FAQ explaining faculty procedures and facilities escalation without overclaiming software fixes?",
            },
            researchQuestion: {
              id: "Apakah pengelompokan panduan praktikum, ekosistem SIAKAD/SIPEJAR, dan info sarpras dalam satu halaman FAQ mampu menjawab kebingungan orientasi maba dalam < 1 menit?",
              en: "Does grouping practicum SOPs, SIAKAD/SIPEJAR guides, and facilities info into one FAQ resolve freshman orientation questions in under 1 minute?",
            },
          },
        ],
      },
      solution: {
        featureDecisions: [
          {
            feature: { id: "E-Mading Digital & Kalender Lomba Terfilter (Layar 1)", en: "Digital E-Mading & Filtered Competition Calendar (Screen 1)" },
            rationale: { id: "Menjawab Pain Point #1 dan usulan kalender lomba Ali/Jadid melalui grid asimetris 3 kolom Swiss Editorial, alert banner H-1 jam di puncak halaman, serta chip filter 5 rumpun ilmu Psikologi.", en: "Solves Pain Point #1 and Ali/Jadid's E-Mading & competition requests via a 3-column Swiss Editorial grid, top H-1 hour alert banner, and 5 psychology-track chips." },
          },
          {
            feature: { id: "Ketersediaan Lab Komputer Real-Time & Direktori Dosen Terverifikasi (Layar 2)", en: "Real-Time Computer Lab Telemetry & Verified Faculty Directory (Screen 2)" },
            rationale: { id: "Menjawab Pain Point #2 & #4 secara langsung lewat peta kursi PC siap pakai (mint vs offline), indikator bentrok penelitian, serta direktori dosen dengan foto mutakhir & kontak resmi UM.", en: "Directly solves Pain Points #2 & #4 with live lab seat availability (mint vs. offline), research-booking flags, and a verified lecturer directory with official UM contacts." },
          },
          {
            feature: { id: "Denah Ruangan Interaktif & Panduan Akademik / FAQ Maba (Layar 3)", en: "Campus Room Map & Freshmen Academic Guide / FAQ (Screen 3)" },
            rationale: { id: "Menjawab Pain Point #3 (pengganti catatan kertas) sekaligus menampung Pain Point #5–#8 secara jujur melalui panduan praktikum anak SD/TPA, tautan SIAKAD/SIPEJAR, dan kanal eskalasi kebisingan ruang.", en: "Replaces paper room logs (Pain Point #3) while transparently accommodating Pain Points #5–#8 via SD/TPA practicum SOPs, SIAKAD/SIPEJAR links, and facilities escalation paths." },
          },
        ],
        scopeRestraints: [
          {
            item: { id: "Kebisingan Bengkel Teknik Mesin di Sebelah Gedung (Pain Point #5)", en: "Noise from Neighbouring Mechanical Engineering Workshop (Pain Point #5)" },
            reason: { id: "Merupakan kendala fisik/tata letak gedung universitas. Portal hanya menampilkan lokasi ruang alternatif di Denah dan jalur pelaporan sarpras, bukan mengklaim menghilangkan polusi suara.", en: "A physical campus layout issue. The portal surfaces quiet alternative rooms on the map and facilities reporting channels rather than claiming to eliminate noise." },
          },
          {
            item: { id: "Penyeragaman LMS SIPEJAR / WhatsApp / Google Drive & Presensi SIAKAD (Pain Points #6 & #7)", en: "Standardizing SIPEJAR / WhatsApp / Google Drive & SIAKAD Attendance (Pain Points #6 & #7)" },
            reason: { id: "Merupakan kewenangan kebijakan akademik UM dan preferensi mengajar dosen. Portal berfungsi sebagai jembatan informasi & tautan cepat resmi, bukan pengganti SIPEJAR atau SIAKAD.", en: "Governed by university academic policy and lecturer preferences. The portal acts as a clear orientation hub and quick-link bridge rather than replacing SIPEJAR or SIAKAD." },
          },
          {
            item: { id: "Tata Laksana Kemitraan Praktikum Anak SD/TPA & Perbaikan Hardware PC Lab (Pain Points #2 & #8)", en: "SD/TPA Child-Practicum Administration & Lab PC Hardware Repair (Pain Points #2 & #8)" },
            reason: { id: "Portal mempublikasikan panduan prosedur praktikum bagi maba dan menampilkan laporan status PC dari teknisi lab agar mahasiswa tahu kapan perlu membawa laptop pribadi.", en: "The portal publishes transparent practicum guidelines and surfaces technician-reported PC availability so students know when to bring personal laptops." },
          },
        ],
        sitemap: {
          root: "Portal Informasi & Layanan Akademik FPsi UM (Responsive Web)",
          branches: [
            {
              title: { id: "1. Autentikasi Mahasiswa UM", en: "1. UM Student Auth" },
              children: {
                id: ["Masuk SSO / Email @students.um.ac.id", "Preferensi Offering & Mata Kuliah", "Langganan Notifikasi H-1 Jam"],
                en: ["SSO / @students.um.ac.id Sign-In", "Offering & Course Preferences", "H-1 Hour Alert Subscriptions"],
              },
            },
            {
              title: { id: "2. E-Mading & Lomba", en: "2. E-Mading & Competitions" },
              children: {
                id: ["Alert Strip Perubahan Jadwal H-1 Jam", "Feed Event & Pengumuman Real-Time", "Kalender Lomba KTI/Esai + Filter 5 Rumpun"],
                en: ["H-1 Hour Schedule Alert Strip", "Real-Time Faculty Events Feed", "Monthly KTI/Essay Calendar + 5 Track Filters"],
              },
            },
            {
              title: { id: "3. Lab Komputer & Dosen", en: "3. Computer Labs & Faculty" },
              children: {
                id: ["Okupansi Lab (Kuliah vs Penelitian)", "Status Unit PC Siap Pakai (Seat Grid)", "Direktori Profil & Kontak Dosen Terverifikasi"],
                en: ["Lab Occupancy (Lecture vs. Research)", "Working PC Seat Grid Telemetry", "Verified Lecturer Profile & Contact Directory"],
              },
            },
            {
              title: { id: "4. Denah & Panduan Maba", en: "4. Room Map & Freshmen Guide" },
              children: {
                id: ["Denah Lantai & Ruang Pengganti", "SOP Praktikum Observasi Anak (SD/TPA)", "FAQ SIAKAD, SIPEJAR, Presensi & Sarpras"],
                en: ["Floor Map & Relocated Rooms", "Child-Observation Practicum SOP (SD/TPA)", "SIAKAD, SIPEJAR, Attendance & Facilities FAQ"],
              },
            },
          ],
        },
        userFlows: [
          {
            title: { id: "Alur A — Autentikasi, Cek Status Lab Komputer & Notifikasi H-1 Jam", en: "Flow A — Authentication, Computer Lab Check & H-1 Hour Alerts" },
            description: {
              id: "Alur mahasiswa baru masuk menggunakan akun kampus, mengecek okupansi Lab Komputer & jumlah PC siap pakai, hingga berlangganan notifikasi H-1 jam dengan jalur look-back wajib pada setiap Decision.",
              en: "Freshman flow from campus authentication to checking Computer Lab occupancy/PC readiness and enabling H-1 hour alerts with mandatory Decision look-back loops.",
            },
            steps: [
              { id: "fp-a1", type: "start", label: { id: "Start: Akses Portal E-Mading FPsi UM", en: "Start: Open FPsi UM E-Mading Portal" } },
              { id: "fp-a2", type: "page", label: { id: "Page: Masuk Akun Mahasiswa UM (SSO / Email UM)", en: "Page: UM Student Sign-In (SSO / UM Email)" } },
              {
                id: "fp-a3",
                type: "decision",
                label: { id: "Decision: Autentikasi Akun UM Berhasil?", en: "Decision: UM Account Authentication Successful?" },
                lookBack: {
                  id: "Look-back (Gagal): Tampilkan pesan kredensial tidak cocok / mode tamu terbatas → kembali ke Halaman Masuk.",
                  en: "Look-back (Failed): Show credential error / limited guest option → return to Sign-In Page.",
                },
              },
              { id: "fp-a4", type: "page", label: { id: "Page: Beranda E-Mading (Alert Banner H-1 Jam)", en: "Page: E-Mading Home (H-1 Hour Alert Banner)" } },
              { id: "fp-a5", type: "interaction", label: { id: "Interaction: Buka Tab Lab Komputer & Filter Offering/Hari", en: "Interaction: Open Labs Tab & Filter Offering/Day" } },
              {
                id: "fp-a6",
                type: "decision",
                label: { id: "Decision: Lab Tersedia & Unit PC Mencukupi?", en: "Decision: Lab Available & Working PCs Sufficient?" },
                lookBack: {
                  id: "Look-back (Bentrok / PC Terbatas): Tampilkan status 'Bawa Laptop Pribadi' + tautan ruang pengganti di Denah → aktifkan Notifikasi H-1 Jam.",
                  en: "Look-back (Clashing / Limited PCs): Show 'Bring Personal Laptop' flag + relocated room on Map → enable H-1 Hour Alerts.",
                },
              },
              { id: "fp-a7", type: "end", label: { id: "End: Jadwal Pasti & Notifikasi H-1 Jam Aktif", en: "End: Schedule Confirmed & H-1 Hour Alert Active" } },
            ],
          },
          {
            title: { id: "Alur B — Eksplorasi Kalender Lomba, Direktori Dosen & Panduan Praktikum", en: "Flow B — Competition Calendar, Lecturer Directory & Practicum Guide" },
            description: {
              id: "Alur pencarian lomba KTI/esai per rumpun ilmu Psikologi, pencarian kontak dosen terverifikasi, serta akses Panduan Akademik Maba.",
              en: "Discovery flow for psychology-track KTI/essay competitions, verified lecturer contacts, and the Freshmen Academic Guide.",
            },
            steps: [
              { id: "fp-b1", type: "start", label: { id: "Start: Navigasi Menu Utama Portal", en: "Start: Portal Top Navigation" } },
              { id: "fp-b2", type: "page", label: { id: "Page: Kalender Lomba Akademik Bulanan", en: "Page: Monthly Academic Competition Calendar" } },
              { id: "fp-b3", type: "interaction", label: { id: "Interaction: Pilih Bulan & Filter Rumpun (Klinis/Pendidikan/PIO/Sosial/Perkembangan)", en: "Interaction: Select Month & Track Filter (Clinical/Educational/I-O/Social/Dev)" } },
              {
                id: "fp-b4",
                type: "decision",
                label: { id: "Decision: Ditemukan Lomba Sesuai Rumpun?", en: "Decision: Matching Track Competitions Found?" },
                lookBack: {
                  id: "Look-back (Kosong): Tampilkan Empty State + tombol 'Reset Filter / Lihat Bulan Berikutnya' → kembali ke Pemilihan Filter.",
                  en: "Look-back (Empty): Show Empty State + 'Reset Filter / Next Month' → return to Filter Selection.",
                },
              },
              { id: "fp-b5", type: "page", label: { id: "Page: Detail Lomba / Direktori Dosen / Panduan Praktikum Anak SD-TPA", en: "Page: Competition Detail / Lecturer Directory / SD-TPA Practicum Guide" } },
              { id: "fp-b6", type: "end", label: { id: "End: Info Terverifikasi & Tautan Resmi Diperoleh", en: "End: Verified Info & Official Links Obtained" } },
            ],
          },
        ],
        designSystem: {
          systemName: "Faculty of Psychology UM — Swiss Editorial Portal",
          aestheticNote: {
            id: "Dashboard akademik bergaya Swiss Editorial flat 2D tanpa gradasi, tanpa glassmorphism, dan tanpa bayangan berat—mengandalkan kanvas off-white, kartu putih murni berbatas 1px hairline, tipografi disiplin, dan angka tabular-nums.",
            en: "Flat 2D Swiss Editorial academic dashboard with zero decorative gradients, glassmorphism, or heavy shadows—relying on cool off-white canvas, 1px hairline borders, disciplined typography, and tabular-nums.",
          },
          primaryColors: [
            { name: "Institutional Navy (Primary)", token: "primary", hex: "#1B3B82", usage: { id: "Tombol aksi utama, tanggal kalender aktif, dan latar banner peringatan perubahan jadwal H-1 jam.", en: "Primary actions, active calendar dates, and solid H-1 hour urgent schedule alert banner." } },
            { name: "Navy Hover", token: "primary-hover", hex: "#152E66", usage: { id: "Status hover tombol primer dan tautan institusi berprioritas tinggi.", en: "Hover state for primary buttons and high-priority institutional actions." } },
            { name: "Primary Soft Tint", token: "primary-soft", hex: "#EDF2FE", usage: { id: "Latar chip filter aktif, baris tabel terpilih, dan lencana kategori rumpun ilmu.", en: "Active filter chip fills, selected table rows, and psychology-track badges." } },
          ],
          secondaryColors: [
            { name: "Live Teal-Mint (Secondary)", token: "secondary", hex: "#0F766E", usage: { id: "Indikator telemetri langsung, status ruang/Lab Komputer tersedia, dan lencana data dosen terverifikasi.", en: "Live telemetry indicators, available room/lab status, and verified faculty badges." } },
            { name: "Mint Seat & Live BG", token: "mint-seat", hex: "#92F0DC", usage: { id: "Tile kursi PC siap pakai di Lab Komputer (teks #003733; latar badge #CCFBF1 / #F0FDFA).", en: "Available Lab PC seat tiles (text #003733; badge surfaces #CCFBF1 / #F0FDFA)." } },
            { name: "Urgent Yellow (Secondary Alert)", token: "urgent", hex: "#FACC15", usage: { id: "Sorotan label pengumuman mendesak H-1 jam di atas banner Navy (teks #1B3B82).", en: "Urgent H-1 hour badge highlight over Navy banners (text #1B3B82)." } },
            { name: "Deadline Highlight", token: "deadline", hex: "#FEF08A", usage: { id: "Penanda tenggat pendaftaran lomba KTI/esai pada kalender bulanan (teks #854D0E).", en: "Competition registration deadline pills on the monthly calendar (text #854D0E)." } },
            { name: "Reserved / Research Clash", token: "reserved", hex: "#FFF7ED", usage: { id: "Penanda Lab Komputer dipakai penelitian atau ruang terbatas (stroke & teks #C2410C).", en: "Flags Computer Labs booked for research or restricted seats (stroke & text #C2410C)." } },
          ],
          neutralColors: [
            { name: "Editorial Canvas", token: "canvas", hex: "#F7F9FC", usage: { id: "Latar belakang utama halaman dashboard desktop 1440×900.", en: "Primary cool off-white canvas on 1440×900 desktop." } },
            { name: "Pure White Card", token: "surface", hex: "#FFFFFF", usage: { id: "Permukaan kartu E-Mading, tabel jadwal, dan direktori dosen.", en: "E-Mading cards, schedule tables, and faculty directory cards." } },
            { name: "Hairline Border", token: "border-default", hex: "#E5EAF1", usage: { id: "Garis pembatas tipis 1px antar kartu dan sel tabel (#CBD5E1 untuk border kuat).", en: "1px hairline dividers on cards and tables (#CBD5E1 for strong dividers)." } },
            { name: "Primary Ink", token: "text-primary", hex: "#0F172A", usage: { id: "Judul seksi, nama dosen, dan kode ruang (#475569 sekunder, #64748B muted).", en: "Section headings, lecturer names, and room codes (#475569 secondary, #64748B muted)." } },
          ],
          typography: [
            { role: "Display Metric", fontFamily: "Plus Jakarta Sans", size: "36px / 40px", weight: "700", tracking: "-0.02em", sample: { id: "20 dari 40 PC Siap", en: "20 of 40 PCs Ready" } },
            { role: "Headline LG / MD", fontFamily: "Plus Jakarta Sans", size: "20–22px / 26px", weight: "700", tracking: "-0.02em", sample: { id: "E-Mading & Kalender Lomba", en: "E-Mading & Competition Calendar" } },
            { role: "Title MD & Body MD", fontFamily: "Inter", size: "13–14px / 18–20px", weight: "400–600", sample: { id: "Pengantar Statistika · Ruang B 3.12 · 09:40–11:20", en: "Intro to Statistics · Room B 3.12 · 09:40–11:20" } },
            { role: "Eyebrow Index", fontFamily: "Inter", size: "11px / 14px", weight: "600", tracking: "+0.08em", sample: { id: "01 · KOMPETISI & E-MADING", en: "01 · COMPETITIONS & E-MADING" } },
          ],
          iconography: {
            library: "Lucide Icons (1.5–1.75px stroke, geometric flat 2D)",
            guidelines: {
              id: [
                "Ukuran 16–18px pada tombol, header tabel, dan chip filter agar proporsional dengan skala Inter 12–14px.",
                "Status lab dan notifikasi menggabungkan dot hidup (#10B981) + ikon + teks literal (tidak bergantung pada warna saja).",
                "Gaya garis bersih tanpa fill dekoratif atau efek glow.",
              ],
              en: [
                "16–18px sizing inside buttons, table headers, and filter chips matching the 12–14px Inter scale.",
                "Lab status and alerts pair live dots (#10B981) + icons + literal labels (never hue-only).",
                "Crisp stroke geometry with zero decorative glows or fills.",
              ],
            },
            categories: {
              id: ["Akademik & E-Mading (Calendar, Megaphone, Bell)", "Ruang & Lab PC (Monitor, MapPin, CheckCircle2)", "Direktori & Kontak (Users, Mail, Building2)", "Panduan Maba (BookOpen, HelpCircle, ExternalLink)"],
              en: ["Academic & E-Mading (Calendar, Megaphone, Bell)", "Rooms & Lab PCs (Monitor, MapPin, CheckCircle2)", "Directory & Contact (Users, Mail, Building2)", "Freshmen Guide (BookOpen, HelpCircle, ExternalLink)"],
            },
          },
          buttons: [
            {
              variant: "primary",
              name: { id: "Primary — Institutional Action", en: "Primary — Institutional Action" },
              label: { id: "Aktifkan Notifikasi H-1 Jam", en: "Enable H-1 Hour Alerts" },
              bgHex: "#1B3B82",
              textHex: "#FFFFFF",
              radius: "8px",
              specs: { id: "Fill Institutional Navy #1B3B82 (hover #152E66), radius 8px, transisi 100ms ease-out untuk CTA utama portal.", en: "Solid Institutional Navy #1B3B82 (hover #152E66), 8px radius, 100ms ease-out transition." },
            },
            {
              variant: "primary",
              name: { id: "Primary — Live Telemetry Action", en: "Primary — Live Telemetry Action" },
              label: { id: "Cek Status Kursi Lab PC", en: "Inspect Live Lab PC Seats" },
              bgHex: "#0F766E",
              textHex: "#FFFFFF",
              radius: "8px",
              specs: { id: "Aksen sekunder-aktif Teal #0F766E khusus aksi konfirmasi ketersediaan ruang & lab real-time.", en: "Live Teal #0F766E accent dedicated to real-time room & lab availability actions." },
            },
            {
              variant: "secondary",
              name: { id: "Secondary — Hairline Surface Button", en: "Secondary — Hairline Surface Button" },
              label: { id: "Salin Email Resmi UM", en: "Copy Official UM Email" },
              bgHex: "#FFFFFF",
              textHex: "#0F172A",
              borderHex: "#E5EAF1",
              radius: "8px",
              specs: { id: "Permukaan #FFFFFF dengan border 1px #E5EAF1 (hover #F8FAFC), untuk aksi sekunder tabel & kartu dosen.", en: "#FFFFFF surface with 1px #E5EAF1 border (hover #F8FAFC) for secondary table & directory actions." },
            },
            {
              variant: "secondary",
              name: { id: "Secondary — Filter Chip Pill", en: "Secondary — Filter Chip Pill" },
              label: { id: "Psikologi Klinis · KTI", en: "Clinical Psychology · KTI" },
              bgHex: "#EDF2FE",
              textHex: "#1B3B82",
              borderHex: "#CBD5E1",
              radius: "9999px",
              specs: { id: "Pill radius penuh 9999px untuk penyaringan 5 rumpun ilmu Psikologi dan kategori lomba.", en: "Full 9999px pill radius for filtering 5 Psychology tracks and competition types." },
            },
          ],
        },
        screens: [
          {
            id: "fp-screen-1-desktop",
            name: { id: "01. E-Mading & Kalender Lomba (Desktop)", en: "01. Academic Portal & E-Mading (Desktop)" },
            viewport: "desktop",
            dimensions: "1440 × 900 px",
            lofiImage: "/case-studies/pendidikan/lofi/desktop/01-emading.png",
            hifiImage: "/case-studies/pendidikan/hifi/desktop/01-emading.png",
            summary: { id: "Dashboard grid asimetris 3 kolom (1.32fr · 0.92fr · 1.06fr) memuat alert H-1 jam, kalender lomba bulanan terfilter 5 rumpun, dan pengumuman event real-time.", en: "Asymmetric 3-column grid (1.32fr · 0.92fr · 1.06fr) pairing H-1 hour alerts, monthly 5-track competition calendar, and real-time faculty notices." },
            lofiBlocks: {
              id: ["Top navbar + pencarian global + lonceng notifikasi", "Alert banner perubahan jadwal kelas penuh di atas", "Grid 3 kolom: Kalender Lomba, Feed Event, Widget Lab", "Tautan cepat SIAKAD & SIPEJAR"],
              en: ["Top navbar + global search + notification bell", "Full-width top class-change alert banner", "3-column grid: Competitions, Events Feed, Lab Widget", "Quick links to SIAKAD & SIPEJAR"],
            },
            hifiHighlights: {
              id: ["Banner Navy solid #1B3B82 + badge Urgent #FACC15", "Pill tenggat lomba #FEF08A + chip filter 5 rumpun #EDF2FE", "Kartu putih murni 1px hairline #E5EAF1 di atas kanvas #F7F9FC"],
              en: ["Solid Navy #1B3B82 alert banner + Urgent #FACC15 pill", "#FEF08A competition deadline badges + #EDF2FE track filters", "Pure-white 1px hairline #E5EAF1 cards on #F7F9FC canvas"],
            },
          },
          {
            id: "fp-screen-2-desktop",
            name: { id: "02. Status Lab Komputer & Direktori Dosen (Desktop)", en: "02. Labs & Verified Faculty Directory (Desktop)" },
            viewport: "desktop",
            dimensions: "1440 × 900 px",
            lofiImage: "/case-studies/pendidikan/lofi/desktop/02-labs-directory.png",
            hifiImage: "/case-studies/pendidikan/hifi/desktop/02-labs-directory.png",
            summary: { id: "Telemetri ketersediaan kursi PC Lab Komputer (kuliah vs penelitian) berdampingan dengan direktori dosen terverifikasi dan kontak resmi.", en: "Live Computer Lab PC seat telemetry (lecture vs. research) paired with the verified lecturer directory and official contacts." },
            lofiBlocks: {
              id: ["Header status Lab Komputer & ringkasan unit siap pakai", "Matriks slot kursi PC (tersedia / dipakai / rusak)", "Pencarian & filter rumpun direktori dosen", "Tabel/kartu profil dosen dengan jadwal bimbingan"],
              en: ["Computer Lab status header & ready PC summary", "PC seat matrix (available / reserved / offline)", "Faculty directory search & track filters", "Lecturer profile table/cards with office hours"],
            },
            hifiHighlights: {
              id: ["Grid kursi PC Mint #92F0DC vs Reserved #FFF7ED vs Offline #E2E8F0", "Badge ● Live #10B981 & label status Data Terverifikasi #0F766E", "Tipografi tabular-nums untuk jumlah kursi & jam layanan"],
              en: ["Mint #92F0DC vs. Reserved #FFF7ED vs. Offline #E2E8F0 PC grid", "● Live #10B981 telemetry dot & Verified #0F766E badges", "Strict tabular-nums on seat counts and schedules"],
            },
          },
          {
            id: "fp-screen-3-desktop",
            name: { id: "03. Denah Ruang & Panduan Maba (Desktop)", en: "03. Campus Room Map & Freshmen Guide (Desktop)" },
            viewport: "desktop",
            dimensions: "1440 × 900 px",
            lofiImage: "/case-studies/pendidikan/lofi/desktop/03-map-guide.png",
            hifiImage: "/case-studies/pendidikan/hifi/desktop/03-map-guide.png",
            summary: { id: "Denah lantai gedung Psikologi UM untuk melacak ruang pengganti ditambah pusat Panduan Akademik & FAQ transparan (praktikum anak SD/TPA, SIAKAD/SIPEJAR, sarpras).", en: "Interactive floor map for relocated rooms alongside the transparent Freshmen Guide & FAQ (SD/TPA child practicum, SIAKAD/SIPEJAR, facilities)." },
            lofiBlocks: {
              id: ["Switcher lantai gedung & legenda warna ruang", "Kanvas denah ruang kelas, Lab Komputer & area sekitar", "Panel Panduan Maba: Praktikum Anak, SIAKAD/SIPEJAR, Presensi", "Kotak transparansi batas layanan & eskalasi sarpras"],
              en: ["Floor switcher & room status legend", "Floor map canvas highlighting labs & relocated rooms", "Freshmen Guide accordion: Child Practicum, LMS, Attendance", "Scope boundary note & facilities escalation channel"],
            },
            hifiHighlights: {
              id: ["Denah flat vektor berbatas presisi + sorotan ruang pindah", "Akordeon FAQ terstruktur dengan eyebrow index (+0.08em)", "Kotak catatan batas kebijakan kampus yang jujur"],
              en: ["Crisp flat vector floor map highlighting relocated rooms", "Structured FAQ accordions with +0.08em eyebrow indices", "Honest campus-policy scope disclaimer callout"],
            },
          },
          {
            id: "fp-screen-1-tablet",
            name: { id: "01. E-Mading & Kalender Lomba (Tablet)", en: "01. Academic Portal & E-Mading (Tablet)" },
            viewport: "tablet",
            dimensions: "768 × 1024 px",
            lofiImage: "/case-studies/pendidikan/lofi/tablet/01-emading.png",
            hifiImage: "/case-studies/pendidikan/hifi/tablet/01-emading.png",
            summary: { id: "Adaptasi 2 kolom untuk tablet agar kalender lomba dan feed E-Mading tetap nyaman dipindai tanpa scroll horizontal.", en: "2-column tablet adaptation preserving scannable competition calendars and E-Mading feeds with zero horizontal scroll." },
            lofiBlocks: {
              id: ["Header ringkas + alert banner H-1 jam", "Grid 2 kolom adaptif (Kalender + Event)", "Widget Lab Komputer di baris bawah"],
              en: ["Compact header + H-1 hour alert banner", "Adaptive 2-column grid (Calendar + Events)", "Computer Lab widget stacked below"],
            },
            hifiHighlights: {
              id: ["Skala metrik responsif tanpa kehilangan struktur Swiss Editorial", "Chip filter rumpun mudah disentuh di layar sentuh tablet"],
              en: ["Responsive metric scaling preserving Swiss Editorial grid", "Touch-ready psychology-track filter chips"],
            },
          },
          {
            id: "fp-screen-2-tablet",
            name: { id: "02. Lab Komputer & Direktori Dosen (Tablet)", en: "02. Labs & Verified Faculty Directory (Tablet)" },
            viewport: "tablet",
            dimensions: "768 × 1024 px",
            lofiImage: "/case-studies/pendidikan/lofi/tablet/02-labs-directory.png",
            hifiImage: "/case-studies/pendidikan/hifi/tablet/02-labs-directory.png",
            summary: { id: "Tata letak bertumpuk vertikal dengan panel status Lab Komputer di atas dan grid 2 kolom direktori dosen terverifikasi di bawah.", en: "Stacked tablet layout with Computer Lab telemetry on top and a 2-column verified faculty directory below." },
            lofiBlocks: {
              id: ["Ringkasan PC Lab & filter offering", "Grid kursi PC responsif", "Grid 2 kolom kartu dosen"],
              en: ["Lab PC summary & offering filters", "Responsive PC seat grid", "2-column lecturer card grid"],
            },
            hifiHighlights: {
              id: ["Indikator Mint #92F0DC tetap terpisah tegas dari slot Offline", "Tombol salin email resmi mudah diakses satu ketukan"],
              en: ["Clear Mint #92F0DC vs. Offline seat separation", "1-tap official UM email copy action"],
            },
          },
          {
            id: "fp-screen-3-tablet",
            name: { id: "03. Denah Ruang & Panduan Maba (Tablet)", en: "03. Campus Room Map & Freshmen Guide (Tablet)" },
            viewport: "tablet",
            dimensions: "768 × 1024 px",
            lofiImage: "/case-studies/pendidikan/lofi/tablet/03-map-guide.png",
            hifiImage: "/case-studies/pendidikan/hifi/tablet/03-map-guide.png",
            summary: { id: "Denah kampus lebar penuh diikuti daftar akordeon Panduan Praktikum Anak SD/TPA dan FAQ ekosistem belajar UM.", en: "Full-width campus floor map followed by SD/TPA practicum and UM learning-ecosystem FAQ accordions." },
            lofiBlocks: {
              id: ["Panel denah penuh + switcher lantai", "Daftar akordeon 4 topik panduan maba"],
              en: ["Full-width map panel + floor switcher", "4-topic freshmen guide accordion list"],
            },
            hifiHighlights: {
              id: ["Keterbacaan label ruang tetap tajam pada lebar 768px", "Hierarki tipografi Inter 13px menjaga kenyamanan baca"],
              en: ["Sharp room code legibility at 768px width", "13px Inter body hierarchy for effortless reading"],
            },
          },
          {
            id: "fp-screen-1-mobile",
            name: { id: "01. E-Mading & Kalender Lomba (Mobile)", en: "01. Academic Portal & E-Mading (Mobile)" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/pendidikan/lofi/mobile/01-emading.png",
            hifiImage: "/case-studies/pendidikan/hifi/mobile/01-emading.png",
            summary: { id: "Versi saku untuk cek cepat notifikasi perubahan kelas H-1 jam sebelum berangkat dari kos, agenda lomba terfilter, dan bottom nav 4 tab.", en: "Pocket view for checking H-1 hour class changes before leaving the boarding house, filtered competitions, and 4-tab bottom navigation." },
            lofiBlocks: {
              id: ["Sticky alert banner H-1 jam di puncak", "Bar chip rumpun ilmu scroll horizontal", "Kartu agenda lomba & event 1 kolom", "Bottom navigation bar 4 menu"],
              en: ["Sticky top H-1 hour alert banner", "Horizontal-scroll psychology track chips", "Single-column event & competition cards", "4-tab mobile bottom navigation"],
            },
            hifiHighlights: {
              id: ["Metrik mobile 28px Plus Jakarta Sans tetap kontras & ringkas", "Alert Navy #1B3B82 langsung terbaca saat membuka di ponsel"],
              en: ["28px mobile Plus Jakarta Sans display metrics", "Immediate Navy #1B3B82 H-1 hour alert visibility"],
            },
          },
          {
            id: "fp-screen-2-mobile",
            name: { id: "02. Lab Komputer & Direktori Dosen (Mobile)", en: "02. Labs & Verified Faculty Directory (Mobile)" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/pendidikan/lofi/mobile/02-labs-directory.png",
            hifiImage: "/case-studies/pendidikan/hifi/mobile/02-labs-directory.png",
            summary: { id: "Cek cepat apakah Lab Komputer sedang dipakai penelitian dan akses sekali ketuk kontak dosen resmi bagi PJ kelas.", en: "Quick check for Computer Lab research clashes and 1-tap official lecturer contact access for class reps." },
            lofiBlocks: {
              id: ["Kartu ringkasan PC siap pakai + catatan bawa laptop", "Pencarian cepat nama dosen", "Daftar 1 kolom kartu dosen + tombol kontak"],
              en: ["Ready PC summary card + laptop advisory", "Quick lecturer name search", "Single-column lecturer cards + contact CTA"],
            },
            hifiHighlights: {
              id: ["Badge status PC Mint/Reserved langsung terlihat di atas fold", "Kartu dosen ringkas tanpa tabel yang terpotong"],
              en: ["Mint/Reserved PC badges visible above the fold", "Clean stacked lecturer cards with no clipped tables"],
            },
          },
          {
            id: "fp-screen-3-mobile",
            name: { id: "03. Denah Ruang & Panduan Maba (Mobile)", en: "03. Campus Room Map & Freshmen Guide (Mobile)" },
            viewport: "mobile",
            dimensions: "390 × 844 px",
            lofiImage: "/case-studies/pendidikan/lofi/mobile/03-map-guide.png",
            hifiImage: "/case-studies/pendidikan/hifi/mobile/03-map-guide.png",
            summary: { id: "Panduan lokasi ruang pindah saat mahasiswa baru sudah berada di koridor gedung beserta FAQ praktikum & SIAKAD/SIPEJAR.", en: "On-the-go relocated room finder inside the faculty building plus practicum and SIAKAD/SIPEJAR FAQs." },
            lofiBlocks: {
              id: ["Peta lantai ringkas + pin ruang tujuan", "Akordeon FAQ Maba satu kolom", "Tautan cepat keluar ke SIAKAD & SIPEJAR"],
              en: ["Compact floor map + destination pin", "Single-column Freshmen FAQ accordion", "Quick outbound links to SIAKAD & SIPEJAR"],
            },
            hifiHighlights: {
              id: ["Kontras tinggi untuk pemindaian cepat di koridor kampus", "Transparansi cakupan layanan tetap tampil utuh di layar kecil"],
              en: ["High legibility for hallway navigation", "Full policy/scope transparency preserved on small screens"],
            },
          },
        ],
        prototypeLinks: {
          figmaUrl: "https://www.figma.com/",
          figmaLabel: { id: "Buka Prototype Figma — Portal FPsi UM", en: "Open Figma Prototype — FPsi UM Portal" },
          liveDemoUrl: "/prototypes/portal-psikologi/index.html",
          liveDemoLabel: { id: "Jalankan Live Demo React/Vite (Portal FPsi UM)", en: "Launch React/Vite Live Demo (FPsi UM Portal)" },
          embedNote: {
            id: "Working Prototype React/Vite telah dibundel dan disematkan langsung di /prototypes/portal-psikologi/index.html. Anda dapat mengganti figmaUrl dengan tautan publik Figma.",
            en: "The React/Vite Working Prototype is bundled and embedded directly at /prototypes/portal-psikologi/index.html. You can replace figmaUrl with your public Figma link.",
          },
        },
      },
      testing: {
        statusBadge: { id: "Protokol Siap — Menunggu Sesi Uji Maba", en: "Protocol Ready — Awaiting Freshmen Sessions" },
        statusNote: {
          id: "Skenario pengujian T1–T6, lembar observasi, dan instrumen SUS disiapkan untuk evaluasi langsung bersama 5–8 mahasiswa baru Fakultas Psikologi UM (termasuk validasi ulang dengan narasumber awal). Belum ada angka SUS partisipan yang diklaim sebelum uji berlangsung; tabel iterasi mencatat perbaikan visual dari Lo-Fi ke Hi-Fi & Working Prototype.",
          en: "Task scenarios T1–T6, observation sheets, and the SUS questionnaire are ready for testing with 5–8 Faculty of Psychology UM freshmen (including follow-up validation with initial interviewees). No participant SUS scores are claimed prior to testing; the iteration table logs visual upgrades from Lo-Fi to Hi-Fi & Prototype.",
        },
        metrics: [
          { name: "Task Completion Rate", target: ">= 90%", description: { id: "Persentase mahasiswa baru menyelesaikan T1–T6 secara mandiri pada desktop & mobile.", en: "Percentage of freshmen completing T1–T6 independently on desktop & mobile." } },
          { name: "Time on Task", target: "<= 30 dtk (T1, T3)", description: { id: "Kecepatan menemukan perubahan jadwal H-1 jam, jumlah PC siap pakai, dan kontak dosen resmi.", en: "Speed finding H-1 hour schedule changes, working PC counts, and official lecturer contacts." } },
          { name: "Error Rate", target: "<= 1 error/tugas", description: { id: "Salah klik menu saat berpindah antara Lab Komputer, Denah Ruang, dan Panduan Praktikum.", en: "Navigation slips switching among Computer Labs, Room Map, and Practicum Guide." } },
          { name: "SUS Score", target: ">= 70 (Grade B-)", description: { id: "Evaluasi kegunaan portal E-Mading secara keseluruhan menggunakan 10 item SUS.", en: "Overall E-Mading portal usability evaluated via the 10-item SUS scale." } },
        ],
        tasks: [
          { code: "T1", scenario: { id: "Temukan pengumuman perubahan jadwal kelas H-1 jam hari ini di beranda E-Mading dan identifikasi ruang penggantinya.", en: "Locate today's H-1 hour class-change notice on the E-Mading home and identify the relocated room." }, successCriteria: { id: "Pengguna menemukan banner & kode ruang pengganti dalam <= 20 detik.", en: "User identifies the alert & relocated room code within <= 20s." }, metricFocus: { id: "Time on Task & Scannability", en: "Time on Task & Scannability" } },
          { code: "T2", scenario: { id: "Cek apakah Lab Komputer sedang dipakai penelitian hari ini, berapa unit PC yang siap dipakai, lalu aktifkan notifikasi H-1 jam.", en: "Check whether the Computer Lab is booked for research today, verify ready PC counts, and enable H-1 hour alerts." }, successCriteria: { id: "Pengguna menyebutkan jumlah PC siap pakai & menyalakan toggle notifikasi.", en: "User states working PC count & toggles H-1 hour alerts." }, metricFocus: { id: "Completion & Comprehension", en: "Completion & Comprehension" } },
          { code: "T3", scenario: { id: "Saring Kalender Lomba Akademik untuk mencari lomba KTI/esai rumpun Psikologi Klinis pada bulan berjalan.", en: "Filter the Monthly Competition Calendar for Clinical Psychology KTI/essay contests this month." }, successCriteria: { id: "Filter rumpun & kategori aktif, detail tenggat lomba terbuka dengan benar.", en: "Track & type filters applied; deadline details opened accurately." }, metricFocus: { id: "Time on Task & Error Rate", en: "Time on Task & Error Rate" } },
          { code: "T4", scenario: { id: "Cari profil dosen baru pada Direktori Dosen Terverifikasi dan salin alamat email resmi UM beliau.", en: "Search for a new lecturer in the Verified Faculty Directory and copy their official UM email." }, successCriteria: { id: "Profil ditemukan, status 'Data Terverifikasi' terbaca, dan email disalin.", en: "Profile found, verified status recognized, and email copied." }, metricFocus: { id: "Completion & Trust Clarity", en: "Completion & Trust Clarity" } },
          { code: "T5", scenario: { id: "Buka Denah Ruangan untuk mengetahui posisi ruang kuliah pengganti dibanding gedung/bengkel sekitar.", en: "Open the Campus Room Map to locate the relocated classroom relative to adjacent buildings." }, successCriteria: { id: "Pengguna menemukan lantai & posisi ruang tanpa kebingungan.", en: "User locates the floor & room position accurately." }, metricFocus: { id: "Spatial Clarity & Completion", en: "Spatial Clarity & Completion" } },
          { code: "T6", scenario: { id: "Cari penjelasan resmi mengapa ada subjek anak (SD/TPA) di gedung fakultas serta panduan perbedaan presensi SIAKAD vs kertas.", en: "Find the official explanation for SD/TPA child participants in the building and the SIAKAD vs. paper attendance guide." }, successCriteria: { id: "Pengguna menemukan kedua jawaban di menu Panduan Akademik & FAQ Maba dalam <= 45 detik.", en: "User locates both answers in the Freshmen Guide & FAQ within <= 45s." }, metricFocus: { id: "Findability & SUS", en: "Findability & SUS" } },
        ],
        iterations: [
          {
            area: { id: "Visibilitas Peringatan Perubahan Jadwal H-1 Jam", en: "H-1 Hour Class-Change Alert Visibility" },
            before: { id: "Pada Lo-Fi awal, info perubahan kelas tercampur di dalam daftar pengumuman umum sehingga rawan terlewat oleh maba yang terburu-buru.", en: "In early Lo-Fi, class changes sat inside the general announcement feed where hurried freshmen could miss them." },
            after: { id: "Dipindahkan menjadi Alert Banner penuh warna Institutional Navy (#1B3B82) dengan pill Urgent (#FACC15) di puncak E-Mading lintas Desktop, Tablet, dan Mobile.", en: "Elevated into a full-width Institutional Navy (#1B3B82) alert banner with Urgent (#FACC15) badges pinned atop Desktop, Tablet, and Mobile." },
            userRationale: { id: "Menjawab kebutuhan kritis Dika agar mahasiswa kos jauh langsung melihat status kelas batal/pindah dalam 3 detik pertama.", en: "Directly answers Dika's need for distant commuters to spot cancelled/moved classes within the first 3 seconds." },
          },
          {
            area: { id: "Visualisasi Status Unit PC Lab Komputer", en: "Computer Lab PC Readiness Visualization" },
            before: { id: "Lo-Fi awal hanya mencantumkan teks status ruang 'Terisi / Kosong' tanpa menunjukkan kondisi kelayakan unit PC.", en: "Initial Lo-Fi showed only 'Occupied / Free' room text without PC hardware readiness." },
            after: { id: "Ditambahkan metrik 'X of Y PC Siap' (tabular-nums) beserta seat grid Mint (#92F0DC) vs Offline (#E2E8F0) dan catatan 'Bawa laptop pribadi' saat unit terbatas.", en: "Added tabular 'X of Y PCs Ready' telemetry with Mint (#92F0DC) vs. Offline (#E2E8F0) seat grids and personal-laptop advisories." },
            userRationale: { id: "Menjawab temuan Jadid bahwa sebagian PC di Lab Komputer tidak berfungsi sehingga mahasiswa butuh kepastian sebelum berangkat.", en: "Addresses Jadid's report of broken Lab PCs so students know beforehand whether to carry laptops." },
          },
          {
            area: { id: "Kejujuran Cakupan Solusi pada Panduan & FAQ Maba", en: "Honest Scope Boundaries in Freshmen Guide & FAQ" },
            before: { id: "Sketsa awal berpotensi memberi kesan portal mampu menggantikan SIPEJAR/SIAKAD atau menghilangkan kebisingan bengkel.", en: "Early sketches risked implying the portal replaced SIPEJAR/SIAKAD or solved workshop noise." },
            after: { id: "Disusun seksi khusus Panduan & FAQ Maba dengan kotak transparansi cakupan layanan, tautan keluar resmi SIAKAD/SIPEJAR, SOP praktikum SD/TPA, dan kanal eskalasi sarpras.", en: "Added a dedicated Freshmen Guide & FAQ featuring scope disclaimers, direct SIAKAD/SIPEJAR bridges, SD/TPA practicum SOPs, and facilities escalation." },
            userRationale: { id: "Menjaga integritas riset UX agar solusi digital realistis dan tetap membantu maba menavigasi aturan fakultas.", en: "Preserves UX research integrity with realistic digital solutions while still helping freshmen navigate policies." },
          },
        ],
      },
      futureImpact: {
        points: [
          {
            dimension: { id: "Dampak Fungsionalisasi bagi Mahasiswa Baru", en: "Functional Impact for Freshmen" },
            description: { id: "Memangkas waktu adaptasi 3–4 bulan pertama mahasiswa baru dengan menyatukan 7 kanal informasi yang sebelumnya terpecah menjadi satu papan E-Mading terverifikasi, sekaligus menghemat waktu/biaya transportasi lewat notifikasi H-1 jam.", en: "Shortens the 3–4 month freshman adaptation curve by consolidating 7 fragmented channels into one verified E-Mading while saving commute time via H-1 hour alerts." },
          },
          {
            dimension: { id: "Dampak Akademik & Pengembangan Portofolio", en: "Academic & Portfolio Impact" },
            description: { id: "Kalender lomba KTI/esai bulanan yang terfilter 5 rumpun ilmu Psikologi mendorong mahasiswa baru beralih dari pola 'kupu-kupu' menuju partisipasi kompetisi akademik sejak semester awal sebagai modal skripsi.", en: "Monthly KTI/essay calendars filtered by 5 psychology tracks encourage freshmen to move beyond lecture-only routines into thesis-building competitions." },
          },
          {
            dimension: { id: "Dampak Pengembangan & Operasional Fakultas", en: "Faculty Operations & Development Impact" },
            description: { id: "Di tahap implementasi lanjutan, portal dapat diintegrasikan dengan admin tendik, teknisi Lab Komputer, dan BEM FPsi UM melalui CMS ringan serta integrasi API jadwal/SSO SIAKAD agar pembaruan ruang dan dosen selalu mutakhir.", en: "In future rollout, connecting a lightweight CMS for faculty staff, lab technicians, BEM, and SIAKAD SSO keeps room schedules, PC telemetry, and faculty directories continuously up to date." },
          },
        ],
      },
      references: [
        "Kelompok 5 PTI UM. (2026, Desember). Transkrip wawancara mendalam mahasiswa baru Fakultas Psikologi Universitas Negeri Malang angkatan 2026 (Ali, Jadid, Dika) [Dokumen Riset Primer]. Universitas Negeri Malang.",
        "Kelompok 5 PTI UM. (2026). Faculty of Psychology UM — Swiss Editorial Portal Design System [Spesifikasi Sistem Desain]. Universitas Negeri Malang.",
        "Nielsen, J. (1994). 10 usability heuristics for user interface design. Nielsen Norman Group.",
        "Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. In P. W. Jordan et al. (Eds.), Usability Evaluation in Industry (pp. 189–194). Taylor & Francis.",
        "Universitas Negeri Malang. (2026). Layanan sistem informasi akademik (SIAKAD) & sistem pengelolaan pembelajaran (SIPEJAR). https://um.ac.id",
      ],
      appendices: {
        interviewGuide: {
          id: [
            "1. Sudah berapa lama Anda berkuliah di Fakultas Psikologi UM dan aktivitas apa saja (UKM/organisasi) yang diikuti saat ini?",
            "2. Fasilitas praktikum atau laboratorium apa saja yang sudah digunakan pada semester awal, dan kendala apa yang pernah dialami?",
            "3. Bagaimana cara Anda dan kelas mengetahui informasi event fakultas, perubahan ruangan, atau pembatalan kelas selama ini?",
            "4. Bagaimana kemudahan akses profil/kontak dosen serta penggunaan SIPEJAR dan SIAKAD di kelas?",
            "5. Jika fakultas menyediakan satu portal layanan informasi digital, fitur apa yang paling Anda butuhkan sebagai mahasiswa baru?",
          ],
          en: [
            "1. How long have you studied at the Faculty of Psychology UM and what clubs/organizations are you involved in?",
            "2. Which labs or practicum facilities have you used in semester 1, and what friction have you faced?",
            "3. How do you currently learn about faculty events, room changes, or cancelled classes?",
            "4. How accessible are lecturer profiles/contacts, and how consistent are SIPEJAR and SIAKAD across courses?",
            "5. If the faculty launched one unified digital portal, which features would help you most as a freshman?",
          ],
        },
        observationSheet: {
          id: [
            "Identitas Partisipan (Anonim): M1–M8 | Profil: Mahasiswa Baru Fakultas Psikologi UM (Angkatan 2026) | Perangkat Uji: Desktop 1440px & Mobile 390px.",
            "Kolom Pencatatan per Tugas (T1–T6): Status (Sukses / Sukses dengan Bantuan / Gagal), Durasi (detik), Jumlah Error, Komentar Think-Aloud, dan Temuan UX.",
            "Fokus Observasi Kritis: Kecepatan menemukan banner H-1 jam, pemahaman indikator kursi PC Lab Komputer, akurasi filter 5 rumpun lomba, dan kejelasan Panduan Praktikum SD/TPA.",
          ],
          en: [
            "Participant ID (Anonymized): M1–M8 | Profile: Faculty of Psychology UM Freshmen (2026) | Test Devices: 1440px Desktop & 390px Mobile.",
            "Per-Task Log (T1–T6): Outcome (Pass / Assisted / Fail), Duration (s), Error Count, Think-Aloud Comments, and UX Friction.",
            "Critical Focus: H-1 hour banner noticeability, Lab PC seat comprehension, 5-track competition filter accuracy, and SD/TPA Practicum Guide findability.",
          ],
        },
        susInstrument: standardSusItems,
      },
    },
  },
];