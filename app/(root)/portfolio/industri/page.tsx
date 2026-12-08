"use client";

import CaseStudyDetail from "@/components/portfolio/case-study-detail";
import { caseStudies } from "@/config/portfolio-content";

export default function PortfolioIndustriPage() {
  const study =
    caseStudies.find((item) => item.slug === "safety-ride") ?? caseStudies[0];

  return <CaseStudyDetail study={study} />;
}
