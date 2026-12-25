"use client";

import { motion } from "framer-motion";
import { Compass, GraduationCap, Layers, Target } from "lucide-react";
import { profileData } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyanGlow">
            Tentang Saya
          </p>
          <h2 id="about-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Mengenal lebih dekat latar belakang &amp; fokus belajar
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-2xl p-6 shadow-glass sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {profileData.about.intro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-electric-500/25 bg-electric-500/5 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-600 text-white">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {profileData.education.institution}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {profileData.education.degree} — {profileData.education.major},{" "}
                    {profileData.education.faculty}
                  </p>
                  <p className="mt-1 font-mono text-xs text-electric-700 dark:text-cyanGlow">
                    {profileData.education.location} · {profileData.education.status}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.05 }}
              className="glass-panel rounded-2xl p-5 shadow-glass"
            >
              <div className="flex items-center gap-2.5 text-sm font-bold">
                <Layers className="h-4 w-4 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                Minat Teknologi
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {profileData.about.techInterests.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.1 }}
              className="glass-panel rounded-2xl p-5 shadow-glass"
            >
              <div className="flex items-center gap-2.5 text-sm font-bold">
                <Target className="h-4 w-4 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                Tujuan Karier
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {profileData.about.careerGoals.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.15 }}
              className="glass-panel rounded-2xl p-5 shadow-glass"
            >
              <div className="flex items-center gap-2.5 text-sm font-bold">
                <Compass className="h-4 w-4 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                Fokus Saat Ini
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {profileData.about.currentFocus.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}