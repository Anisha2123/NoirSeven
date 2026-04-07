import { useEffect, useRef, useState } from "react";

// Inject Google Fonts + keyframes into document head
const styleSheet = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  :root {
    --crimson:   #B9375D;
    --rose:      #D25D5D;
    --blush:     #E7D3D3;
    --ivory:     #EEEEEE;
    --ink:       #1a1016;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body { background: var(--ivory); font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

  /* ── TICKER ───────────────────────────────────────────────── */
  @keyframes ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  /* ── FLOAT ────────────────────────────────────────────────── */
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33%       { transform: translateY(-18px) rotate(1.5deg); }
    66%       { transform: translateY(8px) rotate(-1deg); }
  }

  /* ── PULSE RING ───────────────────────────────────────────── */
  @keyframes pulse-ring {
    0%   { transform: scale(0.85); opacity: 0.7; }
    70%  { transform: scale(1.2); opacity: 0; }
    100% { transform: scale(0.85); opacity: 0; }
  }

  /* ── SLIDE UP ─────────────────────────────────────────────── */
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(48px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  @keyframes lineExpand {
    from { scaleX: 0; }
    to   { scaleX: 1; }
  }

  /* ── NOISE GRAIN ──────────────────────────────────────────── */
  @keyframes grain {
    0%, 100% { background-position: 0 0; }
    10%       { background-position: -5% -10%; }
    20%       { background-position: -15% 5%; }
    30%       { background-position: 7% -25%; }
    40%       { background-position: 20% 25%; }
    50%       { background-position: -25% 10%; }
    60%       { background-position: 15% 5%; }
    70%       { background-position: 0 15%; }
    80%       { background-position: 3% 35%; }
    90%       { background-position: -10% 10%; }
  }

  /* ── COUNTER ──────────────────────────────────────────────── */
  @keyframes countUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

// ─── TICKER DATA ──────────────────────────────────────────────────────────────
const tickerItems = [
  "SEO Dominance",
  "Social Media Strategy",
  "Performance Marketing",
  "Content Systems",
  "Web Development",
  "Brand Architecture",
  "CRO",
  "Reputation Management",
  "Email Automation",
  "Video Production",
];

// ─── STAT COUNTER HOOK ────────────────────────────────────────────────────────
function useCounter(target: number, duration = 1600, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

// ─── STATS ITEM ───────────────────────────────────────────────────────────────
function StatItem({
  target,
  suffix,
  label,
  delay,
  started,
}: {
  target: number;
  suffix: string;
  label: string;
  delay: number;
  started: boolean;
}) {
  const val = useCounter(target, 1800, started);
  return (
    <div
      style={{
        opacity: started ? 1 : 0,
        animation: started ? `countUp 0.6s ease ${delay}ms both` : "none",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2rem, 4vw, 3.2rem)",
          color: "var(--crimson)",
          letterSpacing: "0.02em",
          lineHeight: 1,
        }}
      >
        {val}
        {suffix}
      </div>
      <div
        style={{
          fontSize: "0.72rem",
          color: "#888",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          marginTop: 4,
          fontWeight: 500,
        }}
      >
        {label}
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function HeroSection() {
  const [ready, setReady] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Mount animation
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Stats intersection observer
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Inject styles once
  useEffect(() => {
    const id = "noirseven-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = styleSheet;
      document.head.appendChild(tag);
    }
  }, []);

  // Floating orb mouse parallax
  const orbRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!orbRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      style={{
        minHeight: "100svh",
        background: "var(--ivory)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── NOISE OVERLAY ─────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.03,
          pointerEvents: "none",
          zIndex: 0,
          animation: "grain 8s steps(1) infinite",
        }}
      />

      {/* ── GRADIENT BLOBS ────────────────────────────────────────── */}
      <div
        ref={orbRef}
        style={{
          position: "absolute",
          top: "-10%",
          right: "-8%",
          width: "clamp(320px, 45vw, 640px)",
          height: "clamp(320px, 45vw, 640px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 40% 40%, #D25D5D22 0%, #B9375D18 40%, transparent 70%)",
          animation: "float 9s ease-in-out infinite",
          pointerEvents: "none",
          zIndex: 0,
          transition: "transform 0.4s ease-out",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "-5%",
          width: "clamp(200px, 28vw, 420px)",
          height: "clamp(200px, 28vw, 420px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #E7D3D355 0%, transparent 65%)",
          animation: "float 12s ease-in-out infinite reverse",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── NAV ───────────────────────────────────────────────────── */}
      <nav
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "clamp(1rem, 2.5vw, 1.75rem) clamp(1.25rem, 5vw, 3.5rem)",
          opacity: ready ? 1 : 0,
          animation: ready ? "fadeIn 0.8s ease 0.1s both" : "none",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* N7 mark */}
          <div
            style={{
              width: 36,
              height: 36,
              background: "var(--crimson)",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                color: "#fff",
                fontSize: "1rem",
                letterSpacing: "0.05em",
              }}
            >
              N7
            </span>
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1.05rem",
                letterSpacing: "0.12em",
                color: "var(--ink)",
                lineHeight: 1.1,
              }}
            >
              NOIRSEVEN
            </div>
            <div
              style={{
                fontSize: "0.55rem",
                letterSpacing: "0.18em",
                color: "#999",
                textTransform: "uppercase",
              }}
            >
              Digital & Software
            </div>
          </div>
        </div>

        {/* Desktop nav links */}
        <div
          className="nav-links"
          style={{
            display: "flex",
            gap: "2.2rem",
            alignItems: "center",
          }}
        >
          {["Services", "Work", "Process", "About"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontSize: "0.78rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#666",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--crimson)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#666")
              }
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          style={{
            padding: "0.55rem 1.4rem",
            background: "var(--crimson)",
            color: "#fff",
            border: "none",
            borderRadius: 100,
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "background 0.25s, transform 0.2s",
            fontFamily: "'DM Sans', sans-serif",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.background = "var(--rose)";
            (e.target as HTMLElement).style.transform = "scale(1.04)";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.background = "var(--crimson)";
            (e.target as HTMLElement).style.transform = "scale(1)";
          }}
        >
          Get Started
        </button>
      </nav>

      {/* ── MAIN HERO ─────────────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "1fr",
          alignItems: "center",
          padding:
            "clamp(2rem, 4vw, 3rem) clamp(1.25rem, 5vw, 3.5rem) clamp(1rem, 3vw, 2rem)",
          gap: "clamp(2rem, 4vw, 3rem)",
        }}
      >
        {/* Desktop layout: two-column */}
        <style>{`
          @media (min-width: 768px) {
            .hero-inner { grid-template-columns: 1fr 1fr !important; align-items: center !important; }
            .hero-visual { display: flex !important; }
          }
          @media (min-width: 1024px) {
            .hero-inner { grid-template-columns: 55fr 45fr !important; }
          }
          @media (max-width: 767px) {
            .nav-links { display: none !important; }
            .hero-visual { display: none !important; }
          }
        `}</style>

        <div
          className="hero-inner"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(2rem, 4vw, 4rem)",
            alignItems: "center",
          }}
        >
          {/* LEFT — Text Content */}
          <div>
            {/* Eyebrow */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#fff",
                border: "1px solid #e8e8e8",
                borderRadius: 100,
                padding: "0.35rem 1rem",
                marginBottom: "clamp(1rem, 2.5vw, 1.8rem)",
                opacity: ready ? 1 : 0,
                animation: ready ? "slideUp 0.7s ease 0.2s both" : "none",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--crimson)",
                  display: "inline-block",
                  position: "relative",
                }}
              >
                {/* Pulse */}
                <span
                  style={{
                    position: "absolute",
                    inset: -3,
                    borderRadius: "50%",
                    border: "1px solid var(--crimson)",
                    animation: "pulse-ring 1.8s ease-out infinite",
                  }}
                />
              </span>
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--crimson)",
                }}
              >
                Lal Kothi, Jaipur · Est. 2024
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3.2rem, 8.5vw, 4.2rem)",
                lineHeight: 0.9,
                letterSpacing: "0.02em",
                color: "var(--ink)",
                marginBottom: "clamp(1rem, 2.5vw, 1.8rem)",
              }}
            >
              {["We Build", "Systems That", "Scale."].map((line, i) => (
                <div
                  key={line}
                  style={{
                    overflow: "hidden",
                    display: "block",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      opacity: ready ? 1 : 0,
                      animation: ready
                        ? `slideUp 0.8s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.12}s both`
                        : "none",
                      color:
                        i === 2 ? "var(--crimson)" : "var(--ink)",
                    }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </h1>

            {/* Body */}
            <p
              style={{
                fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)",
                lineHeight: 1.7,
                color: "#666",
                maxWidth: 480,
                marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 300,
                opacity: ready ? 1 : 0,
                animation: ready ? "slideUp 0.8s ease 0.65s both" : "none",
              }}
            >
              Not a trend-chasing agency — a strategic partner that designs
              measurable growth systems for brands ready to dominate their
              digital landscape.
            </p>

            {/* CTA Row */}
            <div
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                alignItems: "center",
                opacity: ready ? 1 : 0,
                animation: ready ? "slideUp 0.8s ease 0.78s both" : "none",
              }}
            >
              <button
                style={{
                  padding: "0.85rem 2.2rem",
                  background: "var(--crimson)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 100,
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  fontFamily: "'DM Sans', sans-serif",
                  boxShadow: "0 8px 32px #B9375D30",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--rose)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 14px 36px #B9375D44";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--crimson)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 8px 32px #B9375D30";
                }}
              >
                Start Growing →
              </button>

              <button
                style={{
                  padding: "0.85rem 2rem",
                  background: "transparent",
                  color: "var(--ink)",
                  border: "1.5px solid #d8d8d8",
                  borderRadius: 100,
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--crimson)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--crimson)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "#d8d8d8";
                  (e.currentTarget as HTMLElement).style.color = "var(--ink)";
                }}
              >
                View Our Work
              </button>
            </div>
          </div>

          {/* RIGHT — Visual Card */}
          <div
            className="hero-visual"
            style={{
              display: "none",
              flexDirection: "column",
              gap: "1rem",
              opacity: ready ? 1 : 0,
              animation: ready ? "fadeIn 1s ease 0.9s both" : "none",
            }}
          >
            {/* Main card */}
            <div
              style={{
                background: "#fff",
                borderRadius: 20,
                padding: "1.8rem",
                boxShadow: "0 2px 40px #00000009, 0 0 0 1px #e8e8e8",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background:
                    "linear-gradient(90deg, var(--crimson), var(--rose), var(--blush))",
                  borderRadius: "20px 20px 0 0",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1.4rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.65rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      color: "#aaa",
                      marginBottom: 4,
                    }}
                  >
                    Campaign Performance
                  </div>
                  <div
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "2rem",
                      color: "var(--ink)",
                      letterSpacing: "0.03em",
                    }}
                  >
                    +347%
                  </div>
                  <div
                    style={{ fontSize: "0.72rem", color: "#888" }}
                  >
                    ROI over 6 months
                  </div>
                </div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "#FFF0F3",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  📈
                </div>
              </div>

              {/* Mini bar chart */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 6,
                  height: 60,
                }}
              >
                {[35, 52, 44, 68, 55, 78, 65, 90, 82, 100].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h}%`,
                      borderRadius: 4,
                      background:
                        i >= 7
                          ? "var(--crimson)"
                          : i >= 4
                          ? "var(--blush)"
                          : "#f0f0f0",
                      transition: "height 0.4s",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Two mini cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { icon: "🎯", val: "98%", sub: "Client Retention" },
                { icon: "⚡", val: "14d", sub: "Avg. Launch Time" },
              ].map(({ icon, val, sub }) => (
                <div
                  key={sub}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: "1.2rem",
                    boxShadow: "0 2px 20px #00000008, 0 0 0 1px #ebebeb",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "1.4rem", marginBottom: 6 }}>
                    {icon}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "1.7rem",
                      color: "var(--crimson)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {val}
                  </div>
                  <div
                    style={{ fontSize: "0.65rem", color: "#aaa", letterSpacing: "0.08em" }}
                  >
                    {sub}
                  </div>
                </div>
              ))}
            </div>

            {/* Services chips */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
              }}
            >
              {["SEO", "SMM", "PPC", "CRO", "Web Dev", "Branding"].map(
                (s) => (
                  <span
                    key={s}
                    style={{
                      padding: "0.3rem 0.8rem",
                      borderRadius: 100,
                      fontSize: "0.68rem",
                      fontWeight: 500,
                      letterSpacing: "0.07em",
                      background: "#F8F8F8",
                      color: "#888",
                      border: "1px solid #ebebeb",
                      transition: "all 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background =
                        "#FFF0F3";
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--crimson)";
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "#D25D5D44";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background =
                        "#F8F8F8";
                      (e.currentTarget as HTMLElement).style.color = "#888";
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "#ebebeb";
                    }}
                  >
                    {s}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── STATS STRIP ───────────────────────────────────────────── */}
      <div
        ref={statsRef}
        style={{
          position: "relative",
          zIndex: 2,
          borderTop: "1px solid #e8e8e8",
          background: "#fff",
          padding: "1.6rem clamp(1.25rem, 5vw, 3.5rem)",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1rem",
        }}
      >
        <StatItem target={150} suffix="+" label="Brands Grown" delay={0} started={statsVisible} />
        <StatItem target={320} suffix="%" label="Avg. ROI Increase" delay={120} started={statsVisible} />
        <StatItem target={10} suffix="" label="Core Services" delay={240} started={statsVisible} />
        <StatItem target={98} suffix="%" label="Retention Rate" delay={360} started={statsVisible} />
      </div>

      {/* ── TICKER ────────────────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "var(--crimson)",
          padding: "0.75rem 0",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            animation: "ticker 22s linear infinite",
            whiteSpace: "nowrap",
            willChange: "transform",
          }}
        >
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "1.5rem",
                paddingRight: "3rem",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "0.95rem",
                letterSpacing: "0.18em",
                color: "#fff",
                textTransform: "uppercase",
              }}
            >
              {item}
              <span
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "#ffffff55",
                  display: "inline-block",
                }}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}