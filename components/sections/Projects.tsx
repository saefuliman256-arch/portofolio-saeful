"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { projectCategories, projectsData } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const demoCount = projectsData.filter((item) => item.isDemo).length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyanGlow">
              Proyek
            </p>
            <h2 id="projects-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Karya &amp; pratinjau proyek
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {demoCount > 0
                ? `Menampilkan ${demoCount} contoh proyek berlabel DEMO agar struktur portfolio terlihat transparan. Ganti dengan proyek nyata Anda di data/projects.ts.`
                : "Daftar proyek pilihan yang telah dikurasi."}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 backdrop-blur-md"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm",
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-electric-600 shadow-electric-sm"
                    />
                  ) : null}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="mt-10 grid gap-6 md:grid-cols-2"
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpenDetails={(item) => setActiveProject(item)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel mt-10 flex flex-col items-center justify-center rounded-2xl p-12 text-center"
            >
              <FolderGit2 className="h-9 w-9 text-[var(--text-muted)]" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium">
                Belum ada proyek pada kategori {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="mt-4 rounded-xl bg-electric-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-electric-500"
              >
                Tampilkan Semua Proyek
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}