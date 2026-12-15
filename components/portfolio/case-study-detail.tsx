"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Columns2,
  Compass,
  ExternalLink,
  Figma,
  FileText,
  FlaskConical,
  GitBranch,
  Home,
  Layers,
  Maximize2,
  Monitor,
  Palette,
  Play,
  RotateCcw,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Tablet,
  Users,
  X,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { buttonVariants } from "@/components/ui/button";
import {
  portfolioArtifacts,
  toFigmaEmbedUrl,
} from "@/config/portfolio-artifacts";
import {
  CaseStudy,
  Locale,
  ScreenArtifact,
  UserFlowStep,
} from "@/config/portfolio-content";
import { teamMembers } from "@/config/team";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

interface CaseStudyDetailProps {
  study: CaseStudy;
}

interface ModalDetailState {
  eyebrow: string;
  title: string;
  sections: { heading: string; content: string | string[] }[];
}

const VIEWPORT_DIMS: Record<ScreenArtifact["viewport"], { w: number; h: number }> = {
  mobile: { w: 390, h: 844 },
  tablet: { w: 768, h: 1024 },
  desktop: { w: 1440, h: 900 },
};

const uiCopy = {
  id: {
    home: "Beranda",
    chapters: [
      { id: "bab-1-overview", label: "1. Overview" },
      { id: "bab-2-background", label: "2. Background" },
      { id: "bab-3-research", label: "3. Research" },
      { id: "bab-4-solution", label: "4. Solution" },
      { id: "bab-5-testing", label: "5. Testing" },
      { id: "future-impact", label: "Future Impact" },
      { id: "pustaka-lampiran", label: "Pustaka & Lampiran" },
    ],
    bab1: "Bab 1 — Project Overview",
    bab2: "Bab 2 — Background & Skenario Lapangan",
    bab2Sub: "Fokus murni Empathize & Define (tanpa memuat Testing).",
    bab3: "Bab 3 — Research (Empathize + Define)",
    bab4: "Bab 4 — Solution (Ideate + Prototype)",
    bab5: "Bab 5 — Testing & Iterasi",
    impact: "Penutup — Future Impact",
    refApp: "Daftar Pustaka (APA 7) & Lampiran",
    courseMeta: "Identitas Akademik",
    lecturer: "Dosen Pengampu",
    duration: "Durasi",
    teamToggle: "Peran Tim Kelompok 5 (3 Anggota) & Tools Relevan",
    beforeLabel: "Realitas Lapangan (Sebelum Desain)",
    decisionLabel: "Keputusan Desain Kelompok 5",
    impactShift: "Dampak Langsung ke Pengguna",
    sourceLabel: "Dasar Riset",
    designQuestionsToggle: "Lihat Rumusan Masalah Desain (4 Pertanyaan Kunci)",
    researchTabs: {
      collection: "1. Data & Kompetitor",
      affinity: "2. Affinity & Sintesis",
      define: "3. Define (POV → HMW → RQ)",
    },
    clickToInspect: "Klik kartu untuk detail lengkap",
    scopeTabs: {
      inScope: "Termasuk Cakupan Solusi",
      outScope: "Batasan Solusi (Scope Restraint)",
    },
    archTabs: {
      sitemap: "Sitemap Hierarki",
      flowA: "User Flow A",
      flowB: "User Flow B",
    },
    dsTabs: {
      colors: "Color (Primer & Sekunder)",
      typography: "Tipografi",
      icons: "Iconography",
      buttons: "Button (Primary & Secondary)",
    },
    showcaseTitle: "Interactive Showcase — Embedded HTML Stitch & Live Prototype",
    showcaseTabs: {
      lofi: "Lo-Fi (Live HTML)",
      hifi: "Hi-Fi (Live HTML)",
      split: "Bandingkan Lo-Fi vs Hi-Fi",
      prototype: "Working Prototype & Figma",
    },
    testingTabs: {
      metrics: "Status & Metrik SUS",
      tasks: "Skenario Tugas (T1–T6)",
      iterations: "Iterasi Visual (Sebelum–Sesudah)",
    },
    fullscreen: "Layar Penuh",
    openTab: "Buka Tab Baru",
    closeModal: "Tutup (Esc)",
    loadLiveApp: "Muat Aplikasi Prototype Interaktif",
    loadLiveHint: "Klik tombol di bawah untuk memuat aplikasi React/Vite langsung di halaman ini (lazy-loaded agar halaman tetap ringan).",
    figmaPending: "Tautan Figma Embed belum diisi. Tempelkan URL Share Figma di config/portfolio-artifacts.ts.",
    assetPending: "File HTML Stitch belum disalin ke folder public. Salin dari arsip ZIP ke path:",
    backToTop: "Kembali ke atas",
    nextCaseStudy: "Lanjutkan ke Studi Kasus Berikutnya",
    backHomeFooter: "Kembali ke Beranda Portofolio",
    appInterview: "Lampiran A — Instrumen Pedoman Wawancara",
    appObservation: "Lampiran B — Lembar Observasi Usability Testing",
    appSus: "Lampiran C — Instrumen System Usability Scale (SUS 10 Item · Skala 1–5)",
  },
  en: {
    home: "Home",
    chapters: [
      { id: "bab-1-overview", label: "1. Overview" },
      { id: "bab-2-background", label: "2. Background" },
      { id: "bab-3-research", label: "3. Research" },
      { id: "bab-4-solution", label: "4. Solution" },
      { id: "bab-5-testing", label: "5. Testing" },
      { id: "future-impact", label: "Future Impact" },
      { id: "pustaka-lampiran", label: "References & Appendices" },
    ],
    bab1: "Chapter 1 — Project Overview",
    bab2: "Chapter 2 — Background & Field Scenarios",
    bab2Sub: "Strictly Empathize & Define scope (excluding Testing).",
    bab3: "Chapter 3 — Research (Empathize + Define)",
    bab4: "Chapter 4 — Solution (Ideate + Prototype)",
    bab5: "Chapter 5 — Testing & Iteration",
    impact: "Closing — Future Impact",
    refApp: "References (APA 7) & Appendices",
    courseMeta: "Academic Metadata",
    lecturer: "Course Lecturer",
    duration: "Duration",
    teamToggle: "Group 5 Roles (3 Members) & Relevant Tools",
    beforeLabel: "Field Reality (Before Design)",
    decisionLabel: "Group 5 Design Decision",
    impactShift: "Direct User Impact",
    sourceLabel: "Research Basis",
    designQuestionsToggle: "View Design Problem Statements (4 Core Questions)",
    researchTabs: {
      collection: "1. Data & Competitors",
      affinity: "2. Affinity & Synthesis",
      define: "3. Define (POV → HMW → RQ)",
    },
    clickToInspect: "Click card to inspect full details",
    scopeTabs: {
      inScope: "Included in Product Scope",
      outScope: "Scope Restraint (Out of Scope)",
    },
    archTabs: {
      sitemap: "Sitemap Hierarchy",
      flowA: "User Flow A",
      flowB: "User Flow B",
    },
    dsTabs: {
      colors: "Color (Primary & Secondary)",
      typography: "Typography",
      icons: "Iconography",
      buttons: "Button (Primary & Secondary)",
    },
    showcaseTitle: "Interactive Showcase — Embedded Stitch HTML & Live Prototype",
    showcaseTabs: {
      lofi: "Lo-Fi (Live HTML)",
      hifi: "Hi-Fi (Live HTML)",
      split: "Compare Lo-Fi vs Hi-Fi",
      prototype: "Working Prototype & Figma",
    },
    testingTabs: {
      metrics: "Status & SUS Metrics",
      tasks: "Task Scenarios (T1–T6)",
      iterations: "Visual Iterations (Before–After)",
    },
    fullscreen: "Fullscreen",
    openTab: "Open New Tab",
    closeModal: "Close (Esc)",
    loadLiveApp: "Load Interactive Prototype App",
    loadLiveHint: "Click below to mount the React/Vite app directly inside this page (lazy-loaded to keep initial page load fast).",
    figmaPending: "Figma Embed URL not configured yet. Paste your Figma Share URL in config/portfolio-artifacts.ts.",
    assetPending: "Stitch HTML file not copied into public yet. Copy from the ZIP archive to:",
    backToTop: "Back to top",
    nextCaseStudy: "Continue to Next Case Study",
    backHomeFooter: "Back to Portfolio Home",
    appInterview: "Appendix A — Interview Guide Instrument",
    appObservation: "Appendix B — Usability Testing Observation Sheet",
    appSus: "Appendix C — System Usability Scale (SUS 10 Items · 1–5 Likert)",
  },
};

