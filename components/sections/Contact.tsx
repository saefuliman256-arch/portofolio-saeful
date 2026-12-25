"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Info, Mail, MapPin, Send } from "lucide-react";
import { profileData, siteConfig } from "@/data/profile";
import { SOCIAL_ICON_MAP } from "@/lib/icon-map";
import { buildMailtoUrl, isValidEmail } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "mailto" | "error";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const socialTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (socialTimerRef.current) clearTimeout(socialTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setFeedback(`Salin manual email: ${profileData.email}`);
    }
  };

  const handleDisabledSocial = (label: string) => {
    setSocialNotice(
      `Tautan ${label} belum diisi. Tambahkan URL resmi Anda di data/profile.ts.`
    );
    if (socialTimerRef.current) clearTimeout(socialTimerRef.current);
    socialTimerRef.current = setTimeout(() => setSocialNotice(null), 4500);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    if (!form.name.trim()) {
      setStatus("error");
      setFeedback("Mohon isi nama lengkap Anda.");
      return;
    }

    if (!isValidEmail(form.email)) {
      setStatus("error");
      setFeedback("Mohon masukkan alamat email yang valid.");
      return;
    }

    if (form.message.trim().length < 10) {
      setStatus("error");
      setFeedback("Pesan minimal 10 karakter agar maksudnya jelas.");
      return;
    }

    const endpoint = siteConfig.formspreeEndpoint.trim();

    if (!endpoint) {
      const mailtoHref = buildMailtoUrl({
        to: profileData.email,
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });

      setStatus("mailto");
      setFeedback(
        "Klien email Anda dibuka dengan isi pesan siap kirim. Jika tidak terbuka otomatis, gunakan tombol salin email di samping."
      );
      window.location.href = mailtoHref;
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || "Pesan dari Website Portfolio",
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Request gagal");
      }

      setStatus("success");
      setFeedback(
        "Terima kasih! Pesan Anda sudah terkirim. Saya akan membalas melalui email secepatnya."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        "Pengiriman formulir gagal sementara. Silakan kirim langsung ke email yang tercantum."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-600 dark:text-cyanGlow">
            Kontak
          </p>
          <h2 id="contact-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Mari berdiskusi atau berkolaborasi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Punya pertanyaan seputar proyek, peluang belajar, atau kolaborasi web?
            Kirim pesan langsung melalui formulir atau kontak di bawah.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 shadow-glass sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Email Langsung
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-electric-700 hover:underline dark:text-cyanGlow sm:text-base"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {profileData.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium transition hover:border-electric-500/45"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Salin
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Lokasi
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium">
                  <MapPin className="h-4 w-4 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                  {profileData.location}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Media Sosial &amp; Profil
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {profileData.socials.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.platform];
                    if (!social.url) {
                      return (
                        <button
                          key={social.platform}
                          type="button"
                          onClick={() => handleDisabledSocial(social.label)}
                          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-electric-500/45 hover:text-[var(--text-primary)]"
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {social.label}
                        </button>
                      );
                    }
                    const isMailto = social.url.startsWith("mailto:");
                    return (
                      <a
                        key={social.platform}
                        href={social.url}
                        target={isMailto ? undefined : "_blank"}
                        rel={isMailto ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold transition hover:border-electric-500/45 hover:text-electric-600 dark:hover:text-cyanGlow"
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {social.label}
                      </a>
                    );
                  })}
                </div>

                {socialNotice ? (
                  <p
                    role="status"
                    className="mt-3 flex items-start gap-1.5 rounded-lg border border-electric-500/25 bg-electric-500/10 px-3 py-2 text-xs"
                  >
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-600 dark:text-cyanGlow" aria-hidden="true" />
                    <span>{socialNotice}</span>
                  </p>
                ) : null}
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.08 }}
            className="glass-panel rounded-2xl p-6 shadow-glass sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Nama Lengkap *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Nama Anda"
                  className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm outline-none transition focus:border-electric-500"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="nama@email.com"
                  className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm outline-none transition focus:border-electric-500"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Subjek
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="Diskusi proyek / kolaborasi"
                className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm outline-none transition focus:border-electric-500"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Pesan *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tuliskan pesan Anda (minimal 10 karakter)..."
                className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm outline-none transition focus:border-electric-500"
              />
            </div>

            {feedback ? (
              <p
                role="status"
                className={
                  status === "error"
                    ? "mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-300"
                    : "mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-300"
                }
              >
                {feedback}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-600 px-5 py-3 text-sm font-semibold text-white shadow-electric-sm transition hover:bg-electric-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "submitting" ? "Mengirim..." : "Kirim Pesan"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}