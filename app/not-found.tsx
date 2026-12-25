import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { profileData } from "@/data/profile";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-600/15 blur-[110px]" />

      <div className="glass-panel relative z-10 w-full max-w-lg rounded-2xl p-8 text-center shadow-glass sm:p-10">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-electric-500/25 bg-electric-600/10 text-electric-600 dark:text-cyanGlow">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyanGlow">
          Error 404
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Halaman tidak ditemukan
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Tautan yang Anda tuju mungkin sudah berpindah, dihapus, atau alamatnya
          kurang tepat. Kembali ke beranda portfolio {profileData.fullName}.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-transparent px-5 py-2.5 text-sm font-medium transition hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-cyanGlow"
          >
            Lihat Proyek
          </Link>
        </div>
      </div>
    </main>
  );
}