"use client";

import Link from "next/link";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import { CaseStudy } from "@/config/portfolio-content";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

interface CaseStudyDetailProps {
  study: CaseStudy;
}

export default function CaseStudyDetail({ study }: CaseStudyDetailProps) {
  const { language, t } = useLanguage();

  return (
    <ClientPageWrapper>
      <AnimatedSection
        direction="up"
        className="container max-w-4xl space-y-10 py-10 my-14"
      >
        <div>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "gap-2 -ml-3 text-muted-foreground hover:text-foreground"
            )}
          >
            <Icons.chevronLeft className="h-4 w-4" />
            {t.caseStudyDetail.backToHome}
          </Link>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {study.sector[language]}
            </span>
            <span className="inline-flex items-center rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
              {study.status[language]}
            </span>
          </div>

          <AnimatedText
            as="h1"
            className="font-heading text-3xl leading-tight sm:text-4xl md:text-5xl"
          >
            {study.title[language]}
          </AnimatedText>

          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
            {study.summary[language]}
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-heading text-xl font-semibold">
            {t.caseStudyDetail.statsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {study.stats.map((stat) => (
              <div
                key={stat.value + stat.label.en}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="font-heading text-3xl font-bold text-primary">
                  {stat.value}
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {stat.label[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-heading text-xl font-semibold">
              {t.caseStudyDetail.problemsTitle}
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {study.problems[language].map((problem) => (
                <li key={problem} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                  <span className="leading-relaxed">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-heading text-xl font-semibold">
              {t.caseStudyDetail.featuresTitle}
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {study.features[language].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Icons.check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {t.caseStudyDetail.tagsTitle}
          </h2>
          <div className="flex flex-wrap gap-2">
            {study.tags[language].map((tag) => (
              <span
                key={tag}
                className="inline-block rounded-lg bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
