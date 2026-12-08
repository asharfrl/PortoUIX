"use client";

import CaseStudyDetail from "@/components/portfolio/case-study-detail";
import { caseStudies } from "@/config/portfolio-content";

export default function PortfolioPendidikanPage() {
  const study =
    caseStudies.find((item) => item.slug === "portal-psikologi-um") ??
    caseStudies[1];

  return <CaseStudyDetail study={study} />;
}
