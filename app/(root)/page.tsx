"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  MessageSquare,
  Monitor,
  Palette,
  Play,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { ContactForm } from "@/components/forms/contact-form";
import { buttonVariants } from "@/components/ui/button";
import { portfolioArtifacts } from "@/config/portfolio-artifacts";
import { caseStudies, Locale, team } from "@/config/portfolio-content";
import { teamMembers } from "@/config/team";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

const dashboardCopy = {
  id: {
    affiliationBadge: "S1 Pendidikan Teknik Informatika · Universitas Negeri Malang",
    courseBadge: "Mata Kuliah Desain UI/UX · Kelompok 5",
    lecturerLabel: "Dosen Pengampu",
    lecturerName: "Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
    scopeNote:
      "Status Proyek: Riset, Design System Stitch, & Working Prototype React/Vite Selesai (Usability Testing Terjadwal di Bab 5).",
    ctaPrimary: "Eksplorasi Studi Kasus",
    ctaSecondary: "Peta Laporan Bab 1–5",
    openFullReport: "Buka Laporan Lengkap",
    openPrototype: "Coba Prototype",
    quickInspectEyebrow: "Inspektor Cepat Dashboard",
    quickInspectTitle: "Pratinjau Interaktif Masalah, Solusi & Sistem Desain",
    quickInspectDesc:
      "Pindai keputusan desain dan arsitektur layar kedua studi kasus langsung dari beranda tanpa memuat iframe berat.",
    modeScenario: "Masalah vs. Solusi",
    modeScreens: "Pratinjau Layar & Token",
    beforeTag: "Realitas Lapangan",
    afterTag: "Keputusan Desain",
    lofiBlocksTitle: "Struktur Lo-Fi",
    hifiBlocksTitle: "Sorotan Hi-Fi Stitch",
    inspectLiveInReport: "Buka Pratinjau HTML Interaktif di Bab 4",
    mapEyebrow: "Sistematika Laporan Akademik",
    mapTitle: "Peta Bab 1–5 + Penutup & Lampiran",
    mapDesc:
      "Pilih studi kasus di kanan lalu klik bab mana saja untuk langsung melompat ke bagian laporan yang ingin diaudit.",
    chapters: [
      { id: "bab-1-overview", num: "Bab 1", title: "Project Overview", desc: "Ringkasan Empathize–Testing, durasi, peran 3 anggota, & tools." },
      { id: "bab-2-background", num: "Bab 2", title: "Background", desc: "Akar masalah lapangan, skenario Sebelum–Sesudah, & rumusan desain." },
      { id: "bab-3-research", num: "Bab 3", title: "Research (Empathize & Define)", desc: "Data primer/sekunder, kompetitor, Affinity, & POV → HMW → RQ." },
      { id: "bab-4-solution", num: "Bab 4", title: "Solution (Ideate & Prototype)", desc: "Scope Restraint, Sitemap, User Flow Look-Back, Design System, & Live Embed." },
      { id: "bab-5-testing", num: "Bab 5", title: "Testing & Iterasi", desc: "Protokol tugas T1–T6, target metrik SUS, & log iterasi visual." },
      { id: "future-impact", num: "Penutup", title: "Future Impact", desc: "Dampak fungsionalisasi pengguna, implementasi kampus, & kemitraan." },
      { id: "pustaka-lampiran", num: "Pustaka", title: "APA 7 & Lampiran A–C", desc: "Daftar pustaka resmi, pedoman wawancara, observasi, & instrumen SUS." },
    ],
    contactBadge: "Evaluasi & Kolaborasi",
    contactPoints: [
      "Masukan struktur laporan Bab 1–5 untuk mata kuliah Desain UI/UX",
      "Umpan balik pengujian prototipe Safety Ride & Portal FPsi UM",
      "Kolaborasi riset pengguna dan pengembangan antarmuka di lingkungan UM",
    ],
  },
  en: {
    affiliationBadge: "B.Ed. Informatics Engineering Education · Universitas Negeri Malang",
    courseBadge: "UI/UX Design Course · Group 5",
    lecturerLabel: "Course Lecturer",
    lecturerName: "Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
    scopeNote:
      "Project Status: Research, Stitch Design Systems & React/Vite Working Prototypes Complete (Usability Testing Scheduled in Chapter 5).",
    ctaPrimary: "Explore Case Studies",
    ctaSecondary: "Report Map Ch. 1–5",
    openFullReport: "Open Full Report",
    openPrototype: "Try Prototype",
    quickInspectEyebrow: "Dashboard Quick Inspector",
    quickInspectTitle: "Interactive Preview of Problems, Solutions & Design Tokens",
    quickInspectDesc:
      "Scan design decisions and screen architecture across both case studies right from the dashboard with zero heavy initial iframes.",
    modeScenario: "Problem vs. Solution",
    modeScreens: "Screens & Design Tokens",
    beforeTag: "Field Reality",
    afterTag: "Design Decision",
    lofiBlocksTitle: "Lo-Fi Structure",
    hifiBlocksTitle: "Hi-Fi Stitch Highlights",
    inspectLiveInReport: "Open Interactive HTML Preview in Ch. 4",
    mapEyebrow: "Academic Report Architecture",
    mapTitle: "Chapter 1–5 Map + Closing & Appendices",
    mapDesc:
      "Select a case study on the right and click any chapter to jump directly to the section you want to audit.",
    chapters: [
      { id: "bab-1-overview", num: "Ch. 1", title: "Project Overview", desc: "Empathize–Testing summary, duration, 3 member roles, & tools." },
      { id: "bab-2-background", num: "Ch. 2", title: "Background", desc: "Field problem roots, Before–After scenarios, & design questions." },
      { id: "bab-3-research", num: "Ch. 3", title: "Research (Empathize & Define)", desc: "Primary/secondary data, competitors, Affinity, & POV → HMW → RQ." },
      { id: "bab-4-solution", num: "Ch. 4", title: "Solution (Ideate & Prototype)", desc: "Scope Restraint, Sitemap, Look-Back Flow, Design System, & Live Embed." },
      { id: "bab-5-testing", num: "Ch. 5", title: "Testing & Iteration", desc: "T1–T6 task scenarios, SUS metric targets, & visual iteration log." },
      { id: "future-impact", num: "Closing", title: "Future Impact", desc: "Rider/freshman functional impact, rollout, & institutional partnerships." },
      { id: "pustaka-lampiran", num: "Refs", title: "APA 7 & Appendices A–C", desc: "Verified APA 7 references, interview guide, observation sheet, & SUS." },
    ],
    contactBadge: "Evaluation & Collaboration",
    contactPoints: [
      "Academic review notes on Chapters 1–5 for the UI/UX Design course",
      "Usability feedback on Safety Ride & Faculty of Psychology UM prototypes",
      "UI/UX research and frontend collaboration inquiries at Universitas Negeri Malang",
    ],
  },
};

