"use client";

import { useEnquiry } from "./Enquiry";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle, Sparkles, MessageSquare, Copy, Check } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

function GithubSvg({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.29 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405 1.02 0 2.04.135 3 .405 2.28-1.56 3.285-1.245 3.285-1.245.675 1.65.255 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinSvg({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramSvg({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function XSvg({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function CTA() {
  const enquiry = useEnquiry();
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const scope = enquiry?.scope || "";
    setFormState("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, message: [scope, formData.message.trim()].filter(Boolean).join("\n\n") }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.error || "Unable to confirm delivery. Please email us directly.");
      }
      setFormState("success");
      setTimeout(() => setFormState("idle"), 3000);
      if (scope) enquiry?.clear(scope);
      setFormData({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setFormState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("nejamulhaque@haquestudio.me");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-28 bg-black px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-neutral-300 text-xs font-medium uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-b from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-normal">
            Tell us about your business, your timeline and what you need. We’ll reply by email.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl border border-white/[0.08] bg-[#0c0c0e]/90 backdrop-blur-2xl shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    maxLength={100}
                    disabled={formState === "submitting"}
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/[0.08] text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-all text-sm"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    maxLength={254}
                    disabled={formState === "submitting"}
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/[0.08] text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-all text-sm"
                    placeholder="jane@company.com"
                  />
                </div>

                <div>
                  {enquiry?.scope && (
                    <div className="mb-4 rounded-xl border border-white/15 p-4 text-sm text-neutral-200">
                      <p className="whitespace-pre-line">{enquiry.scope}</p>
                      <button type="button" className="mt-2 underline" disabled={formState === "submitting"}
                        onClick={() => enquiry.select("")}>Remove selection</button>
                    </div>
                  )}
                  <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-2">
                    Project details {enquiry?.scope ? "(optional)" : ""}
                  </label>
                  <textarea
                    id="message"
                    disabled={formState === "submitting"}
                    maxLength={4000}
                    required={!enquiry?.scope}
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/[0.08] text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition-all resize-none text-sm leading-relaxed"
                    placeholder="Tell us about what you want to build..."
                  />
                </div>

                {formState === "error" && (
                  <div className="flex items-center gap-2 text-red-400 text-xs p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                    <AlertCircle size={15} /> {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  aria-live="polite"
                  disabled={formState === "submitting" || formState === "success"}
                  className="w-full py-3.5 rounded-full font-semibold text-sm text-black bg-white hover:bg-neutral-200 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer active:scale-98 shadow-sm"
                >
                  {formState === "idle" && (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                  {formState === "submitting" && (
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  )}
                  {formState === "success" && (
                    <>
                      <CheckCircle size={16} /> Message Sent Successfully!
                    </>
                  )}
                  {formState === "error" && (
                    <>
                      <AlertCircle size={16} /> Retry Submission
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Quick Connect Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0c0c0e]/80">
              <Mail className="w-6 h-6 text-cyan-400 mb-3" />
              <h3 className="text-base font-semibold text-white mb-1.5 tracking-tight">Direct Studio Email</h3>
              <p className="text-neutral-400 text-xs mb-4">
                Prefer direct communication? Reach out anytime:
              </p>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-black/50 border border-white/[0.08]">
                <a
                  href="mailto:nejamulhaque@haquestudio.me"
                  className="text-cyan-400 font-mono text-xs hover:underline truncate"
                >
                  nejamulhaque@haquestudio.me
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 text-neutral-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0c0c0e]/80">
              <h3 className="text-base font-semibold text-white mb-3 tracking-tight">Connect on Social</h3>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://github.com/NejamulHaque"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/[0.08] hover:bg-white/[0.08] text-neutral-400 hover:text-white transition-all"
                  aria-label="GitHub"
                >
                  <GithubSvg size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/in/nejamulhaque"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/[0.08] hover:bg-white/[0.08] text-neutral-400 hover:text-white transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedinSvg size={18} />
                </a>

                <a
                  href="https://instagram.com/neja_mul_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/[0.08] hover:bg-white/[0.08] text-neutral-400 hover:text-white transition-all"
                  aria-label="Instagram"
                >
                  <InstagramSvg size={18} />
                </a>

                <a
                  href="https://x.com/Nejamul_Haque_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/[0.08] hover:bg-white/[0.08] text-neutral-400 hover:text-white transition-all"
                  aria-label="X"
                >
                  <XSvg size={18} />
                </a>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#0c0c0e]/80 border border-white/[0.08] flex items-start gap-3.5">
              <MessageSquare className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-white mb-1">Guaranteed 24-Hour Response</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                  Every inquiry receives an initial technical review and response within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