function FlowNodeBadge({ type }: { type: UserFlowStep["type"] }) {
  const styles: Record<UserFlowStep["type"], string> = {
    start: "rounded-full bg-emerald-600 text-white border-emerald-600",
    end: "rounded-full bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900",
    page: "rounded-md bg-card text-foreground border-border",
    decision:
      "rounded-md bg-amber-100 text-amber-950 border-amber-400 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700",
    interaction:
      "rounded-md bg-blue-100 text-blue-950 border-blue-400 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-700",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase",
        styles[type]
      )}
    >
      {type}
    </span>
  );
}

/**
 * ScaledDeviceIframe:
 * - Memeriksa keberadaan file HTML lokal dengan 1 HEAD request ringan agar tidak muncul halaman 404 di iframe.
 * - Menggunakan ResizeObserver untuk menskalakan viewport 1440px/768px/390px secara proporsional.
 * - Menerapkan loading="lazy" dan fallback blueprint terstruktur jika file belum ditempatkan di public/artifacts/.
 */
function ScaledDeviceIframe({
  src,
  title,
  viewport,
  mode,
  screen,
  locale,
  accentHex,
  assetPendingText,
  maxPreviewHeight = 560,
}: {
  src: string;
  title: string;
  viewport: ScreenArtifact["viewport"];
  mode: "lofi" | "hifi";
  screen: ScreenArtifact;
  locale: Locale;
  accentHex: string;
  assetPendingText: string;
  maxPreviewHeight?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [availability, setAvailability] = useState<"checking" | "available" | "missing">("checking");

  useEffect(() => {
    let cancelled = false;
    setAvailability("checking");
    fetch(src, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setAvailability(res.ok ? "available" : "missing");
      })
      .catch(() => {
        if (!cancelled) setAvailability("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dims = VIEWPORT_DIMS[viewport];
  const targetWidth = dims.w;
  const targetHeight = dims.h;
  const availableW = Math.max(260, containerWidth - 24);
  const scaleByWidth = Math.min(1, availableW / targetWidth);
  const scaleByHeight = Math.min(1, maxPreviewHeight / targetHeight);
  const scale = viewport === "mobile" ? Math.min(scaleByWidth, scaleByHeight) : scaleByWidth;
  const renderedWidth = Math.round(targetWidth * scale);
  const renderedHeight = Math.min(maxPreviewHeight, Math.round(targetHeight * scale));

  if (availability === "missing") {
    const items = mode === "lofi" ? screen.lofiBlocks[locale] : screen.hifiHighlights[locale];
    return (
      <div
        ref={containerRef}
        className={cn(
          "flex min-h-[380px] w-full flex-col justify-between rounded-xl border p-5",
          mode === "lofi"
            ? "border-dashed border-slate-400 bg-slate-50 dark:bg-slate-900"
            : "border-border bg-card"
        )}
        style={mode === "hifi" ? { borderTop: `3px solid ${accentHex}` } : undefined}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                mode === "lofi"
                  ? "border border-dashed border-slate-400 text-foreground"
                  : "text-white"
              )}
              style={mode === "hifi" ? { backgroundColor: accentHex } : undefined}
            >
              {mode === "lofi" ? "LO-FI WIREFRAME PREVIEW" : "HI-FI STITCH PREVIEW"}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {viewport.toUpperCase()} · {dims.w}×{dims.h}
            </span>
          </div>
          <div>
            <h4 className="font-heading text-base font-bold text-foreground">
              {screen.name[locale]}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {screen.summary[locale]}
            </p>
          </div>
          <ul className="space-y-1.5 pt-1">
            {items.map((item, idx) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-lg border border-border/80 bg-background/80 px-3 py-2 text-xs text-foreground"
              >
                <span className="font-mono text-[10px] font-bold text-muted-foreground mt-0.5">
                  0{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 rounded-lg border border-amber-300/80 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30 px-3 py-2.5 text-[11px] text-amber-950 dark:text-amber-200">
          <p className="font-medium">{assetPendingText}</p>
          <code className="mt-1 block font-mono text-[10px] break-all">public{src}</code>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex w-full flex-col items-center justify-center rounded-xl border border-border bg-muted/40 p-3 overflow-hidden"
    >
      {availability === "checking" ? (
        <div className="flex h-[360px] w-full items-center justify-center text-xs text-muted-foreground">
          Loading {viewport} preview…
        </div>
      ) : (
        <div
          className={cn(
            "relative overflow-hidden bg-white shadow-sm",
            viewport === "mobile"
              ? "rounded-[28px] border-[6px] border-slate-900 dark:border-slate-700"
              : "rounded-lg border border-border"
          )}
          style={{ width: renderedWidth, height: renderedHeight }}
        >
          <iframe
            src={src}
            title={title}
            loading="lazy"
            aria-label={title}
            className="origin-top-left border-0 bg-white"
            style={{
              width: targetWidth,
              height: Math.round(renderedHeight / scale),
              transform: `scale(${scale})`,
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function CaseStudyDetail({ study }: CaseStudyDetailProps) {
  const { language, t } = useLanguage();
  const locale: Locale = language === "en" ? "en" : "id";
  const copy = uiCopy[locale];
  const { report } = study;
  const artifacts = portfolioArtifacts[study.slug];
  const primaryAccent = report.solution.designSystem.primaryColors[0]?.hex ?? "#1B3B82";

  // Scroll-spy & Floating Back-to-Top state
  const [activeChapter, setActiveChapter] = useState<string>("bab-1-overview");
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Progressive disclosure states
  const [showTeamTools, setShowTeamTools] = useState<boolean>(false);
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);
  const [showDesignQuestions, setShowDesignQuestions] = useState<boolean>(false);
  const [researchTab, setResearchTab] = useState<"collection" | "affinity" | "define">("collection");
  const [scopeTab, setScopeTab] = useState<"inScope" | "outScope">("inScope");
  const [archTab, setArchTab] = useState<"sitemap" | "flowA" | "flowB">("sitemap");
  const [dsTab, setDsTab] = useState<"colors" | "typography" | "icons" | "buttons">("colors");
  const [testingTab, setTestingTab] = useState<"metrics" | "tasks" | "iterations">("metrics");
  const [openAppendix, setOpenAppendix] = useState<"interview" | "observation" | "sus" | null>(null);

  // Detail Modal & Fullscreen Iframe Modal (WCAG keyboard Escape)
  const [detailModal, setDetailModal] = useState<ModalDetailState | null>(null);
  const [fullscreenIframe, setFullscreenIframe] = useState<{ src: string; title: string } | null>(null);

  // Embedded Interactive Showcase states
  const availableViewports = useMemo(() => {
    const order: ScreenArtifact["viewport"][] = ["desktop", "tablet", "mobile"];
    return order.filter((vp) => report.solution.screens.some((s) => s.viewport === vp));
  }, [report.solution.screens]);

  const [activeViewport, setActiveViewport] = useState<ScreenArtifact["viewport"]>(
    availableViewports[0] ?? "mobile"
  );
  const filteredScreens = useMemo(
    () => report.solution.screens.filter((s) => s.viewport === activeViewport),
    [report.solution.screens, activeViewport]
  );
  const [selectedScreenId, setSelectedScreenId] = useState<string>(
    report.solution.screens[0]?.id ?? ""
  );
  const activeScreen =
    filteredScreens.find((s) => s.id === selectedScreenId) ??
    filteredScreens[0] ??
    report.solution.screens[0];

  const [showcaseTab, setShowcaseTab] = useState<"lofi" | "hifi" | "split" | "prototype">("hifi");
  const [liveProtoMounted, setLiveProtoMounted] = useState<boolean>(false);
  const [figmaMounted, setFigmaMounted] = useState<boolean>(false);

  // Scroll-Spy via IntersectionObserver
  useEffect(() => {
    const ids = copy.chapters.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [copy.chapters]);

  // Show Floating Back-to-Top button on scroll
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global Escape handler for accessible Modals & Fullscreen
  useEffect(() => {
    if (!detailModal && !fullscreenIframe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDetailModal(null);
        setFullscreenIframe(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailModal, fullscreenIframe]);

  const handleViewportChange = (vp: ScreenArtifact["viewport"]) => {
    setActiveViewport(vp);
    const first = report.solution.screens.find((s) => s.viewport === vp);
    if (first) setSelectedScreenId(first.id);
  };

  const activeHtmlPaths = activeScreen
    ? artifacts?.screenHtmlPaths[activeScreen.id] ?? {
        lofiHtml: activeScreen.lofiImage,
        hifiHtml: activeScreen.hifiImage,
      }
    : { lofiHtml: "", hifiHtml: "" };

  const activeScenario = artifacts?.beforeAfterScenarios[activeScenarioIdx];
  const figmaShareUrl = artifacts?.embedLinks.figmaShareUrl ?? report.solution.prototypeLinks.figmaUrl;
  const figmaEmbedUrl = toFigmaEmbedUrl(figmaShareUrl);
  const livePrototypeUrl =
    artifacts?.embedLinks.livePrototypeUrl ?? report.solution.prototypeLinks.liveDemoUrl;

  return (
    <ClientPageWrapper>
      <div className="container max-w-5xl py-6 my-8 space-y-10">
        {/* Semantic Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{copy.home}</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span>{study.sector[locale]}</span>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="font-medium text-foreground truncate max-w-[260px] sm:max-w-none">
            {study.title[locale]}
          </span>
        </nav>

        {/* Hero Section */}
        <AnimatedSection direction="up" className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white"
              style={{ backgroundColor: primaryAccent }}
            >
              {study.sector[locale]}
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground">
              {study.status[locale]}
            </span>
          </div>

          <AnimatedText
            as="h1"
            className="font-heading text-3xl leading-tight sm:text-4xl md:text-5xl tracking-tight"
          >
            {study.title[locale]}
          </AnimatedText>

          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            {study.summary[locale]}
          </p>

          {/* 3 Compact Research Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
            {study.stats.map((stat) => (
              <div
                key={stat.value + stat.label.en}
                className="rounded-xl border border-border bg-card p-4"
              >
                <div
                  className="font-heading text-2xl sm:text-3xl font-bold tabular-nums"
                  style={{ color: primaryAccent }}
                >
                  {stat.value}
                </div>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {stat.label[locale]}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Sticky Quick Navigation Bar with Live Scroll-Spy */}
        <nav
          aria-label="Navigasi Bab Laporan"
          className="sticky top-16 z-30 -mx-2 rounded-xl border border-border bg-background/95 px-2.5 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/85"
        >
          <div className="flex items-center gap-1 overflow-x-auto">
            {copy.chapters.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  style={isActive ? { backgroundColor: primaryAccent } : undefined}
                >
                  {chapter.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* ================================================================ */}
        {/* BAB 1: PROJECT OVERVIEW                                          */}
        {/* ================================================================ */}
        <section id="bab-1-overview" className="scroll-mt-32 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-border pb-2.5">
            <FileText className="h-5 w-5" style={{ color: primaryAccent }} />
            <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.bab1}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {report.overview.summary[locale]}
              </p>

              {/* Progressive Disclosure Accordion for Team Roles & Tools (Synced with config/team.ts) */}
              <div className="rounded-lg border border-border overflow-hidden">
                <button
                  type="button"
                  aria-expanded={showTeamTools}
                  aria-controls="panel-team-tools"
                  onClick={() => setShowTeamTools((v) => !v)}
                  className="flex w-full items-center justify-between bg-muted/40 px-4 py-3 text-left text-xs font-semibold text-foreground hover:bg-muted/70 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    {copy.teamToggle}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-muted-foreground transition-transform",
                      showTeamTools && "rotate-180"
                    )}
                  />
                </button>
                {showTeamTools && (
                  <div id="panel-team-tools" className="border-t border-border p-4 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {teamMembers.map((m) => (
                        <div
                          key={m.id}
                          className="rounded-lg border border-border p-3.5 space-y-1.5"
                        >
                          <div className="text-xs font-bold text-foreground">{m.name}</div>
                          <div className="text-[11px] font-semibold text-primary">
                            {m.role[locale]}
                          </div>
                          <div className="inline-block rounded border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {m.sectorTag[locale]}
                          </div>
                          <p className="text-[11px] leading-relaxed text-muted-foreground pt-0.5">
                            {m.focus[locale]}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-border">
                      {report.overview.tools.map((tool) => (
                        <span
                          key={tool.name}
                          className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-[11px] text-foreground"
                        >
                          <strong>{tool.name}</strong> — {tool.purpose[locale]}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {copy.courseMeta}
              </div>
              <dl className="space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">{report.overview.course[locale]}</dt>
                  <dd className="font-medium text-foreground">{report.overview.program[locale]}</dd>
                </div>
                <div className="border-t border-border pt-2">
                  <dt className="text-xs text-muted-foreground">{copy.lecturer}</dt>
                  <dd className="font-semibold text-foreground">{report.overview.lecturer}</dd>
                </div>
                <div className="border-t border-border pt-2">
                  <dt className="text-xs text-muted-foreground">{copy.duration}</dt>
                  <dd className="font-medium text-foreground">
                    {report.overview.duration[locale]} · {report.overview.group[locale]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* BAB 2: BACKGROUND + INSPEKTOR SEBELUM VS KEPUTUSAN DESAIN        */}
        {/* ================================================================ */}
        <section id="bab-2-background" className="scroll-mt-32 space-y-5">
          <div className="border-b border-border pb-2.5 space-y-0.5">
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5" style={{ color: primaryAccent }} />
              <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.bab2}</h2>
            </div>
            <p className="text-xs text-muted-foreground">{copy.bab2Sub}</p>
          </div>

          {artifacts && activeScenario && (
            <div className="rounded-xl border border-border bg-card p-5 space-y-4">
              <div
                role="tablist"
                aria-label="Skenario Sebelum dan Sesudah Desain"
                className="flex flex-wrap gap-2"
              >
                {artifacts.beforeAfterScenarios.map((sc, idx) => {
                  const selected = idx === activeScenarioIdx;
                  return (
                    <button
                      key={sc.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveScenarioIdx(idx)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                        selected
                          ? "border-transparent text-white"
                          : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                      )}
                      style={selected ? { backgroundColor: primaryAccent } : undefined}
                    >
                      {sc.tag[locale]}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
                  {activeScenario.title[locale]}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-rose-200/80 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20 p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                      {copy.beforeLabel}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-foreground/90">
                      {activeScenario.beforeReality[locale]}
                    </p>
                  </div>

                  <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20 p-4 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      {copy.decisionLabel}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-foreground/90">
                      {activeScenario.designDecision[locale]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-4 py-3 text-xs">
                  <span className="font-medium text-foreground">
                    <strong>{copy.impactShift}:</strong> {activeScenario.measurableShift[locale]}
                  </span>
                  <span className="text-muted-foreground shrink-0">
                    {copy.sourceLabel}: {activeScenario.evidenceSource[locale]}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Expandable Design Problem Statements */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <button
              type="button"
              aria-expanded={showDesignQuestions}
              aria-controls="panel-design-questions"
              onClick={() => setShowDesignQuestions((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-semibold text-foreground hover:bg-muted/40 transition-colors"
            >
              <span>{copy.designQuestionsToggle}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform",
                  showDesignQuestions && "rotate-180"
                )}
              />
            </button>
            {showDesignQuestions && (
              <div id="panel-design-questions" className="border-t border-border p-5 space-y-3">
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                  {report.background.designQuestions[locale].map((q, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/20 p-3"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-muted font-mono text-[11px] font-bold text-foreground">
                        Q{idx + 1}
                      </span>
                      <span className="text-xs sm:text-sm leading-relaxed">{q}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* BAB 3: RESEARCH (PROGRESSIVE DISCLOSURE TABS + DETAIL MODAL)     */}
        {/* ================================================================ */}
        <section id="bab-3-research" className="scroll-mt-32 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2.5">
            <div className="flex items-center gap-2.5">
              <ClipboardList className="h-5 w-5" style={{ color: primaryAccent }} />
              <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.bab3}</h2>
            </div>

            <div
              role="tablist"
              aria-label="Tab Riset"
              className="inline-flex rounded-lg border border-border bg-muted p-1"
            >
              {(["collection", "affinity", "define"] as const).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={researchTab === tab}
                  onClick={() => setResearchTab(tab)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                    researchTab === tab
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {copy.researchTabs[tab]}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {report.research.approach[locale]}
          </p>

          {researchTab === "collection" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                  <h3 className="font-heading text-sm font-bold text-foreground">
                    {report.research.primaryCollection.title[locale]}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {report.research.primaryCollection.details[locale].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                  <h3 className="font-heading text-sm font-bold text-foreground">
                    {report.research.secondaryCollection.title[locale]}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {report.research.secondaryCollection.details[locale].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {report.research.secondaryCollection.competitiveAnalysis.map((comp) => (
                  <button
                    key={comp.competitor}
                    type="button"
                    onClick={() =>
                      setDetailModal({
                        eyebrow: "Competitive Analysis",
                        title: comp.competitor,
                        sections: [
                          {
                            heading: locale === "id" ? "Kelebihan" : "Strengths",
                            content: comp.strength[locale],
                          },
                          {
                            heading: locale === "id" ? "Kesenjangan yang Dijawab" : "Identified Gap",
                            content: comp.gap[locale],
                          },
                        ],
                      })
                    }
                    className="group rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-foreground">
                        {comp.competitor}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {comp.gap[locale]}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {researchTab === "affinity" && (
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground">{copy.clickToInspect}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {report.research.analysisPipeline.map((stage) => (
                  <button
                    key={stage.stage.en}
                    type="button"
                    onClick={() =>
                      setDetailModal({
                        eyebrow: "Research Synthesis Pipeline",
                        title: stage.stage[locale],
                        sections: [
                          {
                            heading: locale === "id" ? "Rincian Temuan" : "Detailed Findings",
                            content: stage.items[locale],
                          },
                        ],
                      })
                    }
                    className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="space-y-2.5">
                      <div className="font-heading text-sm font-bold text-foreground">
                        {stage.stage[locale]}
                      </div>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {stage.items[locale].slice(0, 2).map((item, idx) => (
                          <li key={idx} className="line-clamp-2 leading-relaxed">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                      <span>
                        {stage.items[locale].length}{" "}
                        {locale === "id" ? "poin temuan" : "findings"}
                      </span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {researchTab === "define" && (
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground">{copy.clickToInspect}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.research.defineMatrix.map((row, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setDetailModal({
                        eyebrow: `Define Matrix #0${idx + 1}`,
                        title: row.hmw[locale],
                        sections: [
                          { heading: "POV Statement", content: row.pov[locale] },
                          { heading: "How Might We (HMW)", content: row.hmw[locale] },
                          {
                            heading: "Research Question (Turunan HMW)",
                            content: row.researchQuestion[locale],
                          },
                        ],
                      })
                    }
                    className="group rounded-xl border border-border bg-card p-5 text-left space-y-2.5 transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] font-bold text-foreground">
                        HMW #0{idx + 1}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <div className="text-sm font-semibold leading-snug text-foreground">
                      {row.hmw[locale]}
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      <strong>RQ:</strong> {row.researchQuestion[locale]}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ================================================================ */}
        {/* BAB 4: SOLUTION (SCOPE, SITEMAP/FLOW, DESIGN SYSTEM, EMBED)      */}
        {/* ================================================================ */}
        <section id="bab-4-solution" className="scroll-mt-32 space-y-8">
          <div className="flex items-center gap-2.5 border-b border-border pb-2.5">
            <Layers className="h-5 w-5" style={{ color: primaryAccent }} />
            <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.bab4}</h2>
          </div>

          {/* 4.1 Scope Restraint Switcher */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-base font-bold">
                4.1{" "}
                {locale === "id"
                  ? "Keputusan Fitur & Batasan Solusi"
                  : "Feature Decisions & Scope Restraint"}
              </h3>
              <div
                role="tablist"
                className="inline-flex rounded-lg border border-border bg-muted p-1"
              >
                {(["inScope", "outScope"] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={scopeTab === tab}
                    onClick={() => setScopeTab(tab)}
                    className={cn(
                      "rounded-md px-3 py-1 text-xs font-semibold transition-colors",
                      scopeTab === tab
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {copy.scopeTabs[tab]}
                  </button>
                ))}
              </div>
            </div>

            {scopeTab === "inScope" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {report.solution.featureDecisions.map((item) => (
                  <div
                    key={item.feature.en}
                    className="rounded-lg border border-border bg-muted/20 p-3.5"
                  >
                    <div className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item.feature[locale]}</span>
                    </div>
                    <p className="mt-1.5 pl-6 text-xs leading-relaxed text-muted-foreground">
                      {item.rationale[locale]}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {report.solution.scopeRestraints.map((item) => (
                  <div
                    key={item.item.en}
                    className="rounded-lg border border-amber-300/80 bg-amber-50/40 dark:border-amber-800 dark:bg-amber-950/20 p-3.5"
                  >
                    <div className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-foreground">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span>{item.item[locale]}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {item.reason[locale]}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4.2 Sitemap & User Flow Switcher */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-heading text-base font-bold">
                <GitBranch className="h-4 w-4" style={{ color: primaryAccent }} />
                4.2 Sitemap &amp; User Flow (Look-Back Decision)
              </h3>
              <div
                role="tablist"
                className="inline-flex rounded-lg border border-border bg-muted p-1"
              >
                {(["sitemap", "flowA", "flowB"] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={archTab === tab}
                    onClick={() => setArchTab(tab)}
                    className={cn(
                      "rounded-md px-3 py-1 text-xs font-semibold transition-colors",
                      archTab === tab
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {copy.archTabs[tab]}
                  </button>
                ))}
              </div>
            </div>

            {archTab === "sitemap" ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div
                    className="rounded-lg px-4 py-2 text-xs sm:text-sm font-bold text-white"
                    style={{ backgroundColor: primaryAccent }}
                  >
                    {report.solution.sitemap.root}
                  </div>
                </div>
                <div
                  className={cn(
                    "grid grid-cols-1 sm:grid-cols-2 gap-3",
                    report.solution.sitemap.branches.length >= 5
                      ? "lg:grid-cols-5"
                      : "lg:grid-cols-4"
                  )}
                >
                  {report.solution.sitemap.branches.map((branch) => (
                    <div
                      key={branch.title.en}
                      className="rounded-lg border border-border bg-muted/20 p-3.5 space-y-2"
                    >
                      <div className="border-b border-border pb-1.5 text-xs font-bold text-foreground">
                        {branch.title[locale]}
                      </div>
                      <ul className="space-y-1 text-[11px] text-muted-foreground">
                        {branch.children[locale].map((c) => (
                          <li key={c}>• {c}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              (() => {
                const flow = report.solution.userFlows[archTab === "flowA" ? 0 : 1];
                if (!flow) return null;
                return (
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{flow.title[locale]}</h4>
                      <p className="text-xs text-muted-foreground">{flow.description[locale]}</p>
                    </div>
                    <div className="space-y-2">
                      {flow.steps.map((step, idx) => (
                        <div key={step.id} className="space-y-1.5">
                          <div
                            className={cn(
                              "rounded-lg border p-3 space-y-1.5",
                              step.type === "decision"
                                ? "border-amber-300 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/20"
                                : "border-border bg-muted/20"
                            )}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <FlowNodeBadge type={step.type} />
                              <span className="text-xs sm:text-sm font-medium text-foreground">
                                {step.label[locale]}
                              </span>
                            </div>
                            {step.lookBack && (
                              <div className="flex items-start gap-2 rounded border border-dashed border-amber-400 bg-background/80 px-2.5 py-1.5 text-xs text-amber-950 dark:text-amber-200">
                                <RotateCcw className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                <span>{step.lookBack[locale]}</span>
                              </div>
                            )}
                          </div>
                          {idx < flow.steps.length - 1 && (
                            <div className="flex justify-center">
                              <ArrowDown className="h-3.5 w-3.5 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()
            )}
          </div>

          {/* 4.3 Compact Tabbed Design System (Colors Primary/Secondary, Typography, Icons, Buttons) */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-2 font-heading text-base font-bold">
                  <Palette className="h-4 w-4" style={{ color: primaryAccent }} />
                  4.3 Design System — {report.solution.designSystem.systemName}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {report.solution.designSystem.aestheticNote[locale]}
                </p>
              </div>
              <div
                role="tablist"
                className="flex flex-wrap rounded-lg border border-border bg-muted p-1"
              >
                {(["colors", "typography", "icons", "buttons"] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={dsTab === tab}
                    onClick={() => setDsTab(tab)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
                      dsTab === tab
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {copy.dsTabs[tab]}
                  </button>
                ))}
              </div>
            </div>

            {dsTab === "colors" && (
              <div className="space-y-4">
                {(
                  [
                    {
                      label: locale === "id" ? "Warna Primer (Primary)" : "Primary Colors",
                      items: report.solution.designSystem.primaryColors,
                    },
                    {
                      label:
                        locale === "id"
                          ? "Warna Sekunder & Semantik (Secondary)"
                          : "Secondary & Semantic Colors",
                      items: report.solution.designSystem.secondaryColors,
                    },
                    {
                      label: locale === "id" ? "Netral & Permukaan" : "Neutral & Surfaces",
                      items: report.solution.designSystem.neutralColors,
                    },
                  ] as const
                ).map((group) => (
                  <div key={group.label} className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {group.label}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {group.items.map((c) => (
                        <div
                          key={c.token}
                          className="flex items-start gap-2.5 rounded-lg border border-border p-2.5"
                        >
                          <div
                            className="h-9 w-9 shrink-0 rounded-md border border-black/10"
                            style={{ backgroundColor: c.hex }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-foreground">{c.name}</div>
                            <div className="font-mono text-[10px] text-muted-foreground">
                              {c.hex} · {c.token}
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                              {c.usage[locale]}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dsTab === "typography" && (
              <div className="divide-y divide-border">
                {report.solution.designSystem.typography.map((tp) => (
                  <div
                    key={tp.role}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-foreground">{tp.role}</div>
                      <div className="font-mono text-[11px] text-muted-foreground">
                        {tp.fontFamily} · {tp.size} · weight {tp.weight}
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-foreground tabular-nums">
                      {tp.sample[locale]}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dsTab === "icons" && (
              <div className="space-y-3">
                <div className="font-mono text-xs text-muted-foreground">
                  {report.solution.designSystem.iconography.library}
                </div>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {report.solution.designSystem.iconography.guidelines[locale].map((g, idx) => (
                    <li key={idx}>• {g}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {report.solution.designSystem.iconography.categories[locale].map((cat) => (
                    <span
                      key={cat}
                      className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-xs"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {dsTab === "buttons" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {report.solution.designSystem.buttons.map((btn) => (
                  <div
                    key={btn.name.en}
                    className="rounded-lg border border-border bg-muted/20 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {btn.name[locale]}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                          btn.variant === "primary"
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-background text-muted-foreground"
                        )}
                      >
                        {btn.variant}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="px-4 py-2 text-xs font-semibold"
                      style={{
                        backgroundColor: btn.bgHex,
                        color: btn.textHex,
                        border: btn.borderHex ? `1px solid ${btn.borderHex}` : "none",
                        borderRadius: btn.radius.includes("9999") ? "9999px" : "8px",
                      }}
                    >
                      {btn.label[locale]}
                    </button>
                    <p className="text-xs text-muted-foreground">{btn.specs[locale]}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4.4 Embedded Interactive Showcase (Stitch HTML Lo-Fi/Hi-Fi + Split Compare + Live Prototype) */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-base font-bold">4.4 {copy.showcaseTitle}</h3>
              <div
                role="tablist"
                aria-label="Mode Pratinjau Desain"
                className="flex flex-wrap rounded-lg border border-border bg-muted p-1"
              >
                {(["lofi", "hifi", "split", "prototype"] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={showcaseTab === tab}
                    onClick={() => setShowcaseTab(tab)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors",
                      showcaseTab === tab
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab === "split" && <Columns2 className="h-3.5 w-3.5" />}
                    {tab === "prototype" && <Play className="h-3.5 w-3.5" />}
                    {copy.showcaseTabs[tab]}
                  </button>
                ))}
              </div>
            </div>

            {showcaseTab !== "prototype" && activeScreen ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {availableViewports.map((vp) => (
                      <button
                        key={vp}
                        type="button"
                        onClick={() => handleViewportChange(vp)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold capitalize",
                          activeViewport === vp
                            ? "border-transparent text-white"
                            : "border-border text-muted-foreground hover:text-foreground"
                        )}
                        style={activeViewport === vp ? { backgroundColor: primaryAccent } : undefined}
                      >
                        {vp === "desktop" && <Monitor className="h-3.5 w-3.5" />}
                        {vp === "tablet" && <Tablet className="h-3.5 w-3.5" />}
                        {vp === "mobile" && <Smartphone className="h-3.5 w-3.5" />}
                        {vp}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {showcaseTab !== "split" && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setFullscreenIframe({
                              src:
                                showcaseTab === "lofi"
                                  ? activeHtmlPaths.lofiHtml
                                  : activeHtmlPaths.hifiHtml,
                              title: `${activeScreen.name[locale]} (${showcaseTab.toUpperCase()})`,
                            })
                          }
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "h-8 gap-1.5 text-xs"
                          )}
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          {copy.fullscreen}
                        </button>
                        <a
                          href={
                            showcaseTab === "lofi"
                              ? activeHtmlPaths.lofiHtml
                              : activeHtmlPaths.hifiHtml
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "sm" }),
                            "h-8 gap-1 text-xs"
                          )}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {copy.openTab}
                        </a>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {filteredScreens.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedScreenId(sc.id)}
                      className={cn(
                        "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                        activeScreen.id === sc.id
                          ? "border-foreground bg-muted text-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {sc.name[locale]}
                    </button>
                  ))}
                </div>

                {showcaseTab === "split" ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                        <span>Lo-Fi Structural Wireframe</span>
                        <button
                          type="button"
                          onClick={() =>
                            setFullscreenIframe({
                              src: activeHtmlPaths.lofiHtml,
                              title: `${activeScreen.name[locale]} (Lo-Fi)`,
                            })
                          }
                          className="inline-flex items-center gap-1 hover:text-foreground"
                        >
                          <Maximize2 className="h-3 w-3" /> {copy.fullscreen}
                        </button>
                      </div>
                      <ScaledDeviceIframe
                        src={activeHtmlPaths.lofiHtml}
                        title={`${activeScreen.name[locale]} Lo-Fi`}
                        viewport={activeScreen.viewport}
                        mode="lofi"
                        screen={activeScreen}
                        locale={locale}
                        accentHex={primaryAccent}
                        assetPendingText={copy.assetPending}
                        maxPreviewHeight={500}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                        <span>Hi-Fi Google Stitch Final</span>
                        <button
                          type="button"
                          onClick={() =>
                            setFullscreenIframe({
                              src: activeHtmlPaths.hifiHtml,
                              title: `${activeScreen.name[locale]} (Hi-Fi)`,
                            })
                          }
                          className="inline-flex items-center gap-1 hover:text-primary"
                        >
                          <Maximize2 className="h-3 w-3" /> {copy.fullscreen}
                        </button>
                      </div>
                      <ScaledDeviceIframe
                        src={activeHtmlPaths.hifiHtml}
                        title={`${activeScreen.name[locale]} Hi-Fi`}
                        viewport={activeScreen.viewport}
                        mode="hifi"
                        screen={activeScreen}
                        locale={locale}
                        accentHex={primaryAccent}
                        assetPendingText={copy.assetPending}
                        maxPreviewHeight={500}
                      />
                    </div>
                  </div>
                ) : (
                  <ScaledDeviceIframe
                    src={
                      showcaseTab === "lofi"
                        ? activeHtmlPaths.lofiHtml
                        : activeHtmlPaths.hifiHtml
                    }
                    title={`${activeScreen.name[locale]} ${showcaseTab.toUpperCase()}`}
                    viewport={activeScreen.viewport}
                    mode={showcaseTab === "lofi" ? "lofi" : "hifi"}
                    screen={activeScreen}
                    locale={locale}
                    accentHex={primaryAccent}
                    assetPendingText={copy.assetPending}
                    maxPreviewHeight={580}
                  />
                )}
              </div>
            ) : (
              <div className="space-y-5">
                <div className="rounded-xl border border-border overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-3">
                    <div className="text-xs sm:text-sm font-semibold text-foreground">
                      {report.solution.prototypeLinks.liveDemoLabel[locale]}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFullscreenIframe({
                            src: livePrototypeUrl,
                            title: report.solution.prototypeLinks.liveDemoLabel[locale],
                          })
                        }
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "h-8 gap-1.5 text-xs"
                        )}
                      >
                        <Maximize2 className="h-3.5 w-3.5" /> {copy.fullscreen}
                      </button>
                      <a
                        href={livePrototypeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "sm" }),
                          "h-8 gap-1 text-xs"
                        )}
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> {copy.openTab}
                      </a>
                    </div>
                  </div>

                  {liveProtoMounted ? (
                    <iframe
                      src={livePrototypeUrl}
                      title={report.solution.prototypeLinks.liveDemoLabel[locale]}
                      loading="lazy"
                      className="h-[620px] w-full border-0 bg-white"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-3 p-10 text-center bg-muted/20">
                      <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                        {copy.loadLiveHint}
                      </p>
                      <button
                        type="button"
                        onClick={() => setLiveProtoMounted(true)}
                        className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ backgroundColor: primaryAccent }}
                      >
                        <Play className="h-4 w-4" />
                        {copy.loadLiveApp}
                      </button>
                    </div>
                  )}
                </div>

                <div className="rounded-xl border border-border overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-3">
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground">
                      <Figma className="h-4 w-4" style={{ color: primaryAccent }} />
                      {report.solution.prototypeLinks.figmaLabel[locale]}
                    </div>
                    <a
                      href={figmaShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-8 gap-1.5 text-xs"
                      )}
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Figma
                    </a>
                  </div>

                  {figmaEmbedUrl ? (
                    figmaMounted ? (
                      <iframe
                        src={figmaEmbedUrl}
                        title={report.solution.prototypeLinks.figmaLabel[locale]}
                        loading="lazy"
                        allowFullScreen
                        className="h-[520px] w-full border-0"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-3 p-8 text-center bg-muted/20">
                        <button
                          type="button"
                          onClick={() => setFigmaMounted(true)}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "gap-2"
                          )}
                        >
                          <Figma className="h-4 w-4" />
                          Muat Embed Figma
                        </button>
                      </div>
                    )
                  ) : (
                    <div className="p-5 text-xs text-muted-foreground">{copy.figmaPending}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* BAB 5: TESTING & ITERASI (TABBED PROGRESSIVE DISCLOSURE)         */}
        {/* ================================================================ */}
        <section id="bab-5-testing" className="scroll-mt-32 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2.5">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="h-5 w-5" style={{ color: primaryAccent }} />
              <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.bab5}</h2>
            </div>

            <div
              role="tablist"
              aria-label="Tab Testing"
              className="inline-flex rounded-lg border border-border bg-muted p-1"
            >
              {(["metrics", "tasks", "iterations"] as const).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={testingTab === tab}
                  onClick={() => setTestingTab(tab)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                    testingTab === tab
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {copy.testingTabs[tab]}
                </button>
              ))}
            </div>
          </div>

          {testingTab === "metrics" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50/60 dark:border-amber-800 dark:bg-amber-950/30 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <div>
                  <span className="font-bold">{report.testing.statusBadge[locale]}: </span>
                  <span>{report.testing.statusNote[locale]}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {report.testing.metrics.map((metric) => (
                  <div
                    key={metric.name}
                    className="rounded-xl border border-border bg-card p-4 space-y-1"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {metric.name}
                    </div>
                    <div
                      className="font-heading text-xl font-bold tabular-nums"
                      style={{ color: primaryAccent }}
                    >
                      {metric.target}
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {metric.description[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {testingTab === "tasks" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {report.testing.tasks.map((task) => (
                <div
                  key={task.code}
                  className="rounded-xl border border-border bg-card p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs font-bold text-foreground">
                      {task.code}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {task.metricFocus[locale]}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed text-foreground">
                    {task.scenario[locale]}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground border-t border-border pt-2">
                    <strong className="text-foreground">Target:</strong>{" "}
                    {task.successCriteria[locale]}
                  </p>
                </div>
              ))}
            </div>
          )}

          {testingTab === "iterations" && (
            <div className="space-y-3.5">
              {report.testing.iterations.map((iter) => (
                <div
                  key={iter.area.en}
                  className="rounded-xl border border-border bg-card p-5 space-y-3"
                >
                  <div className="font-heading text-sm font-bold text-foreground">
                    {iter.area[locale]}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-lg border border-border bg-muted/30 p-3">
                      <span className="block text-[10px] font-bold uppercase text-muted-foreground mb-1">
                        {locale === "id" ? "Sebelum" : "Before"}
                      </span>
                      <p className="leading-relaxed text-muted-foreground">
                        {iter.before[locale]}
                      </p>
                    </div>
                    <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
                      <span className="block text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300 mb-1">
                        {locale === "id" ? "Sesudah Iterasi" : "After Iteration"}
                      </span>
                      <p className="leading-relaxed text-foreground">{iter.after[locale]}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <strong>{locale === "id" ? "Rasional:" : "Rationale:"}</strong>{" "}
                    {iter.userRationale[locale]}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ================================================================ */}
        {/* PENUTUP: FUTURE IMPACT                                           */}
        {/* ================================================================ */}
        <section id="future-impact" className="scroll-mt-32 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-border pb-2.5">
            <Sparkles className="h-5 w-5" style={{ color: primaryAccent }} />
            <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.impact}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {report.futureImpact.points.map((pt, idx) => (
              <div
                key={pt.dimension.en}
                className="rounded-xl border border-border bg-card p-5 space-y-2"
              >
                <span className="font-mono text-xs font-bold text-muted-foreground">
                  0{idx + 1}
                </span>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {pt.dimension[locale]}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {pt.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* PUSTAKA (APA 7) & LAMPIRAN (ACCESSIBLE ACCORDIONS)               */}
        {/* ================================================================ */}
        <section id="pustaka-lampiran" className="scroll-mt-32 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-border pb-2.5">
            <BookOpen className="h-5 w-5" style={{ color: primaryAccent }} />
            <h2 className="font-heading text-xl sm:text-2xl font-bold">{copy.refApp}</h2>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-2.5">
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              {report.references.map((ref) => (
                <li key={ref} className="pl-6 -indent-6 leading-relaxed">
                  {ref}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  id: "interview" as const,
                  title: copy.appInterview,
                  items: report.appendices.interviewGuide[locale],
                },
                {
                  id: "observation" as const,
                  title: copy.appObservation,
                  items: report.appendices.observationSheet[locale],
                },
                {
                  id: "sus" as const,
                  title: copy.appSus,
                  items: report.appendices.susInstrument,
                },
              ]
            ).map((app) => {
              const isOpen = openAppendix === app.id;
              return (
                <div
                  key={app.id}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`appendix-${app.id}`}
                    onClick={() => setOpenAppendix(isOpen ? null : app.id)}
                    className="flex w-full items-center justify-between px-5 py-3.5 text-left text-xs sm:text-sm font-semibold text-foreground hover:bg-muted/40 transition-colors"
                  >
                    <span>{app.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-muted-foreground transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div id={`appendix-${app.id}`} className="border-t border-border px-5 py-4">
                      <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                        {app.items.map((line, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Case Study Navigation Footer (Safety Ride <-> Portal FPsi UM + Beranda) */}
        <footer className="border-t border-border pt-8 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/"
              className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground"
            >
              <div className="space-y-1">
                <div className="text-xs text-muted-foreground">{t.nav.home}</div>
                <div className="font-heading text-base font-bold text-foreground">
                  {copy.backHomeFooter}
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-x-1" />
            </Link>

            {artifacts && (
              <Link
                href={artifacts.otherStudyRoute}
                className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold" style={{ color: primaryAccent }}>
                    {copy.nextCaseStudy} · {artifacts.otherStudySector[locale]}
                  </div>
                  <div className="font-heading text-base font-bold text-foreground">
                    {artifacts.otherStudyTitle[locale]}
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </footer>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          aria-label={copy.backToTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-md backdrop-blur transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Accessible Detail Modal (For Research Cards — Close via Escape or Backdrop) */}
      {detailModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={detailModal.title}
          onClick={() => setDetailModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background p-6 shadow-xl space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {detailModal.eyebrow}
                </div>
                <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                  {detailModal.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label={copy.closeModal}
                onClick={() => setDetailModal(null)}
                className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4">
              {detailModal.sections.map((sec) => (
                <div key={sec.heading} className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-foreground">
                    {sec.heading}
                  </div>
                  {Array.isArray(sec.content) ? (
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {sec.content.map((line, i) => (
                        <li key={i} className="leading-relaxed">
                          • {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-relaxed text-muted-foreground">{sec.content}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Accessible Fullscreen Iframe Modal */}
      {fullscreenIframe && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenIframe.title}
          className="fixed inset-0 z-50 flex flex-col bg-background"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-xs sm:text-sm font-bold text-foreground truncate">
              {fullscreenIframe.title}
            </span>
            <div className="flex items-center gap-2">
              <a
                href={fullscreenIframe.src}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 gap-1.5 text-xs"
                )}
              >
                <ExternalLink className="h-3.5 w-3.5" /> {copy.openTab}
              </a>
              <button
                type="button"
                onClick={() => setFullscreenIframe(null)}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "h-8 gap-1.5 text-xs"
                )}
              >
                <X className="h-3.5 w-3.5" /> {copy.closeModal}
              </button>
            </div>
          </div>
          <iframe
            src={fullscreenIframe.src}
            title={fullscreenIframe.title}
            className="flex-1 w-full border-0 bg-white"
          />
        </div>
      )}
    </ClientPageWrapper>
  );
}