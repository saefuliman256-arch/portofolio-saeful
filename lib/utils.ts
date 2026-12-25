import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Menggabungkan class Tailwind secara aman tanpa konflik utilitas.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Validasi format email sederhana di sisi klien.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Membangun tautan mailto yang terenkode aman.
 */
export function buildMailtoUrl(params: {
  to: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const subjectText = params.subject.trim()
    ? params.subject.trim()
    : `Pesan Portfolio dari ${params.name.trim()}`;

  const bodyLines = [
    `Halo Saeful Iman,`,
    "",
    params.message.trim(),
    "",
    "---",
    `Pengirim: ${params.name.trim()}`,
    `Email balasan: ${params.email.trim()}`,
  ];

  const query = new URLSearchParams({
    subject: subjectText,
    body: bodyLines.join("\n"),
  });

  return `mailto:${params.to}?${query.toString().replace(/\+/g, "%20")}`;
}

/**
 * Normalisasi base URL agar tidak ada trailing slash ganda.
 */
export function getNormalizedSiteUrl(rawUrl: string): string {
  const fallback = "http://localhost:3000";
  const cleaned = rawUrl.trim().replace(/\/+$/, "");
  if (!cleaned) return fallback;
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}