export default function IndexPage() {
  const { language, t } = useLanguage();
  const locale: Locale = language === "en" ? "en" : "id";
  const copy = dashboardCopy[locale];

  const industryStudy =
    caseStudies.find((study) => study.slug === "safety-ride") ?? caseStudies[0];
  const educationStudy =
    caseStudies.find((study) => study.slug === "portal-psikologi-um") ??
    caseStudies[1];

  // Quick Inspector state (lightweight, zero iframes on initial load)
  const [inspectSlug, setInspectSlug] = useState<string>(industryStudy.slug);
  const [inspectMode, setInspectMode] = useState<"scenario" | "screens">("scenario");
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [screenIdx, setScreenIdx] = useState<number>(0);

  // Report Map target project switcher
  const [mapSlug, setMapSlug] = useState<string>(industryStudy.slug);

  const inspectedStudy =
    inspectSlug === educationStudy.slug ? educationStudy : industryStudy;
  const inspectedArtifacts = portfolioArtifacts[inspectedStudy.slug];
  const inspectedAccent =
    inspectedStudy.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";
  const scenarios = inspectedArtifacts?.beforeAfterScenarios ?? [];
  const activeScenario = scenarios[scenarioIdx] ?? scenarios[0];

  // Show primary screens (5 mobile for Safety Ride; 3 desktop for FPsi UM)
  const previewScreens = inspectedStudy.report.solution.screens.filter((sc) =>
    inspectedStudy.slug === "portal-psikologi-um"
      ? sc.viewport === "desktop"
      : sc.viewport === "mobile"
  );
  const activeScreen = previewScreens[screenIdx] ?? previewScreens[0];

  const mapStudy = mapSlug === educationStudy.slug ? educationStudy : industryStudy;
  const mapAccent =
    mapStudy.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";

  const handleSelectInspectStudy = (slug: string) => {
    setInspectSlug(slug);
    setScenarioIdx(0);
    setScreenIdx(0);
  };

  return (
    <ClientPageWrapper>
      {/* ================================================================ */}
      {/* 1. ACADEMIC SWISS-EDITORIAL HERO                                 */}
      {/* ================================================================ */}
      <section
        id="beranda"
        className="border-b border-border bg-muted/20 py-14 sm:py-20 scroll-mt-20"
      >
        <div className="container max-w-6xl space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground">
              <GraduationCap className="h-3.5 w-3.5 text-primary" />
              {copy.affiliationBadge}
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {copy.courseBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <AnimatedText
                as="h1"
                delay={0.1}
                className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight"
              >
                {t.hero.teamName}
              </AnimatedText>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#portofolio"
                  className={cn(buttonVariants({ size: "lg" }), "gap-2 rounded-xl")}
                >
                  {copy.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#peta-laporan"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 rounded-xl"
                  )}
                >
                  <BookOpen className="h-4 w-4" />
                  {copy.ctaSecondary}
                </Link>
              </div>
            </div>

            {/* Academic Accountability Metadata Card */}
            <div className="lg:col-span-4 rounded-2xl border border-border bg-card p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5 text-xs">
                <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                  {copy.lecturerLabel}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">2026</span>
              </div>
              <div className="font-heading text-base font-bold text-foreground">
                {copy.lecturerName}
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {copy.scopeNote}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="rounded-lg border border-border bg-muted/30 px-3 py-2">
                  <div className="font-heading text-lg font-bold tabular-nums text-foreground">
                    2
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {locale === "id" ? "Studi Kasus Penuh" : "Full Case Studies"}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 px-3 py-2">
                  <div className="font-heading text-lg font-bold tabular-nums text-foreground">
                    14
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {locale === "id" ? "Frame Stitch Lo/Hi-Fi" : "Stitch Lo/Hi-Fi Frames"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. FEATURED CASE STUDIES (ZERO DUPLICATE TITLES OR DOUBLE CTAs)  */}
      {/* ================================================================ */}
      <AnimatedSection
        id="portofolio"
        direction="up"
        className="container max-w-6xl space-y-6 py-12 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border pb-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              01 · {t.portfolioSection.title}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              {locale === "id"
                ? "Dua Studi Kasus Lintas Sektor"
                : "Two Cross-Sector Case Studies"}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {t.portfolioSection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {[industryStudy, educationStudy].map((study) => {
            const accent =
              study.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";
            const isMobile = study.slug === "safety-ride";
            const anchorId = isMobile ? "industri" : "pendidikan";

            return (
              <article
                key={study.slug}
                id={anchorId}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/40 scroll-mt-24"
                style={{ borderTop: `3px solid ${accent}` }}
              >
                <div className="space-y-4">
                  {/* Single clean badge row (no duplicated headers) */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: accent }}
                    >
                      {isMobile ? (
                        <Smartphone className="h-3.5 w-3.5" />
                      ) : (
                        <Monitor className="h-3.5 w-3.5" />
                      )}
                      {study.sector[locale]}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {study.status[locale]}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold leading-snug text-foreground">
                      {study.title[locale]}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {study.summary[locale]}
                    </p>
                  </div>

                  {/* Verified Research Stats Strip */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {study.stats.map((st) => (
                      <div
                        key={st.value + st.label.en}
                        className="rounded-xl border border-border bg-muted/30 p-3"
                      >
                        <div
                          className="font-heading text-xl sm:text-2xl font-bold tabular-nums"
                          style={{ color: accent }}
                        >
                          {st.value}
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                          {st.label[locale]}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Key Design System & Artifact Meta */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {study.tags[locale].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Single Primary CTA + Secondary Direct Prototype Link */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                  <Link
                    href={study.route}
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "flex-1 justify-center gap-2 rounded-lg text-white hover:opacity-95"
                    )}
                    style={{ backgroundColor: accent }}
                  >
                    <span>{copy.openFullReport}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`${study.route}#bab-4-solution`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "gap-1.5 rounded-lg"
                    )}
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{copy.openPrototype}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </AnimatedSection>

      {/* ================================================================ */}
      {/* 3. MINI INTERACTIVE QUICK INSPECTOR (LIGHTWEIGHT, ZERO IFRAMES)  */}
      {/* ================================================================ */}
      <AnimatedSection
        direction="up"
        className="container max-w-6xl space-y-5 py-8"
      >
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border pb-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                02 · {copy.quickInspectEyebrow}
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                {copy.quickInspectTitle}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {copy.quickInspectDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Project Switcher */}
              <div
                role="tablist"
                aria-label="Pilih Proyek Pratinjau"
                className="inline-flex rounded-lg border border-border bg-muted p-1"
              >
                {[industryStudy, educationStudy].map((st) => {
                  const selected = inspectSlug === st.slug;
                  const accent =
                    st.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";
                  return (
                    <button
                      key={st.slug}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => handleSelectInspectStudy(st.slug)}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "text-white shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      style={selected ? { backgroundColor: accent } : undefined}
                    >
                      {st.slug === "safety-ride" ? "Safety Ride" : "Portal FPsi UM"}
                    </button>
                  );
                })}
              </div>

              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Pilih Mode Inspeksi"
                className="inline-flex rounded-lg border border-border bg-muted p-1"
              >
                {(
                  [
                    { id: "scenario", label: copy.modeScenario, icon: Compass },
                    { id: "screens", label: copy.modeScreens, icon: Palette },
                  ] as const
                ).map((mode) => {
                  const Icon = mode.icon;
                  const selected = inspectMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setInspectMode(mode.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                        selected
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mode A: Interactive Before vs. Design Decision */}
          {inspectMode === "scenario" && activeScenario && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {scenarios.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                      idx === scenarioIdx
                        ? "border-foreground bg-muted text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {sc.tag[locale]}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20 p-4 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                    {copy.beforeTag}
                  </div>
                  <div className="font-heading text-sm font-bold text-foreground">
                    {activeScenario.title[locale]}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {activeScenario.beforeReality[locale]}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20 p-4 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    {copy.afterTag}
                  </div>
                  <div className="font-heading text-sm font-bold text-foreground">
                    {activeScenario.measurableShift[locale]}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {activeScenario.designDecision[locale]}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground pt-1">
                <span>{activeScenario.evidenceSource[locale]}</span>
                <Link
                  href={`${inspectedStudy.route}#bab-2-background`}
                  className="inline-flex items-center gap-1 font-semibold text-foreground hover:underline"
                >
                  {copy.openFullReport}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* Mode B: Lightweight Screen Architecture & Stitch Design Tokens Preview */}
          {inspectMode === "screens" && activeScreen && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {previewScreens.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScreenIdx(idx)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                      idx === screenIdx
                        ? "border-foreground bg-muted text-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {sc.name[locale]}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Screen Lo-Fi vs Hi-Fi Breakdown */}
                <div className="lg:col-span-8 rounded-xl border border-border bg-muted/20 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                      {activeScreen.name[locale]}
                    </h3>
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {activeScreen.viewport.toUpperCase()} · {activeScreen.dimensions}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {activeScreen.summary[locale]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="rounded-lg border border-dashed border-border bg-background p-3 space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        {copy.lofiBlocksTitle}
                      </div>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        {activeScreen.lofiBlocks[locale].map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-border bg-background p-3 space-y-1.5">
                      <div
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: inspectedAccent }}
                      >
                        {copy.hifiBlocksTitle}
                      </div>
                      <ul className="space-y-1 text-xs text-foreground/90">
                        {activeScreen.hifiHighlights[locale].map((h) => (
                          <li key={h} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Stitch Design Tokens Swatch Summary */}
                <div className="lg:col-span-4 flex flex-col justify-between rounded-xl border border-border bg-card p-4 space-y-4">
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-foreground">
                      {inspectedStudy.report.solution.designSystem.systemName}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        ...inspectedStudy.report.solution.designSystem.primaryColors.slice(0, 2),
                        ...inspectedStudy.report.solution.designSystem.secondaryColors.slice(0, 3),
                      ].map((color) => (
                        <div
                          key={color.token}
                          className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-[11px]"
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-sm border border-black/15"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="font-mono text-muted-foreground">
                            {color.hex}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Typography: <strong>Plus Jakarta Sans</strong> &amp;{" "}
                      <strong>Inter</strong> (tabular-nums)
                    </div>
                  </div>

                  <Link
                    href={`${inspectedStudy.route}#bab-4-solution`}
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "w-full justify-center gap-1.5 text-white hover:opacity-95"
                    )}
                    style={{ backgroundColor: inspectedAccent }}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{copy.inspectLiveInReport}</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* ================================================================ */}
      {/* 4. CLICKABLE ACADEMIC REPORT MAP (BAB 1–5 + PENUTUP & LAMPIRAN)  */}
      {/* ================================================================ */}
      <AnimatedSection
        id="peta-laporan"
        direction="up"
        className="container max-w-6xl space-y-5 py-10 scroll-mt-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              03 · {copy.mapEyebrow}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              {copy.mapTitle}
            </h2>
            <p className="max-w-2xl text-xs sm:text-sm text-muted-foreground">
              {copy.mapDesc}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih Target Studi Kasus Peta Laporan"
            className="inline-flex self-start rounded-lg border border-border bg-muted p-1"
          >
            {[industryStudy, educationStudy].map((st) => {
              const selected = mapSlug === st.slug;
              const accent =
                st.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";
              return (
                <button
                  key={st.slug}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setMapSlug(st.slug)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                    selected
                      ? "text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  style={selected ? { backgroundColor: accent } : undefined}
                >
                  {st.slug === "safety-ride" ? "Safety Ride" : "Portal FPsi UM"}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {copy.chapters.map((ch) => (
            <Link
              key={ch.id}
              href={`${mapStudy.route}#${ch.id}`}
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white"
                    style={{ backgroundColor: mapAccent }}
                  >
                    {ch.num}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <h3 className="font-heading text-sm font-bold text-foreground pt-1">
                  {ch.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {ch.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </AnimatedSection>

      {/* ================================================================ */}
      {/* 5. TEAM PREVIEW STRIP (LINKS TO INTERACTIVE /team PAGE)          */}
      {/* ================================================================ */}
      <AnimatedSection
        id="tim"
        direction="up"
        className="container max-w-6xl space-y-6 py-10 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border pb-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              04 · {t.teamSection.title}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              {team.heading[locale]}
            </h2>
            <p className="max-w-xl text-xs sm:text-sm text-muted-foreground">
              {team.subheading[locale]}
            </p>
          </div>
          <Link
            href="/team"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-2 self-start rounded-lg"
            )}
          >
            <Users className="h-4 w-4" />
            {t.teamSection.viewFull}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {teamMembers.map((member, index) => {
            const initials = member.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();

            return (
              <Link
                key={member.id}
                href="/team"
                className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground"
              >
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
                  {member.avatar ? (
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="font-heading text-sm font-bold text-foreground">
                      {initials}
                    </span>
                  )}
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="font-mono text-[10px] text-muted-foreground">
                    0{index + 1} · {member.role[locale]}
                  </div>
                  <h3 className="font-heading text-sm font-bold leading-snug text-foreground group-hover:underline">
                    {member.name}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {member.focus[locale]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </AnimatedSection>

      {/* ================================================================ */}
      {/* 6. ACADEMIC REVIEW & RESEARCH DISCUSSION (CONTACT)               */}
      {/* ================================================================ */}
      <AnimatedSection
        id="kontak"
        direction="up"
        className="container max-w-6xl py-10 mb-14 scroll-mt-20"
      >
        <div className="rounded-2xl border border-border bg-muted/30 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground">
                <MessageSquare className="h-3.5 w-3.5" />
                {copy.contactBadge}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {t.contactSection.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.contactSection.description}
              </p>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-muted-foreground">
                {copy.contactPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}