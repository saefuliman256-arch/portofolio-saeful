"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ExternalLink, Github, Info, X } from "lucide-react";
import type { ProjectItem } from "@/types";

export function ProjectModal({ project, onClose }: { project: ProjectItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} onClick={onClose} className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 12 }} transition={{ duration: 0.22, ease: "easeOut" }} onClick={(e) => e.stopPropagation()} className="glass-panel relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl shadow-glass">
            <button type="button" onClick={onClose} aria-label="Tutup rincian proyek" className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-obsidian/75 text-slate-100 backdrop-blur-md transition hover:border-cyanGlow/50 hover:text-cyanGlow">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-navy-900">
              <Image src={project.thumbnailUrl} alt={project.thumbnailAlt} fill sizes="(max-width: 768px) 100vw, 672px" className="object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="rounded-lg border border-white/20 bg-obsidian/80 px-2.5 py-1 font-mono text-xs text-slate-100">{project.category}</span>
                {project.isDemo ? <span className="rounded-lg border border-cyanGlow/40 bg-electric-600/90 px-2.5 py-1 font-mono text-xs font-semibold text-white">PROYEK DEMO</span> : <span className="rounded-lg border border-white/20 bg-obsidian/80 px-2.5 py-1 font-mono text-xs text-slate-200">{project.yearLabel}</span>}
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <h2 id="project-modal-title" className="text-xl font-bold tracking-tight sm:text-2xl">{project.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{project.description}</p>
              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Fokus &amp; Fitur Utama</h3>
                <ul className="mt-3 space-y-2">
                  {project.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-electric-500/15 text-electric-600 dark:text-cyanGlow"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">Teknologi</h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="rounded-lg border border-[var(--border-subtle)] bg-slate-500/5 px-2.5 py-1 font-mono text-xs font-medium dark:bg-navy-800/80">{tech}</span>
                  ))}
                </div>
              </div>
              {project.isDemo ? (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-electric-500/25 bg-electric-500/10 p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                  <p>Kartu ini adalah <strong>contoh demonstrasi</strong>. Untuk menggantinya, ubah data di <code className="font-mono">data/projects.ts</code> dan set <code className="font-mono">isDemo: false</code>.</p>
                </div>
              ) : null}
              <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:justify-end">
                {project.repoUrl ? (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-semibold transition hover:border-electric-500/50 hover:text-electric-600 dark:hover:text-cyanGlow">
                    <Github className="h-4 w-4" aria-hidden="true" />GitHub Repository
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />Buka Live Demo
                  </a>
                ) : null}
                <button type="button" onClick={onClose} className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium transition hover:border-electric-500/45">Tutup</button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}