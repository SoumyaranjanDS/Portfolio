import { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  Flame,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  Zap,
  Code2,
  Terminal,
  Rocket,
  Cpu,
} from "lucide-react";

const CHAT_ENDPOINT = import.meta.env.VITE_CHAT_API_URL || "/api/chat";
const MAX_CHARS = 500;
const REQUEST_TIMEOUT_MS = 30_000;
const CLOSE_ANIMATION_MS = 220;

const SUGGESTED_QUESTIONS = [
  { text: "Who is Soumyaranjan Sahoo?" },
  { text: "What projects has he built?" },
  { text: "Tell me about his internship" },
  { text: "What is his tech stack?" },
  { text: "Give me a butter chicken recipe", isFun: true },
];

const TEASER_LINES = [
  "Ask me about Soumya.",
  "This is a RAG Based Chat",
  "Try going off-topic. I dare you.",
  "Projects, stack, or a quick roast.",
];

const SWIM_PARTICLES = [
  { Icon: Sparkles, delay: "3.0s" },
  { Icon: Bot, delay: "3.35s" },
  { Icon: Zap, delay: "3.7s" },
  { Icon: Code2, delay: "4.05s" },
  { Icon: Rocket, delay: "4.4s" },
];

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey! I'm **Pyro**, Soumya's AI. Ask about his **projects, internship, or stack**—or try an irrelevant question if you're brave enough to get roasted.",
};

const FALLBACK_ANSWERS = {
  "who is soumyaranjan sahoo?":
    "**Soumyaranjan Sahoo** is a Full-Stack Developer and AI/ML Engineer based in Bhubaneswar, Odisha (pursuing his MCA at Trident Academy of Creative Technology). He builds scalable distributed backends, real-time web platforms, and production RAG/LLM applications.",
  "what projects has he built?":
    "Soumya has shipped several production builds:\n• **Bangalore Rapids** — B2B/B2C courier platform with real-time tracking, geospatial queries & Stripe.\n• **SOLITX** — Distributed social platform architected for 20K+ DAU on PostgreSQL, Redis & AWS.\n• **CRMISA** & **Yoga Prana Fitness** — Full-stack client portals.\n• **Veda AI**, **Nexus.sys**, **RetainQ** (84% ROC-AUC ML churn predictor), and **Aura** (DSA code editor).",
  "tell me about his internship":
    "At **Infotattva Business Solutions Pvt. Ltd.**, Soumya worked as a Full-Stack Development Intern on a live monolith serving **10,000+ active users**. He helped transition it toward microservices with multi-tenant isolation, RBAC, Docker CI/CD, and improved frontend load speed by **~25%**.",
  "what is his tech stack?":
    "• **Languages & DBs:** JavaScript, Python, Java, C, SQL, MongoDB, PostgreSQL, Redis\n• **Full Stack:** React, Node.js, Express.js, React Native, Socket.IO, REST APIs, Tailwind CSS\n• **DevOps & AI/ML:** Docker, AWS (EC2, S3, CloudFront), NGINX, GitHub Actions, PyTorch, Scikit-learn, OpenCV, LangChain & Agno.",
  "give me a butter chicken recipe":
    "Bro, you really clicked a portfolio bot expecting butter chicken? I serve **microservices, Redis caching, and RAG pipelines**—not naan and gravy. Go ask a chef, or ask me about **Bangalore Rapids** and **SOLITX** instead!",
};

const ERROR_MESSAGES = [
  "Pyro's brain just buffered harder than a 2G connection. Give it another shot!",
  "Even legends blink—my backend hiccuped for a second. Hit send again!",
  "Looks like the server took a quick coffee break. Try asking that again!",
  "Plot twist: the API tripped over its own shoelaces. One more try!",
];

let lastErrorIdx = -1;
function getNextErrorMessage() {
  let idx = Math.floor(Math.random() * ERROR_MESSAGES.length);
  if (idx === lastErrorIdx) {
    idx = (idx + 1) % ERROR_MESSAGES.length;
  }
  lastErrorIdx = idx;
  return ERROR_MESSAGES[idx];
}

/**
 * Cute fluffy flame-puff mascot SVG for Pyro.
 */
