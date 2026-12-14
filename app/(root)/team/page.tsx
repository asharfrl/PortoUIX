"use client";

import { KeyboardEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Monitor,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { buttonVariants } from "@/components/ui/button";
import { Locale, LocalizedList, LocalizedText, team } from "@/config/portfolio-content";
import { teamMembers } from "@/config/team";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

type PhaseLevel = "lead" | "colead" | "contributor";

interface MemberContributionProfile {
  skills: string[];
  phases: {
    empathize: PhaseLevel;
    define: PhaseLevel;
    ideate: PhaseLevel;
    prototype: PhaseLevel;
    testing: PhaseLevel;
  };
  safetyRideTasks: LocalizedList;
  fpsiTasks: LocalizedList;
}

const memberContributions: Record<string, MemberContributionProfile> = {
  "Muhammad Ashar Farhandika Putra Farial": {
    skills: [
      "User Research",
      "Information Architecture",
      "Design Systems (Stitch)",
      "Next.js & Tailwind CSS",
      "WCAG Accessibility",
    ],
    phases: {
      empathize: "lead",
      define: "lead",
      ideate: "colead",
      prototype: "lead",
      testing: "colead",
    },
    safetyRideTasks: {
      id: [
        "Sintesis data Satlantas Polresta Malang Kota & audit kualitas data sumber lokal.",
        "Ekstraksi Design System Airy Daylight Spatial Safety dan arsitektur 5 layar mobile.",
        "Integrasi laporan akademik interaktif & prototipe React/Vite ke portofolio Next.js.",
      ],
      en: [
        "Synthesized Satlantas Polresta Malang Kota data & local source quality audits.",
        "Extracted the Airy Daylight Spatial Safety Design System and 5-screen mobile IA.",
        "Integrated the interactive academic report & React/Vite prototype into Next.js.",
      ],
    },
    fpsiTasks: {
      id: [
        "Wawancara mahasiswa baru FPsi UM (Ali, Jadid, Dika) & pemetaan 8 pain points.",
        "Penyusunan Swiss Editorial Design System & batas solusi transparan Panduan Maba.",
        "Pengembangan komponen showcase responsif Desktop/Tablet/Mobile pada `/portfolio/pendidikan`.",
      ],
      en: [
        "Interviewed FPsi UM freshmen (Ali, Jadid, Dika) & synthesized 8 pain points.",
        "Structured the Swiss Editorial Design System & transparent Freshmen Guide scope.",
        "Built the responsive Desktop/Tablet/Mobile showcase on `/portfolio/pendidikan`.",
      ],
    },
  },
  "Ahmad Naufal Rasyad": {
    skills: [
      "Interaction Design",
      "Lo-Fi Wireframing",
      "Hi-Fi Visual UI",
      "User Flow & Look-Back",
      "Sitemap Architecture",
    ],
    phases: {
      empathize: "colead",
      define: "colead",
      ideate: "lead",
      prototype: "colead",
      testing: "contributor",
    },
    safetyRideTasks: {
      id: [
        "Perancangan Sitemap mobile 5 tab dan User Flow 6 langkah lengkap dengan jalur look-back.",
        "Penyusunan Lo-Fi Wireframe 5 layar dan transformasi visual Hi-Fi Google Stitch.",
        "Penyesuaian ergonomi target sentuh 48–64px dan tombol 1-Tap Hazard Report.",
      ],
      en: [
        "Designed the 5-tab mobile Sitemap and 6-step User Flow with decision look-back loops.",
        "Produced 5-screen Lo-Fi wireframes and Google Stitch Hi-Fi visual transformations.",
        "Refined 48–64px thumb-zone ergonomics and the 1-Tap Hazard Report layout.",
      ],
    },
    fpsiTasks: {
      id: [
        "Wawancara lapangan narasumber FPsi UM dan penyusunan klaster Affinity Diagram.",
        "Perancangan Lo-Fi & Hi-Fi lintas 3 viewport (Desktop 1440px, Tablet 768px, Mobile 390px).",
        "Visualisasi peta kursi PC Lab Komputer & alert banner perubahan jadwal H-1 jam.",
      ],
      en: [
        "Conducted field interviews at FPsi UM and structured the Affinity Diagram clusters.",
        "Designed multi-viewport Lo-Fi & Hi-Fi frames (Desktop 1440px, Tablet 768px, Mobile 390px).",
        "Designed the Computer Lab PC seat telemetry grid & H-1 hour schedule alert banner.",
      ],
    },
  },
  "M. Adib Iqbal": {
    skills: [
      "Field Interviews",
      "Interactive Prototyping",
      "Usability Testing (T1–T6)",
      "SUS Evaluation",
      "Heuristic Audit",
    ],
    phases: {
      empathize: "colead",
      define: "contributor",
      ideate: "colead",
      prototype: "colead",
      testing: "lead",
    },
    safetyRideTasks: {
      id: [
        "Penyusunan skenario pengujian tugas T1–T6 dan lembar observasi pengendara motor Malang.",
        "Validasi alur klik prototipe interaktif serta pemisahan fitur MVP vs tahap lanjut.",
        "Dokumentasi log iterasi visual (kontras siang hari & lencana verifikasi laporan).",
      ],
      en: [
        "Authored T1–T6 usability task scenarios and observation sheets for Malang riders.",
        "Validated interactive prototype flows and MVP vs. future-scope boundaries.",
        "Documented visual iterations (daylight legibility & report verification badges).",
      ],
    },
    fpsiTasks: {
      id: [
        "Wawancara mendalam 3 narasumber angkatan 2026 & pencatatan transkrip observasi.",
        "Penyusunan skenario uji T1–T6 (alert H-1 jam, status PC lab, filter 5 rumpun lomba).",
        "Persiapan instrumen System Usability Scale (SUS) dan panduan evaluasi maba.",
      ],
      en: [
        "Co-conducted in-depth 2026 freshmen interviews & logged transcript observations.",
        "Authored T1–T6 test tasks (H-1 hour alert, lab PC check, 5-track competition filter).",
        "Prepared the 10-item System Usability Scale (SUS) instrument & test protocol.",
      ],
    },
  },
};

const phaseLabels: { key: keyof MemberContributionProfile["phases"]; label: string }[] = [
  { key: "empathize", label: "Empathize" },
  { key: "define", label: "Define" },
  { key: "ideate", label: "Ideate" },
  { key: "prototype", label: "Prototype" },
  { key: "testing", label: "Testing" },
];

const levelMeta: Record<PhaseLevel, { label: LocalizedText; className: string }> = {
  lead: {
    label: { id: "Lead", en: "Lead" },
    className:
      "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  },
  colead: {
    label: { id: "Co-Lead", en: "Co-Lead" },
    className:
      "border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300",
  },
  contributor: {
    label: { id: "Kontributor", en: "Contributor" },
    className: "border-border bg-muted/60 text-muted-foreground",
  },
};

const pageCopy = {
  id: {
    badge: "Kelompok 5 · S1 Pendidikan Teknik Informatika UM",
    switcherHint: "Pilih anggota (atau gunakan panah kiri/kanan) untuk melihat rincian peran",
    skillsTitle: "Keahlian & Fokus Utama",
    safetyRideTitle: "Kontribusi pada Safety Ride (Industri)",
    fpsiTitle: "Kontribusi pada Portal FPsi UM (Pendidikan)",
    matrixEyebrow: "Transparansi Kolaborasi",
    matrixTitle: "Matriks Kontribusi per Fase Design Thinking",
    matrixDesc:
      "Pembagian tanggung jawab nyata seluruh anggota aktif Kelompok 5 dari riset lapangan hingga protokol evaluasi.",
    memberCol: "Anggota Tim",
    exploreCtaTitle: "Lihat Hasil Karya Kelompok 5",
    exploreCtaDesc:
      "Telusuri dokumentasi laporan Bab 1–5 dan uji langsung prototipe kedua studi kasus kami.",
  },
  en: {
    badge: "Group 5 · B.Ed. Informatics Engineering Education, UM",
    switcherHint: "Select a member (or use Left/Right arrow keys) to inspect detailed contributions",
    skillsTitle: "Core Skills & Focus",
    safetyRideTitle: "Contributions to Safety Ride (Industry)",
    fpsiTitle: "Contributions to Faculty of Psychology UM Portal (Education)",
    matrixEyebrow: "Collaboration Accountability",
    matrixTitle: "Design Thinking Phase Contribution Matrix",
    matrixDesc:
      "Transparent role allocation across all three active Group 5 members from field research to usability testing protocols.",
    memberCol: "Team Member",
    exploreCtaTitle: "Inspect Group 5 Deliverables",
    exploreCtaDesc:
      "Audit the Chapter 1–5 academic reports and test the interactive prototypes of both case studies.",
  },
};

export default function TeamPage() {
  const { language } = useLanguage();
  const locale: Locale = language === "en" ? "en" : "id";
  const copy = pageCopy[locale];

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeMember = teamMembers[activeIndex] ?? teamMembers[0];
  const activeProfile =
    memberContributions[activeMember.name] ??
    Object.values(memberContributions)[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % teamMembers.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + teamMembers.length) % teamMembers.length);
    }
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <ClientPageWrapper>
      <div className="container max-w-6xl space-y-12 py-10 my-8">
        {/* Header */}
        <AnimatedSection direction="up" className="space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground">
            <GraduationCap className="h-3.5 w-3.5 text-primary" />
            {copy.badge}
          </span>
          <AnimatedText
            as="h1"
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            {team.heading[locale]}
          </AnimatedText>
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
            {team.subheading[locale]}
          </p>
        </AnimatedSection>

        {/* Interactive Member Spotlight */}
        <section className="space-y-4" aria-label="Spotlight Anggota Tim">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-muted-foreground">{copy.switcherHint}</div>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              0{activeIndex + 1} / 0{teamMembers.length}
            </span>
          </div>

          {/* Member Selector Tabs */}
          <div
            role="tablist"
            aria-label="Daftar Anggota Kelompok 5"
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            {teamMembers.map((member, idx) => {
              const selected = idx === activeIndex;
              const failed = imgErrors[member.id];
              return (
                <button
                  key={member.id}
                  id={`tab-${member.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${member.id}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "flex items-center gap-3.5 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-foreground bg-card shadow-sm"
                      : "border-border bg-muted/20 hover:bg-card"
                  )}
                >
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                    {member.avatar && !failed ? (
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [member.id]: true }))
                        }
                      />
                    ) : (
                      <span className="font-heading text-xs font-bold text-foreground">
                        {getInitials(member.name)}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-heading text-sm font-bold text-foreground">
                      {member.name}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {member.role[locale]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Member Spotlight Panel */}
          <div
            id={`panel-${activeMember.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeMember.id}`}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Official Portrait Slot & Core Identity */}
              <div className="lg:col-span-4 space-y-4">
                <div className="relative aspect-[4/4] w-full max-w-[260px] mx-auto lg:mx-0 overflow-hidden rounded-2xl border border-border bg-muted flex items-center justify-center">
                  {activeMember.avatar && !imgErrors[activeMember.id] ? (
                    <Image
                      src={activeMember.avatar}
                      alt={activeMember.name}
                      fill
                      sizes="260px"
                      className="object-cover"
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [activeMember.id]: true,
                        }))
                      }
                    />
                  ) : (
                    <span className="font-heading text-4xl font-bold text-muted-foreground">
                      {getInitials(activeMember.name)}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-semibold text-primary">
                    {activeMember.role[locale]}
                  </div>
                  <h2 className="font-heading text-xl font-bold leading-snug text-foreground">
                    {activeMember.name}
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground pt-1">
                    {activeMember.bio[locale]}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  {activeMember.github && (
                    <a
                      href={activeMember.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub ${activeMember.name}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "gap-1.5 h-8 text-xs"
                      )}
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {activeMember.linkedin && (
                    <a
                      href={activeMember.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn ${activeMember.name}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "gap-1.5 h-8 text-xs"
                      )}
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Skills, Design Thinking Roles & Project Contributions */}
              <div className="lg:col-span-8 space-y-6">
                {/* Skills */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {copy.skillsTitle}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProfile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Phase Role Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {phaseLabels.map((phase) => {
                    const level = activeProfile.phases[phase.key];
                    const meta = levelMeta[level];
                    return (
                      <div
                        key={phase.key}
                        className="rounded-xl border border-border bg-muted/20 p-2.5 text-center space-y-1.5"
                      >
                        <div className="text-[11px] font-semibold text-muted-foreground">
                          {phase.label}
                        </div>
                        <span
                          className={cn(
                            "inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold",
                            meta.className
                          )}
                        >
                          {meta.label[locale]}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Contributions Across Both Case Studies */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                      <Smartphone className="h-4 w-4 text-[#2563EB]" />
                      {copy.safetyRideTitle}
                    </div>
                    <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                      {activeProfile.safetyRideTasks[locale].map((task) => (
                        <li key={task} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                      <Monitor className="h-4 w-4 text-[#1B3B82]" />
                      {copy.fpsiTitle}
                    </div>
                    <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                      {activeProfile.fpsiTasks[locale].map((task) => (
                        <li key={task} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Team Contribution Matrix Table */}
        <AnimatedSection direction="up" className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {copy.matrixEyebrow}
            </div>
            <h2 className="font-heading text-2xl font-bold text-foreground">
              {copy.matrixTitle}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {copy.matrixDesc}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">{copy.memberCol}</th>
                  {phaseLabels.map((phase) => (
                    <th key={phase.key} className="px-4 py-3.5 text-center font-semibold">
                      {phase.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {teamMembers.map((member, idx) => {
                  const profile = memberContributions[member.name];
                  return (
                    <tr
                      key={member.id}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "cursor-pointer transition-colors hover:bg-muted/40",
                        idx === activeIndex && "bg-muted/30"
                      )}
                    >
                      <td className="px-5 py-4">
                        <div className="font-heading text-sm font-bold text-foreground">
                          {member.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {member.role[locale]}
                        </div>
                      </td>
                      {phaseLabels.map((phase) => {
                        const level = profile?.phases[phase.key] ?? "contributor";
                        const meta = levelMeta[level];
                        return (
                          <td key={phase.key} className="px-4 py-4 text-center">
                            <span
                              className={cn(
                                "inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                                meta.className
                              )}
                            >
                              {meta.label[locale]}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        {/* Bottom Case Study CTA */}
        <section className="rounded-2xl border border-border bg-muted/30 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-bold text-foreground">
              {copy.exploreCtaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {copy.exploreCtaDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/portfolio/industri"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-2 rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
              )}
            >
              <Smartphone className="h-4 w-4" />
              Safety Ride
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/portfolio/pendidikan"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-2 rounded-lg bg-[#1B3B82] text-white hover:bg-[#152E66]"
              )}
            >
              <Monitor className="h-4 w-4" />
              Portal FPsi UM
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </ClientPageWrapper>
  );
}