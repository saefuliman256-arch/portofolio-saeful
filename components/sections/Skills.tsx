"use client";

import { SkillCard } from "@/components/SkillCard";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyanGlow">
            Kemampuan
          </p>
          <h2 id="skills-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Teknologi, alat kerja &amp; soft skills
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Disusun secara objektif tanpa angka persentase fiktif agar mudah
            diperbarui mengikuti perkembangan belajar Anda di{" "}
            <code className="font-mono text-xs">data/skills.ts</code>.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}