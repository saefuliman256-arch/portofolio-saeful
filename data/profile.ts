import type { NavItem, ProfileData, SiteConfig } from "@/types";
import { getNormalizedSiteUrl } from "@/lib/utils";

/**
 * SATU PUSAT KONFIGURASI WEBSITE.
 * Ubah data di file ini, serta skills.ts, projects.ts, dan experience.ts
 * untuk memperbarui seluruh isi website tanpa menyentuh kode komponen.
 */

export const siteConfig: SiteConfig = {
  siteName: "Saeful Iman - Personal Portfolio",
  siteTitle: "Saeful Iman — Informatics Student & Web Developer",
  siteDescription:
    "Personal portfolio Saeful Iman, mahasiswa Program Studi Informatika di Universitas Sebelas April, Sumedang, Indonesia. Fokus pada pengembangan web modern dan teknologi.",
  siteUrl: getNormalizedSiteUrl(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  keywords: [
    "Saeful Iman",
    "Personal Portfolio",
    "Informatics Student",
    "Web Developer",
    "Universitas Sebelas April",
    "Informatika Sumedang",
    "Next.js Portfolio",
    "Frontend Developer Indonesia",
  ],
  locale: "id_ID",
  // Opsional: isi lewat .env.local atau Environment Variables di Vercel
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const profileData: ProfileData = {
  fullName: "Saeful Iman",
  initials: "SI",
  role: "Informatics Student",
  tagline: "Web Developer & Technology Enthusiast",
  headline: "Membangun antarmuka web modern yang cepat, bersih, dan terstruktur.",
  heroDescription:
    "Mahasiswa Informatika di Universitas Sebelas April, Sumedang. Tertarik pada pengembangan web, arsitektur antarmuka yang mudah diakses, serta eksplorasi teknologi modern.",
  location: "Sumedang, Indonesia",
  email: "saefuliman256@gmail.com",
  availabilityText: "Terbuka untuk kolaborasi, diskusi teknis & proyek belajar",
  // Ganti ke /images/profile.webp atau .jpg setelah menambahkan foto asli Anda
  avatarUrl: "/images/saeful.jpg",
  avatarAlt: "Foto profil Saeful Iman",
  // Default mengarah ke halaman /cv yang siap cetak ke PDF tanpa 404.
  // Jika sudah punya PDF statis, letakkan di public/documents/cv-saeful-iman.pdf
  // lalu ubah nilai cvUrl menjadi "/documents/cv-saeful-iman.pdf".
  cvUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=saefuliman256@gmail.com&su=Permintaan%20CV%20-%20Saeful%20Iman",
  cvLabel: "Minta CV via Email",
  cvHint: "Kirim email untuk meminta salinan CV terbaru.",
  education: {
    institution: "Universitas Sebelas April",
    faculty: "Fakultas Teknologi Informasi",
    major: "Informatika",
    degree: "Program Sarjana (S1)",
    location: "Sumedang, Indonesia",
    period: "Aktif (2025)",
    status: "Sedang Ditempuh",
  }, 
  about: {
    intro: [
      "Saya Saeful Iman, mahasiswa Program Studi Informatika di Fakultas Teknologi Informasi, Universitas Sebelas April, Sumedang, Indonesia.",
      "Ketertarikan utama saya berada di persimpangan rekayasa web dan desain antarmuka: bagaimana menulis kode yang rapi, terstruktur, cepat dimuat, sekaligus nyaman digunakan pada berbagai ukuran layar.",
    ],
    techInterests: [
      "Pengembangan web modern (HTML, CSS, JavaScript, TypeScript, React, Next.js)",
      "Perancangan basis data relasional dan integrasi API",
      "UI/UX minimalis, performa browser, dan aksesibilitas web",
      "Eksplorasi alat produktivitas developer dan kecerdasan buatan",
    ],
    careerGoals: [
      "Berkembang menjadi Web Developer yang solid secara fundamental rekayasa perangkat lunak maupun estetika antarmuka.",
      "Berkontribusi pada produk digital yang bermanfaat nyata, mudah dipelihara, dan skalabel.",
    ],
    currentFocus: [
      "Memperdalam arsitektur Next.js App Router & TypeScript",
      "Memperdalam arsitektur python & database",
      "Meningkatkan praktik clean code dan modularitas komponen",
      "Membangun portofolio proyek nyata secara bertahap dan terdokumentasi",
    ],
  },
  socials: [
    {
      platform: "github",
      label: "GitHub",
      url: "https://github.com/saefuliman256-arch",
      handle: "@saefuliman256-arch",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      // Isi URL profil LinkedIn Anda jika sudah siap ditampilkan publik
      url: "",
      handle: "Belum ditautkan",
    },
    {
      platform: "instagram",
      label: "Instagram",
      // Isi URL profil Instagram Anda jika sudah siap ditampilkan publik
      url: "https://www.instagram.com/saeful_3138?cnvx=MTZhazZiNGw1ODZrYQ==",
      handle: "saeful_3138",
    },
    {
      platform: "email",
      label: "Email",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=saefuliman256@gmail.com&su=Halo%20Saeful%20-%20Kolaborasi%20Portofolio",
      handle: "saefuliman256@gmail.com",
    },
  ],
};