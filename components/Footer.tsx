"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, Info } from "lucide-react";
import { navItems, profileData } from "@/data/profile";
import { SOCIAL_ICON_MAP } from "@/lib/icon-map";

export function Footer() {
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const showNotice = (platformLabel: string) => {
    setNotice(`Tautan ${platformLabel} belum diatur. Tambahkan URL profil Anda di data/profile.ts.`);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setNotice(null), 4500);
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <Link href="/#home" className="inline-flex items-center gap-2.5 rounded-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-electric-500/35 bg-gradient-to-br from-navy-850 to-obsidian font-mono text-xs font-bold text-slate-100">
                {profileData.initials}
              </span>
              <span className="text-base font-bold tracking-tight">{profileData.fullName}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {profileData.role} · {profileData.education.institution}, {profileData.location}. Dibangun dengan pendekatan data-driven, responsif, dan siap deploy statis di Vercel Hobby Plan.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Navigasi</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="text-sm text-[var(--text-secondary)] transition hover:text-electric-600 dark:hover:text-cyanGlow">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Terhubung</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {profileData.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.platform];
                if (!social.url) {
                  return (
                    <button
                      key={social.platform}
                      type="button"
                      onClick={() => showNotice(social.label)}
                      aria-label={`${social.label} belum ditautkan`}
                      title={`${social.label} — isi URL di data/profile.ts`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] text-[var(--text-muted)] transition hover:border-electric-500/40 hover:text-[var(--text-primary)]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                }
                const isMailto = social.url.startsWith("mailto:");
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target={isMailto ? undefined : "_blank"}
                    rel={isMailto ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    title={`${social.label} (${social.handle})`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-electric-500/45 hover:text-electric-600 dark:hover:text-cyanGlow"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            {notice ? (
              <p role="status" className="mt-3 flex items-start gap-1.5 rounded-lg border border-electric-500/25 bg-electric-500/10 px-2.5 py-2 text-xs leading-snug text-[var(--text-primary)]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                <span>{notice}</span>
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>&copy; {currentYear} {profileData.fullName}. Hak cipta dilindungi.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 font-medium text-[var(--text-primary)] transition hover:border-electric-500/45 hover:text-electric-600 dark:hover:text-cyanGlow"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}