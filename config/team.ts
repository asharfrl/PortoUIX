// config/team.ts
import { team as teamContent } from "./portfolio-content";

export interface TeamMember {
  id: string;
  name: string;
  role: { id: string; en: string };
  focus: { id: string; en: string };
  bio: { id: string; en: string };
  avatar: string;
  linkedin: string;
  github: string;
}

const memberMetadata: Record<
  string,
  Pick<TeamMember, "id" | "avatar" | "bio" | "linkedin" | "github">
> = {
  "Muhammad Ashar Farhandika Putra Farial": {
    id: "member-1",
    avatar: "/team/ashar.jpg",
    bio: {
      id: "Berfokus pada riset pengguna, arsitektur informasi, penyusunan Design System dari Google Stitch, serta integrasi prototipe dan laporan akademik ke Next.js.",
      en: "Focused on user research, information architecture, Design System extraction from Google Stitch, and integrating prototypes and academic documentation into Next.js.",
    },
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/asharfrl",
  },
  "Ahmad Naufal Rasyad": {
    id: "member-2",
    avatar: "/team/naufal.jpeg",
    bio: {
      id: "Berfokus pada desain interaksi, pembuatan wireframe low-fidelity lintas viewport hingga mockup high-fidelity, serta pemetaan user flow dan sitemap.",
      en: "Focused on interaction design, multi-viewport low-fidelity wireframes to high-fidelity mockups, as well as sitemap and user flow architecture.",
    },
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  },
  "M. Adib Iqbal": {
    id: "member-3",
    avatar: "/team/iqbal.jpeg",
    bio: {
      id: "Berfokus pada wawancara lapangan, penyusunan prototipe interaktif, protokol usability testing (T1–T6 & SUS), dan evaluasi iterasi antarmuka.",
      en: "Focused on field interviews, interactive prototyping, usability testing protocols (T1–T6 & SUS), and interface iteration evaluation.",
    },
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  },
};

export const teamMembers: TeamMember[] = teamContent.members.map((member) => ({
  ...memberMetadata[member.name],
  name: member.name,
  role: member.role,
  focus: member.focus,
}));