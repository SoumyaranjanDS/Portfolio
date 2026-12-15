import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'Bangalore Rapids',
    subtitle: 'B2B/B2C Logistics & Courier Platform',
    description: 'Built a multi-role courier and logistics platform with JWT/RBAC security, automated dispatch workflows, real-time driver tracking, and geospatial queries for one-to-one parcel deliveries. Integrated Stripe payments and ACID transactions with Docker containerization and CI/CD pipelines, cutting deployment cycle times by 40%.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.IO', 'Stripe', 'Docker', 'Geospatial'],
    liveLink: 'https://bangalorerapid.online/',
    repoLink: null,
    image: '/ban-rapid.png'
  },
  {
    id: 2,
    title: 'SOLITX',
    subtitle: 'Scalable Distributed Social Platform',
    description: 'Developed a high-concurrency social platform engineered for 20K+ DAU scalability, complete with secure authentication, user profiles, posts, interactions, real-time notifications, and personalized feeds. Optimized PostgreSQL transactions, indexing, and query latency while deploying cloud infrastructure with AWS EC2, S3, CloudFront CDN, and Load Balancing.',
    stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'AWS EC2', 'AWS S3', 'CloudFront', 'Redis'],
    liveLink: 'https://solitx.soumya.site',
    repoLink: 'https://github.com/SoumyaranjanDS/solitx',
    image: '/solitx.png'
  },
  {
    id: 3,
    title: 'CRMISA',
    subtitle: 'Pan-African Trade & Logistics Academy',
    description: 'Designed and engineered an African international trade and customs compliance education portal. Implemented complete course catalog workflows, student certification pipelines, regional payment gateways, and high-conversion responsive marketing architecture for cross-border logistics training.',
    stack: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'REST APIs', 'PostgreSQL'],
    liveLink: 'https://crmisa.co.za/',
    repoLink: null,
    image: '/crmisa.png'
  },
  {
    id: 4,
    title: 'Yoga Prana Fitness',
    subtitle: 'Holistic Wellness & Fitness Portal',
    description: 'Built a modern, high-conversion marketing platform and web application for an integrated yoga, mindfulness, and functional fitness app ecosystem. Features interactive class schedules, session reservations, trainer directories, wellness membership tiers, and seamless responsive design.',
    stack: ['React', 'Tailwind CSS', 'Modern UI/UX', 'SEO Optimization', 'REST APIs'],
    liveLink: 'https://yogapranafitness.com/',
    repoLink: null,
    image: '/yoga.png'
  },
  {
    id: 5,
    title: 'Veda AI',
    subtitle: 'AI-Assisted Healthcare Triage Platform',
    description: 'Built an AI-assisted healthcare platform for symptom triage, private concerns, and doctor connection. Developed seamless patient and doctor dashboards with comprehensive reports, real-time notifications, and structured consultation workflows.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveLink: 'https://veda-ai-one-psi.vercel.app/',
    repoLink: 'https://github.com/subhransu-mishra/VEDA-AI',
    image: '/vedaai.png'
  },
  {
    id: 6,
    title: 'Nexus.sys',
    subtitle: 'Job Finder Aggregator',
    description: 'Built a full-stack job aggregator using Python scraping to collect and display job listings from external platforms. Implemented REST APIs, pagination, filtering, and local bookmarking for an improved job discovery experience. Deployed on Render and Netlify.',
    stack: ['React', 'FastAPI', 'Python', 'Render', 'Netlify'],
    liveLink: 'https://nexusys.netlify.app/',
    repoLink: 'https://github.com/SoumyaranjanDS/JobFinderFastAPI',
    image: '/nexus.png'
  },
  {
    id: 7,
    title: 'RetainQ',
    subtitle: 'Customer Prediction System',
    description: 'Built a full-stack ML prediction platform featuring an interactive dashboard for visualizing customer churn risk. Achieved 84.08% ROC AUC and 77.71% test accuracy using Logistic Regression algorithms to accurately forecast customer retention.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Logistic Regression'],
    liveLink: 'https://retainq.netlify.app/',
    repoLink: 'https://github.com/SoumyaranjanDS/churnFlow',
    image: '/retainq.png'
  },
  {
    id: 8,
    title: 'Aura',
    subtitle: 'DSA Based Code Editor',
    description: 'A high-performance algorithmic code editor focused on Data Structures and Algorithms. Designed to compile and execute complex logic efficiently with a highly immersive development interface.',
    stack: ['React', 'Node.js', 'WebSockets', 'Monaco Editor'],
    liveLink: 'https://auraeditor.netlify.app/',
    repoLink: 'https://github.com/SoumyaranjanDS/CodeEditor',
    image: '/aura.png'
  }
];

