import { team as teamContent } from "./portfolio-content";

export interface TeamMember {
  id: string;
  name: string;
  role: { id: string; en: string };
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
      id: "Fokus pada riset pengguna, perancangan antarmuka intuitif, dan arsitektur informasi yang berpusat pada kebutuhan pengguna.",
      en: "Focused on user research, intuitive interface design, and user-centered information architecture.",
    },
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  },
  "Ahmad Naufal Rasyad": {
    id: "member-2",
    avatar: "/team/naufal.jpeg",
    bio: {
      id: "Fokus pada desain interaksi, pembuatan wireframe low-fidelity hingga high-fidelity, serta alur navigasi aplikasi.",
      en: "Focused on interaction design, low-to-high fidelity wireframing, and application navigation flows.",
    },
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  },
  "M. Adib Iqbal": {
    id: "member-3",
    avatar: "/team/iqbal.jpeg",
    bio: {
      id: "Fokus pada usability testing, evaluasi heuristik antarmuka, dan penyusunan prototipe interaktif untuk validasi pengguna.",
      en: "Focused on usability testing, heuristic evaluation, and interactive prototyping for user validation.",
    },
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
  },
};

export const teamMembers: TeamMember[] = teamContent.members.map((member) => ({
  ...memberMetadata[member.name],
  name: member.name,
  role: member.role,
}));
