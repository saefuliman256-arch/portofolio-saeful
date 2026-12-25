"use client";

import { motion } from "framer-motion";
import { SKILL_ICON_MAP } from "@/lib/icon-map";
import type { SkillCategory } from "@/types";

export function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const Icon = SKILL_ICON_MAP[category.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.05, ease: "easeOut" }}
      className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-6 shadow-glass hover:shadow-electric-sm"
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric-500/25 bg-electric-500/10 text-electric-600 transition group-hover:border-electric-500/50 group-hover:bg-electric-600 group-hover:text-white dark:text-cyanGlow dark:group-hover:bg-electric-600 dark:group-hover:text-white">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-base font-bold tracking-tight">{category.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{category.subtitle}</p>
        </div>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {category.items.map((item) => (
          <li
            key={item.name}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-slate-500/5 px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-electric-500/35 dark:bg-navy-800/70"
          >
            <span>{item.name}</span>
            {item.note ? <span className="font-mono text-[10px] text-[var(--text-secondary)]">· {item.note}</span> : null}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}