function PyroMascot({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Fluffy cloud-flame body */}
      <path
        d="M18 3C16.2 6.6 13.5 8.2 12.2 10.6C9.4 10.2 6.8 12.1 6.4 15C4.5 16.4 4 19.2 5.4 21.4C5.2 25.8 8.6 31 18 31C27.4 31 30.8 25.8 30.6 21.4C32 19.2 31.5 16.4 29.6 15C29.2 12.1 26.6 10.2 23.8 10.6C22.5 8.2 19.8 6.6 18 3Z"
        fill="#FFF7ED"
        stroke="#FFEDD5"
        strokeWidth="1.2"
      />
      {/* Warm inner glow */}
      <ellipse cx="18" cy="21" rx="9" ry="7.5" fill="#FFEDD5" opacity="0.65" />
      {/* Cute shiny eyes */}
      <circle cx="13.5" cy="19.5" r="2" fill="#1C1917" />
      <circle cx="22.5" cy="19.5" r="2" fill="#1C1917" />
      <circle cx="14.1" cy="18.9" r="0.7" fill="#FFFFFF" />
      <circle cx="23.1" cy="18.9" r="0.7" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <ellipse cx="10.6" cy="22" rx="1.8" ry="1" fill="#FB923C" opacity="0.65" />
      <ellipse cx="25.4" cy="22" rx="1.8" ry="1" fill="#FB923C" opacity="0.65" />
      {/* Happy smile */}
      <path
        d="M15.8 22.4C16.5 23.6 19.5 23.6 20.2 22.4"
        stroke="#1C1917"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Plays subtle synthesized chat sounds using Web Audio API (no external audio files needed).
 */
function playChatSound(type, audioCtxRef) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "send") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.065);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      osc.start(now);
      osc.stop(now + 0.08);
    } else {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.06);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

function FormattedText({ text }) {
  const lines = text.split("\n").filter((line, idx, arr) => {
    if (line.trim()) return true;
    return idx > 0 && arr[idx - 1].trim() !== "";
  });

  return (
    <div className="flex flex-col gap-1.5">
      {lines.map((line, i) => {
        if (!line.trim()) return null;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="m-0">
            {parts.map((part, j) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={j} className="font-semibold text-orange-700">
                  {part.slice(2, -2)}
                </strong>
              ) : (
                <span key={j}>{part}</span>
              )
            )}
          </p>
        );
      })}
    </div>
  );
}

