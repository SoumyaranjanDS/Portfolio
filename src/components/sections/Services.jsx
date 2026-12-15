import { useEffect, useRef, useState, useCallback } from 'react';

const servicesData = [
  {
    num: '01',
    stamp: 'FULL STACK',
    title: 'Full Stack & Backend',
    desc: 'Building responsive web and mobile applications, real-time Socket.IO services, and scalable REST APIs from database to UI.',
    tags: ['React', 'Node.js', 'Express.js', 'React Native', 'REST APIs', 'Socket.IO', 'Tailwind CSS'],
    pinColor: '#f97316',
    pinPos: 'left-5 md:left-[42%]',
    offsetClass: 'md:mt-0 md:-translate-x-2',
    tilt: '-rotate-[2.2deg]',
  },
  {
    num: '02',
    stamp: 'DATA & CORE',
    title: 'Languages & Databases',
    desc: 'Designing high-throughput relational and NoSQL data models, low-latency Redis caching layers, and clean algorithmic foundations.',
    tags: ['JavaScript', 'Python', 'Java', 'C', 'SQL', 'MongoDB', 'PostgreSQL', 'Redis'],
    pinColor: '#ef4444',
    pinPos: 'right-5 md:right-auto md:left-[58%]',
    offsetClass: 'md:mt-14 md:translate-x-2',
    tilt: 'rotate-[1.8deg]',
  },
  {
    num: '03',
    stamp: 'INFRASTRUCTURE',
    title: 'DevOps & Cloud',
    desc: 'Containerizing workloads with Docker, automating CI/CD via GitHub Actions, and deploying resilient systems on AWS and NGINX.',
    tags: ['Docker', 'AWS EC2', 'AWS S3', 'CloudFront', 'Git', 'GitHub Actions', 'NGINX'],
    pinColor: '#dc2626',
    pinPos: 'left-5 md:left-[37%]',
    offsetClass: 'md:-mt-4 md:translate-x-3',
    tilt: 'rotate-[1.5deg]',
  },
  {
    num: '04',
    stamp: 'INTELLIGENCE',
    title: 'AI / ML & Agents',
    desc: 'Training machine learning and computer vision pipelines alongside production LLM integrations and Agno agentic workflows.',
    tags: ['PyTorch', 'Scikit-learn', 'OpenCV', 'LLM Integration', 'Agno'],
    pinColor: '#f97316',
    pinPos: 'right-5 md:right-auto md:left-[61%]',
    offsetClass: 'md:mt-10 md:-translate-x-3',
    tilt: '-rotate-[1.7deg]',
  },
];

/* Ignorable background crime-wall props scattered across the wide board */
const backgroundProps = [
  { label: 'LOG // 04:12', text: 'p99 latency < 45ms verified', pos: 'top-4 left-4 -rotate-6' },
  { label: 'FIELD NOTE', text: 'Check Redis cluster failover', pos: 'top-5 right-6 rotate-3' },
  { label: 'EXHIBIT B-9', text: 'NGINX reverse proxy active', pos: 'top-[46%] left-3 rotate-2' },
  { label: 'DEPLOY_LOG', text: 'Docker alpine: 142MB build', pos: 'top-[42%] right-4 -rotate-3' },
  { label: 'TRACE #19', text: 'AWS CloudFront edge hit 98%', pos: 'bottom-4 left-8 rotate-2' },
  { label: 'ARCHIVE', text: 'Agno agent loop: 0 errors', pos: 'bottom-5 right-8 -rotate-2' },
];

const threads = [
  { from: 0, to: 1, sag: 42, color: '#ef4444' },
  { from: 0, to: 2, sag: 24, color: '#f97316' },
  { from: 1, to: 3, sag: 32, color: '#ef4444' },
  { from: 2, to: 3, sag: 46, color: '#f97316' },
  { from: 0, to: 3, sag: 64, color: '#dc2626' },
  { from: 1, to: 2, sag: 54, color: '#fb923c' },
];

