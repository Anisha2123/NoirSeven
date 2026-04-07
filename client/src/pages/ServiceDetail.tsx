import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────── */
const PAGE_STYLES = `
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

  @keyframes sdFadeUp {
    from { opacity: 0; transform: translateY(48px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes sdFadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes sdScaleIn {
    from { opacity: 0; transform: scale(0.93) translateY(20px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes sdLineGrow {
    from { transform: scaleX(0); transform-origin: left; }
    to   { transform: scaleX(1); transform-origin: left; }
  }
  @keyframes sdFloat {
    0%,100% { transform: translateY(0) rotate(0deg); }
    33%     { transform: translateY(-18px) rotate(1.5deg); }
    66%     { transform: translateY(-8px) rotate(-1deg); }
  }
  @keyframes sdRotate {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes sdRotateRev {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }
  @keyframes sdPulse {
    0%,100% { transform: scale(1); opacity: 1; }
    50%     { transform: scale(1.55); opacity: 0.35; }
  }
  @keyframes sdCountUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes sdImageReveal {
    from { clip-path: inset(0 100% 0 0); }
    to   { clip-path: inset(0 0% 0 0); }
  }
  @keyframes sdMarquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes sdShimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes sdTagReveal {
    from { opacity: 0; transform: translateY(10px) scale(0.9); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes sdBorderPulse {
    0%,100% { border-color: rgba(185,55,93,0.2); }
    50%     { border-color: rgba(185,55,93,0.6); }
  }
  @keyframes sdNumberFlicker {
    0%,100% { opacity: 1; }
    50%     { opacity: 0.7; }
  }
  @keyframes sdSlideRight {
    from { transform: translateX(-100%); opacity: 0; }
    to   { transform: translateX(0); opacity: 1; }
  }
  @keyframes sdPageIn {
    from { opacity: 0; transform: translateY(30px) scale(0.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes sdOverlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .sd-hero-img { transition: transform 1.2s cubic-bezier(0.16,1,0.3,1); }
  .sd-hero-img:hover { transform: scale(1.04); }

  .sd-stat-card {
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s, border-color 0.3s;
  }
  .sd-stat-card:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 24px 56px rgba(185,55,93,0.12);
    border-color: rgba(185,55,93,0.3) !important;
  }

  .sd-process-step {
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s;
  }
  .sd-process-step:hover {
    transform: translateX(8px);
    background: rgba(185,55,93,0.04) !important;
  }

  .sd-tag {
    transition: background 0.25s, color 0.25s, border-color 0.25s, transform 0.25s;
  }
  .sd-tag:hover {
    background: rgba(185,55,93,0.1) !important;
    color: var(--crimson) !important;
    border-color: rgba(185,55,93,0.3) !important;
    transform: translateY(-2px);
  }

  .sd-cta-btn {
    transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s, background 0.25s;
  }
  .sd-cta-btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 48px rgba(185,55,93,0.45) !important;
    background: var(--rose) !important;
  }

  .sd-back-btn {
    transition: transform 0.3s, color 0.3s;
  }
  .sd-back-btn:hover {
    transform: translateX(-4px);
    color: var(--crimson) !important;
  }

  .sd-gallery-item {
    transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s;
    overflow: hidden;
    border-radius: 16px;
  }
  .sd-gallery-item:hover {
    transform: scale(1.03);
    box-shadow: 0 20px 50px rgba(0,0,0,0.15);
  }
  .sd-gallery-item img {
    transition: transform 0.8s cubic-bezier(0.16,1,0.3,1);
    width: 100%; height: 100%; object-fit: cover; display: block;
  }
  .sd-gallery-item:hover img { transform: scale(1.08); }

  .sd-accordion-item {
    transition: border-color 0.3s;
  }
  .sd-accordion-item:hover {
    border-color: rgba(185,55,93,0.25) !important;
  }

  @media (max-width: 767px) {
    .sd-hero-grid { grid-template-columns: 1fr !important; }
    .sd-stats-grid { grid-template-columns: 1fr 1fr !important; }
    .sd-gallery-grid { grid-template-columns: 1fr 1fr !important; }
    .sd-cta-row { flex-direction: column !important; }
    .sd-cta-row button { width: 100%; }
  }
`;