// A simple utility to map a value from one range to another, clamped.
function mapRange(value, inMin, inMax, outMin, outMax) {
  const t = Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
  return outMin + t * (outMax - outMin);
}

// Shortest signed angular distance in [-180, 180] for infinite 3D wrapping
function normalizeAngle(deg) {
  return ((((deg % 360) + 540) % 360) - 180);
}

export function Projects() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startManual: 0, moved: false });
  const [visible, setVisible] = useState(false);
  const [manualAngle, setManualAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [modalProj, setModalProj] = useState(null);

  // Stop body scroll when modal is open + keyboard Escape / Arrow navigation
  useEffect(() => {
    if (modalProj) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';

    const onKeyDown = (e) => {
      if (!modalProj) return;
      if (e.key === 'Escape') setModalProj(null);
      if (e.key === 'ArrowRight') {
        const i = projectsData.findIndex((p) => p.id === modalProj.id);
        setModalProj(projectsData[(i + 1) % projectsData.length]);
      }
      if (e.key === 'ArrowLeft') {
        const i = projectsData.findIndex((p) => p.id === modalProj.id);
        setModalProj(projectsData[(i - 1 + projectsData.length) % projectsData.length]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalProj]);

  // Animation values mapped from scroll
  const [progress, setProgress] = useState(0);

  // Scroll observer to reveal the section label initially
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // rAF loop for high-performance scroll-linked animations
  useEffect(() => {
    let raf;
    const update = () => {
      if (!containerRef.current) {
        raf = requestAnimationFrame(update);
        return;
      }
      const rect = containerRef.current.getBoundingClientRect();
      const totalScroll = rect.height - window.innerHeight;
      const scrolled = totalScroll > 0 ? -rect.top / totalScroll : 0;
      const clamped = Math.max(0, Math.min(1, scrolled));
      setProgress(clamped);
      if (clamped <= 0.15) {
        setManualAngle((prev) => (prev !== 0 ? 0 : prev));
      }
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ---- TIMELINE CALCULATIONS (snappy ~480vh runway) ----
  // 1. Cursor Movement (0% - 9%)
  const cursorX = mapRange(progress, 0, 0.09, 40, 0);
  const cursorY = mapRange(progress, 0, 0.09, 40, 0);

  // 2. Cursor Click (9% - 13%)
  let cursorScale = 1;
  let rippleScale = 0;
  let rippleOpacity = 0;
  if (progress > 0.09 && progress <= 0.11) {
    cursorScale = 0.8;
  } else if (progress > 0.11 && progress <= 0.14) {
    cursorScale = 1;
    rippleScale = mapRange(progress, 0.11, 0.14, 0.2, 2.5);
    rippleOpacity = mapRange(progress, 0.11, 0.14, 0.6, 0);
  } else if (progress > 0.14) {
    cursorScale = mapRange(progress, 0.14, 0.17, 1, 0);
  }

  // 3. Folder Open (12% - 23%)
  const flapAngle = mapRange(progress, 0.12, 0.23, 0, -180);

  // 4. Folder Drop & Blur (23% - 33%)
  const folderScale = mapRange(progress, 0.23, 0.33, 1, 0.45);
  const folderY = mapRange(progress, 0.23, 0.33, 0, 140);
  const folderBlur = mapRange(progress, 0.23, 0.33, 0, 22);
  const folderOpacity = mapRange(progress, 0.27, 0.33, 1, 0);
  const scrollHintOpacity = mapRange(progress, 0.04, 0.12, 1, 0);

  // 5. Filmstrip Reveal Inside Opened Folder (28% - 36%)
  const filmstripOpacity = mapRange(progress, 0.28, 0.36, 0, 1);
  const filmstripScale = mapRange(progress, 0.28, 0.36, 0.94, 1);

  // 6. 3D Carousel Spinner Rotation (36% - 100%) + Infinite Manual Spin
  const filmstripProgress = mapRange(progress, 0.36, 1.0, 0, 1);
  const angleStep = 360 / projectsData.length; // 45deg per card
  const scrollAngle = -filmstripProgress * (projectsData.length - 1) * angleStep;
  const carouselAngle = scrollAngle + manualAngle;

  // Determine whichever card is closest to 0deg front (works for both scroll & infinite manual spin)
  let activeSlide = 0;
  let minFrontDist = Infinity;
  projectsData.forEach((_, idx) => {
    const d = Math.abs(normalizeAngle(idx * angleStep + carouselAngle));
    if (d < minFrontDist) {
      minFrontDist = d;
      activeSlide = idx;
    }
  });

  const handlePointerDown = (e) => {
    if (progress <= 0.33) return;
    // Ignore drag start if user clicked a button/link directly
    if (e.target.closest('a, button')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startManual: manualAngle,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) dragRef.current.moved = true;
    setManualAngle(dragRef.current.startManual + dx * 0.25);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const spinBy = (dir) => {
    setManualAngle((prev) => prev + dir * angleStep);
  };

  return (
    <>
      <section ref={containerRef} id="projects" className="proj-scroll-runway" aria-label="Projects">
        <div className="proj-sticky">
          
          {/* Label */}
          <div className="proj-label-container">
            <span className={`proj-label ${visible ? 'proj-visible' : ''}`}>
              Selected Works
            </span>
            <span
              className={`proj-scroll-hint ${visible ? 'proj-visible' : ''}`}
              style={{ opacity: visible ? scrollHintOpacity : 0 }}
            >
              Scroll to open the folder <span className="proj-scroll-arrow">&darr;</span>
            </span>
          </div>

          {/* === CINEMATIC RIG === */}
          <div className="proj-rig" style={{ pointerEvents: 'none' }}>
            
            {/* The Folder Wrapper — Scales down, blur, drops Y, fades out */}
            <div 
              className="proj-folder-wrapper"
              style={{
                transform: `translateY(${folderY}px) scale(${folderScale})`,
                opacity: folderOpacity,
                filter: `blur(${folderBlur}px)`
              }}
            >
              <div className="proj-folder-3d">
                
                {/* Back flap */}
                <div className="folder-back" />
                
                {/* Paper inside the folder (Dummy Content) */}
                <div className="folder-paper">
                  <div className="paper-lines" />
                  <span className="paper-text">TOP SECRET</span>
                </div>

                {/* Front flap (Lid) — hinged at the bottom */}
                <div 
                  className="folder-front"
                  style={{
                    transform: `rotateX(${flapAngle}deg)`,
                  }}
                >
                  <div className="folder-front-inner" />
                  <div className="folder-tab">
                    <span>PROJECTS</span>
                  </div>
                </div>

                {/* Ghost Cursor */}
                <div 
                  className="ghost-cursor"
                  style={{
                    transform: `translate(${cursorX}vw, ${cursorY}vh) scale(${cursorScale})`
                  }}
                >
                  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4L10.2857 22L13.4286 14.5714L20.8571 11.4286L4 4Z" fill="white" stroke="#111" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>

                  {/* Click Ripple Effect */}
                  {progress > 0.11 && progress < 0.15 && (
                    <div 
                      className="click-ripple"
                      style={{
                        transform: `scale(${rippleScale})`,
                        opacity: rippleOpacity
                      }}
                    />
                  )}
                </div>

              </div>
            </div>

            {/* === 3D CAROUSEL SPINNER REVEALED INSIDE OPENED FOLDER === */}
            <div
              className="absolute inset-0 overflow-hidden bg-[#0a0a0a] text-white font-sans flex flex-col justify-center"
              style={{
                opacity: filmstripOpacity,
                transform: `scale(${filmstripScale})`,
                pointerEvents: progress > 0.33 ? 'auto' : 'none',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(249,115,22,0.16),transparent_60%)]"
              />

              {/* 3D Perspective Stage (supports horizontal drag/swipe infinite spin) */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className={`relative w-full h-[76vh] max-h-[600px] flex items-center justify-center select-none touch-pan-y ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                style={{
                  perspective: '1600px',
                  ['--carousel-radius']: 'clamp(360px, 58vw, 680px)',
                }}
              >
                {/* Rotating 3D Cylinder */}
                <div
                  ref={trackRef}
                  className="relative w-[78vw] max-w-[440px] h-[400px] sm:h-[430px]"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `translateZ(calc(-1 * var(--carousel-radius))) rotateY(${carouselAngle}deg)`,
                    transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    willChange: 'transform',
                  }}
                >
                  {projectsData.map((proj, idx) => {
                    const cardAngle = idx * angleStep;
                    const relAngle = Math.abs(normalizeAngle(cardAngle + carouselAngle));
                    const isFront = relAngle < 22;
                    const cardOpacity = relAngle > 95 ? 0 : Math.max(0.25, 1 - relAngle / 100);

                    return (
                      <article
                        key={proj.id}
                        style={{
                          transform: `rotateY(${cardAngle}deg) translateZ(var(--carousel-radius))`,
                          opacity: cardOpacity,
                          zIndex: Math.round(100 - relAngle),
                          backfaceVisibility: 'hidden',
                          pointerEvents: isFront && progress > 0.33 ? 'auto' : 'none',
                        }}
                        className={`absolute inset-0 flex flex-col justify-between rounded-2xl border bg-[#121212] p-4 sm:p-5 shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-colors duration-300 ${
                          isFront ? 'border-orange-500/50' : 'border-white/10'
                        }`}
                      >
                        {/* Preview Image */}
                        <button
                          type="button"
                          onClick={() => setModalProj(proj)}
                          className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] cursor-pointer text-left"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden">
                            <img
                              src={proj.image}
                              alt={proj.title}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          </div>
                        </button>

                        {/* Info */}
                        <div className="flex flex-col gap-2 pt-3">
                          <div className="flex items-center justify-between text-[11px] font-mono tracking-widest uppercase">
                            <span className="text-orange-500 font-semibold">
                              {String(idx + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
                            </span>
                            <span className="text-white/50 truncate max-w-[65%]">{proj.subtitle}</span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                            {proj.title}
                          </h3>

                          <p className="text-xs sm:text-[13px] leading-relaxed text-white/65 line-clamp-2">
                            {proj.description}
                          </p>

                          <div className="flex items-center justify-between gap-2 pt-2">
                            <div className="flex flex-wrap gap-1">
                              {proj.stack.slice(0, 3).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-white/75"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <a
                                href={proj.liveLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-orange-600"
                              >
                                <span>Live</span>
                                <ArrowUpRight size={12} />
                              </a>
                              <button
                                type="button"
                                onClick={() => setModalProj(proj)}
                                className="rounded-full border border-white/20 px-3.5 py-1.5 text-[11px] font-semibold text-white/85 transition hover:border-white hover:bg-white/10 cursor-pointer"
                              >
                                Details
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Bottom 3D Spinner Progress HUD + Manual Spin Controls */}
              <div className="absolute bottom-6 left-6 right-6 sm:left-14 sm:right-14 flex items-center gap-4">
                <span className="pointer-events-none font-mono text-xs font-semibold tracking-widest text-white/80 shrink-0">
                  {String(activeSlide + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
                </span>
                <div className="pointer-events-none relative h-[2px] flex-1 overflow-hidden bg-white/15 rounded-full">
                  <div
                    className="h-full w-full origin-left bg-orange-500"
                    style={{ transform: `scaleX(${filmstripProgress})` }}
                  />
                </div>
                <span className="pointer-events-none hidden sm:inline text-[11px] font-medium tracking-[0.08em] uppercase text-white/50 shrink-0">
                  {projectsData[activeSlide]?.title}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => spinBy(1)}
                    aria-label="Previous project"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 hover:border-orange-500 hover:bg-orange-500 hover:text-white transition cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => spinBy(-1)}
                    aria-label="Next project"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 hover:border-orange-500 hover:bg-orange-500 hover:text-white transition cursor-pointer"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* === CREATIVE PROJECT DETAILS MODAL === */}
      {modalProj && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 font-sans"
          onClick={() => setModalProj(null)}
        >
          <div
            role="dialog"
            aria-label={`${modalProj.title} details`}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0f0f10] text-white shadow-[0_32px_90px_rgba(0,0,0,0.85)] [animation:pchat-open_0.24s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            {/* Top Modal Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-white/60">
                <span className="text-orange-500 font-semibold">
                  {String(projectsData.findIndex((p) => p.id === modalProj.id) + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline">&middot;</span>
                <span className="hidden sm:inline">{modalProj.subtitle}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const i = projectsData.findIndex((p) => p.id === modalProj.id);
                    setModalProj(projectsData[(i - 1 + projectsData.length) % projectsData.length]);
                  }}
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/75 hover:border-orange-500 hover:text-white transition cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const i = projectsData.findIndex((p) => p.id === modalProj.id);
                    setModalProj(projectsData[(i + 1) % projectsData.length]);
                  }}
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/75 hover:border-orange-500 hover:text-white transition cursor-pointer"
                >
                  <ChevronRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setModalProj(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-orange-500 transition cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8 items-center">
              {/* Left: Studio Browser Mockup Frame */}
              <div className="lg:col-span-7 relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-orange-500/12 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#18181b] shadow-2xl">
                  {/* Browser Chrome */}
                  <div className="flex items-center gap-2 border-b border-white/10 bg-[#121214] px-3.5 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
                    <span className="ml-2 truncate rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/45">
                      {modalProj.liveLink.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
                    <img
                      src={modalProj.image}
                      alt={modalProj.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Details + Stack + Actions */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div>
                  <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
                    {modalProj.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-orange-400">
                    {modalProj.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-white/75">
                  {modalProj.description}
                </p>

                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 mb-2.5">
                    Architecture &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {modalProj.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/85"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href={modalProj.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(249,115,22,0.3)] transition hover:bg-orange-600"
                  >
                    <span>Visit Live</span>
                    <ArrowUpRight size={14} />
                  </a>

                  {modalProj.repoLink && (
                    <a
                      href={modalProj.repoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white/90 transition hover:border-white hover:bg-white/10"
                    >
                      GitHub Repo
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const title = modalProj.title;
                      setModalProj(null);
                      window.dispatchEvent(
                        new CustomEvent('pyro:ask', {
                          detail: `Tell me about ${title} and how Soumya built it`,
                        })
                      );
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-xs font-semibold text-orange-300 transition hover:bg-orange-500 hover:text-white cursor-pointer"
                  >
                    <Sparkles size={13} />
                    <span>Ask Pyro</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* ===== FOLDER ANIMATION ===== */
        .proj-scroll-runway {
          position: relative;
          height: 480vh; /* Snappy folder reveal + horizontal filmstrip glide */
          /* Bold orange background as requested */
          background: linear-gradient(135deg, #FF6B00 0%, #E63900 100%);
        }

        .proj-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .proj-label-container {
          position: absolute;
          top: clamp(80px, 15vh, 120px);
          left: clamp(20px, 5vw, 60px);
          z-index: 10;
        }

        .proj-label {
          font-family: var(--font-sans);
          font-size: clamp(0.6875rem, 0.9vw, 0.75rem);
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(0,0,0,0.6); /* Adjusted to black for orange background */
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .proj-label.proj-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .proj-scroll-hint {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 8px;
          font-family: var(--font-sans);
          font-size: clamp(0.75rem, 1vw, 0.875rem);
          font-weight: 500;
          color: rgba(0, 0, 0, 0.72);
          letter-spacing: -0.01em;
          transform: translateY(8px);
          transition: transform 0.6s ease 0.1s;
        }
        .proj-scroll-hint.proj-visible {
          transform: translateY(0);
        }
        .proj-scroll-arrow {
          display: inline-block;
          animation: projHintBounce 1.6s ease-in-out infinite;
        }
        @keyframes projHintBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }

        /* RIG */
        .proj-rig {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1200px;
        }

        .proj-folder-wrapper {
          position: relative;
          z-index: 2;
          /* Will-change smooths out the massive scale animation */
          will-change: transform, opacity;
        }

        /* 3D FOLDER */
        .proj-folder-3d {
          position: relative;
          width: clamp(260px, 40vw, 400px);
          aspect-ratio: 4 / 3;
          transform-style: preserve-3d;
        }

        .folder-back {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FF7A00 0%, #CC3A00 100%); /* Original Orange */
          border-radius: 8px 12px 8px 8px;
          box-shadow: 0 40px 100px rgba(0,0,0,0.7); /* Subtle but deep shadow for orange-on-orange separation */
          transform: translateZ(-2px);
        }

        .folder-paper {
          position: absolute;
          inset: 8px;
          background: #0a0a0a; /* Dark interior matches site */
          border-radius: 4px;
          transform: translateZ(-1px);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 4px 20px rgba(0,0,0,0.8);
          overflow: hidden;
        }

        /* Add some lines to look like blueprints/specs */
        .paper-lines {
          position: absolute;
          inset: 20px;
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 100% 20px;
        }

        .paper-text {
          font-family: var(--font-sans);
          font-size: 1rem;
          font-weight: 800;
          color: rgba(255,255,255,0.05); /* Light text for dark paper */
          letter-spacing: 0.2em;
          transform: rotate(-15deg);
        }

        .folder-front {
          position: absolute;
          inset: 0;
          transform-origin: bottom center;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .folder-front-inner {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FF8B00 0%, #FF5A00 100%);
          border-radius: 8px;
          box-shadow: inset 0 2px 0 rgba(255,255,255,0.2), 0 -10px 40px rgba(0,0,0,0.3);
          backface-visibility: hidden;
        }

        /* Backface of the front flap (what you see when it opens) */
        .folder-front-inner::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #E65C00 0%, #B33D00 100%);
          border-radius: 8px;
          transform: rotateY(180deg);
          backface-visibility: hidden;
        }

        .folder-tab {
          position: absolute;
          top: -24px;
          right: 24px;
          width: 100px;
          height: 32px;
          background: linear-gradient(180deg, #FF8B00 0%, #FF6B00 100%);
          border-radius: 8px 8px 0 0;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 2px 0 rgba(255,255,255,0.2);
          backface-visibility: hidden;
        }

        .folder-tab span {
          font-family: var(--font-sans);
          font-size: 0.6rem;
          font-weight: 800;
          color: rgba(0,0,0,0.4);
          letter-spacing: 0.1em;
        }

        /* GHOST CURSOR */
        .ghost-cursor {
          position: absolute;
          bottom: 20%;
          right: 20%;
          width: 42px;
          height: 42px;
          z-index: 10;
          transform-origin: top left;
          will-change: transform;
        }

        .click-ripple {
          position: absolute;
          top: 0;
          left: 0;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: transparent;
          border: 2px solid white;
          transform-origin: center;
        }

        /* REAL CONTENT */
        .proj-real-content {
          position: absolute;
          inset: 0;
          z-index: 5;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-void);
          will-change: opacity, transform;
        }

        .dummy-page {
          width: 100%;
          max-width: 1200px;
          padding: 0 var(--margin-edge);
        }

        .proj-page {
          width: 100%;
          max-width: 1200px;
          padding: 0 var(--margin-edge);
        }

        .proj-page-title {
          font-family: var(--font-serif);
          font-weight: 300;
          color: var(--color-on-surface);
          letter-spacing: -0.03em;
          text-align: center;
        }

        /* ===== LIST & PREVIEW (LP) ===== */
        .lp-section {
          padding: 120px 0;
          background: radial-gradient(circle at 50% 100%, rgba(255,107,0,0.15) 0%, var(--color-void) 80%);
          color: white;
        }

        .lp-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 var(--margin-edge);
          display: flex;
          gap: 60px;
        }

        /* Left List */
        .lp-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .lp-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .lp-item {
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding: 40px 32px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        /* Orange Gradient Fill on Action */
        .lp-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FF6B00 0%, #FF2A00 100%);
          transform: scaleY(0);
          transform-origin: bottom;
          transition: transform 0.6s cubic-bezier(0.85, 0, 0.15, 1);
          z-index: 0;
        }

        .lp-item:hover::before,
        .lp-item:focus::before,
        .lp-item:active::before {
          transform: scaleY(1);
          transform-origin: top;
        }

        .lp-item-header {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .lp-item-num {
          font-family: var(--font-mono);
          font-size: 1rem;
          color: var(--color-primary);
          opacity: 0.6;
          transition: color 0.4s ease, opacity 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lp-item:hover .lp-item-num,
        .lp-item:active .lp-item-num {
          color: #000;
          opacity: 1;
          transform: translateX(12px);
          font-weight: 600;
        }

        .lp-item-title {
          font-family: var(--font-serif);
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 300;
          line-height: 1;
          color: var(--color-primary); /* Initially orange */
          margin: 0;
          letter-spacing: -0.02em;
          transition: color 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lp-item:hover .lp-item-title,
        .lp-item:active .lp-item-title {
          color: #000; /* Turns black */
          font-weight: 500;
          transform: translateX(12px);
        }

        .lp-item-arrow {
          font-family: var(--font-sans);
          font-size: 2.5rem;
          font-weight: 300;
          color: #000;
          margin-left: auto;
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .lp-item:hover .lp-item-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .lp-item-mobile-content {
          display: none; /* Hide on desktop */
          margin-top: 24px;
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: max-height 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s;
        }

        /* Right Preview */
        .lp-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          position: sticky;
          top: 100px; /* keep it centered in view while hovering left */
          height: calc(100vh - 200px);
        }

        .lp-preview-window {
          width: 100%;
          aspect-ratio: 16 / 9; /* Converted to support 16:9 images */
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          background: #111;
          box-shadow: 0 40px 80px rgba(0,0,0,0.5);
        }

        .lp-preview-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          /* Smooth Curtain Reveal */
          clip-path: inset(100% 0 0 0);
          transform: scale(1.1);
          transition: clip-path 0.8s cubic-bezier(0.85, 0, 0.15, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 1;
        }

        .lp-preview-img.active {
          clip-path: inset(0 0 0 0);
          transform: scale(1);
          z-index: 2;
        }


        /* ===== PROJECT SPLIT-SCREEN MODAL ===== */
        .proj-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.5s ease;
          padding: 24px; /* padding for when it scales down on tablet */
        }

        .proj-modal-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }

        .proj-modal {
          width: 100%;
          max-width: 1200px;
          height: 80vh;
          min-height: 500px;
          background: #ffffff; /* Light Mode Modal! */
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          transform: scale(0.95) translateY(20px);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 40px 100px rgba(0,0,0,0.8);
          position: relative;
        }

        .proj-modal.open {
          transform: scale(1) translateY(0);
        }

        .modal-close {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(0,0,0,0.05);
          border: 1px solid rgba(0,0,0,0.05);
          color: #000;
          font-size: 1.2rem;
          cursor: pointer;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .modal-close:hover {
          background: #000;
          color: #fff;
          transform: scale(1.1);
        }

        .modal-left {
          width: 50%;
          height: 100%;
          background: #111;
          position: relative;
        }

        .modal-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
        }

        .modal-right {
          width: 50%;
          height: 100%;
          padding: 60px;
          display: flex;
          flex-direction: column;
          gap: 32px;
          overflow-y: auto;
          color: #0a0a0a; /* Black Text! */
        }

        .modal-header {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .modal-title {
          font-family: var(--font-serif);
          font-size: clamp(3rem, 4vw, 4rem);
          font-weight: 300;
          color: #000;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .modal-subtitle {
          font-family: var(--font-sans);
          font-size: 1rem;
          color: var(--color-primary);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin: 0;
          font-weight: 600;
        }

        .modal-desc {
          font-family: var(--font-sans);
          font-size: 1.125rem;
          line-height: 1.6;
          color: #444; /* Dark gray for deep readability */
          margin: 0;
        }

        .modal-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .modal-label {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          color: #888;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .modal-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .modal-tag {
          font-family: var(--font-sans);
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 6px 14px;
          background: rgba(0,0,0,0.05);
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 100px;
          color: #111;
        }

        .modal-links {
          display: flex;
          gap: 16px;
          margin-top: auto; /* Push to bottom if content is short */
        }

        .modal-btn {
          font-family: var(--font-sans);
          font-size: 0.875rem;
          font-weight: 600;
          padding: 16px 24px;
          border-radius: 8px;
          text-align: center;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
        }

        .modal-btn:hover {
          transform: translateY(-2px);
        }

        .modal-btn-primary {
          background: #000;
          color: #fff;
          flex: 1;
        }

        .modal-btn-primary:hover {
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .modal-btn-secondary {
          background: transparent;
          color: #000;
          border: 1px solid rgba(0,0,0,0.2);
          flex: 1;
        }

        .modal-btn-secondary:hover {
          background: rgba(0,0,0,0.05);
        }

        .modal-badge-status {
          font-family: var(--font-sans);
          font-size: 0.8125rem;
          font-weight: 600;
          color: #15803d;
          background: rgba(22, 163, 74, 0.08);
          border: 1px solid rgba(22, 163, 74, 0.2);
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 16px 20px;
          flex: 1;
          letter-spacing: 0.02em;
        }

        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #16a34a;
          box-shadow: 0 0 8px #16a34a;
          animation: pulseDot 2s infinite ease-in-out;
        }

        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(0.8); }
        }

        /* ===== RESPONSIVE overrides ===== */
        @media (max-width: 992px) {
          .lp-right {
            display: none; /* Hide preview window entirely on mobile/tablet */
          }
          
          .lp-item {
            padding: 32px 16px; /* give touch targets padding */
          }

          .lp-item-header {
            gap: 16px; /* Tighter gap on tablet */
          }

          .lp-item-arrow {
            display: none; /* remove hover arrow */
          }

          .lp-item.active .lp-item-mobile-content {
            max-height: 800px; /* arbitrary large enough value */
            opacity: 1;
            margin-top: 24px;
          }

          .lp-mobile-img {
            width: 100%;
            aspect-ratio: 16 / 10;
            object-fit: cover;
            object-position: top;
            border-radius: 8px;
            margin-bottom: 24px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          }

          .lp-mobile-btn {
            width: 100%;
            padding: 18px;
            background: linear-gradient(135deg, #FF6B00 0%, #CC5500 100%);
            border: none;
            color: black;
            font-family: var(--font-sans);
            font-size: 1rem;
            font-weight: 700;
            border-radius: 8px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(255,107,0,0.2);
            transition: transform 0.2s, box-shadow 0.2s;
          }

          .lp-mobile-btn:active {
            transform: scale(0.98);
          }
        }

        @media (max-width: 992px) {
          .proj-modal {
            flex-direction: column;
            height: 90vh; /* Takes up more height on tablet */
            overflow-y: auto;
          }
          .modal-left {
            width: 100%;
            height: 40%;
            flex-shrink: 0;
          }
          .modal-right {
            width: 100%;
            height: auto;
            padding: 40px;
            overflow: visible;
          }
        }

        @media (max-width: 480px) {
          .modal-links {
            flex-direction: column;
          }
          .modal-right {
            padding: 24px;
          }
          .modal-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </>
  );
}
