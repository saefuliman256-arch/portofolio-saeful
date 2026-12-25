"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Info } from "lucide-react";
import type { ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

const ACCENT_RING: Record<ProjectItem["accent"], string> = {
  blue: "group-hover:border-electric-500/50",
  cyan: "group-hover:border-cyanGlow/50",
  indigo: "group-hover:border-indigo-400/50",
  slate: "group-hover:border-slate-400/50",
};

export function ProjectCard({ project, index, onOpenDetails }: { project: ProjectItem; index: number; onOpenDetails: (p: ProjectItem) => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: index * 0.06, ease: "easeOut" }}
      className={cn("glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-2xl shadow-glass hover:shadow-electric-md", ACCENT_RING[project.accent])}
    >
      <button type="button" onClick={() => onOpenDetails(project)} aria-label={`Buka detail proyek ${project.title}`} className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-navy-900 text-left focus-visible:outline-offset-[-2px]">
        <Image src={project.thumbnailUrl} alt={project.thumbnailAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-80" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="rounded-lg border border-white/15 bg-obsidian/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-100 backdrop-blur-sm">{project.category}</span>
          {project.isDemo ? <span className="rounded-lg border border-cyanGlow/40 bg-electric-600/85 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">DEMO</span> : null}
        </div>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-electric-600 dark:group-hover:text-cyanGlow">
            <button type="button" onClick={() => onOpenDetails(project)} className="text-left focus-visible:outline-offset-2">{project.title}</button>
          </h3>
          <button type="button" onClick={() => onOpenDetails(project)} aria-label={`Lihat rincian ${project.title}`} className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition group-hover:border-electric-500/40 group-hover:text-electric-600 dark:group-hover:text-cyanGlow">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <li key={tech} className="rounded-md border border-[var(--border-subtle)] bg-slate-500/5 px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)] dark:bg-navy-800/80">{tech}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold transition hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-cyanGlow">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />GitHub Repo
            </a>
          ) : (
            <button type="button" onClick={() => onOpenDetails(project)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-electric-500/45 hover:text-[var(--text-primary)]">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />Repo (Demo)
            </button>
          )}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-electric-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-electric-500">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />Live Demo
            </a>
          ) : (
            <button type="button" onClick={() => onOpenDetails(project)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-electric-600/90 px-3 py-2 text-xs font-semibold text-white transition hover:bg-electric-500">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />Detail Demo
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}