/* ─────────────────────────────────────────────────────────
   SERVICE DETAIL DATA
───────────────────────────────────────────────────────── */
const SERVICE_DETAIL = {
  "01": {
    heroImg: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=600&q=80",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&q=80",
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&q=80",
    ],
    stats: [
      { val: "98", suffix: "", label: "PageSpeed Score", sub: "Average across projects" },
      { val: "2.4", suffix: "s", label: "Load Time", sub: "Avg First Contentful Paint" },
      { val: "340", suffix: "%", label: "Conversion Boost", sub: "Post-redesign average" },
      { val: "120", suffix: "+", label: "Sites Delivered", sub: "Since 2019" },
    ],
    process: [
      { num: "01", title: "Discovery & Wireframing", desc: "Deep-dive into your brand, competitors, and user journeys. Every pixel has a purpose before design begins." },
      { num: "02", title: "Visual Design System", desc: "Typography, color, spacing — a complete design language built for your brand, not borrowed from a template." },
      { num: "03", title: "Development & CMS", desc: "Clean, performant code on your chosen platform — WordPress, Shopify, Webflow, or fully custom." },
      { num: "04", title: "QA & Launch", desc: "Cross-browser testing, accessibility checks, Core Web Vitals optimization, and a staged launch process." },
      { num: "05", title: "Post-Launch Growth", desc: "Monthly performance reports, A/B test suggestions, and iterative improvements driven by real user data." },
    ],
    faq: [
      { q: "How long does a website project take?", a: "Typically 4–8 weeks from kickoff to launch, depending on complexity. We provide a detailed timeline at the start." },
      { q: "Do you work with existing brands?", a: "Yes — we can build within your existing brand system or recommend a refresh if needed." },
      { q: "Will I be able to update content myself?", a: "Absolutely. Every site is built with an intuitive CMS and we include a training session at handover." },
      { q: "Do you offer ongoing maintenance?", a: "Yes, we offer monthly retainers for updates, security, performance, and analytics reporting." },
    ],
    deliverables: ["Custom UX/UI Design", "Mobile-Responsive Build", "CMS Integration", "SEO Architecture", "Speed Optimization", "Analytics Setup", "Brand Style Guide", "3-Month Support"],
    tagline: "Websites engineered for conversion and built to last.",
  },
  "02": {
    heroImg: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    ],
    stats: [
      { val: "3", suffix: "×", label: "Avg Traffic Lift", sub: "Within 6 months" },
      { val: "87", suffix: "%", label: "Keyword Growth", sub: "First-page rankings" },
      { val: "60", suffix: "+", label: "SEO Campaigns", sub: "Across industries" },
      { val: "18", suffix: "mo", label: "Avg ROI Timeline", sub: "From zero to dominant" },
    ],
    process: [
      { num: "01", title: "Technical SEO Audit", desc: "Site crawl, Core Web Vitals, indexation issues, canonical errors — we find every leak before we build." },
      { num: "02", title: "Keyword & Gap Analysis", desc: "Mapping your audience's exact search intent against competitor gaps to find your fastest wins." },
      { num: "03", title: "On-Page Optimization", desc: "Title tags, meta, schema markup, internal linking — every page tuned for maximum ranking potential." },
      { num: "04", title: "Content & Link Building", desc: "Authority-building through high-quality content and white-hat link acquisition from relevant domains." },
      { num: "05", title: "Monthly Reporting", desc: "Transparent dashboards showing ranking movements, traffic growth, and ROI — no smoke, no mirrors." },
    ],
    faq: [
      { q: "How long before I see SEO results?", a: "Most clients see meaningful movement within 90 days. Significant traffic growth typically happens in months 4–6." },
      { q: "Do you guarantee first-page rankings?", a: "No ethical agency does. We guarantee process, transparency, and our track record speaks clearly." },
      { q: "What makes your SEO different?", a: "We combine technical precision with content strategy — most agencies do one, we do both deeply." },
      { q: "Do you work with e-commerce sites?", a: "Yes, we have a dedicated e-commerce SEO framework for Shopify, WooCommerce, and custom platforms." },
    ],
    deliverables: ["Full Technical Audit", "Keyword Strategy Doc", "Competitor Gap Report", "On-Page Optimization", "Schema Markup", "Link Building Plan", "Monthly SEO Report", "Quarterly Reviews"],
    tagline: "Organic dominance, systematically built, indefinitely compounding.",
  },
  "03": {
    heroImg: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80",
      "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=600&q=80",
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    ],
    stats: [
      { val: "4.2", suffix: "×", label: "ROAS Delivered", sub: "Portfolio average" },
      { val: "38", suffix: "%", label: "Lower CPA", sub: "Vs. industry benchmark" },
      { val: "₹12", suffix: "Cr+", label: "Ad Spend Managed", sub: "Across all platforms" },
      { val: "95", suffix: "%", label: "Client Retention", sub: "On performance accounts" },
    ],
    process: [
      { num: "01", title: "Account & Funnel Audit", desc: "We dissect existing campaigns, conversion paths, and attribution — finding waste before spending a rupee." },
      { num: "02", title: "Audience & Targeting Strategy", desc: "Custom audiences, lookalikes, intent layers — we build the right funnel for your product and margin." },
      { num: "03", title: "Creative Development", desc: "Ad copy, visual concepts, and landing page wireframes built around your offer and customer psychology." },
      { num: "04", title: "Launch & Real-Time Optimization", desc: "Live monitoring, bid adjustments, and creative rotation — we treat every rupee like it's our own." },
      { num: "05", title: "Scale & Reporting", desc: "Profitable campaigns get scaled systematically. You get weekly reports with full transparency." },
    ],
    faq: [
      { q: "Which platforms do you run ads on?", a: "Google Search & Display, Meta (Facebook & Instagram), YouTube, and LinkedIn for B2B clients." },
      { q: "What is your minimum ad budget?", a: "We recommend a minimum of ₹1L/month to gather meaningful data and scale efficiently." },
      { q: "Do you manage creative production?", a: "Yes — copy, graphics, and basic video creatives are included in our performance retainers." },
      { q: "How do you track ROAS?", a: "Through server-side conversion tracking, UTM structures, and GA4 attribution — no black boxes." },
    ],
    deliverables: ["Campaign Strategy Doc", "Audience Research", "Ad Creative Suite", "Landing Page Copy", "Conversion Tracking", "Weekly Reporting", "Monthly Reviews", "A/B Test Roadmap"],
    tagline: "Every rupee tracked. Every campaign optimized for maximum return.",
  },
  "04": {
    heroImg: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
      "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    ],
    stats: [
      { val: "280", suffix: "%", label: "Organic Traffic Lift", sub: "Content-led accounts" },
      { val: "6", suffix: "×", label: "Avg Lead Quality", sub: "Content vs. paid" },
      { val: "48", suffix: "hr", label: "Turnaround Time", sub: "For 1500-word articles" },
      { val: "500", suffix: "+", label: "Pieces Published", sub: "Ranking in top 3" },
    ],
    process: [
      { num: "01", title: "Content Audit & Gap Analysis", desc: "We identify what exists, what ranks, what's missing, and what your competitors are winning with." },
      { num: "02", title: "Pillar & Cluster Strategy", desc: "A topic architecture that builds topical authority — not random posts that decay after 3 months." },
      { num: "03", title: "Research-Backed Writing", desc: "Every piece is built on data, expert insight, and real differentiation — not AI-spun filler." },
      { num: "04", title: "SEO Optimization & Distribution", desc: "Keyword-optimized, schema-tagged, and distributed across email, social, and PR channels." },
      { num: "05", title: "Performance Tracking", desc: "Monthly content audits to prune, update, and double down on what's generating compounding results." },
    ],
    faq: [
      { q: "Do you write for technical industries?", a: "Yes — we have writers with domain expertise in finance, SaaS, healthcare, legal, and e-commerce." },
      { q: "How do you ensure content quality?", a: "Every piece goes through a 3-layer review: writer → SEO strategist → editor before delivery." },
      { q: "Can you match our existing brand voice?", a: "Absolutely. We start every engagement with a brand voice audit and style guide alignment." },
      { q: "Do you handle publishing and formatting?", a: "Yes — we can publish directly to WordPress, Webflow, HubSpot, or any CMS you use." },
    ],
    deliverables: ["Content Audit Report", "Pillar Content Strategy", "Editorial Calendar", "Blog Articles", "Web Copy", "SEO Optimization", "Internal Linking Map", "Monthly Performance Report"],
    tagline: "Content that ranks, converts, and compounds authority indefinitely.",
  },
  "05": {
    heroImg: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
      "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=600&q=80",
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80",
      "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=600&q=80",
    ],
    stats: [
      { val: "5", suffix: "×", label: "Engagement Rate", sub: "Above industry avg" },
      { val: "200", suffix: "K+", label: "Followers Grown", sub: "Across client accounts" },
      { val: "82", suffix: "%", label: "Reach Increase", sub: "Within first 90 days" },
      { val: "40", suffix: "+", label: "Brands Managed", sub: "Concurrently active" },
    ],
    process: [
      { num: "01", title: "Platform & Audience Audit", desc: "We analyze your current accounts, competitors, and where your exact audience actually spends time." },
      { num: "02", title: "Content Strategy & Calendar", desc: "Monthly content plans with hooks, formats, and campaigns designed for each platform's algorithm." },
      { num: "03", title: "Content Creation", desc: "Reels, carousels, stories, and copy — crafted natively for each platform, not repurposed leftovers." },
      { num: "04", title: "Community Management", desc: "Daily engagement, DM responses, and community building that turns followers into brand advocates." },
      { num: "05", title: "Analytics & Growth Reviews", desc: "Monthly performance decks with reach, engagement, follower trends, and the next month's strategy." },
    ],
    faq: [
      { q: "Which platforms do you manage?", a: "Instagram, LinkedIn, Facebook, YouTube Shorts, and X (Twitter). TikTok available in select markets." },
      { q: "Do you create the content or just schedule?", a: "We create everything — copy, graphics, video editing, and posting. Full service, not just a scheduler." },
      { q: "How many posts per week?", a: "Depends on your package, but our standard engagement plan includes 4–6 posts per week per platform." },
      { q: "Can you run paid social alongside organic?", a: "Yes — our SMM and Performance Marketing teams work in sync for an amplified strategy." },
    ],
    deliverables: ["Platform Audit", "Monthly Content Calendar", "Custom Graphics & Reels", "Caption Copywriting", "Community Management", "Hashtag Research", "Monthly Analytics Report", "Quarterly Strategy Review"],
    tagline: "Social media that builds communities, not just follower counts.",
  },
  "06": {
    heroImg: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1579275542618-a1dfed5f54ba?w=600&q=80",
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=600&q=80",
      "https://images.unsplash.com/photo-1561069934-eee225952461?w=600&q=80",
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=600&q=80",
    ],
    stats: [
      { val: "42", suffix: "%", label: "Avg Open Rate", sub: "2× industry standard" },
      { val: "8.7", suffix: "%", label: "Click-Through Rate", sub: "Across all flows" },
      { val: "₹3.2", suffix: "Cr", label: "Revenue Generated", sub: "Via email flows" },
      { val: "24", suffix: "hr", label: "Flow Setup Time", sub: "From brief to live" },
    ],
    process: [
      { num: "01", title: "List & Platform Audit", desc: "We assess your current list health, segmentation, and deliverability before touching a single campaign." },
      { num: "02", title: "Flow Architecture", desc: "Welcome series, abandon flows, win-back sequences — mapped to your customer lifecycle and LTV goals." },
      { num: "03", title: "Copywriting & Design", desc: "Email copy and templates built for conversion — not for your inbox, but for your customer's psychology." },
      { num: "04", title: "Testing & Deliverability", desc: "Subject line splits, send-time optimization, and domain authentication for inbox placement." },
      { num: "05", title: "Revenue Attribution", desc: "Every email tied back to revenue. You see exactly what each flow earns, every month." },
    ],
    faq: [
      { q: "Which platforms do you work with?", a: "Klaviyo, Mailchimp, ActiveCampaign, Brevo, and HubSpot. We're platform-agnostic but Klaviyo-first." },
      { q: "Can you migrate us between platforms?", a: "Yes — we handle full migrations including list transfers, template rebuilds, and flow recreation." },
      { q: "How do you improve deliverability?", a: "Domain setup, list hygiene, segment suppression, and gradual warm-up for new sending volumes." },
      { q: "What's a typical ROI on email?", a: "Email consistently delivers 36× ROI industry-wide. Our clients average 40–60× on automated flows." },
    ],
    deliverables: ["Platform Audit", "Flow Architecture Map", "Email Copywriting", "Custom Templates", "Segmentation Setup", "A/B Test Framework", "Deliverability Optimization", "Monthly Revenue Report"],
    tagline: "Automated email systems that generate revenue while you sleep.",
  },
  "07": {
    heroImg: "https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=600&q=80",
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80",
      "https://images.unsplash.com/photo-1636953056323-9c09fdd74fa6?w=600&q=80",
    ],
    stats: [
      { val: "∞", suffix: "", label: "Brand Recall", sub: "When done right" },
      { val: "67", suffix: "%", label: "Trust Increase", sub: "Post-brand refresh" },
      { val: "3.5", suffix: "×", label: "Premium Pricing Power", sub: "Strong brand vs. none" },
      { val: "80", suffix: "+", label: "Brands Built", sub: "From zero to identity" },
    ],
    process: [
      { num: "01", title: "Brand Discovery Workshop", desc: "We unpack your vision, values, audience, and competitive landscape in a structured discovery session." },
      { num: "02", title: "Positioning & Messaging", desc: "Your brand's unique place in the market — articulated clearly, memorably, and defensibly." },
      { num: "03", title: "Visual Identity Design", desc: "Logo, color system, typography, and visual language that works at every scale and touchpoint." },
      { num: "04", title: "Brand Guidelines", desc: "A comprehensive style guide your entire team can execute — consistently, every time." },
      { num: "05", title: "Launch & Rollout Strategy", desc: "Internal adoption, external launch, and asset rollout across all your digital and physical touchpoints." },
    ],
    faq: [
      { q: "Do you work with early-stage startups?", a: "Yes — in fact, early is the best time. Building the right brand foundation prevents expensive rebrands later." },
      { q: "What if we just need a logo?", a: "We always recommend full brand identity over logo-only, but we offer scalable packages for every stage." },
      { q: "How many logo concepts do we get?", a: "3 distinct directions in the first round, then 2 rounds of refinements on the chosen direction." },
      { q: "Do you help with brand naming?", a: "Yes — naming is available as an add-on, including trademark research and domain availability checks." },
    ],
    deliverables: ["Brand Strategy Document", "Positioning Statement", "Logo Suite", "Color & Typography System", "Brand Voice Guide", "Business Stationery", "Social Media Templates", "Full Brand Style Guide"],
    tagline: "Brand identities built to command premium — in any market.",
  },
  "08": {
    heroImg: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&q=80",
      "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=600&q=80",
      "https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?w=600&q=80",
      "https://images.unsplash.com/photo-1488229297570-58520851e868?w=600&q=80",
    ],
    stats: [
      { val: "+67", suffix: "%", label: "Conversion Lift", sub: "Post-CRO average" },
      { val: "2.8", suffix: "×", label: "Revenue Per Visitor", sub: "Same traffic, more sales" },
      { val: "140", suffix: "+", label: "A/B Tests Run", sub: "With statistical rigor" },
      { val: "22", suffix: "days", label: "Avg Test Cycle", sub: "From hypothesis to result" },
    ],
    process: [
      { num: "01", title: "Conversion Audit", desc: "Heatmaps, session recordings, funnel analysis — we find exactly where you're losing money." },
      { num: "02", title: "Hypothesis Development", desc: "Every test starts with a clear hypothesis rooted in data, not gut feel or design preference." },
      { num: "03", title: "Test Design & Build", desc: "Landing pages, CTAs, forms, checkout flows — built and instrumented for clean A/B measurement." },
      { num: "04", title: "Statistical Analysis", desc: "We wait for significance. No premature calls, no cherry-picking, no fake wins." },
      { num: "05", title: "Scaling Winners", desc: "Winning variants get deployed, documented, and used to inform the next test cycle." },
    ],
    faq: [
      { q: "What traffic volume do I need for CRO?", a: "A minimum of 5,000 monthly visitors per page is ideal for statistically valid tests." },
      { q: "Do you run tests on mobile and desktop?", a: "Always. We segment by device and often run device-specific tests to capture behavioral differences." },
      { q: "How long does a CRO engagement last?", a: "Minimum 3 months. CRO is iterative — the biggest gains come from compounding test learnings over time." },
      { q: "What tools do you use?", a: "VWO, Google Optimize, Hotjar, FullStory, GA4, and custom instrumentation where needed." },
    ],
    deliverables: ["CRO Audit Report", "Heatmap & Session Analysis", "Hypothesis Backlog", "A/B Test Builds", "Statistical Reports", "UX Improvement Plan", "Landing Page Redesigns", "Monthly Conversion Report"],
    tagline: "More revenue from the traffic you already have.",
  },
  "09": {
    heroImg: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&q=80",
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80",
      "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=600&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80",
    ],
    stats: [
      { val: "4.9", suffix: "★", label: "Avg Review Score", sub: "Across client profiles" },
      { val: "72", suffix: "hr", label: "Crisis Response", sub: "Average resolution time" },
      { val: "3", suffix: "×", label: "Review Volume", sub: "Post-strategy increase" },
      { val: "50", suffix: "+", label: "Brands Protected", sub: "From reputation damage" },
    ],
    process: [
      { num: "01", title: "Reputation Audit", desc: "Full digital scan — reviews, news mentions, social sentiment, and first-page search results for your brand." },
      { num: "02", title: "Review Strategy", desc: "Ethical review acquisition campaigns that systematically build social proof on Google, G2, Trustpilot, and more." },
      { num: "03", title: "Content Authority Building", desc: "Thought leadership, PR placements, and owned content that dominates search results for your name." },
      { num: "04", title: "Monitoring & Alerting", desc: "24/7 brand mention monitoring with escalation protocols for negative signals before they spread." },
      { num: "05", title: "Crisis Management", desc: "When things go wrong, we move fast — strategy, messaging, and suppression working in parallel." },
    ],
    faq: [
      { q: "Can you remove negative reviews?", a: "We can request removal of policy-violating reviews through platform processes. We can't delete genuine reviews — but we can bury them with volume." },
      { q: "How long does reputation repair take?", a: "Initial improvement in 60–90 days. Full authority rebuild is a 6–12 month process for most brands." },
      { q: "Do you offer personal branding too?", a: "Yes — LinkedIn personal brand building for founders and executives is a core offering." },
      { q: "What's included in monitoring?", a: "Google alerts, review platform tracking, social listening, and news mention aggregation — with weekly digests." },
    ],
    deliverables: ["Reputation Audit Report", "Review Acquisition Campaign", "Response Templates", "Thought Leadership Content", "PR Outreach Plan", "Monitoring Dashboard", "Crisis Response Playbook", "Monthly Reputation Report"],
    tagline: "Your digital reputation — fortified, amplified, and protected.",
  },
  "10": {
    heroImg: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1536240478700-b869ad10e2d5?w=600&q=80",
      "https://images.unsplash.com/photo-1578022761797-b8636ac1773c?w=600&q=80",
      "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=600&q=80",
      "https://images.unsplash.com/photo-1607968565043-36af90dde238?w=600&q=80",
    ],
    stats: [
      { val: "10", suffix: "M+", label: "Views Generated", sub: "Across all platforms" },
      { val: "4K", suffix: "", label: "Max Export Quality", sub: "Cinematic grade output" },
      { val: "48", suffix: "hr", label: "Turnaround", sub: "Standard edit delivery" },
      { val: "300", suffix: "+", label: "Videos Delivered", sub: "Across brand types" },
    ],
    process: [
      { num: "01", title: "Creative Brief & Storyboard", desc: "We map the narrative structure, platform requirements, and emotional arc before a single clip is touched." },
      { num: "02", title: "Raw Footage Review", desc: "We analyze all available footage, identify the strongest moments, and build a rough assembly cut." },
      { num: "03", title: "Full Edit & Motion", desc: "Color grading, sound design, motion graphics, subtitles — everything for a polished, platform-native output." },
      { num: "04", title: "Review Rounds", desc: "2 structured feedback rounds with clear timelines. We don't do endless revisions — we do them right." },
      { num: "05", title: "Export & Distribution", desc: "Platform-specific exports (vertical, square, widescreen) optimized for each channel's algorithm." },
    ],
    faq: [
      { q: "What type of videos do you edit?", a: "Reels, YouTube videos, brand films, product demos, testimonials, podcasts, corporate videos, and ad creatives." },
      { q: "Do you provide motion graphics?", a: "Yes — title cards, lower thirds, animated transitions, and branded intros/outros are included." },
      { q: "What if I don't have a videographer?", a: "We can connect you with trusted production partners in Jaipur, Delhi, and Mumbai for shoots." },
      { q: "What formats do you deliver in?", a: "MP4 (H.264/H.265), optimized for Instagram, YouTube, LinkedIn, and broadcast. Source files available on request." },
    ],
    deliverables: ["Edited Master Video", "Platform-Specific Versions", "Color Graded Footage", "Motion Graphics", "Captions & Subtitles", "Thumbnail Design", "Raw Project File", "Music Licensing"],
    tagline: "Cinematic storytelling that moves people — and moves product.",
  },
};

