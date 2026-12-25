"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { experienceData } from "@/data/experience";
import { EXPERIENCE_META_MAP } from "@/lib/icon-map";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyanGlow">
            Perjalanan &amp; Riwayat
          </p>
          <h2 id="experience-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Pendidikan, organisasi &amp; pengembangan
          </h2>
        </div>

        <div className="relative mt-12 space-y-6 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-electric-500 before:via-cyanGlow/50 before:to-transparent sm:before:left-[23px]">
          {experienceData.map((item, index) => {
            const { label, Icon } = EXPERIENCE_META_MAP[item.type];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.06 }}
                className="relative pl-12 sm:pl-16"
              >
                <span
                  className={cn(
                    "absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-xl border sm:h-12 sm:w-12",
                    item.isTemplate
                      ? "border-dashed border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                      : "border-electric-500/40 bg-electric-600 text-white shadow-electric-sm"
                  )}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>

                <div className="glass-panel glass-panel-hover rounded-2xl p-6 shadow-glass">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border border-electric-500/25 bg-electric-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-electric-700 dark:text-cyanGlow">
                        {label}
                      </span>
                      {item.isTemplate ? (
                        <span className="rounded-lg border border-dashed border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                          Template Editable
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-electric-700 dark:text-cyanGlow">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-sm text-[var(--text-primary)]">
                    {item.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500 dark:bg-cyanGlow" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.tags && item.tags.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-subtle)] bg-slate-500/5 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] dark:bg-navy-800/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}