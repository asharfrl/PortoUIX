"use client";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import TeamCard from "@/components/team/team-card";
import { team } from "@/config/portfolio-content";
import { teamMembers } from "@/config/team";
import { useLanguage } from "@/providers/language-provider";

export default function TeamPage() {
  const { language } = useLanguage();

  return (
    <ClientPageWrapper>
      <AnimatedSection direction="up" className="container space-y-12 py-10 my-14">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <AnimatedText
            as="h1"
            className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-5xl lg:text-6xl"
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

        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          {teamMembers.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </AnimatedSection>
    </ClientPageWrapper>
  );
}
