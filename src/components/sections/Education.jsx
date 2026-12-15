import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";

const MCA = {
  pageNum: "01",
  years: "2025 — 2027",
  status: "In Progress",
  degreeShort: "MCA",
  degree: "Master of Computer Applications",
  institution: "Trident Academy of Creative Technology",
  location: "Bhubaneswar",
  note: "Building scalable systems & AI.",
  coursework: ["Cloud Computing", "AI & ML", "Advanced Java", "Software Eng."],
};

const BSC = {
  pageNum: "02",
  years: "2022 — 2025",
  status: "Graduated",
  degreeShort: "B.Sc CS",
  degree: "B.Sc. in Computer Science",
  institution: "Banki Autonomous College",
  location: "Cuttack",
  note: "Honors in core CS fundamentals.",
  coursework: ["Data Structures", "Algorithms", "DBMS", "Operating Systems"],
};

const FLIP_CALENDAR_YEARS = ["2023", "2024", "2025", "2026"];

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

const LEFT_PAGE_SHADING =
  "linear-gradient(to right, rgba(60,45,30,0.10) 0%, rgba(255,255,255,0.22) 14%, rgba(255,255,255,0.08) 65%, rgba(45,32,20,0.07) 88%, rgba(30,20,10,0.22) 100%)";

const RIGHT_PAGE_SHADING =
  "linear-gradient(to right, rgba(30,20,10,0.24) 0%, rgba(45,32,20,0.06) 12%, rgba(255,255,255,0.18) 35%, rgba(255,255,255,0.05) 86%, rgba(60,45,30,0.11) 100%)";

