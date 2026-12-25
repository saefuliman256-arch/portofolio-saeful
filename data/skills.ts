import type { SkillCategory } from "@/types";

/**
 * DAFTAR TECHNICAL & SOFT SKILLS (DATA AWAL YANG MUDAH DIEDIT).
 * Silakan tambah, hapus, atau ubah keterangan "note" sesuai kemampuan terkini Anda.
 * Sengaja tidak memakai angka persentase fiktif agar tetap objektif dan kredibel.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Membangun antarmuka responsif, modular, dan mudah diakses.",
    icon: "layout",
    items: [
      { name: "HTML5 & Semantic Markup", note: "Fundamental" },
      { name: "CSS3 & Responsive Layout", note: "Fundamental" },
      { name: "Tailwind CSS", note: "UI Styling" },
      { name: "Bootstrap", note: "Layouting" },
      { name: "React", note: "Komponen UI" },
      { name: "Next.js", note: "App Router" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Dasar logika server, REST API, dan integrasi layanan cloud.",
    icon: "server",
    items: [
      { name: "Node.js", note: "Dasar Runtime" },
      { name: "REST API Concepts", note: "Integrasi Data" },
      { name: "Authentication Flow", note: "Konsep Dasar" },
      { name: "Supabase", note: "BaaS / Cloud DB" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Bahasa pemrograman dalam perkuliahan dan pengembangan web.",
    icon: "code",
    items: [
      { name: "JavaScript", note: "Web Interaktif" },
      { name: "TypeScript", note: "Type Safety" },
      { name: "Python", note: "Logika & OOP" },
      { name: "Java", note: "OOP / Desktop" },
      { name: "SQL", note: "Query Data" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Pemodelan relasional dan pengelolaan struktur data.",
    icon: "database",
    items: [
      { name: "ERD Modeling", note: "Desain Skema" },
      { name: "MySQL / phpMyAdmin", note: "Relasional" },
      { name: "PostgreSQL", note: "Via Supabase" },
      { name: "CRUD Operations", note: "Operasi Dasar" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    subtitle: "Perangkat kerja harian untuk coding, kolaborasi, dan deploy.",
    icon: "wrench",
    items: [
      { name: "Git & GitHub", note: "Version Control" },
      { name: "VS Code", note: "Code Editor" },
      { name: "Vercel", note: "Static Hosting" },
      { name: "GitHub Pages", note: "Deployment" },
      { name: "Linux & VirtualBox", note: "Lingkungan Uji" },
      { name: "NetBeans", note: "IDE Java" },
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    subtitle: "Kemampuan pendukung dalam bekerja dan belajar berkelanjutan.",
    icon: "users",
    items: [
      { name: "Problem Solving", note: "Analisis Terstruktur" },
      { name: "Komunikasi Teknis", note: "Jelas & Ringkas" },
      { name: "Manajemen Waktu", note: "Akademik & Proyek" },
      { name: "Kolaborasi Tim", note: "Terbuka Feedback" },
      { name: "Kemauan Belajar", note: "Adaptif" },
    ],
  },
];