/* ─────────────────────────────────────────────────────────
   INTERSECTION OBSERVER HOOK
───────────────────────────────────────────────────────── */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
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
   ANIMATED COUNTER
───────────────────────────────────────────────────────── */
function AnimatedStat({ val, suffix, label, sub, visible, delay = 0 }) {
  const [display, setDisplay] = useState("0");
  const isNumeric = !isNaN(parseFloat(val));

  useEffect(() => {
    if (!visible || !isNumeric) { if (!isNumeric) setDisplay(val); return; }
    const target = parseFloat(val);
    const hasDecimal = val.includes(".");
    const duration = 1600;
    const start = Date.now() + delay;
    let raf;
    const tick = () => {
      const now = Date.now();
      if (now < start) { raf = requestAnimationFrame(tick); return; }
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = target * ease;
      setDisplay(hasDecimal ? current.toFixed(1) : Math.floor(current).toString());
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setDisplay(hasDecimal ? target.toFixed(1) : val);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, val, delay]);

  return (
    <div className="sd-stat-card" style={{
      background: "#fff", borderRadius: 20,
      border: "1px solid var(--border)",
      padding: "1.75rem",
      opacity: visible ? 1 : 0,
      animation: visible ? `sdFadeUp 0.7s cubic-bezier(0.16,1,0.3,1) ${delay + 100}ms both` : "none",
    }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "2.6rem", lineHeight: 1, letterSpacing: "-0.03em", color: "var(--crimson)", marginBottom: "0.4rem" }}>
        {display}<span style={{ fontSize: "1.4rem" }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.82rem", color: "var(--ink)", marginBottom: "0.2rem" }}>{label}</div>
      <div style={{ fontSize: "0.7rem", color: "var(--muted)", fontFamily: "'Instrument Sans', sans-serif" }}>{sub}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   ACCORDION FAQ
───────────────────────────────────────────────────────── */
function Accordion({ items, visible }) {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
      {items.map((item, i) => (
        <div key={i} className="sd-accordion-item" style={{
          border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden",
          opacity: visible ? 1 : 0,
          animation: visible ? `sdFadeUp 0.6s ease ${i * 80 + 100}ms both` : "none",
        }}>
          <button onClick={() => setOpen(open === i ? null : i)} style={{
            width: "100%", textAlign: "left",
            padding: "1.1rem 1.4rem",
            background: open === i ? "rgba(185,55,93,0.04)" : "#fff",
            border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem",
            transition: "background 0.3s",
          }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.88rem", color: "var(--ink)" }}>{item.q}</span>
            <span style={{
              width: 24, height: 24, borderRadius: "50%",
              background: open === i ? "var(--crimson)" : "var(--ivory)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.75rem", color: open === i ? "#fff" : "var(--muted)",
              flexShrink: 0, transition: "background 0.3s, color 0.3s, transform 0.3s",
              transform: open === i ? "rotate(45deg)" : "none",
            }}>+</span>
          </button>
          <div style={{
            maxHeight: open === i ? 200 : 0, overflow: "hidden",
            transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
          }}>
            <div style={{ padding: "0 1.4rem 1.1rem" }}>
              <p style={{ fontSize: "0.82rem", lineHeight: 1.7, color: "var(--muted)", fontFamily: "'Instrument Sans', sans-serif" }}>{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SERVICE DETAIL PAGE
───────────────────────────────────────────────────────── */
function ServiceDetailPage({ service, onClose }) {
  const detail = SERVICE_DETAIL[service.id] || SERVICE_DETAIL["01"];
  const heroRef = useInView(0.05);
  const statsRef = useInView(0.08);
  const processRef = useInView(0.06);
  const galleryRef = useInView(0.06);
  const faqRef = useInView(0.06);
  const ctaRef = useInView(0.15);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    setTimeout(() => { document.body.style.overflow = "hidden"; }, 10);
    return () => { document.body.style.overflow = ""; };
  }, []);

  const wrap = { maxWidth: 1200, margin: "0 auto", padding: "0 clamp(1.25rem, 4vw, 3rem)" };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "var(--ivory)",
      overflowY: "auto", overflowX: "hidden",
      animation: "sdPageIn 0.5s cubic-bezier(0.16,1,0.3,1) both",
    }}>
      {/* ── NAV BAR ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(238,238,238,0.85)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border)",
        padding: "0.9rem clamp(1.25rem, 4vw, 3rem)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        animation: "sdFadeIn 0.5s ease both",
      }}>
        <button className="sd-back-btn" onClick={onClose} style={{
          display: "flex", alignItems: "center", gap: "0.5rem",
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Syne', sans-serif", fontWeight: 600,
          fontSize: "0.75rem", letterSpacing: "0.08em", color: "var(--muted)",
          textTransform: "uppercase",
        }}>
          <span style={{ fontSize: "1rem" }}>←</span> All Services
        </button>
        <div style={{
          display: "flex", alignItems: "center", gap: "0.5rem",
          fontFamily: "'Syne', sans-serif", fontWeight: 700,
          fontSize: "0.7rem", letterSpacing: "0.12em", color: "var(--ink)",
          textTransform: "uppercase",
        }}>
          <span style={{ color: "var(--crimson)" }}>{service.id}</span> · {service.title}
        </div>
        <button onClick={onClose} style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "var(--ink)", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1rem", color: "#fff",
          transition: "transform 0.3s, background 0.3s",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "rotate(90deg)"; e.currentTarget.style.background = "var(--crimson)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "rotate(0)"; e.currentTarget.style.background = "var(--ink)"; }}
        >✕</button>
      </div>

      {/* ── HERO ── */}
      <div ref={heroRef.ref} style={{ ...wrap, paddingTop: "clamp(3rem, 6vw, 5rem)", paddingBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div className="sd-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "3.5rem", alignItems: "center" }}>
          {/* Left: text */}
          <div>
            {/* Eyebrow */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8, marginBottom: "1.5rem",
              opacity: heroRef.visible ? 1 : 0,
              animation: heroRef.visible ? "sdFadeUp 0.65s ease 0s both" : "none",
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 7,
                background: "var(--crimson)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "#fff", fontSize: "0.7rem", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>{service.id}</span>
              </div>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--crimson)" }}>
                {service.subtitle}
              </span>
            </div>

            {/* Title */}
            <h1 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 0.92, letterSpacing: "-0.025em",
              color: "var(--ink)", marginBottom: "1.5rem",
              opacity: heroRef.visible ? 1 : 0,
              animation: heroRef.visible ? "sdFadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s both" : "none",
            }}>
              {service.title.split(" ").map((w, i) => (
                <span key={i} style={{ display: "block" }}>
                  {i === service.title.split(" ").length - 1
                    ? <span style={{ color: "var(--crimson)", fontStyle: "italic" }}>{w}</span>
                    : w}
                </span>
              ))}
            </h1>

            {/* Tagline */}
            <p style={{
              fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)", lineHeight: 1.7, color: "var(--muted)",
              fontFamily: "'Instrument Sans', sans-serif", maxWidth: 440, marginBottom: "2rem",
              opacity: heroRef.visible ? 1 : 0,
              animation: heroRef.visible ? "sdFadeUp 0.75s ease 0.2s both" : "none",
            }}>{detail.tagline}</p>

            {/* Tags */}
            <div style={{
              display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.2rem",
              opacity: heroRef.visible ? 1 : 0,
              animation: heroRef.visible ? "sdFadeUp 0.7s ease 0.28s both" : "none",
            }}>
              {service.tags.map((tag, i) => (
                <span key={i} className="sd-tag" style={{
                  fontFamily: "'Instrument Sans', sans-serif", fontWeight: 500,
                  fontSize: "0.68rem", letterSpacing: "0.05em",
                  padding: "0.35rem 0.85rem", borderRadius: 100,
                  background: "rgba(185,55,93,0.07)", color: "var(--crimson)",
                  border: "1px solid rgba(185,55,93,0.18)",
                  cursor: "default",
                  animation: heroRef.visible ? `sdTagReveal 0.5s ease ${i * 40 + 300}ms both` : "none",
                }}>{tag}</span>
              ))}
            </div>

            {/* CTA */}
            <div className="sd-cta-row" style={{
              display: "flex", gap: "0.85rem",
              opacity: heroRef.visible ? 1 : 0,
              animation: heroRef.visible ? "sdFadeUp 0.7s ease 0.4s both" : "none",
            }}>
              <button className="sd-cta-btn" style={{
                padding: "0.9rem 2.2rem", background: "var(--crimson)", color: "#fff",
                border: "none", borderRadius: 100, fontSize: "0.82rem", fontWeight: 700,
                letterSpacing: "0.06em", cursor: "pointer", fontFamily: "'Syne', sans-serif",
                boxShadow: "0 10px 32px rgba(185,55,93,0.28)",
              }}>Get Started →</button>
              <button style={{
                padding: "0.9rem 1.8rem", background: "#fff", color: "var(--ink)",
                border: "1.5px solid var(--border)", borderRadius: 100, fontSize: "0.82rem",
                fontWeight: 500, letterSpacing: "0.04em", cursor: "pointer",
                fontFamily: "'Instrument Sans', sans-serif",
                transition: "border-color 0.3s, color 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--crimson)"; e.currentTarget.style.color = "var(--crimson)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--ink)"; }}
              >View Case Studies</button>
            </div>
          </div>

          {/* Right: hero image */}
          <div style={{
            position: "relative",
            opacity: heroRef.visible ? 1 : 0,
            animation: heroRef.visible ? "sdScaleIn 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s both" : "none",
          }}>
            {/* Decorative ring */}
            <div style={{
              position: "absolute", top: "-10%", right: "-8%",
              width: "65%", height: "65%", borderRadius: "50%",
              border: "1px solid rgba(185,55,93,0.2)",
              animation: "sdRotate 25s linear infinite",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: "-5%", left: "-5%",
              width: "40%", height: "40%", borderRadius: "50%",
              border: "1px solid rgba(231,211,211,0.5)",
              animation: "sdRotateRev 18s linear infinite",
              pointerEvents: "none",
            }} />

            <div style={{
              borderRadius: 24, overflow: "hidden",
              boxShadow: "0 40px 100px rgba(0,0,0,0.12), 0 8px 24px rgba(185,55,93,0.1)",
              position: "relative",
            }}>
              <img className="sd-hero-img" src={detail.heroImg} alt={service.title}
                style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(17,17,24,0.5) 0%, transparent 50%)",
              }} />
              {/* Metric chip */}
              <div style={{
                position: "absolute", bottom: 20, left: 20,
                background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)",
                borderRadius: 14, padding: "0.75rem 1.1rem",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                display: "flex", alignItems: "center", gap: "0.7rem",
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%", background: "var(--crimson)",
                  flexShrink: 0, animation: "sdPulse 1.8s ease-in-out infinite",
                }} />
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "var(--crimson)", lineHeight: 1 }}>
                    {detail.stats[0].val}{detail.stats[0].suffix}
                  </div>
                  <div style={{ fontSize: "0.58rem", color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    {detail.stats[0].label}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: 1, marginTop: "3.5rem",
          background: "linear-gradient(90deg, var(--crimson), var(--blush), transparent)",
          opacity: heroRef.visible ? 1 : 0,
          animation: heroRef.visible ? "sdLineGrow 1.2s ease 0.5s both" : "none",
        }} />
      </div>

      {/* ── STATS ── */}
      <div ref={statsRef.ref} style={{ ...wrap, paddingBottom: "clamp(2.5rem, 5vw, 4.5rem)" }}>
        <div style={{
          fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase",
          color: "var(--muted)", fontFamily: "'Syne', sans-serif", fontWeight: 600,
          marginBottom: "1.5rem",
          opacity: statsRef.visible ? 1 : 0,
          animation: statsRef.visible ? "sdFadeUp 0.6s ease 0s both" : "none",
        }}>Performance Metrics</div>
        <div className="sd-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
          {detail.stats.map((s, i) => (
            <AnimatedStat key={i} val={s.val} suffix={s.suffix} label={s.label} sub={s.sub} visible={statsRef.visible} delay={i * 100} />
          ))}
        </div>
      </div>

      {/* ── PROCESS ── */}
      <div ref={processRef.ref} style={{ background: "var(--ink)", padding: "clamp(3.5rem, 7vw, 6rem) 0", position: "relative", overflow: "hidden" }}>
        {/* Decorative */}
        <div style={{ position: "absolute", top: "-20%", right: "-8%", width: "50vw", height: "50vw", maxWidth: 600, borderRadius: "50%", border: "1px solid rgba(185,55,93,0.12)", animation: "sdRotate 40s linear infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-30%", left: "-5%", width: "35vw", height: "35vw", maxWidth: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(185,55,93,0.12) 0%, transparent 70%)", animation: "sdFloat 16s ease-in-out infinite", pointerEvents: "none" }} />

        <div style={{ ...wrap, position: "relative", zIndex: 1 }}>
          <div style={{
            marginBottom: "clamp(2rem, 5vw, 4rem)",
            opacity: processRef.visible ? 1 : 0,
            animation: processRef.visible ? "sdFadeUp 0.7s ease 0s both" : "none",
          }}>
            <div style={{ fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--crimson)", fontFamily: "'Syne', sans-serif", fontWeight: 600, marginBottom: "0.75rem" }}>Our Process</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.8rem)", color: "#fff", lineHeight: 1, letterSpacing: "-0.02em" }}>
              How We Do<br /><span style={{ color: "var(--crimson)", fontStyle: "italic" }}>It Right.</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {detail.process.map((step, i) => (
              <div key={i} className="sd-process-step" style={{
                display: "grid", gridTemplateColumns: "80px 1fr",
                gap: "2rem", alignItems: "flex-start",
                padding: "1.5rem 1rem", borderTop: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12, cursor: "default",
                opacity: processRef.visible ? 1 : 0,
                animation: processRef.visible ? `sdFadeUp 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 90 + 100}ms both` : "none",
              }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "2.8rem", color: "rgba(185,55,93,0.22)", lineHeight: 1, letterSpacing: "-0.04em" }}>{step.num}</div>
                <div>
                  <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#fff", marginBottom: "0.4rem" }}>{step.title}</h4>
                  <p style={{ fontSize: "0.82rem", lineHeight: 1.68, color: "rgba(255,255,255,0.45)", fontFamily: "'Instrument Sans', sans-serif" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── GALLERY + DELIVERABLES ── */}
      <div ref={galleryRef.ref} style={{ ...wrap, paddingTop: "clamp(3rem, 6vw, 5rem)", paddingBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "3.5rem", alignItems: "start" }}>
          {/* Gallery */}
          <div>
            <div style={{
              fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase",
              color: "var(--muted)", fontFamily: "'Syne', sans-serif", fontWeight: 600,
              marginBottom: "1.25rem",
              opacity: galleryRef.visible ? 1 : 0,
              animation: galleryRef.visible ? "sdFadeUp 0.6s ease 0s both" : "none",
            }}>Our Work</div>
            <div className="sd-gallery-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
              {detail.gallery.map((src, i) => (
                <div key={i} className="sd-gallery-item" style={{
                  height: i === 0 ? 280 : 180,
                  gridColumn: i === 0 ? "1 / -1" : "auto",
                  opacity: galleryRef.visible ? 1 : 0,
                  animation: galleryRef.visible ? `sdScaleIn 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 100 + 80}ms both` : "none",
                }}>
                  <img src={src} alt={`Work ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div style={{ opacity: galleryRef.visible ? 1 : 0, animation: galleryRef.visible ? "sdFadeUp 0.7s ease 0.2s both" : "none" }}>
            <div style={{ fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", fontFamily: "'Syne', sans-serif", fontWeight: 600, marginBottom: "1.25rem" }}>What You Get</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", color: "var(--ink)", lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>
              Every deliverable, accounted for.
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {detail.deliverables.map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "0.85rem",
                  padding: "0.85rem 1rem",
                  background: "#fff", borderRadius: 12,
                  border: "1px solid var(--border)",
                  opacity: galleryRef.visible ? 1 : 0,
                  animation: galleryRef.visible ? `sdFadeUp 0.55s ease ${i * 60 + 300}ms both` : "none",
                  transition: "border-color 0.3s, transform 0.3s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(185,55,93,0.25)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(185,55,93,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: "0.55rem", color: "var(--crimson)" }}>✓</span>
                  </div>
                  <span style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "0.83rem", color: "var(--ink)", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ── */}
      <div ref={faqRef.ref} style={{ ...wrap, paddingBottom: "clamp(2.5rem, 5vw, 4.5rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "3.5rem", alignItems: "start" }}>
          <div style={{ opacity: faqRef.visible ? 1 : 0, animation: faqRef.visible ? "sdFadeUp 0.7s ease 0s both" : "none" }}>
            <div style={{ fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", fontFamily: "'Syne', sans-serif", fontWeight: 600, marginBottom: "0.75rem" }}>FAQ</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", color: "var(--ink)", lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1rem" }}>
              Common Questions
            </h3>
            <p style={{ fontSize: "0.83rem", lineHeight: 1.72, color: "var(--muted)", fontFamily: "'Instrument Sans', sans-serif" }}>
              Still have questions? Book a free 20-minute discovery call — no obligations, no pitch, just clarity.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <button className="sd-cta-btn" style={{
                padding: "0.78rem 1.6rem", background: "var(--crimson)", color: "#fff",
                border: "none", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700,
                letterSpacing: "0.06em", cursor: "pointer", fontFamily: "'Syne', sans-serif",
                boxShadow: "0 8px 24px rgba(185,55,93,0.25)",
              }}>Book a Call →</button>
            </div>
          </div>
          <Accordion items={detail.faq} visible={faqRef.visible} />
        </div>
      </div>

      {/* ── FINAL CTA ── */}
      <div ref={ctaRef.ref} style={{ ...wrap, paddingBottom: "clamp(4rem, 8vw, 7rem)" }}>
        <div style={{
          background: "var(--ink)", borderRadius: 28,
          padding: "clamp(2.5rem, 6vw, 5rem)",
          position: "relative", overflow: "hidden", textAlign: "center",
          opacity: ctaRef.visible ? 1 : 0,
          animation: ctaRef.visible ? "sdScaleIn 0.8s cubic-bezier(0.16,1,0.3,1) 0s both" : "none",
        }}>
          <div style={{ position: "absolute", top: "-30%", right: "-10%", width: "50%", height: "180%", background: "radial-gradient(circle, rgba(185,55,93,0.15) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "-25%", left: "-8%", width: "35%", height: "160%", background: "radial-gradient(circle, rgba(231,211,211,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(185,55,93,0.15)", borderRadius: 100, padding: "0.32rem 1rem", marginBottom: "1.5rem" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--crimson)", display: "inline-block", animation: "sdPulse 1.8s ease-in-out infinite" }} />
              <span style={{ fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--crimson)", fontFamily: "'Syne', sans-serif" }}>Ready to Begin</span>
            </div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.8rem)", color: "#fff", lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1rem" }}>
              Let's Build Your<br /><span style={{ color: "var(--crimson)", fontStyle: "italic" }}>{service.title} Strategy.</span>
            </h2>
            <p style={{ fontSize: "clamp(0.85rem, 1.2vw, 0.96rem)", lineHeight: 1.78, color: "rgba(255,255,255,0.5)", maxWidth: 480, margin: "0 auto 2rem", fontFamily: "'Instrument Sans', sans-serif" }}>
              Free strategy audit. No commitments. Just a clear plan for what {service.title.toLowerCase()} can do for your specific business.
            </p>
            <div className="sd-cta-row" style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button className="sd-cta-btn" style={{ padding: "0.95rem 2.4rem", background: "var(--crimson)", color: "#fff", border: "none", borderRadius: 100, fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.06em", cursor: "pointer", fontFamily: "'Syne', sans-serif", boxShadow: "0 12px 36px rgba(185,55,93,0.35)" }}>
                Book Free Strategy Call →
              </button>
              <button onClick={onClose} style={{ padding: "0.95rem 2rem", background: "transparent", color: "rgba(255,255,255,0.7)", border: "1.5px solid rgba(255,255,255,0.15)", borderRadius: 100, fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.04em", cursor: "pointer", fontFamily: "'Instrument Sans', sans-serif", transition: "border-color 0.3s, color 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
              >← Back to Services</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SERVICES DATA (same as original)
───────────────────────────────────────────────────────── */
const SERVICES = [
  { id: "01", title: "Website Design & Dev", subtitle: "Premium Digital Experiences", desc: "High-performance websites built for conversions — visually refined, technically solid, and strategically aligned with your growth goals.", tags: ["UX/UI Design", "WordPress", "Shopify", "Custom Code", "E-commerce", "SEO-Ready Build"], img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=700&q=80", accent: "#B9375D", metric: { val: "98", label: "PageSpeed Score" } },
  { id: "02", title: "SEO", subtitle: "Search Engine Optimization", desc: "From keyword research to technical audits — we position your brand where your audience is searching.", tags: ["Keyword Research", "On-Page SEO", "Technical SEO", "Link Building", "Local SEO", "Audit & Reporting"], img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=700&q=80", accent: "#B9375D", metric: { val: "3×", label: "Avg. Traffic Lift" } },
  { id: "03", title: "Performance Marketing", subtitle: "Pay-Per-Click Advertising", desc: "PPC campaigns built around revenue goals — precise targeting, real-time optimization, and full-funnel accountability.", tags: ["Google Ads", "Meta Ads", "Retargeting", "A/B Testing", "ROAS Tracking", "Bid Strategy"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80", accent: "#B9375D", metric: { val: "4.2×", label: "ROAS Delivered" } },
  { id: "04", title: "Content Marketing", subtitle: "Authority-Driven Content", desc: "Blogs, scripts, web copy and social content built on research — designed to rank, engage, and convert.", tags: ["Blog Writing", "SEO Copywriting", "Video Scripts", "Newsletters", "Pillar Content", "Gap Analysis"], img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=700&q=80", accent: "#D25D5D", metric: { val: "280%", label: "Organic Lift" } },
  { id: "05", title: "SMM", subtitle: "Social Media Marketing", desc: "Strategic content, community building and platform-native campaigns that convert followers into loyal customers.", tags: ["Instagram", "LinkedIn", "Reels & Shorts", "Paid Ads", "Community Mgmt", "Content Calendar"], img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=700&q=80", accent: "#D25D5D", metric: { val: "5×", label: "Engagement Rate" } },
  { id: "06", title: "Email Marketing", subtitle: "Automated Revenue Systems", desc: "Strategic email flows that nurture leads, recover carts, and generate predictable revenue.", tags: ["Drip Flows", "Klaviyo / Mailchimp", "Segmentation", "A/B Testing", "Deliverability", "Cart Recovery"], img: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=700&q=80", accent: "#D25D5D", metric: { val: "42%", label: "Avg. Open Rate" } },
  { id: "07", title: "Branding Strategy", subtitle: "Identity That Commands Respect", desc: "From positioning to visual identity — we craft brand systems that make businesses unforgettable.", tags: ["Logo Design", "Brand Positioning", "Brand Voice", "Style Guide", "Messaging", "Competitor Research"], img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700&q=80", accent: "#B9375D", metric: { val: "∞", label: "Brand Recall" } },
  { id: "08", title: "CRO", subtitle: "Conversion Rate Optimization", desc: "We turn your existing traffic into revenue by eliminating friction and optimizing every touchpoint.", tags: ["Landing Pages", "Heatmap Analysis", "A/B Testing", "UX Audit", "CTA Strategy", "E-commerce CRO"], img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80", accent: "#D25D5D", metric: { val: "+67%", label: "Conversion Lift" } },
  { id: "09", title: "Reputation Management", subtitle: "Digital Authority & Trust", desc: "Monitor, manage and magnify your brand's online presence — turning reviews and PR into lasting authority.", tags: ["Review Strategy", "Digital PR", "Crisis Response", "Thought Leadership", "Brand Monitoring", "LinkedIn Personal Brand"], img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80", accent: "#B9375D", metric: { val: "4.9★", label: "Avg. Review Score" } },
  { id: "10", title: "Video Editing", subtitle: "Motion & Visual Storytelling", desc: "Reels, ads, corporate films, and product demos — edited with cinematic precision to drive action.", tags: ["Reels & Shorts", "Brand Videos", "Motion Graphics", "Ad Creatives", "Color Grading", "Podcast Editing"], img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=700&q=80", accent: "#D25D5D", metric: { val: "10M+", label: "Views Generated" } },
];

/* ─────────────────────────────────────────────────────────
   MINI SERVICES GRID (for demo)
───────────────────────────────────────────────────────── */
function MiniServiceCard({ svc, onSelect }) {
  return (
    <div onClick={() => onSelect(svc)} style={{
      background: "#fff", borderRadius: 16, overflow: "hidden",
      border: "1px solid var(--border)", cursor: "pointer",
      transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s, border-color 0.3s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 48px rgba(185,55,93,0.12)"; e.currentTarget.style.borderColor = "rgba(185,55,93,0.2)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--border)"; }}
    >
      <div style={{ height: 160, overflow: "hidden", position: "relative" }}>
        <img src={svc.img} alt={svc.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.08)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(17,17,24,0.6) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", top: 10, left: 10, background: "#fff", borderRadius: 7, padding: "0.2rem 0.5rem", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.62rem", color: "var(--ink)" }}>{svc.id}</div>
        <div style={{ position: "absolute", bottom: 10, right: 10, background: "rgba(255,255,255,0.9)", borderRadius: 8, padding: "0.25rem 0.6rem", backdropFilter: "blur(8px)" }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.82rem", color: svc.accent, lineHeight: 1 }}>{svc.metric.val}</div>
          <div style={{ fontSize: "0.45rem", color: "#999", letterSpacing: "0.06em" }}>{svc.metric.label}</div>
        </div>
      </div>
      <div style={{ padding: "1.1rem" }}>
        <div style={{ fontSize: "0.55rem", letterSpacing: "0.12em", textTransform: "uppercase", color: svc.accent, fontFamily: "'Syne', sans-serif", fontWeight: 600, marginBottom: 3 }}>{svc.subtitle}</div>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "var(--ink)", marginBottom: "0.5rem" }}>{svc.title}</h3>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.62rem", fontWeight: 600, color: svc.accent }}>View Details →</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   ROOT EXPORT
───────────────────────────────────────────────────────── */
export default function App() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const id = "ns-page-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id; tag.textContent = PAGE_STYLES;
      document.head.appendChild(tag);
    }
  }, []);

  return (
    <div style={{ background: "var(--ivory)", minHeight: "100vh", fontFamily: "'Instrument Sans', sans-serif" }}>
      {/* Header */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem clamp(1.25rem, 4vw, 3rem) 2rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.75rem" }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "var(--crimson)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: "0.65rem", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>N7</span>
          </div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--crimson)" }}>NOIRSEVEN · Services</span>
        </div>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 4rem)", color: "var(--ink)", letterSpacing: "-0.025em", lineHeight: 0.95 }}>
          Everything Your<br /><span style={{ color: "var(--crimson)", fontStyle: "italic" }}>Growth Needs.</span>
        </h1>
        <p style={{ fontSize: "0.88rem", color: "var(--muted)", marginTop: "1rem", maxWidth: 500, lineHeight: 1.7 }}>
          Click any service to explore its full detail page — process, stats, deliverables, and more.
        </p>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(1.25rem, 4vw, 3rem) 5rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.1rem" }}>
        {SERVICES.map(svc => (
          <MiniServiceCard key={svc.id} svc={svc} onSelect={setSelected} />
        ))}
      </div>

      {/* Detail Page Overlay */}
      {selected && (
        <ServiceDetailPage service={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}