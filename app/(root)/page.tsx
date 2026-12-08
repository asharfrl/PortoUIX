"use client";

import Link from "next/link";
import Image from "next/image";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import { ContactForm } from "@/components/forms/contact-form";
import CaseStudyCard from "@/components/portfolio/case-study-card";
import { buttonVariants } from "@/components/ui/button";
import { teamMembers } from "@/config/team";
import { caseStudies, team } from "@/config/portfolio-content";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/providers/language-provider";

export default function IndexPage() {
  const { language, t } = useLanguage();
  const industryStudy =
    caseStudies.find((study) => study.slug === "safety-ride") ?? caseStudies[0];
  const educationStudy =
    caseStudies.find((study) => study.slug === "portal-psikologi-um") ??
    caseStudies[1];

  return (
    <ClientPageWrapper>
      <section
        id="beranda"
        className="space-y-6 pb-8 pt-6 mb-0 md:pb-12 md:py-20 lg:py-32 min-h-[calc(100vh-4rem)] flex items-center scroll-mt-20"
      >
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
          <AnimatedText
            as="h1"
            delay={0.2}
            className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {t.hero.teamName}
          </AnimatedText>
          <AnimatedText
            as="h3"
            delay={0.4}
            className="font-heading text-base sm:text-xl md:text-xl lg:text-2xl"
          >
            {t.hero.subtitle}
          </AnimatedText>
          <div className="mt-4 max-w-[42rem] text-center">
            <p className="leading-normal text-muted-foreground text-sm sm:text-base">
              {t.hero.description}
            </p>
          </div>

          <div className="flex flex-col mt-10 items-center justify-center sm:flex-row sm:space-x-4 gap-3">
            <AnimatedText delay={0.6}>
              <Link
                href="#pendidikan"
                className={cn(buttonVariants({ size: "lg" }))}
              >
                {t.hero.exploreEducation}
              </Link>
            </AnimatedText>
            <AnimatedText delay={0.8}>
              <Link
                href="#industri"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" })
                )}
              >
                {t.hero.exploreIndustry}
              </Link>
            </AnimatedText>
          </div>
          <AnimatedText delay={1.2}>
            <Link href="#industri" aria-label="Scroll to Industry Sector">
              <Icons.chevronDown className="h-6 w-6 mt-10 animate-bounce text-muted-foreground transition-colors hover:text-foreground" />
            </Link>
          </AnimatedText>
        </div>
      </section>

      <AnimatedSection
        id="portofolio"
        direction="up"
        className="container space-y-8 py-10 my-14 scroll-mt-20"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl"
          >
            {t.portfolioSection.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {t.portfolioSection.description}
          </AnimatedText>
        </div>

        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl w-full items-stretch">
          <div id="industri" className="flex flex-col space-y-4 scroll-mt-24">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold">
                  {industryStudy.sector[language]}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 mt-0.5">
                  {industryStudy.sectorBlurb[language]}
                </p>
              </div>
              <Link
                href="/portfolio/industri"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "text-xs sm:text-sm shrink-0 hover:text-primary"
                )}
              >
                {industryStudy.cta[language]}
              </Link>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="h-full">
                <CaseStudyCard
                  study={industryStudy}
                  index={0}
                  href="/portfolio/industri"
                />
              </div>
            </div>
          </div>

          <div id="pendidikan" className="flex flex-col space-y-4 scroll-mt-24">
            <div className="flex items-center justify-between pb-2 border-b border-border">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold">
                  {educationStudy.sector[language]}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 mt-0.5">
                  {educationStudy.sectorBlurb[language]}
                </p>
              </div>
              <Link
                href="/portfolio/pendidikan"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "text-xs sm:text-sm shrink-0 hover:text-primary"
                )}
              >
                {educationStudy.cta[language]}
              </Link>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="h-full">
                <CaseStudyCard
                  study={educationStudy}
                  index={1}
                  href="/portfolio/pendidikan"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection
        id="tim"
        direction="up"
        className="container space-y-6 py-10 my-14 scroll-mt-20"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {team.heading[language]}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {team.subheading[language]}
          </AnimatedText>
        </div>

        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
          {teamMembers.map((member) => {
            const initials = member.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();
            return (
              <div
                key={member.id}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-all hover:shadow-md"
              >
                <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5">
                  {member.avatar ? (
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="font-heading text-lg font-bold text-primary">
                      {initials}
                    </span>
                  )}
                </div>
                <h3 className="font-heading text-sm sm:text-base font-semibold leading-tight">
                  {member.name}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {member.role[language]}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatedText delay={0.4} className="flex justify-center">
          <Link
            href="/team"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-xl"
            )}
          >
            {team.cta[language]}
          </Link>
        </AnimatedText>
      </AnimatedSection>

      <AnimatedSection
        id="kontak"
        direction="up"
        className="container space-y-6 bg-muted/60 py-12 my-14 rounded-3xl scroll-mt-20"
      >
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h2"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl"
          >
            {t.contactSection.title}
          </AnimatedText>
          <AnimatedText
            as="p"
            delay={0.2}
            className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7"
          >
            {t.contactSection.description}
          </AnimatedText>
        </div>

        <div className="mx-auto max-w-xl w-full rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <ContactForm />
        </div>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
