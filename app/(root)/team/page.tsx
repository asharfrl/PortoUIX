"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Github,
  Monitor,
  Smartphone,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { buttonVariants } from "@/components/ui/button";
import { Locale } from "@/config/portfolio-content";
import { teamMembers } from "@/config/team";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

const teamPageCopy = {
  id: {
    affiliation: "Kelompok 5 · S1 Pendidikan Teknik Informatika · Universitas Negeri Malang",
    title: "Tim Penyusun & Pembagian Peran",
    subtitle:
      "Tiga anggota aktif yang berkolaborasi sesuai peran masing-masing dalam menyelesaikan studi kasus Sektor Industri (Safety Ride) dan Sektor Pendidikan (Portal FPsi UM).",
    courseNote:
      "Mata Kuliah Desain UI/UX · Dosen Pengampu: Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
    contributionsLabel: "Kontribusi Utama",
    workflowEyebrow: "Alur Kerja Kolaboratif",
    workflowTitle: "Bagaimana Ketiga Peran Saling Terhubung",
    workflowSteps: [
      {
        step: "01",
        title: "Inisiasi Topik & Riset Lapangan",
        owner: "M. Adib Iqbal & Ahmad Naufal Rasyad",
        desc: "Pencetusan arah permasalahan keselamatan berkendara di Malang Raya (Safety Ride) serta akses dan wawancara langsung 3 mahasiswa baru Fakultas Psikologi UM.",
      },
      {
        step: "02",
        title: "Perancangan Sistem Desain & Prototipe",
        owner: "Muhammad Ashar Farhandika Putra Farial",
        desc: "Sintesis temuan riset menjadi arsitektur informasi, Lo-Fi wireframe, Hi-Fi Design System Google Stitch/Figma, hingga working prototype interaktif React/Vite.",
      },
      {
        step: "03",
        title: "Integrasi Web & Dokumentasi Laporan",
        owner: "Muhammad Ashar Farhandika Putra Farial",
        desc: "Pengembangan penuh platform portofolio Next.js beserta penyusunan dokumentasi laporan akademik terstruktur Bab 1–5, pustaka APA 7, dan lampiran uji.",
      },
    ],
    exploreTitle: "Telusuri Kedua Studi Kasus Kelompok 5",
    exploreDesc:
      "Buka laporan lengkap Bab 1–5 beserta pratinjau antarmuka interaktif kedua produk digital kami.",
  },
  en: {
    affiliation: "Group 5 · B.Ed. Informatics Engineering Education · Universitas Negeri Malang",
    title: "Team Members & Role Allocation",
    subtitle:
      "Three active members collaborating across clearly defined roles to deliver our Industry Sector (Safety Ride) and Education Sector (FPsi UM Portal) case studies.",
    courseNote:
      "UI/UX Design Course · Lecturer: Ibu Shofiyah Al Idrus, S.Pd., M.Pd.",
    contributionsLabel: "Key Contributions",
    workflowEyebrow: "Collaborative Workflow",
    workflowTitle: "How Our Three Roles Connect",
    workflowSteps: [
      {
        step: "01",
        title: "Topic Ideation & Field Interviews",
        owner: "M. Adib Iqbal & Ahmad Naufal Rasyad",
        desc: "Originating the Greater Malang motorcycle safety problem space (Safety Ride) and coordinating primary field interviews with 3 Faculty of Psychology UM freshmen.",
      },
      {
        step: "02",
        title: "Design Systems & Interactive Prototypes",
        owner: "Muhammad Ashar Farhandika Putra Farial",
        desc: "Translating field insights into information architecture, Lo-Fi wireframes, Google Stitch/Figma Hi-Fi design systems, and interactive React/Vite working prototypes.",
      },
      {
        step: "03",
        title: "Web Engineering & Academic Reporting",
        owner: "Muhammad Ashar Farhandika Putra Farial",
        desc: "Building the Next.js portfolio application and organizing complete Chapter 1–5 academic documentation, APA 7 references, and usability test appendices.",
      },
    ],
    exploreTitle: "Explore Both Group 5 Case Studies",
    exploreDesc:
      "Inspect the full Chapter 1–5 reports and live interactive interface previews for both digital products.",
  },
};