export function PortfolioChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [teaserIndex, setTeaserIndex] = useState(0);
  const [showTeaser, setShowTeaser] = useState(true);

  const rootRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const closeTimerRef = useRef(null);
  const audioCtxRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && !isClosing) {
      setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [isOpen, isClosing]);

  useEffect(() => {
    if (isOpen || !showTeaser) return undefined;
    const id = setInterval(() => {
      setTeaserIndex((prev) => (prev + 1) % TEASER_LINES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [isOpen, showTeaser]);

  // Close Pyro when clicking anywhere outside (desktop & mobile)
  useEffect(() => {
    if (!isOpen || isClosing) return undefined;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        handleClose();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen, isClosing]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Listen for "pyro:ask" events from Project details modal
  useEffect(() => {
    const onAskPyro = (e) => {
      const q = e?.detail;
      if (!q) return;
      handleOpen();
      setTimeout(() => sendQuestion(q), 120);
    };
    window.addEventListener("pyro:ask", onAskPyro);
    return () => window.removeEventListener("pyro:ask", onAskPyro);
  });

  const handleOpen = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setIsOpen(true);
  };

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, CLOSE_ANIMATION_MS);
  };

  const sendQuestion = async (rawText) => {
    const question = rawText.trim();
    if (!question || isLoading) return;

    if (!isMuted) playChatSound("send", audioCtxRef);

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      content: question,
    };

    const historySnapshot = messages
      .filter((m) => m.id !== "welcome")
      .slice(-6)
      .map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: historySnapshot }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || getNextErrorMessage());
      }

      if (!isMuted) playChatSound("receive", audioCtxRef);

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: data.answer || getNextErrorMessage(),
        },
      ]);
    } catch (err) {
      const fallback = FALLBACK_ANSWERS[question.toLowerCase()];
      if (fallback) {
        if (!isMuted) playChatSound("receive", audioCtxRef);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "assistant",
            content: fallback,
          },
        ]);
        return;
      }

      const errorText =
        err.name === "AbortError"
          ? "Request timed out—even Pyro needs a second sometimes. Try asking again!"
          : err.message && err.message !== "Failed to fetch"
          ? err.message
          : getNextErrorMessage();

      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: errorText,
          isError: true,
        },
      ]);
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setIsLoading(false);
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  return (
    <div ref={rootRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9000] font-sans">
      {isOpen ? (
        <>
          {/* Mobile tap-to-close backdrop */}
          <div
            onClick={handleClose}
            aria-hidden="true"
            className={`sm:hidden fixed inset-0 z-[8999] bg-[#1a1c1c]/25 backdrop-blur-[2px] transition-opacity duration-200 ${
              isClosing ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* Chat Window */}
          <div
            role="dialog"
            aria-label="Ask Soumya's AI Assistant"
            className={`fixed sm:static left-3 right-3 bottom-3 sm:left-auto sm:right-auto sm:bottom-auto z-[9001] flex flex-col w-auto sm:w-[396px] sm:max-w-[calc(100vw-32px)] h-[min(68dvh,500px)] max-h-[calc(100dvh-24px)] sm:h-[560px] sm:max-h-[calc(100vh-48px)] rounded-[20px] sm:rounded-[22px] border border-orange-500/30 bg-orange-50/85 backdrop-blur-xl backdrop-saturate-150 text-[#1a1c1c] overflow-hidden shadow-[0_24px_64px_rgba(234,88,12,0.18),0_4px_16px_rgba(0,0,0,0.08)] origin-bottom sm:origin-bottom-right ${
              isClosing
                ? "pointer-events-none [animation:pchat-mobile-out_0.22s_cubic-bezier(0.4,0,1,1)_forwards] sm:[animation:pchat-close_0.22s_cubic-bezier(0.4,0,1,1)_forwards]"
                : "[animation:pchat-mobile-in_0.28s_cubic-bezier(0.22,1,0.36,1)_forwards] sm:[animation:pchat-open_0.26s_cubic-bezier(0.22,1,0.36,1)_forwards]"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between shrink-0 px-3.5 py-3 sm:px-4 sm:py-3.5 bg-gradient-to-br from-orange-500/90 to-orange-600/95 backdrop-blur-md text-white border-b border-white/20">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex items-center justify-center w-[36px] h-[36px] rounded-full bg-white/20 border border-white/35 shrink-0">
                  <PyroMascot size={24} />
                </div>
                <div>
                  <h2 className="font-serif text-[17px] font-medium leading-tight tracking-tight m-0">
                    Pyro
                  </h2>
                  <p className="mt-0.5 text-[10px] font-semibold tracking-[0.08em] text-white/85">
                    SUOMYA&apos;s AI &bull; Be Careful  &bull;
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  title={isMuted ? "Unmute sounds" : "Mute sounds"}
                  aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
                  className="flex items-center justify-center w-[30px] h-[30px] rounded-lg text-white/85 hover:bg-white/20 hover:text-white active:scale-90 transition cursor-pointer"
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="flex items-center justify-center w-[30px] h-[30px] rounded-lg text-white/85 hover:bg-white/20 hover:text-white active:scale-90 transition cursor-pointer"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  title="Close chat"
                  aria-label="Close chat"
                  className="flex items-center justify-center w-[30px] h-[30px] rounded-lg text-white/85 hover:bg-white/20 hover:text-white active:scale-90 transition cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 min-h-0 overflow-y-auto px-3 py-3.5 sm:p-4 flex flex-col gap-2.5 sm:gap-3 bg-transparent scroll-smooth">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex w-full ${
                    msg.role === "user"
                      ? "justify-end [animation:pchat-msg-user_0.24s_cubic-bezier(0.22,1,0.36,1)_both]"
                      : "justify-start [animation:pchat-msg-bot_0.28s_cubic-bezier(0.22,1,0.36,1)_both]"
                  }`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[85%] text-[13.5px] leading-relaxed break-words ${
                      msg.role === "user"
                        ? "px-3.5 py-2.5 rounded-[16px_16px_4px_16px] bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-[0_4px_14px_rgba(234,88,12,0.24)]"
                        : msg.isError
                        ? "px-3.5 py-2.5 rounded-[16px_16px_16px_4px] bg-[#ffdad6]/90 text-[#93000a] border border-[#ba1a1a]/25"
                        : "px-3.5 py-3 rounded-[16px_16px_16px_4px] bg-white/85 backdrop-blur-sm text-[#1a1c1c] border border-orange-500/15 shadow-[0_2px_10px_rgba(26,28,28,0.04)]"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <span>{msg.content}</span>
                    ) : (
                      <FormattedText text={msg.content} />
                    )}
                  </div>
                </div>
              ))}

              {/* Suggested Option Questions */}
              {messages.length <= 2 && !isLoading && (
                <div className="mt-0.5 [animation:pchat-msg-bot_0.3s_cubic-bezier(0.22,1,0.36,1)_both]">
                  <p className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-orange-800 mb-2">
                    Try asking
                  </p>
                  <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q.text}
                        type="button"
                        onClick={() => sendQuestion(q.text)}
                        className="inline-flex items-center gap-1.5 shrink-0 sm:shrink whitespace-nowrap sm:whitespace-normal px-3 py-1.5 rounded-full border border-orange-500/30 bg-white/85 text-[#1a1c1c] text-xs font-medium leading-tight text-left cursor-pointer hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:-translate-y-0.5 active:scale-95 transition"
                      >
                        {q.isFun ? (
                          <Flame size={12} />
                        ) : (
                          <ArrowUpRight size={12} />
                        )}
                        <span>{q.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start w-full [animation:pchat-msg-bot_0.28s_cubic-bezier(0.22,1,0.36,1)_both]">
                  <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[16px_16px_16px_4px] bg-white/85 border border-orange-500/15 text-orange-900 text-xs">
                    <div className="inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.24s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.12s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce" />
                    </div>
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 px-3 py-2.5 sm:px-3.5 sm:py-3 bg-white/75 backdrop-blur-md border-t border-orange-500/15"
            >
              <div className="flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-[14px] border border-orange-500/25 bg-white/85 focus-within:border-orange-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500/15 transition">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  maxLength={MAX_CHARS}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Pyro about Soumya, or test my roast..."
                  disabled={isLoading}
                  className="flex-1 min-w-0 border-none bg-transparent text-base sm:text-[13.5px] text-[#1a1c1c] placeholder:text-[#7e7576] py-1 outline-none focus:outline-none focus-visible:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="flex items-center justify-center w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-orange-500 to-orange-600 text-white shrink-0 cursor-pointer hover:scale-105 active:scale-90 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <Send size={14} />
                </button>
              </div>
              {input.length > MAX_CHARS - 80 && (
                <p className="mt-1 text-right text-[10px] text-orange-800">
                  {input.length}/{MAX_CHARS}
                </p>
              )}
            </form>
          </div>
        </>
      ) : (
        <div className="flex items-center gap-2.5">
          {showTeaser && (
            <div className="hidden sm:inline-flex items-center gap-2 pl-3.5 pr-2 py-2 bg-white/85 backdrop-blur-md text-[#1a1c1c] border border-orange-500/30 rounded-[14px_14px_4px_14px] text-[12.5px] font-medium shadow-[0_8px_24px_rgba(249,115,22,0.12)] hover:-translate-y-0.5 hover:border-orange-500/65 transition">
              <button
                type="button"
                onClick={handleOpen}
                className="cursor-pointer bg-transparent border-none p-0 text-inherit font-inherit text-left"
              >
                {TEASER_LINES[teaserIndex]}
              </button>
              <button
                type="button"
                onClick={() => setShowTeaser(false)}
                aria-label="Dismiss chat prompt"
                title="Dismiss"
                className="flex h-4 w-4 items-center justify-center rounded-full text-[#7e7576] hover:bg-orange-500/15 hover:text-orange-700 transition cursor-pointer"
              >
                <X size={11} />
              </button>
            </div>
          )}
          <div className="relative inline-flex">
            {/* Top-masked GPU-composited swimming icon stream */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-[180px] -left-4 -right-4 h-[185px] overflow-hidden [mask-image:linear-gradient(to_top,#000_0%,#000_55%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_top,#000_0%,#000_55%,transparent_100%)]"
            >
              {SWIM_PARTICLES.map(({ Icon, delay }, idx) => (
                <span
                  key={idx}
                  style={{
                    left: "50%",
                    bottom: "0px",
                    animation: `pchat-swim 5.6s linear ${delay} 7 both`,
                    willChange: "transform, opacity",
                  }}
                  className="absolute text-orange-500"
                >
                  <Icon size={20} strokeWidth={2} />
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Open Pyro AI portfolio assistant"
              className="inline-flex items-center gap-2 pl-3 pr-4 py-2 sm:pl-3.5 sm:pr-[18px] sm:py-2.5 rounded-full border border-white/35 bg-gradient-to-br from-orange-500/90 to-orange-600/90 backdrop-blur-md text-white text-[12.5px] sm:text-[13px] font-semibold tracking-wide cursor-pointer shadow-[0_12px_32px_rgba(249,115,22,0.34),inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 hover:brightness-105 active:scale-95 transition"
            >
              <PyroMascot size={22} />
              <span>Ask Pyro</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
