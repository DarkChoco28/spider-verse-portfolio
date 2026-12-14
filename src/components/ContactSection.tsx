"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, MapPin, Send, UserCheck } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolio";
import { DiscordIcon, GitHubIcon } from "./SpiderAssets";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.");
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Format alamat email tidak valid. Contoh: nama@email.com");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleCopyMessage = async () => {
    const formatted = `Halo ${PORTFOLIO_OWNER.fullName},\n\nDari: ${name.trim()} (${email.trim()})\nPesan:\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(false);
    setCopied(false);
    setError("");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 relative overflow-hidden bg-[#030511] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="halftone-blue absolute left-0 top-0 h-64 w-64 opacity-25 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_75%)]" />
        <div className="halftone-red absolute right-0 bottom-0 h-64 w-72 opacity-30 [mask-image:radial-gradient(ellipse_at_bottom_right,black_25%,transparent_75%)]" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e51923]/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#ff4b55]">
              OPEN FOR COLLABORATION
            </span>
            <h2 className="mt-1 font-brush text-4xl sm:text-5xl text-white -rotate-1 brush-shadow-white">
              GET IN <span className="text-[#e51923]">TOUCH</span>
            </h2>
            <div className="mt-2 h-1 w-36 bg-gradient-to-r from-[#e51923] via-[#00d2ff] to-transparent rounded-full" />

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
              Tertarik berdiskusi tentang proyek web Next.js, TypeScript,
              teknologi, maupun otomotif? Kirim pesan langsung melalui formulir
              di samping.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0b0e24]/90 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e51923]/15 text-[#ff4b55]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Nama &amp; Status
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {PORTFOLIO_OWNER.fullName} — {PORTFOLIO_OWNER.status}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0b0e24]/90 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#00d2ff]/15 text-[#00d2ff]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                    Domisili
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {PORTFOLIO_OWNER.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0e24]/80 px-4 py-3 text-slate-200">
                  <GitHubIcon className="h-5 w-5 text-white shrink-0" />
                  <div className="min-w-0">
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                      GitHub
                    </p>
                    <p className="truncate text-xs font-medium text-slate-200">
                      Link belum diisi
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b0e24]/80 px-4 py-3 text-slate-200">
                  <DiscordIcon className="h-5 w-5 text-[#5865F2] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                      Discord
                    </p>
                    <p className="truncate text-xs font-medium text-slate-200">
                      Handle belum diisi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="chromatic-card rounded-2xl border border-white/15 bg-[#0b0e24]/95 p-6 sm:p-8 shadow-2xl">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e51923]/20 border border-[#e51923] text-[#ff4b55]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-condensed text-2xl font-extrabold uppercase tracking-wide text-white">
                    PESAN SIAP DIKIRIM!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-300">
                    Terima kasih, <span className="font-semibold text-white">{name}</span>.
                    Formulir kontak berjalan di sisi klien dan siap dihubungkan
                    ke endpoint email/API Anda.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#00d2ff]/40 bg-[#00d2ff]/10 px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-[#7dd3fc] transition-colors hover:bg-[#00d2ff]/20 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>TERSALIN</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>SALIN PESAN</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#e51923] hover:border-[#e51923] cursor-pointer"
                    >
                      KIRIM PESAN LAIN
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-condensed text-xs font-bold uppercase tracking-[0.18em] text-slate-300"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Masukkan nama Anda"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#050714] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#e51923] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-condensed text-xs font-bold uppercase tracking-[0.18em] text-slate-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#050714] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00d2ff] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-condensed text-xs font-bold uppercase tracking-[0.18em] text-slate-300"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tulis pesan atau ajakan kolaborasi di sini..."
                      className="mt-2 w-full resize-none rounded-lg border border-white/15 bg-[#050714] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#e51923] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm font-medium text-[#ff4b55]"
                    >
                      {error}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#e51923] px-7 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(229,25,35,0.4)] transition-colors hover:bg-[#ff2631] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>KIRIM PESAN</span>
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
