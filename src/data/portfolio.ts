export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "Frontend" | "Backend & Systems" | "Tools" | "More";
  description: string;
  accent: string;
  isMore?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortSubtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  image: string;
  status: string;
}

export interface ExperienceItem {
  id: string;
  issueNumber: string;
  role: string;
  category: string;
  location: string;
  summary: string;
  tags: string[];
  accent: "red" | "blue" | "purple";
}

export const PORTFOLIO_OWNER = {
  firstName: "DAFIQ",
  lastName: "FITRAH A.",
  fullName: "Dafiq Fitrah A.",
  location: "Indonesia",
  status: "Pelajar SMK",
  roleLine: "FULL-STACK DEVELOPER  •  AUTOMOTIVE ENTHUSIAST  •  STUDENT",
  shortBio:
    "I'm Dafiq, a passionate developer and car enthusiast from Indonesia. I love coding, building cool projects, and exploring technology.",
  extendedBio:
    "Saya Dafiq Fitrah A., pelajar SMK asal Indonesia yang memiliki ketertarikan mendalam pada dunia Full-Stack Development dan Automotive Technology. Saya senang merancang aplikasi web modern yang responsif, mengeksplorasi teknologi pemrograman terbaru, serta mempelajari rekayasa dan teknologi otomotif.",
  fields: ["Full-Stack Development", "Automotive Technology"],
  interests: ["Programming", "Teknologi", "Otomotif"],
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "HOME", href: "#home" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "skills", label: "SKILLS", href: "#skills" },
  { id: "projects", label: "PROJECTS", href: "#projects" },
  { id: "experience", label: "EXPERIENCE", href: "#experience" },
  { id: "contact", label: "CONTACT", href: "#contact" },
];

export const CORE_SKILLS: SkillItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    description:
      "Membangun aplikasi web full-stack modern dengan App Router, SSR, dan optimasi performa.",
    accent: "#ffffff",
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    description:
      "Merancang antarmuka pengguna berbasis komponen yang modular, interaktif, dan reusable.",
    accent: "#61dafb",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    description:
      "Menulis kode JavaScript dengan type-safety yang kuat untuk skalabilitas dan keandalan aplikasi.",
    accent: "#3178c6",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    description:
      "Mengimplementasikan sistem desain responsif dan presisi visual secara cepat dengan utility-first CSS.",
    accent: "#38bdf8",
  },
  {
    id: "rust",
    name: "Rust",
    category: "Backend & Systems",
    description:
      "Eksplorasi pemrograman sistem yang aman secara memori dan berkinerja tinggi.",
    accent: "#cbd5e1",
  },
  {
    id: "git",
    name: "Git",
    category: "Tools",
    description:
      "Pengelolaan versi kode, branching workflow, dan kolaborasi repositori secara terstruktur.",
    accent: "#f05032",
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "Tools",
    description:
      "Lingkungan pengembangan utama dengan alur kerja debugging dan ekstensi produktivitas modern.",
    accent: "#007acc",
  },
  {
    id: "more",
    name: "More...",
    category: "More",
    description:
      "Lihat fokus bidang Full-Stack Development & Automotive Technology selengkapnya.",
    accent: "#e51923",
    isMore: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "work-in-progress",
    title: "WORK IN PROGRESS",
    shortSubtitle: "Something new is being built",
    description:
      "Ruangan untuk proyek berikutnya. Fokus saat ini adalah terus belajar dan menyusun pengalaman web yang rapi dan bermakna.",
    highlights: [
      "Proyek sedang disusun — detail akan ditambahkan saat sudah siap.",
      "Fokus saat ini pada pengembangan web dengan Next.js, React, dan TypeScript.",
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
    image: "/images/placeholder.png",
    status: "In Progress",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "smk-student",
    issueNumber: "ISSUE #01",
    role: "Pelajar SMK",
    category: "Pendidikan Aktif",
    location: "Indonesia",
    summary:
      "Menempuh pendidikan kejuruan (SMK) di Indonesia sambil mengembangkan kemampuan praktis di bidang teknologi perangkat lunak dan otomotif.",
    tags: ["Pelajar SMK", "Indonesia", "Teknologi"],
    accent: "red",
  },
  {
    id: "fullstack-dev",
    issueNumber: "ISSUE #02",
    role: "Full-Stack Web Development",
    category: "Fokus Pengembangan",
    location: "Next.js & TypeScript",
    summary:
      "Mempelajari dan mempraktikkan pengembangan web modern dengan Next.js, React, TypeScript, dan Tailwind CSS.",
    tags: ["Next.js", "React", "TypeScript"],
    accent: "blue",
  },
  {
    id: "automotive-tech",
    issueNumber: "ISSUE #03",
    role: "Automotive Technology Enthusiast",
    category: "Bidang & Minat",
    location: "Otomotif & Rekayasa",
    summary:
      "Mendalami perkembangan teknologi otomotif serta memadukan ketertarikan pada mekanika kendaraan dengan dunia pemrograman dan teknologi modern.",
    tags: ["Automotive Technology", "Otomotif", "Programming"],
    accent: "purple",
  },
];