export default function TeamPage() {
  const { language } = useLanguage();
  const locale: Locale = language === "en" ? "en" : "id";
  const copy = teamPageCopy[locale];

  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <ClientPageWrapper>
      <div className="container max-w-6xl py-14 sm:py-20 space-y-20">
        {/* Editorial Page Header */}
        <AnimatedSection direction="up" className="max-w-3xl space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-muted-foreground">
            {copy.affiliation}
          </p>
          <AnimatedText
            as="h1"
            className="font-heading text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-foreground"
          >
            {copy.title}
          </AnimatedText>
          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground border-t border-border pt-4">
            {copy.courseNote}
          </p>
        </AnimatedSection>

        {/* Balanced 3-Column Member Cards */}
        <section aria-label="Daftar Anggota Kelompok 5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {teamMembers.map((member, index) => {
              const imgFailed = imgErrors[member.id];
              return (
                <article
                  key={member.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card overflow-hidden"
                >
                  <div>
                    {/* Clean Portrait Frame (4:3 aspect, auto fallback to initials) */}
                    <div className="relative aspect-[4/3] w-full bg-muted overflow-hidden flex items-center justify-center border-b border-border">
                      {member.avatar && !imgFailed ? (
                        <Image
                          src={member.avatar}
                          alt={member.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-top"
                          onError={() =>
                            setImgErrors((prev) => ({
                              ...prev,
                              [member.id]: true,
                            }))
                          }
                        />
                      ) : (
                        <span className="font-heading text-4xl font-bold text-muted-foreground">
                          {getInitials(member.name)}
                        </span>
                      )}
                      <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-foreground backdrop-blur-sm">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Member Identity & Role */}
                    <div className="p-6 space-y-4">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-primary">
                          {member.role[locale]}
                        </p>
                        <h2 className="font-heading text-lg sm:text-xl font-bold leading-snug text-foreground">
                          {member.name}
                        </h2>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {member.bio[locale]}
                      </p>

                      {/* Key Contributions List */}
                      <div className="space-y-2 border-t border-border pt-4">
                        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {copy.contributionsLabel}
                        </h3>
                        <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                          {member.contributions[locale].map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Focus Tag + Optional Real Profile Link */}
                  <div className="flex items-center justify-between gap-2 border-t border-border bg-muted/20 px-6 py-3.5">
                    <span className="text-xs font-medium text-muted-foreground">
                      {member.sectorTag[locale]}
                    </span>
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub ${member.name}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Clean Collaborative Workflow Strip (Zero Wide Tables / Mobile Safe) */}
        <AnimatedSection
          direction="up"
          className="border-t border-border pt-14 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {copy.workflowEyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {copy.workflowTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.workflowSteps.map((wf) => (
              <div
                key={wf.step}
                className="rounded-2xl border border-border bg-card p-6 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-muted-foreground">
                  {wf.step}
                </span>
                <h3 className="font-heading text-base font-bold text-foreground">
                  {wf.title}
                </h3>
                <p className="text-xs font-semibold text-primary">
                  {wf.owner}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {wf.desc}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Bottom Case Study Links */}
        <section className="rounded-2xl border border-border bg-muted/25 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              {copy.exploreTitle}
            </h2>
            <p className="text-sm text-muted-foreground">
              {copy.exploreDesc}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/portfolio/industri"
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-h-[44px] justify-center gap-2 rounded-xl bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
              )}
            >
              <Smartphone className="h-4 w-4" />
              <span>Safety Ride</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/portfolio/pendidikan"
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-h-[44px] justify-center gap-2 rounded-xl bg-[#1B3B82] text-white hover:bg-[#152E66]"
              )}
            >
              <Monitor className="h-4 w-4" />
              <span>Portal FPsi UM</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </ClientPageWrapper>
  );
}