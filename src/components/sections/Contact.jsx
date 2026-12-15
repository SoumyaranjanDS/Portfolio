import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, Check, Loader2 } from "lucide-react";

const EMAILJS_CONFIG = {
  SERVICE_ID: "service_44t301m",
  TEMPLATE_ID: "template_1avg7z7",
  PUBLIC_KEY: "HqstwarkOfUtYjK8l",
};

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // "sent" | "error" | null

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim() || sending) {
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          message: formData.message.trim(),
          reply_to: formData.email.trim(),
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#080706] text-white font-sans"
    >
      {/* Top Warm Orange/Amber Aurora Glow matching site theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[380px] w-[min(920px,115vw)] opacity-85 blur-[90px]"
        style={{
          background:
            "radial-gradient(ellipse at 35% 35%, rgba(234, 88, 12, 0.72), transparent 55%), radial-gradient(ellipse at 65% 40%, rgba(249, 115, 22, 0.78), transparent 55%), radial-gradient(ellipse at 50% 25%, rgba(251, 146, 60, 0.45), transparent 50%)",
        }}
      />

      {/* ── TOP CTA + SHORT CONTACT FORM ── */}
      <div className="relative z-10 mx-auto max-w-2xl px-6 pt-24 pb-16 sm:pt-28 sm:pb-20 text-center">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-tight">
          Ready to build something?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/55">
          Send a quick message and I&apos;ll get back to you shortly.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-6 text-left backdrop-blur-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <input
              type="text"
              required
              placeholder="Your name *"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-orange-500 focus:outline-none transition-colors"
            />
            <input
              type="email"
              required
              placeholder="Email address *"
              value={formData.email}
              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
              className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-orange-500 focus:outline-none transition-colors"
            />
          </div>

          <textarea
            required
            rows={3}
            placeholder="Tell me about your project, role, or idea... *"
            value={formData.message}
            onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
            className="w-full rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-orange-500 focus:outline-none resize-none transition-colors"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs">
              {status === "sent" && (
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <Check size={14} /> Message sent! I&apos;ll reply soon.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-400">
                  Failed to send. You can email soumyaranjansahoo97292@gmail.com directly.
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-2.5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(249,115,22,0.3)] transition hover:bg-orange-600 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {sending ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* ── FOOTER CONTENT ── */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <div className="border-t border-white/10 pt-12 pb-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
            {/* Stacked Brand Monogram */}
            <div className="col-span-2 sm:col-span-1">
              <a
                href="#hero"
                className="inline-block text-xl font-extrabold tracking-tighter leading-[0.9] text-white hover:text-orange-400 transition-colors"
              >
                SOU
                <br />
                MYA.
              </a>
            </div>

            {/* Column 1 */}
            <div>
              <p className="text-xs font-medium text-white/45 mb-4">Work</p>
              <ul className="flex flex-col gap-2.5 text-sm text-white/85">
                <li>
                  <a href="#services" className="hover:text-orange-400 transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-orange-400 transition-colors">
                    Selected Works
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-orange-400 transition-colors">
                    Skills
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <p className="text-xs font-medium text-white/45 mb-4">Who</p>
              <ul className="flex flex-col gap-2.5 text-sm text-white/85">
                <li>
                  <a href="#about" className="hover:text-orange-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#education" className="hover:text-orange-400 transition-colors">
                    Education
                  </a>
                </li>
                <li>
                  <a
                    href="/Soumyaranjan-Full stack Dev.pdf"
                    download
                    className="hover:text-orange-400 transition-colors"
                  >
                    Resume / CV
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <p className="text-xs font-medium text-white/45 mb-4">Connect</p>
              <ul className="flex flex-col gap-2.5 text-sm text-white/85">
                <li>
                  <a
                    href="https://linkedin.com/in/soumyafde"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-400 transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/SoumyaranjanDS"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-400 transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:soumyaranjansahoo97292@gmail.com"
                    className="hover:text-orange-400 transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal / Info Row */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[11px] text-white/40 leading-relaxed">
            <div>
              <p>soumyaranjansahoo97292@gmail.com</p>
              <p>Bhubaneswar, Odisha, India</p>
            </div>
            <div>
              <p>Full-Stack &amp; AI Engineering</p>
              <p>Available for Opportunities</p>
            </div>
            <div className="sm:text-right">
              <p>&copy; {new Date().getFullYear()} Soumyaranjan Sahoo.</p>
              <p>All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
