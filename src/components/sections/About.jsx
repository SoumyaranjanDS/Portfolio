import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const GITHUB_USERNAME = "SoumyaranjanDS";

const MANIFESTO_WORDS = [
  { text: "I", accent: false },
  { text: "build", accent: false },
  { text: "scalable", accent: true },
  { text: "distributed", accent: true },
  { text: "systems,", accent: true },
  { text: "real-time", accent: false },
  { text: "backends,", accent: false },
  { text: "and", accent: false },
  { text: "thoughtful", accent: false },
  { text: "interfaces", accent: false },
  { text: "that", accent: false },
  { text: "stay", accent: false },
  { text: "fast", accent: false },
  { text: "under", accent: false },
  { text: "load.", accent: false },
];

const LEVEL_COLORS = [
  "bg-[#eae7e1]",
  "bg-orange-200",
  "bg-orange-400",
  "bg-orange-500",
  "bg-orange-700",
];

export function About() {
  const sectionRef = useRef(null);
  const [profile, setProfile] = useState({
    avatar: `https://github.com/${GITHUB_USERNAME}.png`,
    name: "Soumyaranjan Sahoo",
    repos: null,
    followers: null,
  });
  const [contributions, setContributions] = useState([]);
  const [totalContributions, setTotalContributions] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-word",
        { opacity: 0.18, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-manifesto",
            start: "top 85%",
            end: "bottom 50%",
            scrub: 0.6,
          },
        }
      );

      gsap.from(".about-reveal", {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-body-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Fetch dynamic GitHub profile & last-year contribution graph
  useEffect(() => {
    let cancelled = false;

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || cancelled) return;
        setProfile({
          avatar: data.avatar_url || `https://github.com/${GITHUB_USERNAME}.png`,
          name: data.name || "Soumyaranjan Sahoo",
          repos: data.public_repos ?? null,
          followers: data.followers ?? null,
        });
      })
      .catch(() => {});

    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || cancelled) return;
        const list = Array.isArray(data.contributions) ? data.contributions : [];
        // Keep last 52 weeks (364 days) cleanly aligned to 7-day columns
        const trimmed = list.slice(-364);
        setContributions(trimmed);
        setTotalContributions(data.total?.lastYear ?? null);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  // Group contributions into columns of 7 days
  const weeks = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-[#f9f9f9] text-[#1a1c1c] border-b border-[#e2e2e2] pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans"
    >
      <div className="container-editorial">
        {/* Scroll-Scrubbed Statement */}
        <h2 className="about-manifesto font-sans text-[clamp(1.9rem,4vw,3.35rem)] font-medium leading-[1.16] tracking-[-0.035em] max-w-5xl mb-12 sm:mb-14">
          {MANIFESTO_WORDS.map((word, idx) => (
            <span
              key={idx}
              className={`about-word inline-block mr-[0.25em] ${
                word.accent ? "text-orange-600" : "text-[#1a1c1c]"
              }`}
            >
              {word.text}
            </span>
          ))}
        </h2>

        {/* Clean 2-Column Editorial Bio */}
        <div className="about-body-grid grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 border-t border-[#e2e2e2] pt-10 sm:pt-12">
          <div className="about-reveal lg:col-span-5">
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#1a1c1c] font-normal">
              I&apos;m Soumyaranjan Sahoo, a full-stack engineer based in
              Bhubaneswar focused on backend architecture, clean frontend
              performance, and practical machine learning integrations.
            </p>
          </div>

          <div className="about-reveal lg:col-span-7 flex flex-col gap-5 text-[15px] sm:text-[16px] leading-[1.75] text-[#4c4546]">
            <p>
              At Infotattva Business Solutions, I worked on transitioning a live
              monolith serving over 10,000 active users toward modular
              microservices—implementing multi-tenant isolation, RBAC, Docker
              workflows, and cutting frontend load times by roughly 25%.
            </p>
            <p>
              Outside client work, I build systems-heavy products like{" "}
              <span className="font-medium text-[#1a1c1c]">
                Bangalore Rapids
              </span>{" "}
              for real-time location tracking and{" "}
              <span className="font-medium text-[#1a1c1c]">SOLITX</span>, a
              social platform designed around high-concurrency caching, API
              gateways, and clean service boundaries.
            </p>
          </div>
        </div>

        {/* ── LIVE GITHUB PROFILE & CONTRIBUTION GRAPH ── */}
        <div className="about-reveal mt-12 sm:mt-14 pt-10 border-t border-[#e2e2e2]">
          {/* Header with Dynamic GitHub Avatar & Live Stats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3.5"
            >
              <img
                src={profile.avatar}
                alt={profile.name}
                loading="lazy"
                decoding="async"
                className="h-11 w-11 rounded-full border border-[#d6d0d1] object-cover transition-transform duration-300 group-hover:scale-105 group-hover:border-orange-500"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm sm:text-base font-semibold text-[#1a1c1c] group-hover:text-orange-600 transition-colors">
                    @{GITHUB_USERNAME}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-orange-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <p className="text-xs text-[#7e7576]">
                  {totalContributions !== null
                    ? `${totalContributions.toLocaleString()} contributions in the last year`
                    : "GitHub Activity"}
                  {profile.repos !== null ? ` · ${profile.repos} repos` : ""}
                  {profile.followers !== null
                    ? ` · ${profile.followers} followers`
                    : ""}
                </p>
              </div>
            </a>

            {/* Hover readout or legend */}
            <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] text-[#7e7576]">
              <span className="font-mono min-h-[16px]">
                {hoveredDay
                  ? `${hoveredDay.count} contrib${hoveredDay.count === 1 ? "" : "s"} · ${hoveredDay.date}`
                  : "Less"}
              </span>
              {!hoveredDay && (
                <div className="flex items-center gap-1">
                  {LEVEL_COLORS.map((cls, i) => (
                    <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
                  ))}
                  <span className="ml-1">More</span>
                </div>
              )}
            </div>
          </div>

          {/* 52-Week Orange Contribution Heatmap */}
          <div className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {weeks.length > 0 ? (
              <div className="inline-flex gap-[3px] sm:gap-1 min-w-full justify-between">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px] sm:gap-1">
                    {week.map((day) => (
                      <span
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        title={`${day.count} contributions on ${day.date}`}
                        className={`h-[10px] w-[10px] sm:h-3 sm:w-3 rounded-[2px] transition-transform duration-150 hover:scale-125 ${
                          LEVEL_COLORS[day.level] || LEVEL_COLORS[0]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-26 sm:grid-cols-52 gap-1 opacity-40">
                {Array.from({ length: 52 * 7 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-2.5 w-2.5 rounded-[2px] bg-[#e5e2dc]"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
