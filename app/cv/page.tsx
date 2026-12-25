import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail, MapPin } from "lucide-react";
import { PrintCvButton } from "@/components/PrintCvButton";
import { experienceData } from "@/data/experience";
import { profileData, siteConfig } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: `CV ATS-friendly milik ${profileData.fullName} (${profileData.role} — ${profileData.education.institution}). Siap disimpan sebagai PDF.`,
  alternates: {
    canonical: "/cv",
  },
};

export default function CvPage() {
  const githubSocial = profileData.socials.find(
    (item) => item.platform === "github" && item.url
  );
  const confirmedExperience = experienceData.filter((item) => !item.isTemplate);
  const templateCount = experienceData.length - confirmedExperience.length;

  return (
    <main
      id="main-content"
      className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 dark:bg-obsidian dark:text-slate-100 sm:px-6 sm:py-12 print:bg-white print:p-0"
    >
      {/* Toolbar atas — tersembunyi saat dicetak */}
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-electric-500 hover:text-electric-600 dark:border-slate-700/70 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-cyanGlow/50 dark:hover:text-cyanGlow"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Portfolio
        </Link>

        <div className="flex items-center gap-3">
          <PrintCvButton />
        </div>
      </div>

      {/* Petunjuk edit data — tersembunyi saat dicetak */}
      <div className="mx-auto mb-6 max-w-4xl rounded-xl border border-electric-500/25 bg-electric-500/5 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300 print:hidden">
        Halaman CV ini dibuat otomatis dari folder{" "}
        <code className="font-mono font-semibold">data/</code> sehingga selalu
        sinkron dengan portfolio. Klik <strong>Simpan / Cetak PDF</strong> lalu
        pilih tujuan <em>Save as PDF</em>.{" "}
        {templateCount > 0
          ? `Sebanyak ${templateCount} slot template pengalaman disembunyikan dari tampilan cetak sampai isTemplate diubah ke false.`
          : ""}
      </div>

      {/* Lembar CV ATS-friendly */}
      <article className="print-sheet mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-sm sm:p-12 print:rounded-none print:border-0 print:shadow-none">
        {/* Header Identitas */}
        <header className="border-b border-slate-300 pb-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
                {profileData.fullName}
              </h1>
              <p className="mt-1 text-base font-medium text-electric-700">
                {profileData.role} · {profileData.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-sm text-slate-600 sm:items-end">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {profileData.location}
              </span>
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-1.5 hover:text-electric-700"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {profileData.email}
              </a>
              {githubSocial ? (
                <a
                  href={githubSocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-electric-700"
                >
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {githubSocial.url.replace("https://", "")}
                </a>
              ) : null}
            </div>
          </div>
        </header>

        {/* Ringkasan */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-800">
            Ringkasan Profil
          </h2>
          <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
            {profileData.about.intro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Pendidikan */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-800">
            Pendidikan
          </h2>
          <div className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {profileData.education.institution}
              </h3>
              <p className="text-sm text-slate-700">
                {profileData.education.degree} — {profileData.education.major},{" "}
                {profileData.education.faculty}
              </p>
            </div>
            <div className="text-xs font-medium text-slate-600 sm:text-right">
              <p>{profileData.education.location}</p>
              <p>{profileData.education.period}</p>
            </div>
          </div>
        </section>

        {/* Kemampuan Teknis & Soft Skills */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-800">
            Kemampuan Teknis &amp; Soft Skills
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {skillCategories.map((category) => (
              <div key={category.id} className="text-sm leading-relaxed">
                <h3 className="font-semibold text-slate-900">
                  {category.title}
                </h3>
                <p className="mt-0.5 text-slate-700">
                  {category.items.map((item) => item.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pengalaman Terkonfirmasi */}
        {confirmedExperience.length > 0 ? (
          <section className="mt-6">
            <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-800">
              Riwayat &amp; Aktivitas
            </h2>
            <div className="mt-3 space-y-4">
              {confirmedExperience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-600">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-electric-700">
                    {item.organization} · {item.location}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{item.summary}</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    {item.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Proyek — hanya menampilkan catatan transparan bila masih DEMO */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-800">
            Proyek Pilihan
          </h2>
          <div className="mt-3 space-y-3">
            {projectsData.map((project) => (
              <div key={project.id} className="text-sm">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-bold text-slate-900">{project.title}</h3>
                  {project.isDemo ? (
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-700">
                      Contoh DEMO
                    </span>
                  ) : null}
                </div>
                <p className="mt-0.5 text-slate-700">{project.summary}</p>
                <p className="mt-0.5 font-mono text-xs text-slate-500">
                  Stack: {project.techStack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer ringkas */}
        <footer className="mt-8 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
          {siteConfig.siteName} — {profileData.location}
        </footer>
      </article>
    </main>
  );
}