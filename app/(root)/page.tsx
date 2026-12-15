"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Monitor,
  Play,
  Smartphone,
  Users,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { ContactForm } from "@/components/forms/contact-form";
import { buttonVariants } from "@/components/ui/button";
import { portfolioArtifacts } from "@/config/portfolio-artifacts";
import {
  CaseStudy,
  caseStudies,
  Locale,
  ScreenArtifact,
} from "@/config/portfolio-content";
import { teamMembers } from "@/config/team";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

const VIEWPORT_DIMS: Record<"mobile" | "desktop", { w: number; h: number }> = {
  mobile: { w: 390, h: 844 },
  desktop: { w: 1440, h: 900 },
};

const homeCopy = {
  id: {
    affiliation: "S1 Pendidikan Teknik Informatika · Universitas Negeri Malang",
    heroTitle: "Portofolio & Laporan Riset UI/UX Kelompok 5",
    heroLead:
      "Perancangan produk digital berbasis riset lapangan nyata untuk Sektor Industri (Safety Ride Malang Raya) dan Sektor Pendidikan (Portal E-Mading Fakultas Psikologi UM).",
    lecturerLabel: "Mata Kuliah Desain UI/UX · Dosen Pengampu: Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
    ctaIndustry: "Lihat Sektor Industri",
    ctaEducation: "Lihat Sektor Pendidikan",
    readReport: "Baca Laporan Bab 1–5",
    openPrototype: "Coba Prototype",
    quickChaptersLabel: "Akses cepat bab laporan:",
    chapters: [
      { id: "bab-1-overview", label: "Bab 1 Overview" },
      { id: "bab-2-background", label: "Bab 2 Background" },
      { id: "bab-3-research", label: "Bab 3 Research" },
      { id: "bab-4-solution", label: "Bab 4 Solution" },
      { id: "bab-5-testing", label: "Bab 5 Testing" },
    ],
    previewLabel: "Pratinjau Antarmuka Sistem",
    openScreenTab: "Buka layar",
    loadingPreview: "Memuat pratinjau antarmuka…",
    fallbackBadge: "Pratinjau Struktur Antarmuka",
    fallbackNote: "Salin HTML Stitch ke public untuk merender pratinjau live:",
    teamEyebrow: "03 · Tim Penyusun",
    teamTitle: "Tiga Anggota Aktif Kelompok 5",
    teamSubtitle:
      "Kolaborasi peran dari pencetusan ide, riset wawancara lapangan, hingga arsitektur sistem desain dan integrasi web.",
    teamCta: "Detail Peran & Profil Tim",
    contactEyebrow: "04 · Diskusi & Evaluasi",
    contactTitle: "Diskusi Riset & Evaluasi Akademik",
    contactSubtitle:
      "Terbuka untuk masukan dari Ibu Shofiyah Al Idrus, S.Pd., M.Pd., dosen penguji, maupun rekan mahasiswa terkait kedua studi kasus ini.",
  },
  en: {
    affiliation: "B.Ed. Informatics Engineering Education · Universitas Negeri Malang",
    heroTitle: "Group 5 UI/UX Portfolio & Research Reports",
    heroLead:
      "Field-grounded digital product design across the Industry Sector (Safety Ride Greater Malang) and Education Sector (Faculty of Psychology UM E-Mading Portal).",
    lecturerLabel: "UI/UX Design Course · Lecturer: Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
    ctaIndustry: "Explore Industry Sector",
    ctaEducation: "Explore Education Sector",
    readReport: "Read Chapter 1–5 Report",
    openPrototype: "Try Prototype",
    quickChaptersLabel: "Jump directly to chapter:",
    chapters: [
      { id: "bab-1-overview", label: "Ch. 1 Overview" },
      { id: "bab-2-background", label: "Ch. 2 Background" },
      { id: "bab-3-research", label: "Ch. 3 Research" },
      { id: "bab-4-solution", label: "Ch. 4 Solution" },
      { id: "bab-5-testing", label: "Ch. 5 Testing" },
    ],
    previewLabel: "Live Interface Preview",
    openScreenTab: "Open screen",
    loadingPreview: "Loading interface preview…",
    fallbackBadge: "Structured UI Preview",
    fallbackNote: "Copy Stitch HTML into public to render live interactive preview:",
    teamEyebrow: "03 · Design Team",
    teamTitle: "Three Active Members of Group 5",
    teamSubtitle:
      "Focused role collaboration spanning topic ideation, primary field interviews, design systems, and web engineering.",
    teamCta: "Full Team & Role Details",
    contactEyebrow: "04 · Review & Discussion",
    contactTitle: "Academic Review & Research Discussion",
    contactSubtitle:
      "Open for evaluation notes from Ibu Shofiyah Al Idrus, S.Pd., M.Pd., examiners, or peers regarding both case studies.",
  },
};

