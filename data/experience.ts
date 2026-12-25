import type { ExperienceItem } from "@/types";

/**
 * RIWAYAT PENDIDIKAN, ORGANISASI, KERJA, DAN PENGEMBANGAN DIRI.
 * Hanya entri pendidikan terkonfirmasi yang berstatus aktif (isTemplate: false).
 * Slot lainnya ditandai isTemplate: true agar tidak menimbulkan informasi fiktif—
 * silakan ganti teksnya lalu ubah isTemplate menjadi false setelah diisi data asli Anda.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: "edu-unsap",
    type: "education",
    isTemplate: false,
    title: "S1 Informatika — Fakultas Teknologi Informasi",
    organization: "Universitas Sebelas April",
    location: "Sumedang, Indonesia",
    period: "Saat ini (2025 - 2026)",
    summary:
      "Menempuh pendidikan sarjana pada Program Studi Informatika dengan fokus pada dasar rekayasa perangkat lunak, pemrograman berorientasi objek, basis data, dan pengembangan web.",
    highlights: [
      "Mempelajari konsep fundamental pemrograman, struktur data, dan basis data relasional.",
      "Mengembangkan kemampuan pembuatan antarmuka web modern yang responsif dan terstruktur.",
    ],
    tags: ["Informatika", "Web Development", "Database", "Software Engineering"],
  },
  {
    id: "FORNAS VII Jabar 2023",
    location: "Soreang, Bandung Gedung Bale Rame, Indonesia",
    type: "organization",
    isTemplate: false,
    title: "3rd Place Winner — Senior Parade (Non-Brass)",
    organization: "Marching Band",
    period: "3 Juli 2023",
    summary:
      "Meraih juara 3 bersama tim Marching Band dalam kategori Parade Senior (Non-Brass) pada ajang FORNAS VII 2023 Jawa Barat di Soreang.",
    highlights: [
      "Marching Band Player pada kategori Parade Senior (Non-Brass).",
      "Berhasil menjaga kekompakan formasi, ketepatan tempo, dan koordinasi tim selama kompetisi berlangsung.",
    ],
    tags: ["Marching Band", "Parade Senior", "Non-Brass", "Team Competition"],
  },
  {
    id: "katering-balebat",
    type: "work",
    isTemplate: false,
    title: "Staf Operasional & Logistik Katering",
    organization: "Katering Balebat",
    location: "Kecamatan Darmaraja",
    period: "2023 - Sekarang",
    summary:
      "Menangani operasional harian, logistik peralatan, dan dukungan penyajian untuk memastikan layanan katering acara berjalan lancar dan tepat waktu.",
    highlights: [
      "Membantu pengelolaan logistik dan peralatan katering (penataan buffet, pengiriman, hingga loading/unloading perlengkapan acara).",
      "Berkoordinasi dengan tim dapur dan tim lapangan untuk memastikan ketepatan jumlah porsi, kualitas penyajian, serta ketepatan waktu distribusi.",
      "Menjaga standar kebersihan area produksi serta peralatan makan sebelum dan sesudah pelayanan.",
    ],
    tags: ["Operasional", "Logistik", "Koordinasi Tim"],
  },
   {
    id: "bengkel-operasional",
    type: "work",
    isTemplate: false,
    title: "Teknisi",
    organization: "PT. Mecha Eltra Solutama",
    location: "Kecamatan Darmaraja",
    period: "2023 - 2026",
    summary:
      "Menangani perawatan, perbaikan dasar, serta membantu kelancaran operasional harian dan pelayanan pelanggan di bengkel.",
    highlights: [
     "Melakukan pemeriksaan dan perbaikan sesuai kebutuhan pelanggan",
      "Menjaga kerapian alat, pencatatan pekerjaan, dan kualitas layanan",
    ],
    tags: ["Teknis", "Perawatan", "Pelayanan"],
  },
  {
    id: "ekraf-dev-day-2025",
    type: "development",
    isTemplate: false,
    title: "Pelatihan, Bootcamp & Pengembangan Diri",
    organization: "Badan EKRAF Developer Day 2025",
    location: "The Trans Luxury Hotel, Jl. Gatot Subroto No.289, Cibangkong, Kec. Batununggal, Kota Bandung, Jawa Barat 40273.",
    period: "22 November 2025",
    summary:
      "Berpartisipasi dalam konferensi dan pelatihan pengembangan teknologi yang diselenggarakan oleh Badan Ekraf untuk memperdalam wawasan di bidang Mobile Development dan Artificial Intelligence.",
    highlights: [
      "Mobile Development",
      "Artificial Intelligence"
    ],
    tags: ["Mobile Development", "AI", "Konferensi"],
  },
];