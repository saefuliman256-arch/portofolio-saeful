import type { ProjectCategory, ProjectItem } from "@/types";

export const projectCategories: ProjectCategory[] = [
  "All",
  "Frontend",
  "Full-Stack",
  "Tools",
];

/**
 * 4 CONTOH PROYEK DEMONSTRASI (BERLABEL DEMO).
 * Semua item di bawah memiliki isDemo: true agar jelas merupakan contoh tampilan
 * portfolio sebelum diganti dengan tautan repository & demo proyek nyata Anda.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "srt-studio",
    slug: "SRT Studio",
    title: "Web App",
    category: "Frontend",
    isDemo: false,
    yearLabel: "2026",
    summary:
      "Aplikasi web untuk membuat, mengedit, menyinkronkan waktu (ms), dan menerjemahkan subtitle SRT UTF-8 langsung di browser.",
    description:
      "SRT Studio dirancang untuk mempermudah pengolahan file subtitle tanpa backend, lengkap dengan validasi aturan SRT (maksimal 2 baris, deteksi tumpang tindih), pratinjau video sinkron klik-lompat, serta ekspor SRT UTF-8 yang siap pakai di GitHub Pages.",
    features: [
      "Editor SRT lengkap: tambah, hapus, pecah, gabung, cari-ganti, dan undo/redo",
      "Sinkronisasi waktu (ms) dan validasi otomatis aturan baris subtitle",
      "Pratinjau video sinkron klik-lompat dengan dukungan ekspor UTF-8",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    thumbnailUrl: "/images/projects/srt-mobile.png",
    thumbnailAlt: "Pratinjau tampilan aplikasi SRT Studio",
    repoUrl: "https://github.com/saefuliman256-arch/Srt-Mobile.git",
    demoUrl: "https://srt-mobile.vercel.app/",
    accent: "blue",
  },
  {
    id: "computer-lab-inventory",
    slug:"computer-lab-inventory" ,
    title: "Inventaris Lab Komputer",
    category: "Tools",
    isDemo: false,
    yearLabel: "2026",
    summary:
      "Aplikasi manajemen inventaris laboratorium komputer berbasis Python dengan sistem menu interaktif yang terhubung ke database cloud Supabase.",
    description:
      "Sistem pencatatan dan pengelolaan aset laboratorium komputer yang dibangun menggunakan Python di Google Colab dan terintegrasi langsung dengan PostgreSQL di Supabase untuk menjalankan operasi CRUD (Create, Read, Update, Delete) secara terpusat.",
    features: [
      "Rancangan struktur kolom To Do, In Progress, dan Completed",
      "Filter kategori tugas berdasarkan label prioritas",
      "Blueprint integrasi API REST & basis data relasional",
    ],
    techStack: ["Python", "Supabase", "PostgreSQL", "Google Colab"],
    thumbnailUrl: "/images/projects/supabase.png",
    thumbnailAlt: "Pratinjau proyek Inventaris Lab Komputer",
    repoUrl: "https://github.com/saefuliman256-arch/Personal.git",
    demoUrl: "",
    accent: "cyan",
  },
  {
    id: "katering-balebat",
    slug: "katering-balebat",
    title: "Katering Balebat",
    category: "Frontend",
    isDemo: false,
    yearLabel: "2026",
    summary:
     "Aplikasi web pemesanan katering prasmanan responsif dengan fitur autentikasi pelanggan/admin, jadwal pemesanan, dan galeri menu.",
    description:
      "Website reservasi katering prasmanan yang dirancang untuk mempermudah pelanggan melihat paket menu, mengecek ketersediaan jadwal, serta melakukan pemesanan secara terstruktur baik melalui desktop maupun ponsel.",
    features: [
      "Halaman katalog dan galeri menu katering yang responsif",
      "Alur jadwal pemesanan serta antarmuka autentikasi pelanggan dan admin",
      "Tata letak bersih yang ramah diakses dari perangkat mobile",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    thumbnailUrl: "/images/projects/balebat.png",
    thumbnailAlt: "Pratinjau tampilan aplikasi Katering Balebat",
    repoUrl: "https://github.com/saefuliman256-arch/Balebat.git",
    demoUrl: "https://saefuliman256-arch.github.io/Balebat/",
    accent: "indigo",
  },
  {
    id: "suarastudio-ai",
    slug: "suarastudio-ai",
    title: "SuaraStudio AI",
    category: "Tools",
    isDemo: false,
    yearLabel: "2026",
    summary:
      "Aplikasi web Text-to-Speech berbasis browser dengan dukungan Bahasa Indonesia, pilihan karakter suara, gaya emosi, dan ekspor audio MP3.",
    description:
     "SuaraStudio AI dirancang untuk membantu pembuatan voice-over cepat langsung dari browser tanpa server backend. Mendukung pemilihan bahasa, profil suara pria dan wanita, penyesuaian emosi narasi, serta ekspor ke format MP3 yang siap digunakan untuk konten video.",
    features: [
      "Pilihan bahasa (default Bahasa Indonesia) dengan sinkronisasi naskah contoh",
      "Karakter suara pria/wanita serta pengaturan emosi dan gaya baca",
      "Ekspor hasil audio langsung ke format MP3 di sisi klien (GitHub Pages)",
    ],
    techStack: ["TypeScript", "Next.js", "CSS Modern", "LocalStorage"],
    thumbnailUrl: "/images/projects/studio-ai.png",
    thumbnailAlt: "Pratinjau tampilan aplikasi SuaraStudio AI",
    repoUrl: "https://github.com/saefuliman256-arch/SuaraStudio-AI.git",
    demoUrl: "https://saefuliman256-arch.github.io/SuaraStudio-AI/",
    accent: "slate",
  },
];