export function Education() {
  const runwayRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf;
    const update = () => {
      if (runwayRef.current) {
        const rect = runwayRef.current.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        if (total > 0) {
          setProgress(clamp01(-rect.top / total));
        }
      }
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  const flipT = clamp01((progress - 0.2) / 0.6);
  const flipAngle = -flipT * 180;
  const pastHalf = flipAngle < -90;
  const midTurnIntensity = Math.sin(flipT * Math.PI);

  return (
    <section
      ref={runwayRef}
      id="education"
      className="relative bg-[#e6e1d6] text-[#1a1c1c] font-sans border-b border-[#d4cec0]"
      style={{ height: "230vh" }}
    >
      {/* Subtle Desk Surface Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 50%, rgba(255,255,255,0.35), transparent 75%)",
        }}
      />

      <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-center px-3 sm:px-8 overflow-hidden">
        {/* Compact Header */}
        <div className="mx-auto w-full max-w-4xl lg:max-w-6xl flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1a1c1c]">
              Education
            </h2>
            <p className="text-[11px] sm:text-xs text-[#6b655e] mt-0.5">
              Scroll to turn the page &middot;{" "}
              {pastHalf ? "Page 02 / 02" : "Page 01 / 02"}
            </p>
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-wider text-orange-600">
            {pastHalf ? BSC.years : MCA.years}
          </span>
        </div>

        {/* ── MOBILE (< sm): TOP-FLIP DESK CALENDAR WITH RAPID YEAR FLIPS ── */}
        <div
          className="sm:hidden mx-auto w-full max-w-[350px] relative"
          style={{ perspective: "1400px" }}
        >
          {/* Dark Leather Calendar Stand / Backing */}
          <div className="relative rounded-2xl bg-[#241a13] px-3 pt-6 pb-4 shadow-[0_28px_64px_rgba(20,15,10,0.42),0_8px_20px_rgba(20,15,10,0.22),inset_0_1px_1px_rgba(255,255,255,0.14)]">
            {/* Top Wire-O Spiral Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 left-6 right-6 z-40 flex items-center justify-between"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="h-6 w-2.5 rounded-full border border-[#a8a29e] bg-gradient-to-b from-[#f5f5f4] via-[#a8a29e] to-[#57534e] shadow-md"
                />
              ))}
            </div>

            {/* Paper Stack Container */}
            <div className="relative h-[370px] rounded-b-xl rounded-t-sm bg-[#fbf7ec] shadow-[inset_0_0_0_1px_rgba(160,145,120,0.35)]">
              {/* Stacked Bottom Paper Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[3px] -bottom-[5px] h-[5px] rounded-b-[4px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to top, #c7bda9 0px, #f3ede0 1px, #d8cfbe 2px)",
                }}
              />

              {/* BASE SHEET: Page 02 (B.Sc CS) */}
              <div
                className="absolute inset-0 p-5 pt-7 flex flex-col justify-between rounded-b-xl rounded-t-sm"
                style={{
                  backgroundImage:
                    "linear-gradient(to bottom, rgba(30,20,10,0.14) 0%, transparent 18%, transparent 85%, rgba(60,45,30,0.08) 100%), repeating-linear-gradient(transparent, transparent 26px, rgba(160,145,120,0.08) 26px, rgba(160,145,120,0.08) 27px)",
                  backgroundColor: "#fbf7ec",
                }}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#e5dfd2] pb-2.5 mb-3">
                    <span className="font-mono text-[10px] font-semibold tracking-widest uppercase text-[#78716c]">
                      {BSC.years}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                      <CheckCircle2 size={10} />
                      {BSC.status}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-orange-600">
                    {BSC.degreeShort}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#1a1c1c] leading-snug mt-0.5">
                    {BSC.degree}
                  </h3>
                  <p className="text-xs font-medium text-[#44403c] mt-1">
                    {BSC.institution} &middot; {BSC.location}
                  </p>

                  <ul className="mt-4 pt-3 border-t border-[#e5dfd2] grid grid-cols-2 gap-2">
                    {BSC.coursework.map((c, i) => (
                      <li key={c} className="flex items-center gap-1.5 text-xs font-medium text-[#1a1c1c]">
                        <span className="font-mono text-[10px] text-orange-600 font-bold">
                          0{i + 1}
                        </span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p
                  className="text-base text-orange-700/90 -rotate-1"
                  style={{ fontFamily: "'La Belle Aurore', cursive" }}
                >
                  {BSC.note}
                </p>
              </div>

              {/* MAIN SHEET 01: MCA (Flips upward between 0.54 -> 0.84) */}
              {(() => {
                const mcaT = clamp01((progress - 0.54) / 0.30);
                const mcaAngle = mcaT * 135;
                const mcaOpacity = mcaT > 0.68 ? clamp01(1 - (mcaT - 0.68) / 0.32) : 1;
                return (
                  <div
                    className="absolute inset-0 p-5 pt-7 flex flex-col justify-between rounded-b-xl rounded-t-sm z-10"
                    style={{
                      transformOrigin: "top center",
                      transform: `rotateX(${mcaAngle}deg)`,
                      opacity: mcaOpacity,
                      pointerEvents: mcaT > 0.7 ? "none" : "auto",
                      backgroundImage:
                        "linear-gradient(to bottom, rgba(30,20,10,0.14) 0%, transparent 18%, transparent 85%, rgba(60,45,30,0.08) 100%), repeating-linear-gradient(transparent, transparent 26px, rgba(160,145,120,0.08) 26px, rgba(160,145,120,0.08) 27px)",
                      backgroundColor: "#fbf7ec",
                      boxShadow: "0 10px 24px rgba(20,14,8,0.14)",
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#e5dfd2] pb-2.5 mb-3">
                        <span className="font-mono text-[10px] font-semibold tracking-widest uppercase text-[#78716c]">
                          {MCA.years}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] font-semibold text-orange-700">
                          <Clock size={10} />
                          {MCA.status}
                        </span>
                      </div>

                      <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-orange-600">
                        {MCA.degreeShort}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#1a1c1c] leading-snug mt-0.5">
                        {MCA.degree}
                      </h3>
                      <p className="text-xs font-medium text-[#44403c] mt-1">
                        {MCA.institution} &middot; {MCA.location}
                      </p>

                      <ul className="mt-4 pt-3 border-t border-[#e5dfd2] grid grid-cols-2 gap-2">
                        {MCA.coursework.map((c, i) => (
                          <li key={c} className="flex items-center gap-1.5 text-xs font-medium text-[#1a1c1c]">
                            <span className="font-mono text-[10px] text-orange-600 font-bold">
                              0{i + 1}
                            </span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <p
                        className="text-base text-orange-700/90 -rotate-1"
                        style={{ fontFamily: "'La Belle Aurore', cursive" }}
                      >
                        {MCA.note}
                      </p>
                      <span className="font-mono text-[10px] text-orange-600">
                        Scroll &uarr;
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* 6 RAPID INTRO YEAR SHEETS (2020 -> 2025) */}
              {FLIP_CALENDAR_YEARS.map((yr, i) => {
                const start = 0.05 + i * 0.06;
                const t = clamp01((progress - start) / 0.11);
                const angle = t * 135;
                const opacity = t > 0.65 ? clamp01(1 - (t - 0.65) / 0.35) : 1;
                return (
                  <div
                    key={yr}
                    style={{
                      zIndex: 30 - i,
                      transformOrigin: "top center",
                      transform: `rotateX(${angle}deg)`,
                      opacity,
                      pointerEvents: "none",
                      backgroundImage:
                        "linear-gradient(to bottom, rgba(30,20,10,0.14) 0%, transparent 18%, transparent 85%, rgba(60,45,30,0.08) 100%)",
                      backgroundColor: "#fbf7ec",
                      boxShadow: "0 8px 20px rgba(20,14,8,0.12)",
                    }}
                    className="absolute inset-0 p-6 pt-8 flex flex-col items-center justify-center rounded-b-xl rounded-t-sm border-b border-[#e5dfd2]"
                  >
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#78716c] mb-2">
                      Academic Log
                    </span>
                    <span className="font-serif text-6xl font-bold tracking-tight text-[#1a1c1c]">
                      {yr}
                    </span>
                    <span className="mt-3 h-1 w-10 rounded-full bg-orange-500/70" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── DESKTOP/TABLET (>= sm): REALISTIC 3D OPEN HARDCOVER BOOK ── */}
        <div
          className="hidden sm:block mx-auto w-full max-w-4xl lg:max-w-6xl relative"
          style={{ perspective: "1900px" }}
        >
          {/* Hardcover Leather Outer Case */}
          <div className="relative rounded-[14px] bg-[#241a13] p-[7px] sm:p-[10px] shadow-[0_34px_80px_rgba(20,15,10,0.42),0_10px_24px_rgba(20,15,10,0.22),inset_0_1px_1px_rgba(255,255,255,0.14)]">
            {/* Inner Stitched Cover Seam */}
            <div className="pointer-events-none absolute inset-[3px] rounded-[11px] border border-dashed border-white/10" />

            {/* Hanging Orange Bookmark Ribbon at Bottom of Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-5 z-0 h-7 w-4 bg-gradient-to-b from-orange-600 to-orange-700 shadow-md"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
              }}
            />

            {/* Stacked Paper Block */}
            <div className="relative grid grid-cols-2 rounded-[6px] bg-[#fbf7ec] min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] shadow-[inset_0_0_0_1px_rgba(160,145,120,0.35)]">
              {/* Multi-layered Stacked Paper Edges (Left, Right & Bottom) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-[2px] -left-[5px] w-[5px] rounded-l-[3px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, #cfc6b4 0px, #f5efe2 1px, #d8cfbe 2px)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-[2px] -right-[5px] w-[5px] rounded-r-[3px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to left, #cfc6b4 0px, #f5efe2 1px, #d8cfbe 2px)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[2px] -bottom-[4px] h-[4px] rounded-b-[2px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to top, #c7bda9 0px, #f3ede0 1px, #d8cfbe 2px)",
                }}
              />

              {/* Center Spine Crease + Thread Stitch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-30 w-10 bg-gradient-to-r from-transparent via-black/22 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 bottom-3 left-1/2 -translate-x-1/2 z-30 w-[1px] opacity-35"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, #78716c 0px, #78716c 5px, transparent 5px, transparent 10px)",
                }}
              />

              {/* ── BASE LEFT PAGE (MCA Identity) ── */}
              <div
                className="relative p-4 sm:p-8 lg:p-12 flex flex-col justify-between rounded-l-[5px]"
                style={{
                  backgroundImage: `${LEFT_PAGE_SHADING}, repeating-linear-gradient(transparent, transparent 28px, rgba(160,145,120,0.08) 28px, rgba(160,145,120,0.08) 29px)`,
                  backgroundColor: "#fbf7ec",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-3 sm:mb-5">
                    <span className="font-mono text-[9px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#78716c]">
                      Pg. {MCA.pageNum}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/15 px-2 py-0.5 text-[9px] sm:text-[10.5px] font-semibold text-orange-700">
                      <Clock size={10} />
                      {MCA.status}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase text-orange-600">
                    {MCA.degreeShort}
                  </span>
                  <h3 className="font-serif text-base sm:text-2xl lg:text-3xl font-semibold text-[#1a1c1c] leading-snug mt-1">
                    {MCA.degree}
                  </h3>
                  <p className="text-[11px] sm:text-sm lg:text-base font-medium text-[#44403c] mt-1.5">
                    {MCA.institution}
                  </p>
                  <p className="text-[10px] sm:text-xs text-[#78716c]">
                    {MCA.location}
                  </p>
                </div>

                <p
                  className="mt-4 text-sm sm:text-lg text-orange-700/90 -rotate-1"
                  style={{ fontFamily: "'La Belle Aurore', cursive" }}
                >
                  {MCA.note}
                </p>
              </div>

              {/* ── BASE RIGHT PAGE (B.Sc Coursework) ── */}
              <div
                className="relative p-4 sm:p-8 lg:p-12 flex flex-col justify-between rounded-r-[5px]"
                style={{
                  backgroundImage: `${RIGHT_PAGE_SHADING}, repeating-linear-gradient(transparent, transparent 28px, rgba(160,145,120,0.08) 28px, rgba(160,145,120,0.08) 29px)`,
                  backgroundColor: "#fbf7ec",
                }}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#e5dfd2] pb-2 mb-3 sm:mb-4">
                    <span className="font-mono text-[9px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#78716c]">
                      {BSC.degreeShort} Syllabus
                    </span>
                    <span className="font-mono text-[9px] sm:text-[11px] text-[#78716c]">
                      {BSC.years}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2 sm:gap-3 lg:gap-4">
                    {BSC.coursework.map((c, i) => (
                      <li
                        key={c}
                        className="flex items-center gap-2 lg:gap-3 text-xs sm:text-sm lg:text-base font-medium text-[#1a1c1c]"
                      >
                        <span className="font-mono text-[10px] text-orange-600 font-bold">
                          0{i + 1}
                        </span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="font-mono text-[9px] sm:text-[11px] text-[#78716c] pt-3 border-t border-[#e5dfd2]">
                  {BSC.institution}
                </p>
              </div>

              {/* Dynamic Cast Shadow Across Open Book During Flip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background: pastHalf
                    ? `linear-gradient(to left, transparent 42%, rgba(20,14,8,${(
                        midTurnIntensity * 0.28
                      ).toFixed(3)}) 50%, transparent 78%)`
                    : `linear-gradient(to right, transparent 42%, rgba(20,14,8,${(
                        midTurnIntensity * 0.28
                      ).toFixed(3)}) 50%, transparent 78%)`,
                }}
              />

              {/* ── FLIPPING RIGHT-HAND LEAF ── */}
              <div
                className="absolute top-0 bottom-0 right-0 w-1/2 z-20"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${flipAngle}deg)`,
                }}
              >
                {/* FRONT FACE (MCA Syllabus) */}
                <div
                  className="absolute inset-0 p-4 sm:p-8 lg:p-12 flex flex-col justify-between rounded-r-[5px]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    backgroundImage: `${RIGHT_PAGE_SHADING}, repeating-linear-gradient(transparent, transparent 28px, rgba(160,145,120,0.08) 28px, rgba(160,145,120,0.08) 29px)`,
                    backgroundColor: "#fbf7ec",
                    boxShadow:
                      midTurnIntensity > 0.04
                        ? `-${Math.round(midTurnIntensity * 22)}px 0 ${Math.round(
                            midTurnIntensity * 34
                          )}px rgba(20,14,8,${(midTurnIntensity * 0.28).toFixed(
                            2
                          )})`
                        : "none",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#e5dfd2] pb-2 mb-3 sm:mb-4">
                      <span className="font-mono text-[9px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#78716c]">
                        {MCA.degreeShort} Syllabus
                      </span>
                      <span className="font-mono text-[9px] sm:text-[11px] text-[#78716c]">
                        {MCA.years}
                      </span>
                    </div>

                    <ul className="flex flex-col gap-2 sm:gap-3 lg:gap-4">
                      {MCA.coursework.map((c, i) => (
                        <li
                          key={c}
                          className="flex items-center gap-2 lg:gap-3 text-xs sm:text-sm lg:text-base font-medium text-[#1a1c1c]"
                        >
                          <span className="font-mono text-[10px] text-orange-600 font-bold">
                            0{i + 1}
                          </span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="font-mono text-[9px] sm:text-[11px] text-orange-600 pt-3 border-t border-[#e5dfd2]">
                    Scroll to flip &rarr;
                  </p>
                </div>

                {/* BACK FACE (B.Sc Identity) */}
                <div
                  className="absolute inset-0 p-4 sm:p-8 lg:p-12 flex flex-col justify-between rounded-l-[5px]"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    backgroundImage: `${LEFT_PAGE_SHADING}, repeating-linear-gradient(transparent, transparent 28px, rgba(160,145,120,0.08) 28px, rgba(160,145,120,0.08) 29px)`,
                    backgroundColor: "#fbf7ec",
                    boxShadow:
                      midTurnIntensity > 0.04
                        ? `${Math.round(midTurnIntensity * 22)}px 0 ${Math.round(
                            midTurnIntensity * 34
                          )}px rgba(20,14,8,${(midTurnIntensity * 0.28).toFixed(
                            2
                          )})`
                        : "none",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-3 sm:mb-5">
                      <span className="font-mono text-[9px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#78716c]">
                        Pg. {BSC.pageNum}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] sm:text-[10.5px] font-semibold text-emerald-800">
                        <CheckCircle2 size={10} />
                        {BSC.status}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase text-orange-600">
                      {BSC.degreeShort}
                    </span>
                    <h3 className="font-serif text-base sm:text-2xl lg:text-3xl font-semibold text-[#1a1c1c] leading-snug mt-1">
                      {BSC.degree}
                    </h3>
                    <p className="text-[11px] sm:text-sm lg:text-base font-medium text-[#44403c] mt-1.5">
                      {BSC.institution}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#78716c]">
                      {BSC.location}
                    </p>
                  </div>

                  <p
                    className="mt-4 text-sm sm:text-lg text-orange-700/90 -rotate-1"
                    style={{ fontFamily: "'La Belle Aurore', cursive" }}
                  >
                    {BSC.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
