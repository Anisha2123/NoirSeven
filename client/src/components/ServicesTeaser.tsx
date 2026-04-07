import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');

  :root {
    --crimson: #B9375D;
    --rose:    #D25D5D;
    --blush:   #E7D3D3;
    --ivory:   #EEEEEE;
    --white:   #FFFFFF;
    --ink:     #111118;
    --muted:   #6B6B78;
    --border:  #E2E2E2;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(56px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.94); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes lineGrow {
    from { transform: scaleX(0); transform-origin: left; }
    to   { transform: scaleX(1); transform-origin: left; }
  }
  @keyframes float1 {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50%     { transform: translateY(-14px) rotate(2deg); }
  }
  @keyframes pulseDot {
    0%,100% { transform: scale(1); opacity:1; }
    50%     { transform: scale(1.6); opacity:.4; }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes cardReveal {
    from { opacity:0; transform: translateY(44px) scale(0.97); }
    to   { opacity:1; transform: translateY(0) scale(1); }
  }
  @keyframes imageZoom {
    from { transform: scale(1.1); }
    to   { transform: scale(1); }
  }

  .svc-card {
    transition: transform 0.45s cubic-bezier(0.16,1,0.3,1),
                box-shadow 0.45s cubic-bezier(0.16,1,0.3,1),
                border-color 0.3s;
  }
  .svc-card:hover {
    transform: translateY(-8px) scale(1.01);
    box-shadow: 0 28px 64px #B9375D18, 0 4px 16px #00000010;
    border-color: #D25D5D44 !important;
  }
  .svc-card:hover .svc-img { transform: scale(1.08); }
  .svc-img { transition: transform 0.8s cubic-bezier(0.16,1,0.3,1); }

  .tag-pill { transition: background 0.2s, color 0.2s, border-color 0.2s; }
  .tag-pill:hover {
    background: #FFF0F3 !important;
    color: var(--crimson) !important;
    border-color: #D25D5D55 !important;
  }

  .featured-card {
    transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s;
  }
  .featured-card:hover { transform: translateY(-6px); box-shadow: 0 32px 80px #B9375D1E; }
  .featured-card:hover .feat-img { transform: scale(1.07); }
  .feat-img { transition: transform 0.8s cubic-bezier(0.16,1,0.3,1); }

  .cta-btn {
    transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
  }
  .cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 44px #B9375D44 !important;
    background: var(--rose) !important;
  }
  .outline-btn { transition: all 0.3s; }
  .outline-btn:hover {
    border-color: var(--crimson) !important;
    color: var(--crimson) !important;
    background: #FFF5F7 !important;
  }
  .num-badge { transition: background 0.3s, color 0.3s; }
  .svc-card:hover .num-badge {
    background: var(--crimson) !important;
    color: #fff !important;
  }

  @media (max-width: 767px) {
    .desktop-only { display: none !important; }
    .featured-grid { grid-template-columns: 1fr !important; }
    .services-grid { grid-template-columns: 1fr !important; }
    .section-header-row { flex-direction: column !important; align-items: flex-start !important; gap: 1.5rem !important; }
    .trust-strip { gap: 1.25rem !important; }
    .cta-row { flex-direction: column !important; align-items: stretch !important; }
    .cta-row button { width: 100%; }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    .services-grid { grid-template-columns: 1fr 1fr !important; }
    .featured-grid { grid-template-columns: 1fr 1fr !important; }
  }
  @media (min-width: 1024px) {
    .services-grid { grid-template-columns: repeat(3, 1fr) !important; }
    .featured-grid { grid-template-columns: 1.45fr 1fr 1fr !important; }
  }
`;

/* ─────────────────────────────────────────────────────────
   SERVICE DATA  (10 services with Unsplash images)
───────────────────────────────────────────────────────── */
const SERVICES = [
  {
    id: "01", title: "Website Design & Dev", subtitle: "Premium Digital Experiences",
    desc: "High-performance websites built for conversions — visually refined, technically solid, and strategically aligned with your growth goals.",
    tags: ["UX/UI Design", "WordPress", "Shopify", "Custom Code", "E-commerce", "SEO-Ready Build"],
    img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=700&q=80",
    accent: "#B9375D", metric: { val: "98", label: "PageSpeed Score" },
  },
  {
    id: "02", title: "SEO", subtitle: "Search Engine Optimization",
    desc: "From keyword research to technical audits — we position your brand where your audience is searching. Long-term organic growth, not shortcuts.",
    tags: ["Keyword Research", "On-Page SEO", "Technical SEO", "Link Building", "Local SEO", "Audit & Reporting"],
    img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=700&q=80",
    accent: "#B9375D", metric: { val: "3×", label: "Avg. Traffic Lift" },
  },
  {
    id: "03", title: "Performance Marketing", subtitle: "Pay-Per-Click Advertising",
    desc: "PPC campaigns built around revenue goals — precise targeting, real-time optimization, and full-funnel accountability.",
    tags: ["Google Ads", "Meta Ads", "Retargeting", "A/B Testing", "ROAS Tracking", "Bid Strategy"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
    accent: "#B9375D", metric: { val: "4.2×", label: "ROAS Delivered" },
  },
  {
    id: "04", title: "Content Marketing", subtitle: "Authority-Driven Content",
    desc: "Blogs, scripts, web copy and social content built on research — designed to rank, engage, and convert at every funnel stage.",
    tags: ["Blog Writing", "SEO Copywriting", "Video Scripts", "Newsletters", "Pillar Content", "Gap Analysis"],
    img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=700&q=80",
    accent: "#D25D5D", metric: { val: "280%", label: "Organic Lift" },
  },
  {
    id: "05", title: "SMM", subtitle: "Social Media Marketing",
    desc: "Strategic content, community building and platform-native campaigns that convert followers into loyal customers.",
    tags: ["Instagram", "LinkedIn", "Reels & Shorts", "Paid Ads", "Community Mgmt", "Content Calendar"],
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=700&q=80",
    accent: "#D25D5D", metric: { val: "5×", label: "Engagement Rate" },
  },
  
  {
    id: "06", title: "Email Marketing", subtitle: "Automated Revenue Systems",
    desc: "Strategic email flows that nurture leads, recover carts, and generate predictable revenue — not newsletters collecting dust.",
    tags: ["Drip Flows", "Klaviyo / Mailchimp", "Segmentation", "A/B Testing", "Deliverability", "Cart Recovery"],
    img: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=700&q=80",
    accent: "#D25D5D", metric: { val: "42%", label: "Avg. Open Rate" },
  },
  {
    id: "07", title: "Branding Strategy", subtitle: "Identity That Commands Respect",
    desc: "From positioning to visual identity — we craft brand systems that make businesses unforgettable and premium in any market.",
    tags: ["Logo Design", "Brand Positioning", "Brand Voice", "Style Guide", "Messaging", "Competitor Research"],
    img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700&q=80",
    accent: "#B9375D", metric: { val: "∞", label: "Brand Recall" },
  },
  {
    id: "08", title: "CRO", subtitle: "Conversion Rate Optimization",
    desc: "We turn your existing traffic into revenue by eliminating friction, testing rigorously, and optimizing every touchpoint in your funnel.",
    tags: ["Landing Pages", "Heatmap Analysis", "A/B Testing", "UX Audit", "CTA Strategy", "E-commerce CRO"],
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80",
    accent: "#D25D5D", metric: { val: "+67%", label: "Conversion Lift" },
  },
  {
    id: "09", title: "Reputation Management", subtitle: "Digital Authority & Trust",
    desc: "Monitor, manage and magnify your brand's online presence — turning reviews, PR and thought leadership into lasting authority.",
    tags: ["Review Strategy", "Digital PR", "Crisis Response", "Thought Leadership", "Brand Monitoring", "LinkedIn Personal Brand"],
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80",
    accent: "#B9375D", metric: { val: "4.9★", label: "Avg. Review Score" },
  },
  {
    id: "10", title: "Video Editing", subtitle: "Motion & Visual Storytelling",
    desc: "Reels, ads, corporate films, podcasts, and product demos — edited with cinematic precision to build emotion and drive action.",
    tags: ["Reels & Shorts", "Brand Videos", "Motion Graphics", "Ad Creatives", "Color Grading", "Podcast Editing"],
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=700&q=80",
    accent: "#D25D5D", metric: { val: "10M+", label: "Views Generated" },
  },
];

const MARQUEE_ITEMS = [
  "SEO Dominance", "Social Strategy", "PPC Precision", "Content Systems",
  "Web Velocity", "Brand Architecture", "CRO Science",
  "Reputation Shield", "Email Automation", "Video Impact",
];

const PROCESS_STEPS = [
  { num: "01", title: "Discovery", desc: "We study your market, audience, and competitors before committing a single word to strategy." },
  { num: "02", title: "Blueprint", desc: "A measurable growth roadmap tailored to your goals, timelines, and budget reality." },
  { num: "03", title: "Execution", desc: "Precise, research-backed implementation across every chosen channel and touchpoint." },
  { num: "04", title: "Optimization", desc: "Continuous monitoring, testing, and scaling based on live performance data — indefinitely." },
];

/* ─────────────────────────────────────────────────────────
   HOOK: Intersection Observer
───────────────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─────────────────────────────────────────────────────────
   MARQUEE
───────────────────────────────────────────────────────── */
function MarqueeStrip({ reverse = false, dark = false }: { reverse?: boolean; dark?: boolean }) {
  const items = reverse ? [...MARQUEE_ITEMS].reverse() : MARQUEE_ITEMS;
  return (
    <div style={{ overflow: "hidden", padding: "0.75rem 0" }}>
      <div style={{
        display: "flex", whiteSpace: "nowrap",
        animation: `marquee ${reverse ? "26s" : "20s"} linear infinite ${reverse ? "reverse" : ""}`,
        willChange: "transform",
      }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{
            display: "inline-flex", alignItems: "center", gap: "1.2rem",
            paddingRight: "2.5rem",
            fontFamily: "'Syne', sans-serif",
            fontWeight: reverse ? 400 : 700,
            fontSize: reverse ? "0.72rem" : "0.78rem",
            letterSpacing: "0.14em",
            color: dark
              ? (reverse ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.8)")
              : (reverse ? "var(--muted)" : "var(--ink)"),
            textTransform: "uppercase",
          }}>
            {item}
            <span style={{
              width: 4, height: 4, borderRadius: "50%",
              background: dark ? "rgba(185,55,93,0.6)" : (reverse ? "var(--blush)" : "var(--crimson)"),
              display: "inline-block", flexShrink: 0,
            }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   FEATURED CARD (top 3)
───────────────────────────────────────────────────────── */
function FeaturedCard({ svc, idx, visible, big }: {
  svc: typeof SERVICES[0]; idx: number; visible: boolean; big?: boolean;
}) {
  return (
    <div className="featured-card" style={{
      background: "#fff", borderRadius: 24,
      overflow: "hidden", border: "1px solid var(--border)",
      display: "flex", flexDirection: "column",
      opacity: visible ? 1 : 0,
      animation: visible ? `cardReveal 0.8s cubic-bezier(0.16,1,0.3,1) ${idx * 110}ms both` : "none",
      minHeight: big ? 480 : 420,
    }}>
      {/* Image */}
      <div style={{ flex: big ? "0 0 280px" : "0 0 220px", position: "relative", overflow: "hidden" }}>
        <img className="feat-img" src={svc.img} alt={svc.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(17,17,24,0.75) 0%, rgba(17,17,24,0.15) 55%, transparent 100%)",
        }} />
        {/* Metric chip */}
        <div style={{
          position: "absolute", top: 14, right: 14,
          background: svc.accent, borderRadius: 12,
          padding: "0.35rem 0.8rem", textAlign: "center",
          boxShadow: `0 4px 16px ${svc.accent}55`,
        }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.9rem", color: "#fff", lineHeight: 1 }}>
            {svc.metric.val}
          </div>
          <div style={{ fontSize: "0.5rem", color: "rgba(255,255,255,0.8)", letterSpacing: "0.08em" }}>
            {svc.metric.label}
          </div>
        </div>
        {/* Title overlay */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)",
            borderRadius: 100, padding: "0.22rem 0.7rem", marginBottom: "0.55rem",
            border: "1px solid rgba(255,255,255,0.18)",
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: "50%",
              background: svc.accent, display: "inline-block",
              animation: "pulseDot 2s ease-in-out infinite",
            }} />
            <span style={{
              fontSize: "0.58rem", color: "#fff",
              letterSpacing: "0.1em", textTransform: "uppercase",
              fontFamily: "'Instrument Sans', sans-serif", fontWeight: 500,
            }}>{svc.id} · {svc.subtitle}</span>
          </div>
          <h3 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: big ? "1.8rem" : "1.35rem",
            color: "#fff", lineHeight: 1.1,
          }}>{svc.title}</h3>
        </div>
      </div>
      {/* Body */}
      <div style={{ padding: "1.4rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
        <p style={{
          fontSize: "0.83rem", lineHeight: 1.68, color: "var(--muted)",
          fontFamily: "'Instrument Sans', sans-serif",
        }}>{svc.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: "auto" }}>
          {svc.tags.slice(0, 3).map(t => (
            <span key={t} className="tag-pill" style={{
              fontSize: "0.58rem", fontWeight: 500, letterSpacing: "0.06em",
              padding: "0.22rem 0.65rem", borderRadius: 100,
              background: `${svc.accent}12`, color: svc.accent,
              border: `1px solid ${svc.accent}28`,
              fontFamily: "'Instrument Sans', sans-serif",
            }}>{t}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.68rem", color: svc.accent, letterSpacing: "0.06em" }}>
            Explore Service
          </span>
          <div style={{
            width: 30, height: 30, borderRadius: "50%",
            background: `${svc.accent}15`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.85rem", color: svc.accent,
          }}>→</div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SERVICE CARD (grid of 7)
───────────────────────────────────────────────────────── */
function ServiceCard({ svc, idx, visible }: { svc: typeof SERVICES[0]; idx: number; visible: boolean }) {
  return (
    <div className="svc-card" style={{
      background: "#fff", borderRadius: 20, overflow: "hidden",
      border: "1px solid var(--border)",
      display: "flex", flexDirection: "column",
      opacity: visible ? 1 : 0,
      animation: visible ? `cardReveal 0.7s cubic-bezier(0.16,1,0.3,1) ${idx * 80}ms both` : "none",
    }}>
      {/* Image */}
      <div style={{ height: 190, overflow: "hidden", position: "relative", flexShrink: 0 }}>
        <img className="svc-img" src={svc.img} alt={svc.title}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            animation: visible ? `imageZoom 1.1s cubic-bezier(0.16,1,0.3,1) ${idx * 80}ms both` : "none",
          }} loading="lazy" />
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(155deg, transparent 55%, ${svc.accent}22 100%)`,
        }} />
        {/* Number */}
        <div className="num-badge" style={{
          position: "absolute", top: 12, left: 12,
          width: 34, height: 34, borderRadius: 9,
          background: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.68rem",
          color: "var(--ink)", boxShadow: "0 2px 10px #00000014",
        }}>{svc.id}</div>
        {/* Metric */}
        <div style={{
          position: "absolute", bottom: 12, right: 12,
          background: "rgba(255,255,255,0.94)", borderRadius: 9,
          padding: "0.28rem 0.65rem", backdropFilter: "blur(8px)",
          boxShadow: "0 2px 10px #00000012",
        }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.88rem", color: svc.accent, lineHeight: 1 }}>
            {svc.metric.val}
          </div>
          <div style={{ fontSize: "0.5rem", color: "#999", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {svc.metric.label}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", flex: 1 }}>
        <div>
          <div style={{
            fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase",
            color: svc.accent, fontWeight: 600, marginBottom: 3,
            fontFamily: "'Instrument Sans', sans-serif",
          }}>{svc.subtitle}</div>
          <h3 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            fontSize: "1.15rem", color: "var(--ink)", lineHeight: 1.2,
          }}>{svc.title}</h3>
        </div>
        <p style={{
          fontSize: "0.8rem", lineHeight: 1.65, color: "var(--muted)",
          fontFamily: "'Instrument Sans', sans-serif",
        }}>{svc.desc}</p>
        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: "auto", paddingTop: "0.4rem" }}>
          {svc.tags.slice(0, 4).map(t => (
            <span key={t} className="tag-pill" style={{
              fontSize: "0.58rem", fontWeight: 500, letterSpacing: "0.06em",
              padding: "0.22rem 0.62rem", borderRadius: 100,
              background: "#F5F5F5", color: "#888",
              border: "1px solid #EAEAEA",
              fontFamily: "'Instrument Sans', sans-serif", cursor: "default",
            }}>{t}</span>
          ))}
          {svc.tags.length > 4 && (
            <span style={{
              fontSize: "0.58rem", color: svc.accent, fontWeight: 600,
              padding: "0.22rem 0.4rem", fontFamily: "'Instrument Sans', sans-serif",
            }}>+{svc.tags.length - 4}</span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid var(--border)", padding: "0.85rem 1.35rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{
          fontSize: "0.68rem", fontWeight: 600, color: svc.accent,
          letterSpacing: "0.06em", fontFamily: "'Syne', sans-serif",
        }}>Explore Service</span>
        <div style={{
          width: 27, height: 27, borderRadius: "50%",
          background: `${svc.accent}15`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "0.75rem", color: svc.accent,
        }}>→</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────────────────── */
export default function ServicesSection() {
  const headerSection  = useInView(0.08);
  const featuredSection = useInView(0.04);
  const gridSection    = useInView(0.04);
  const processSection = useInView(0.08);
  const ctaSection     = useInView(0.15);

  useEffect(() => {
    const id = "ns-svc-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id; tag.textContent = STYLES;
      document.head.appendChild(tag);
    }
  }, []);

  const wrap = {
    maxWidth: 1280, margin: "0 auto",
    padding: "0 clamp(1.25rem, 5vw, 3.5rem)",
  };

  return (
    <section style={{ background: "var(--ivory)", overflowX: "hidden", position: "relative" }}>

      {/* ─── SECTION HEADER ─────────────────────────────────── */}
      <div ref={headerSection.ref} style={{
        ...wrap,
        paddingTop: "clamp(4.5rem, 9vw, 7.5rem)",
        paddingBottom: "clamp(2.5rem, 5vw, 4rem)",
      }}>
        {/* Eyebrow */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 9,
          marginBottom: "clamp(1.2rem, 3vw, 2rem)",
          opacity: headerSection.visible ? 1 : 0,
          animation: headerSection.visible ? "fadeSlideUp 0.7s ease 0s both" : "none",
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: "var(--crimson)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
              <path d="M6 1L11 6L6 11M1 6H11" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 600,
            fontSize: "0.7rem", letterSpacing: "0.15em",
            textTransform: "uppercase", color: "var(--crimson)",
          }}>Our Services · 10 Disciplines</span>
        </div>

        {/* Heading + Body row */}
        <div className="section-header-row" style={{
          display: "flex", alignItems: "flex-end",
          justifyContent: "space-between", gap: "2.5rem",
        }}>
          <h2 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)",
            lineHeight: 0.92, color: "var(--ink)",
            letterSpacing: "-0.025em", maxWidth: 600,
            opacity: headerSection.visible ? 1 : 0,
            animation: headerSection.visible ? "fadeSlideUp 0.85s cubic-bezier(0.16,1,0.3,1) 0.1s both" : "none",
          }}>
            Everything Your<br />
            <span style={{ color: "var(--crimson)", fontStyle: "italic" }}>Growth Needs.</span>
          </h2>

          <div style={{
            maxWidth: 400, flexShrink: 0,
            opacity: headerSection.visible ? 1 : 0,
            animation: headerSection.visible ? "fadeSlideUp 0.8s ease 0.22s both" : "none",
          }}>
            <p style={{
              fontSize: "clamp(0.85rem, 1.15vw, 0.96rem)", lineHeight: 1.78,
              color: "var(--muted)", marginBottom: "1.3rem",
            }}>
              At NOIRSEVEN, every service is backed by research, driven by strategy,
              and measured by real business outcomes — not vanity metrics.
            </p>
            <div className="cta-row" style={{ display: "flex", gap: "0.75rem" }}>
              <button className="cta-btn" style={{
                padding: "0.72rem 1.7rem",
                background: "var(--crimson)", color: "#fff",
                border: "none", borderRadius: 100,
                fontSize: "0.78rem", fontWeight: 700,
                letterSpacing: "0.06em", cursor: "pointer",
                boxShadow: "0 8px 28px #B9375D28",
                fontFamily: "'Syne', sans-serif",
              }}>Start a Project</button>
              <button className="outline-btn" style={{
                padding: "0.72rem 1.5rem",
                background: "transparent", color: "var(--ink)",
                border: "1.5px solid var(--border)", borderRadius: 100,
                fontSize: "0.78rem", fontWeight: 500,
                letterSpacing: "0.04em", cursor: "pointer",
                fontFamily: "'Instrument Sans', sans-serif",
              }}>View Case Studies</button>
            </div>
          </div>
        </div>

        {/* Gradient divider */}
        <div style={{
          height: 1,
          background: "linear-gradient(90deg, var(--crimson) 0%, var(--blush) 50%, transparent 100%)",
          marginTop: "clamp(2rem, 4.5vw, 4rem)",
          transformOrigin: "left",
          opacity: headerSection.visible ? 1 : 0,
          animation: headerSection.visible ? "lineGrow 1.2s cubic-bezier(0.16,1,0.3,1) 0.38s both" : "none",
        }} />
      </div>

      {/* ─── MARQUEE 1 ───────────────────────────────────────── */}
      <div style={{
        background: "#fff", borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)", overflow: "hidden",
      }}>
        <MarqueeStrip />
      </div>

      {/* ─── FEATURED TOP 3 ──────────────────────────────────── */}
      <div ref={featuredSection.ref} style={{
        ...wrap,
        paddingTop: "clamp(3rem, 6vw, 5.5rem)",
        paddingBottom: "clamp(2.5rem, 5vw, 4rem)",
      }}>
        {/* Label */}
        <div style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          opacity: featuredSection.visible ? 1 : 0,
          animation: featuredSection.visible ? "fadeSlideUp 0.7s ease 0s both" : "none",
        }}>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            fontSize: "0.62rem", letterSpacing: "0.16em",
            textTransform: "uppercase", color: "var(--muted)",
          }}>Core Disciplines</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 600,
            fontSize: "0.62rem", letterSpacing: "0.12em",
            textTransform: "uppercase", color: "var(--crimson)",
          }}>01 — 03</span>
        </div>

        <div className="featured-grid" style={{ display: "grid", gap: "1.25rem" }}>
          {SERVICES.slice(0, 3).map((svc, i) => (
            <FeaturedCard key={svc.id} svc={svc} idx={i} visible={featuredSection.visible} big={i === 0} />
          ))}
        </div>
      </div>

      {/* ─── MARQUEE 2 (reversed, subtle) ───────────────────── */}
      <div style={{
        background: "var(--ivory)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
      }}>
        <MarqueeStrip reverse />
      </div>

      {/* ─── SERVICES GRID (remaining 7) ────────────────────── */}
      <div ref={gridSection.ref} style={{
        ...wrap,
        paddingTop: "clamp(3rem, 6vw, 5rem)",
        paddingBottom: "clamp(2.5rem, 5vw, 4rem)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          opacity: gridSection.visible ? 1 : 0,
          animation: gridSection.visible ? "fadeSlideUp 0.7s ease 0s both" : "none",
        }}>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            fontSize: "0.62rem", letterSpacing: "0.16em",
            textTransform: "uppercase", color: "var(--muted)",
          }}>Full Service Suite</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 600,
            fontSize: "0.62rem", letterSpacing: "0.12em",
            textTransform: "uppercase", color: "var(--crimson)",
          }}>04 — 10</span>
        </div>

        <div className="services-grid" style={{ display: "grid", gap: "1.25rem" }}>
          {SERVICES.slice(3).map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} idx={i} visible={gridSection.visible} />
          ))}
        </div>
      </div>

      {/* ─── PROCESS SECTION (dark) ──────────────────────────── */}
      <div ref={processSection.ref} style={{
        background: "var(--ink)",
        padding: "clamp(3.5rem, 7vw, 6.5rem) 0",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative rings */}
        <div style={{
          position: "absolute", top: "-25%", right: "-10%",
          width: "clamp(350px, 46vw, 640px)", height: "clamp(350px, 46vw, 640px)",
          borderRadius: "50%", border: "1px solid rgba(185,55,93,0.18)",
          animation: "rotateSlow 35s linear infinite", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: "-15%", right: "-5%",
          width: "clamp(220px, 30vw, 420px)", height: "clamp(220px, 30vw, 420px)",
          borderRadius: "50%", border: "1px solid rgba(185,55,93,0.1)",
          animation: "rotateSlow 22s linear infinite reverse", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "-20%", left: "-5%",
          width: "clamp(200px, 28vw, 400px)", height: "clamp(200px, 28vw, 400px)",
          borderRadius: "50%",
          background: "radial-gradient(circle, #B9375D18 0%, transparent 70%)",
          animation: "float1 14s ease-in-out infinite", pointerEvents: "none",
        }} />

        <div style={{ ...wrap, position: "relative", zIndex: 1 }}>
          {/* Header */}
          <div style={{
            marginBottom: "clamp(2.5rem, 5vw, 4.5rem)",
            opacity: processSection.visible ? 1 : 0,
            animation: processSection.visible ? "fadeSlideUp 0.7s ease 0s both" : "none",
          }}>
            <div style={{
              fontSize: "0.65rem", letterSpacing: "0.16em",
              textTransform: "uppercase", color: "var(--crimson)",
              fontFamily: "'Syne', sans-serif", fontWeight: 600, marginBottom: "0.75rem",
            }}>Our Growth Process</div>
            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
              color: "#fff", lineHeight: 1, letterSpacing: "-0.02em",
            }}>
              How We Deliver<br />
              <span style={{ color: "var(--crimson)", fontStyle: "italic" }}>Results.</span>
            </h2>
          </div>

          {/* Steps */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0 2rem",
          }}>
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.num} style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "1.5rem",
                paddingBottom: "1rem",
                opacity: processSection.visible ? 1 : 0,
                animation: processSection.visible
                  ? `fadeSlideUp 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 100 + 120}ms both` : "none",
              }}>
                <div style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: "3.5rem", color: "rgba(185,55,93,0.2)",
                  lineHeight: 1, marginBottom: "0.8rem", letterSpacing: "-0.04em",
                }}>{step.num}</div>
                <h4 style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 700,
                  fontSize: "1.1rem", color: "#fff", marginBottom: "0.6rem",
                }}>{step.title}</h4>
                <p style={{
                  fontSize: "0.82rem", lineHeight: 1.68,
                  color: "rgba(255,255,255,0.45)",
                  fontFamily: "'Instrument Sans', sans-serif",
                }}>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Marquee inside dark section */}
          <div style={{ marginTop: "3.5rem", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "0" }}>
            <MarqueeStrip dark />
          </div>
        </div>
      </div>

      {/* ─── CTA SECTION ─────────────────────────────────────── */}
      <div ref={ctaSection.ref} style={{
        ...wrap,
        paddingTop: "clamp(3.5rem, 7vw, 6rem)",
        paddingBottom: "clamp(4.5rem, 9vw, 8rem)",
      }}>
        <div style={{
          background: "#fff", borderRadius: 28,
          padding: "clamp(2.5rem, 6vw, 5rem)",
          border: "1px solid var(--border)",
          position: "relative", overflow: "hidden", textAlign: "center",
          opacity: ctaSection.visible ? 1 : 0,
          animation: ctaSection.visible ? "scaleIn 0.8s cubic-bezier(0.16,1,0.3,1) 0s both" : "none",
        }}>
          {/* Blobs */}
          <div style={{
            position: "absolute", top: "-35%", right: "-12%",
            width: "55%", height: "220%",
            background: "radial-gradient(circle, #E7D3D355 0%, transparent 65%)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: "-30%", left: "-8%",
            width: "42%", height: "180%",
            background: "radial-gradient(circle, #B9375D10 0%, transparent 65%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#FFF0F3", borderRadius: 100,
              padding: "0.32rem 1.1rem", marginBottom: "1.6rem",
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%", background: "var(--crimson)",
                display: "inline-block", animation: "pulseDot 1.8s ease-in-out infinite",
              }} />
              <span style={{
                fontSize: "0.65rem", fontWeight: 600,
                letterSpacing: "0.12em", textTransform: "uppercase",
                color: "var(--crimson)", fontFamily: "'Syne', sans-serif",
              }}>Limited Onboarding Slots · Lal Kothi, Jaipur</span>
            </div>

            {/* Heading */}
            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
              color: "var(--ink)", lineHeight: 1.05, letterSpacing: "-0.02em",
              marginBottom: "1rem",
            }}>
              Ready to Build<br />
              <span style={{ color: "var(--crimson)", fontStyle: "italic" }}>Systems That Scale?</span>
            </h2>

            <p style={{
              fontSize: "clamp(0.85rem, 1.2vw, 1rem)", lineHeight: 1.78,
              color: "var(--muted)", maxWidth: 520, margin: "0 auto 2.2rem",
            }}>
              Book a free strategy call with NOIRSEVEN. We'll audit your current digital
              presence and map out a tailored growth plan — no fluff, no commitments.
            </p>

            {/* CTA buttons */}
            <div className="cta-row" style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button className="cta-btn" style={{
                padding: "0.95rem 2.4rem",
                background: "var(--crimson)", color: "#fff",
                border: "none", borderRadius: 100,
                fontSize: "0.85rem", fontWeight: 700,
                letterSpacing: "0.06em", cursor: "pointer",
                boxShadow: "0 12px 36px #B9375D30",
                fontFamily: "'Syne', sans-serif",
              }}>Book Free Strategy Call →</button>
              <button className="outline-btn" style={{
                padding: "0.95rem 2rem",
                background: "transparent", color: "var(--ink)",
                border: "1.5px solid var(--border)", borderRadius: 100,
                fontSize: "0.85rem", fontWeight: 500,
                letterSpacing: "0.04em", cursor: "pointer",
                fontFamily: "'Instrument Sans', sans-serif",
              }}>See Our Work</button>
            </div>

            {/* Trust strip */}
            <div className="trust-strip" style={{
              display: "flex", gap: "2.5rem", justifyContent: "center",
              flexWrap: "wrap", marginTop: "2.5rem", paddingTop: "2rem",
              borderTop: "1px solid var(--border)",
            }}>
              {[
                { val: "150+", label: "Brands Grown" },
                { val: "98%",  label: "Client Retention" },
                { val: "4.9★", label: "Google Rating" },
                { val: "10",   label: "Core Services" },
              ].map(({ val, label }) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 800,
                    fontSize: "1.4rem", color: "var(--crimson)", lineHeight: 1,
                  }}>{val}</div>
                  <div style={{
                    fontSize: "0.6rem", color: "#aaa",
                    letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4,
                  }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}