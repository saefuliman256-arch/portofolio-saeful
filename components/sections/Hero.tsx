"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import { profileData } from "@/data/profile";
import { SOCIAL_ICON_MAP } from "@/lib/icon-map";

export function Hero() {
  const isPdfFile = profileData.cvUrl.toLowerCase().endsWith(".pdf");
  const activeSocials = profileData.socials.filter((item) => Boolean(item.url));

  return (
    <section
      id="home"
      aria-label="Beranda"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-electric-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-cyanGlow/15 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-electric-500/30 bg-electric-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-electric-700 dark:border-cyanGlow/30 dark:text-cyanGlow"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{profileData.availabilityText}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Halo, saya{" "}
            <span className="text-gradient-electric">{profileData.fullName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-3 font-mono text-sm font-medium text-electric-700 dark:text-cyanGlow sm:text-base"
          >
            {profileData.role} · {profileData.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {profileData.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-3 text-sm font-semibold text-white shadow-electric-sm transition hover:bg-electric-500"
            >
              Lihat Proyek
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {isPdfFile ? (
              <a
                href={profileData.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold backdrop-blur-md transition hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-cyanGlow"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {profileData.cvLabel}
              </a>
            ) : (
              <Link
                href={profileData.cvUrl}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold backdrop-blur-md transition hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-cyanGlow"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {profileData.cvLabel}
              </Link>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
              {profileData.location}
            </span>

            <div className="flex items-center gap-2">
              {activeSocials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.platform];
                const isMailto = social.url.startsWith("mailto:");
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target={isMailto ? undefined : "_blank"}
                    rel={isMailto ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-electric-500/45 hover:text-electric-600 dark:hover:text-cyanGlow"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-2xl p-4 shadow-electric-md">
            <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-navy-900">
              <Image
                src={profileData.avatarUrl}
                alt={profileData.avatarAlt}
                fill
                priority
                sizes="(max-width: 1024px) 320px, 380px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-slate-500/5 px-4 py-3 dark:bg-navy-800/70">
              <div>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {profileData.education.institution}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {profileData.education.major} · {profileData.education.degree}
                </p>
              </div>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}