const mobileThreads = [
  { from: 0, to: 1, sag: 28, color: '#ef4444' },
  { from: 1, to: 2, sag: 28, color: '#f97316' },
  { from: 2, to: 3, sag: 28, color: '#dc2626' },
];

export function Services() {
  const boardRef = useRef(null);
  const [pinPositions, setPinPositions] = useState([]);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const updatePins = useCallback(() => {
    setIsMobile(window.innerWidth < 768);
    if (!boardRef.current) return;
    const board = boardRef.current;
    const rect = board.getBoundingClientRect();
    const pins = board.querySelectorAll('.eb-pin');
    const positions = [];
    pins.forEach((pin) => {
      const pinRect = pin.getBoundingClientRect();
      positions.push({
        x: pinRect.left - rect.left + pinRect.width / 2,
        y: pinRect.top - rect.top + pinRect.height / 2,
      });
    });
    if (positions.length === servicesData.length) {
      setPinPositions(positions);
    }
  }, []);

  useEffect(() => {
    updatePins();
    const t1 = setTimeout(updatePins, 300);
    const t2 = setTimeout(updatePins, 1000);
    window.addEventListener('resize', updatePins);

    let observer;
    if (boardRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updatePins);
      observer.observe(boardRef.current);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', updatePins);
      observer?.disconnect();
    };
  }, [updatePins]);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-y border-[#2d241e] bg-[#0e0b09] text-white py-12 sm:py-16 px-3 sm:px-6 lg:px-8"
    >
      {/* Dramatic Crime-Movie Overhead Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 42%, rgba(217, 119, 54, 0.22) 0%, rgba(112, 62, 32, 0.14) 45%, rgba(8, 6, 5, 0.96) 90%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 mx-auto max-w-6xl pb-6 sm:pb-8 px-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#f7f3e8]">
              Services
            </h2>
          </div>
          <span className="hidden sm:inline-block font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-red-500/80 border-2 border-red-500/50 px-3 py-1 rounded-[2px] -rotate-2">
            ACTIVE INVESTIGATION
          </span>
        </div>
        <div className="mt-4 h-[1.5px] w-20 bg-gradient-to-r from-orange-500 to-transparent" />
      </div>

      {/* ── COMPACT FULL-WIDTH CRIME WALL CORKBOARD ── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl rounded-xl border-[6px] border-[#291e17] bg-[#211812] px-4 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12 shadow-[0_32px_90px_rgba(0,0,0,0.85),inset_0_0_120px_rgba(0,0,0,0.75)]">
        {/* Cork Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.22] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='180' height='180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Subtle Board Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, transparent 45%, rgba(0,0,0,0.55) 100%)',
          }}
        />

        {/* Ignorable Fake Case Notes Pinned Around the Wall */}
        <div className="pointer-events-none hidden lg:block">
          {backgroundProps.map((prop) => (
            <div
              key={prop.label}
              aria-hidden="true"
              className={`absolute z-[1] ${prop.pos} w-40 rounded-[2px] border border-[#cfc4ad]/25 bg-[#e6dcc6]/12 px-3 py-2 backdrop-blur-[1px] opacity-55 shadow-md`}
            >
              <div className="mx-auto mb-1 h-2 w-2 rounded-full bg-red-500/75 shadow-sm" />
              <p className="font-mono text-[8px] tracking-[0.16em] uppercase text-[#e6dcc6]/70">
                {prop.label}
              </p>
              <p className="font-mono text-[9.5px] text-[#f5efe0]/80 leading-snug mt-0.5">
                {prop.text}
              </p>
            </div>
          ))}
        </div>

        <div ref={boardRef} className="relative z-10 mx-auto max-w-5xl">
          {/* High-Contrast Shadowed Wires ON TOP of Cards (Desktop + Mobile) */}
          {pinPositions.length === servicesData.length && (
            <svg
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="yarnShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="1" dy="6" stdDeviation="3" floodColor="#000000" floodOpacity="0.78" />
                </filter>
              </defs>
              {(isMobile ? mobileThreads : threads).map((t, i) => {
                const p1 = pinPositions[t.from];
                const p2 = pinPositions[t.to];
                if (!p1 || !p2) return null;

                const cx = (p1.x + p2.x) / 2;
                const cy = (p1.y + p2.y) / 2 + t.sag;
                const isHighlighted =
                  hoveredIdx !== null && (hoveredIdx === t.from || hoveredIdx === t.to);
                const isDimmed =
                  hoveredIdx !== null && hoveredIdx !== t.from && hoveredIdx !== t.to;

                return (
                  <path
                    key={i}
                    d={`M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`}
                    fill="none"
                    stroke={isHighlighted ? '#fb923c' : t.color}
                    strokeWidth={isHighlighted ? 2.8 : 2.1}
                    strokeLinecap="round"
                    opacity={isHighlighted ? 1 : isDimmed ? 0.22 : 0.88}
                    filter="url(#yarnShadow)"
                    style={{ transition: 'opacity 0.25s ease, stroke-width 0.25s ease, stroke 0.25s ease' }}
                  />
                );
              })}
            </svg>
          )}

          {/* Unevenly Spaced Evidence Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10 items-start">
            {servicesData.map((service, index) => (
              <article
                key={service.num}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative flex flex-col justify-between rounded-[3px] border border-[#d6ccb8] bg-[#f6f1e4] text-[#1c1917] p-5 sm:p-6 shadow-[0_18px_40px_rgba(0,0,0,0.6),0_3px_8px_rgba(0,0,0,0.35)] transition-all duration-300 hover:z-20 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_24px_54px_rgba(249,115,22,0.24)] ${service.offsetClass} ${service.tilt}`}
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 27px, rgba(120, 105, 85, 0.08) 27px, rgba(120, 105, 85, 0.08) 28px)',
                }}
              >
                {/* Masking Tape Corners */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-4 h-5 w-12 -rotate-6 bg-[#e8dcc0]/80 border border-[#d4c4a1]/70 shadow-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 right-4 h-5 w-11 rotate-6 bg-[#e8dcc0]/80 border border-[#d4c4a1]/70 shadow-sm"
                />

                {/* Unevenly Positioned 3D Push-Pin */}
                <div
                  className={`eb-pin absolute -top-2.5 ${service.pinPos} md:-translate-x-1/2 z-30 flex flex-col items-center`}
                >
                  <div
                    className="h-5 w-5 rounded-full border border-black/30 shadow-[2px_5px_8px_rgba(0,0,0,0.65)]"
                    style={{
                      background: `radial-gradient(circle at 32% 28%, #ffffffb0 0%, ${service.pinColor} 36%, #450a0a 100%)`,
                    }}
                  />
                  <div className="h-[5px] w-[2px] bg-[#57534e] shadow-[1px_2px_3px_rgba(0,0,0,0.65)]" />
                </div>

                <div>
                  {/* Top Bar + Tilted Rubber Stamp */}
                  <div className="flex items-center justify-between border-b border-[#dfd5c2] pt-2 pb-3 mb-4">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#57534e]">
                      Exhibit #{service.num}
                    </span>
                    <span
                      className="font-mono text-[9px] font-bold tracking-[0.18em] uppercase px-2 py-0.5 border border-current rounded-[2px] -rotate-3 opacity-85"
                      style={{ color: service.pinColor }}
                    >
                      {service.stamp}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl sm:text-[1.35rem] font-semibold text-[#1c1917] leading-snug mb-2">
                    {service.title}
                  </h3>
                  <p className="font-sans text-[13px] text-[#44403c] leading-relaxed mb-4">
                    {service.desc}
                  </p>
                </div>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#dfd5c2]">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] font-medium text-[#292524] bg-[#e9e0cc] px-2 py-0.5 rounded-[2px] transition-colors group-hover:bg-orange-500/15 group-hover:text-[#9a3412]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