function SystemPreviewFrame({
  study,
  locale,
  allowViewportToggle,
}: {
  study: CaseStudy;
  locale: Locale;
  allowViewportToggle: boolean;
}) {
  const copy = homeCopy[locale];
  const artifacts = portfolioArtifacts[study.slug];
  const accent =
    study.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";

  const [viewport, setViewport] = useState<"mobile" | "desktop">(
    allowViewportToggle ? "desktop" : "mobile"
  );
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isNearViewport, setIsNearViewport] = useState<boolean>(false);
  const [availability, setAvailability] = useState<
    "idle" | "checking" | "available" | "missing"
  >("idle");
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Default portal web preview to mobile layout on narrow phones so it stays crisp and readable
  useEffect(() => {
    if (!allowViewportToggle) return;
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setViewport("mobile");
    }
  }, [allowViewportToggle]);

  // Lazy mount preview only when user scrolls close to this section
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const screens: ScreenArtifact[] = study.report.solution.screens.filter(
    (sc) => sc.viewport === viewport
  );
  const activeScreen = screens[selectedIndex] ?? screens[0];
  const activeSrc = activeScreen
    ? artifacts?.screenHtmlPaths[activeScreen.id]?.hifiHtml ?? ""
    : "";

  // Check if local Stitch HTML file exists before mounting iframe
  useEffect(() => {
    if (!isNearViewport || !activeSrc) return;
    let cancelled = false;
    setAvailability("checking");
    fetch(activeSrc, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setAvailability(res.ok ? "available" : "missing");
      })
      .catch(() => {
        if (!cancelled) setAvailability("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [isNearViewport, activeSrc]);

  // Measure available width for exact proportional scaling
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const dims = VIEWPORT_DIMS[viewport];
  const maxStageHeight = viewport === "mobile" ? 520 : 420;
  const usableWidth = Math.max(240, containerWidth - 24);
  const scaleByW = Math.min(1, usableWidth / dims.w);
  const scaleByH = Math.min(1, maxStageHeight / dims.h);
  const scale = viewport === "mobile" ? Math.min(scaleByW, scaleByH) : scaleByW;
  const frameWidth = Math.round(dims.w * scale);
  const frameHeight = Math.min(maxStageHeight, Math.round(dims.h * scale));

  const handleSwitchViewport = (next: "mobile" | "desktop") => {
    setViewport(next);
    setSelectedIndex(0);
  };

  return (
    <div
      ref={wrapperRef}
      className="flex flex-col rounded-2xl border border-border bg-card overflow-hidden"
    >
      {/* Top Bar: Preview Label + Optional Desktop/Mobile Switch + Open Link */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <span className="text-xs font-semibold text-muted-foreground">
          {copy.previewLabel} ·{" "}
          <span className="font-mono text-foreground">
            {dims.w}×{dims.h}
          </span>
        </span>

        <div className="flex items-center gap-2">
          {allowViewportToggle && (
            <div
              role="group"
              aria-label="Pilih ukuran pratinjau"
              className="inline-flex rounded-lg border border-border bg-muted p-0.5"
            >
              <button
                type="button"
                onClick={() => handleSwitchViewport("desktop")}
                aria-pressed={viewport === "desktop"}
                className={cn(
                  "inline-flex min-h-[36px] sm:min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
                  viewport === "desktop"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchViewport("mobile")}
                aria-pressed={viewport === "mobile"}
                className={cn(
                  "inline-flex min-h-[36px] sm:min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
                  viewport === "mobile"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
            </div>
          )}

          {availability === "available" && activeSrc && (
            <a
              href={activeSrc}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.openScreenTab} ${activeScreen?.name[locale] ?? ""}`}
              className="inline-flex min-h-[36px] sm:min-h-[32px] items-center gap-1 rounded-md border border-border px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.openScreenTab}</span>
            </a>
          )}
        </div>
      </div>

      {/* Preview Stage */}
      <div
        ref={stageRef}
        className="flex min-h-[380px] sm:min-h-[450px] w-full items-center justify-center bg-muted/35 p-4 sm:p-6 overflow-hidden"
      >
        {availability === "available" && activeSrc ? (
          <div
            className={cn(
              "relative overflow-hidden bg-white shadow-sm",
              viewport === "mobile"
                ? "rounded-[28px] border-[6px] border-slate-900 dark:border-slate-700"
                : "rounded-lg border border-border"
            )}
            style={{ width: frameWidth, height: frameHeight }}
          >
            <iframe
              src={activeSrc}
              title={activeScreen?.name[locale] ?? study.title[locale]}
              loading="lazy"
              className="origin-top-left border-0 bg-white"
              style={{
                width: dims.w,
                height: Math.round(frameHeight / scale),
                transform: `scale(${scale})`,
              }}
            />
          </div>
        ) : availability === "missing" && activeScreen ? (
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-5 space-y-4"
            style={{ borderTop: `3px solid ${accent}` }}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span
                className="font-semibold"
                style={{ color: accent }}
              >
                {copy.fallbackBadge}
              </span>
              <span className="font-mono text-muted-foreground">
                {activeScreen.dimensions}
              </span>
            </div>
            <div className="space-y-1.5">
              <h4 className="font-heading text-base font-bold text-foreground">
                {activeScreen.name[locale]}
              </h4>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {activeScreen.summary[locale]}
              </p>
            </div>
            <ul className="space-y-1.5 text-xs text-foreground/90">
              {activeScreen.hifiHighlights[locale].map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-muted/30 px-3 py-2"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-muted-foreground">
              {copy.fallbackNote}{" "}
              <code className="font-mono text-foreground break-all">
                public{activeSrc}
              </code>
            </p>
          </div>
        ) : (
          <div className="text-xs text-muted-foreground">
            {copy.loadingPreview}
          </div>
        )}
      </div>

      {/* Screen Selector Strip (Minimum 44px touch targets on mobile) */}
      <div
        role="tablist"
        aria-label={`Pilih layar ${study.title[locale]}`}
        className="flex items-center gap-2 overflow-x-auto border-t border-border bg-card px-4 py-3"
      >
        {screens.map((sc, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={sc.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "min-h-[44px] sm:min-h-[36px] shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected
                  ? "border-transparent text-white"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
              style={isSelected ? { backgroundColor: accent } : undefined}
            >
              {sc.name[locale]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CaseStudyShowcaseSection({
  id,
  sectionNumber,
  study,
  locale,
  allowViewportToggle,
  tintedBackground,
  reverseDesktop,
}: {
  id: string;
  sectionNumber: string;
  study: CaseStudy;
  locale: Locale;
  allowViewportToggle: boolean;
  tintedBackground?: boolean;
  reverseDesktop?: boolean;
}) {
  const copy = homeCopy[locale];
  const accent =
    study.report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";

  return (
    <section
      id={id}
      className={cn(
        "border-t border-border py-20 sm:py-28 scroll-mt-20",
        tintedBackground && "bg-muted/20"
      )}
    >
      <AnimatedSection direction="up" className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Narrative Column */}
          <div
            className={cn(
              "lg:col-span-5 space-y-6",
              reverseDesktop && "lg:order-2"
            )}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                <span style={{ color: accent }}>
                  {sectionNumber} · {study.sector[locale]}
                </span>
                <span className="text-muted-foreground">/</span>
                <span className="text-muted-foreground">
                  {study.status[locale]}
                </span>
              </div>

              <h2 className="font-heading text-2xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-foreground">
                {study.title[locale]}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {study.summary[locale]}
              </p>
            </div>

            {/* Clean Typographic Research Stats (No Nested Cluttered Boxes) */}
            <dl className="grid grid-cols-3 gap-4 border-y border-border py-5">
              {study.stats.map((stat) => (
                <div key={stat.value + stat.label.en} className="space-y-1">
                  <dt
                    className="font-heading text-2xl sm:text-3xl font-bold tabular-nums"
                    style={{ color: accent }}
                  >
                    {stat.value}
                  </dt>
                  <dd className="text-[11px] sm:text-xs leading-snug text-muted-foreground">
                    {stat.label[locale]}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Primary & Secondary CTAs (44px+ Mobile Friendly) */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={study.route}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "min-h-[44px] justify-center gap-2 rounded-xl text-white hover:opacity-95"
                )}
                style={{ backgroundColor: accent }}
              >
                <span>{copy.readReport}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${study.route}#bab-4-solution`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "min-h-[44px] justify-center gap-2 rounded-xl"
                )}
              >
                <Play className="h-4 w-4" />
                <span>{copy.openPrototype}</span>
              </Link>
            </div>

            {/* Minimal Inline Chapter Links for Lecturers / Reviewers */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-medium text-muted-foreground">
                {copy.quickChaptersLabel}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                {copy.chapters.map((ch) => (
                  <Link
                    key={ch.id}
                    href={`${study.route}#${ch.id}`}
                    className="font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {ch.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Live System Visual Preview Column */}
          <div
            className={cn(
              "lg:col-span-7",
              reverseDesktop && "lg:order-1"
            )}
          >
            <SystemPreviewFrame
              study={study}
              locale={locale}
              allowViewportToggle={allowViewportToggle}
            />
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}

export default function IndexPage() {
  const { language } = useLanguage();
  const locale: Locale = language === "en" ? "en" : "id";
  const copy = homeCopy[locale];

  const industryStudy =
    caseStudies.find((study) => study.slug === "safety-ride") ?? caseStudies[0];
  const educationStudy =
    caseStudies.find((study) => study.slug === "portal-psikologi-um") ??
    caseStudies[1];

  return (
    <ClientPageWrapper>
      {/* ================================================================ */}
      {/* 1. HERO — SPACIOUS SWISS EDITORIAL OPENING                       */}
      {/* ================================================================ */}
      <section
        id="beranda"
        className="py-20 sm:py-28 lg:py-36 scroll-mt-20"
      >
        <div className="container max-w-5xl space-y-8">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-muted-foreground">
              {copy.affiliation}
            </p>
            <AnimatedText
              as="h1"
              delay={0.1}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-foreground max-w-4xl"
            >
              {copy.heroTitle}
            </AnimatedText>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              {copy.heroLead}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <Link
              href="#industri"
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-h-[48px] justify-center gap-2 rounded-xl"
              )}
            >
              <span>{copy.ctaIndustry}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#pendidikan"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-h-[48px] justify-center gap-2 rounded-xl"
              )}
            >
              <span>{copy.ctaEducation}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border-t border-border pt-6 text-xs sm:text-sm text-muted-foreground">
            {copy.lecturerLabel}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. DEDICATED SECTION: SEKTOR INDUSTRI (#industri)                */}
      {/* ================================================================ */}
      <CaseStudyShowcaseSection
        id="industri"
        sectionNumber="01"
        study={industryStudy}
        locale={locale}
        allowViewportToggle={false}
        tintedBackground={false}
        reverseDesktop={false}
      />

      {/* ================================================================ */}
      {/* 3. DEDICATED SECTION: SEKTOR PENDIDIKAN (#pendidikan)            */}
      {/* ================================================================ */}
      <CaseStudyShowcaseSection
        id="pendidikan"
        sectionNumber="02"
        study={educationStudy}
        locale={locale}
        allowViewportToggle={true}
        tintedBackground={true}
        reverseDesktop={true}
      />

      {/* ================================================================ */}
      {/* 4. DEDICATED SECTION: TIM KELOMPOK 5 (#tim)                      */}
      {/* ================================================================ */}
      <section
        id="tim"
        className="border-t border-border py-20 sm:py-28 scroll-mt-20"
      >
        <AnimatedSection direction="up" className="container max-w-6xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {copy.teamEyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                {copy.teamTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {copy.teamSubtitle}
              </p>
            </div>
            <Link
              href="/team"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "min-h-[44px] self-start md:self-auto gap-2 rounded-xl"
              )}
            >
              <Users className="h-4 w-4" />
              <span>{copy.teamCta}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member) => {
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
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 space-y-4 transition-colors hover:border-foreground/50"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-muted">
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
                      <div className="min-w-0">
                        <h3 className="font-heading text-base font-bold leading-snug text-foreground group-hover:underline">
                          {member.name}
                        </h3>
                        <p className="text-xs font-medium text-muted-foreground mt-0.5">
                          {member.role[locale]}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {member.focus[locale]}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border text-xs font-medium text-foreground inline-flex items-center gap-1.5">
                    <span>{member.sectorTag[locale]}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </AnimatedSection>
      </section>

      {/* ================================================================ */}
      {/* 5. DEDICATED SECTION: DISKUSI & EVALUASI AKADEMIK (#kontak)      */}
      {/* ================================================================ */}
      <section
        id="kontak"
        className="border-t border-border bg-muted/20 py-20 sm:py-28 scroll-mt-20"
      >
        <AnimatedSection direction="up" className="container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {copy.contactEyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                {copy.contactTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                {copy.contactSubtitle}
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </AnimatedSection>
      </section>
    </ClientPageWrapper>
  );
}