"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { navItems, profileData } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";

const SECTION_IDS = navItems.map((item) => item.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isScrolled } = useScrollPosition(20, 420);
  const activeSection = useActiveSection(SECTION_IDS, "home");
  const isPdfFile = profileData.cvUrl.toLowerCase().endsWith(".pdf");

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8"
      >
        <Link href="/#home" onClick={closeMobile} className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-offset-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-electric-500/35 bg-gradient-to-br from-navy-850 to-obsidian font-mono text-xs font-bold tracking-tight text-slate-100 shadow-electric-sm transition group-hover:border-cyanGlow/60">
            {profileData.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:inline-block">
            {profileData.fullName}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-1.5 py-1 backdrop-blur-md lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "text-electric-700 dark:text-slate-100"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-electric-500/25 bg-electric-500/10 dark:border-cyanGlow/30 dark:bg-electric-600/20"
                    />
                  ) : null}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          {isPdfFile ? (
            <a
              href={profileData.cvUrl}
              download
              title={profileData.cvHint}
              className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2 text-sm font-semibold text-white shadow-electric-sm transition hover:bg-electric-500"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {profileData.cvLabel}
            </a>
          ) : (
            <Link
              href={profileData.cvUrl}
              title={profileData.cvHint}
              className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-4 py-2 text-sm font-semibold text-white shadow-electric-sm transition hover:bg-electric-500"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {profileData.cvLabel}
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:border-electric-500/45"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeMobile}
              className="fixed inset-0 top-16 z-40 bg-obsidian/65 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="glass-panel fixed inset-x-4 top-[4.5rem] z-50 rounded-2xl p-4 shadow-glass lg:hidden"
            >
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition",
                          isActive
                            ? "border border-electric-500/25 bg-electric-500/10 text-electric-700 dark:border-cyanGlow/25 dark:bg-electric-600/20 dark:text-slate-100"
                            : "text-[var(--text-secondary)] hover:bg-slate-500/10 hover:text-[var(--text-primary)]"
                        )}
                      >
                        {item.label}
                        {isActive ? <span className="h-1.5 w-1.5 rounded-full bg-electric-600 dark:bg-cyanGlow" /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                {isPdfFile ? (
                  <a href={profileData.cvUrl} download onClick={closeMobile} className="flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {profileData.cvLabel}
                  </a>
                ) : (
                  <Link href={profileData.cvUrl} onClick={closeMobile} className="flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {profileData.cvLabel}
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}