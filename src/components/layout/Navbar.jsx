import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastScrollY = useRef(0);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 30);

      if (!mobileOpen && currentScrollY > 80) {
        const delta = currentScrollY - lastScrollY.current;
        if (delta > 4) {
          setIsHidden(true);
        } else if (delta < -2) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  // Active section spy
  useEffect(() => {
    const sections = [
      "hero",
      "about",
      "skills",
      "projects",
      "education",
      "services",
      "contact",
    ];
    const observers = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: "-25% 0px -45% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Close mobile menu on outside click or Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onPointerDown = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - topOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      ref={wrapperRef}
      className={`fixed left-0 right-0 z-[950] flex justify-center px-3 sm:px-6 font-sans transition-all duration-300 ${
        isScrolled ? "top-3" : "top-4 sm:top-5"
      } ${
        !isVisible
          ? "opacity-0 -translate-y-4 pointer-events-none"
          : isHidden
          ? "opacity-0 -translate-y-[140%] pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      {/* ── UNIFIED MORPHING CAPSULE (Expands fluidly on mobile) ── */}
      <div
        className={`relative w-full max-w-4xl overflow-hidden border border-white/15 bg-[#0e0d0c]/88 backdrop-blur-2xl backdrop-saturate-150 text-white shadow-[0_18px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] transition-[border-radius,box-shadow] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "rounded-[24px] md:rounded-full" : "rounded-[26px] md:rounded-full"
        }`}
      >
        {/* Subtle ambient orange glow inside expanded capsule */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-10 right-0 h-28 w-44 rounded-full bg-orange-500/20 blur-2xl transition-opacity duration-500 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Top Bar */}
        <div className="relative flex items-center justify-between px-4 py-2 sm:px-5 sm:py-2.5">
          {/* Left: Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
            className="font-serif text-lg sm:text-xl font-medium tracking-tight text-white hover:opacity-90 transition"
          >
            Soumya<span className="text-orange-500">.</span>
          </a>

          {/* Center: Desktop Links */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-orange-500/18 text-orange-400 border border-orange-500/35"
                      : "text-white/75 border border-transparent hover:text-white hover:bg-white/8"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Desktop Actions + Mobile Morphing Burger */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/SoumyaranjanDS"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 hover:border-orange-500/50 hover:text-white transition"
            >
              <GithubIcon />
            </a>
            <a
              href="https://linkedin.com/in/soumyafde"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 hover:border-orange-500/50 hover:text-white transition"
            >
              <LinkedinIcon />
            </a>

            <a
              href="/Soumyaranjan-Full stack Dev.pdf"
              download
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_4px_16px_rgba(249,115,22,0.32)] hover:bg-orange-600 transition"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            {/* Mobile Morphing Burger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`md:hidden flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border transition-all duration-300 cursor-pointer ${
                mobileOpen
                  ? "border-orange-500/60 bg-orange-500/18"
                  : "border-white/15 bg-white/8 hover:border-orange-500/50"
              }`}
            >
              <span
                className={`h-[1.5px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen
                    ? "w-4 translate-y-[3.25px] rotate-45 bg-orange-400"
                    : "w-4 bg-white"
                }`}
              />
              <span
                className={`h-[1.5px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen
                    ? "w-4 -translate-y-[3.25px] -rotate-45 bg-orange-400"
                    : "w-2.5 translate-x-[3px] bg-orange-400"
                }`}
              />
            </button>
          </div>
        </div>

        {/* ── FLUIDLY EXPANDING MOBILE DRAWER INSIDE SAME CAPSULE ── */}
        <div
          className={`md:hidden grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-4 pb-4 pt-2 border-t border-white/10">
              <div className="grid grid-cols-2 gap-1.5">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      style={{
                        transitionDelay: mobileOpen ? `${idx * 28}ms` : "0ms",
                      }}
                      className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-300 ${
                        mobileOpen
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      } ${
                        isActive
                          ? "bg-orange-500/20 text-orange-300"
                          : "text-white/80 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        size={13}
                        className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-orange-400" : "text-white/30"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(
                      new CustomEvent("pyro:ask", {
                        detail: "Who is Soumyaranjan Sahoo?",
                      })
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/40 bg-orange-500/12 px-3.5 py-2 text-xs font-semibold text-orange-300 hover:bg-orange-500 hover:text-white transition cursor-pointer"
                >
                  <Sparkles size={13} />
                  <span>Ask Pyro</span>
                </button>

                <a
                  href="/Soumyaranjan-Full stack Dev.pdf"
                  download
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(249,115,22,0.3)] hover:bg-orange-600 transition"
                >
                  <span>Resume</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
