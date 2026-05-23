import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  sections,
  stats,
  demographics,
  tenantCategories,
  luxuryBrands,
  attractions,
  events,
  venues,
  sponsorshipTiers,
  leasingPaths,
} from "./data";

// ───────────────────────────────────────────────────────────
// NAV — Fixed left rail (desktop) + top bar (mobile)
// ───────────────────────────────────────────────────────────
function Nav() {
  const [active, setActive] = useState(sections[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5">
        <a href="#opening" className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-[#c9a96e] flex items-center justify-center">
            <div className="w-2 h-2 bg-[#c9a96e]" />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase">The Dubai Mall</div>
            <div className="text-[10px] tracking-[0.2em] text-ivory/50 uppercase hidden md:block">Commercial Partnerships</div>
          </div>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <div className="text-[10px] tracking-[0.3em] text-ivory/50 uppercase">Emaar · Dubai, UAE</div>
          <a href="#contact" className="btn-gold !py-3 !px-6 !text-[10px]">Request Brief</a>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 border border-ivory/20 flex items-center justify-center"
          aria-label="Menu"
        >
          <div className="space-y-1">
            <div className={`w-4 h-px bg-ivory transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
            <div className={`w-4 h-px bg-ivory transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <div className={`w-4 h-px bg-ivory transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </div>
        </button>
      </header>

      {/* Desktop left rail */}
      <nav className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-1">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center gap-4 py-2"
          >
            <div className={`h-px transition-all duration-500 ${active === s.id ? "w-8 bg-[#c9a96e]" : "w-4 bg-ivory/30 group-hover:w-6 group-hover:bg-ivory/60"}`} />
            <div className="flex items-baseline gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] text-[#c9a96e] tabular-nums">{s.kicker}</span>
              <span className="text-[11px] tracking-widest uppercase text-ivory">{s.label}</span>
            </div>
          </a>
        ))}
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-40 bg-ink pt-20 px-6"
          >
            <nav className="flex flex-col gap-6">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-baseline gap-4 py-2 border-b border-ivory/10 ${active === s.id ? "text-[#c9a96e]" : "text-ivory"}`}
                >
                  <span className="text-xs text-[#c9a96e] tabular-nums">{s.kicker}</span>
                  <span className="text-2xl font-display">{s.label}</span>
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ───────────────────────────────────────────────────────────
// HERO — Opening cinematic beat
// ───────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="opening" ref={ref} className="relative h-[100vh] w-full overflow-hidden grain">
      {/* Background image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-aerial.jpg"
          alt=""
          className="w-full h-full object-cover animate-kenburns"
        />
        <div className="absolute inset-0 vignette" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 h-full flex flex-col justify-between px-6 md:px-20 pt-32 pb-16"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="flex items-center gap-4"
        >
          <div className="h-px w-12 bg-[#c9a96e]" />
          <div className="text-[11px] tracking-[0.4em] text-[#c9a96e] uppercase">Commercial Partnership Deck · 2026</div>
        </motion.div>

        {/* Main headline */}
        <div className="max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.5 }}
            className="font-display text-[15vw] md:text-[10vw] leading-[0.85] tracking-[-0.03em]"
          >
            The World's <br />
            <span className="italic text-gold-gradient">Most Visited</span>
            <br /> Destination.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="mt-10 grid md:grid-cols-[auto_1fr] gap-8 items-end max-w-3xl"
          >
            <div className="h-px w-16 bg-[#c9a96e]" />
            <p className="text-ivory/80 text-base md:text-lg leading-relaxed font-light max-w-xl">
              One address. <span className="text-[#c9a96e]">105 million visitors</span>. A self-contained city of
              retail, culture, and live experience — engineered for brands who refuse to be ordinary.
            </p>
          </motion.div>
        </div>

        {/* Bottom stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 border-t border-ivory/10 pt-6"
        >
          {stats.map((s, i) => (
            <div key={i}>
              <div className="stat-num text-[#c9a96e] text-4xl md:text-6xl">{s.value}</div>
              <div className="mt-2 text-[10px] tracking-[0.25em] uppercase text-ivory/70">{s.label}</div>
              <div className="text-[10px] text-ivory/40 mt-1">{s.note}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-[10px] tracking-[0.3em] text-ivory/40 uppercase flex flex-col items-center gap-2">
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-[#c9a96e] to-transparent" />
        Scroll
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// Section wrapper with reveal
// ───────────────────────────────────────────────────────────
function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal-up ${visible ? "is-visible" : ""} ${className}`}>{children}</div>;
}

// ───────────────────────────────────────────────────────────
// WHY THIS PROPERTY
// ───────────────────────────────────────────────────────────
function Why() {
  return (
    <section id="why" className="relative py-32 md:py-40 px-6 md:px-20 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">02 / Scale</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] tracking-tight max-w-5xl">
            A property that operates like a <span className="italic text-gold-gradient">sovereign city</span>.
          </h2>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <p className="text-lg text-ivory/75 leading-relaxed font-light">
              The Dubai Mall is the anchor of Downtown Dubai — a 500-acre master-planned district that includes
              the Burj Khalifa, the Dubai Fountain, and the city's most concentrated luxury residential towers.
              Every minute, over 200 visitors enter the property. Every year, more people walk its floors than
              visit most countries.
            </p>
            <div className="mt-12 space-y-5">
              {[
                ["Location", "Downtown Dubai — the civic & cultural heart of the city"],
                ["Access", "Direct metro link, 12-minute drive from DXB airport"],
                ["Catchment", "3.6M affluent residents within 25-minute drive"],
                ["Tourism", "Gateway to 17M+ annual Dubai visitors"],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-6 border-b border-ivory/10 pb-4">
                  <div className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase w-24 pt-2">{k}</div>
                  <div className="text-ivory/85 text-sm">{v}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-7">
            <div className="grid grid-cols-2 gap-px bg-ivory/10 border border-ivory/10">
              {stats.map((s, i) => (
                <div key={i} className="bg-ink p-8 md:p-12">
                  <div className="stat-num text-[#c9a96e] text-5xl md:text-7xl">{s.value}</div>
                  <div className="mt-4 text-[10px] tracking-[0.3em] uppercase text-ivory/60">{s.label}</div>
                  <div className="mt-2 text-xs text-ivory/40">{s.note}</div>
                </div>
              ))}
            </div>

            {/* Demographics bars */}
            <div className="mt-12">
              <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/50 mb-6">Audience Composition</div>
              <div className="space-y-4">
                {demographics.map((d, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-sm text-ivory/85">{d.label}</span>
                      <span className="text-xs text-ivory/40">{d.accent}</span>
                    </div>
                    <div className="h-px bg-ivory/10 relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${d.value}%` }}
                        transition={{ duration: 1.6, delay: i * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
                        viewport={{ once: true }}
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#c9a96e] to-[#e5c98f]"
                      />
                    </div>
                    <div className="text-[10px] text-[#c9a96e] mt-1 tabular-nums">{d.value}%</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// RETAIL
// ───────────────────────────────────────────────────────────
function Retail() {
  return (
    <section id="retail" className="relative py-32 md:py-40 px-6 md:px-20 border-t border-ivory/10 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">03 / Retail</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] tracking-tight max-w-5xl">
            1,300+ brands. <br />
            <span className="italic text-gold-gradient">Every category. Every tier.</span>
          </h2>
          <p className="mt-8 text-lg text-ivory/70 max-w-2xl font-light">
            From global anchor houses to emerging regional labels, The Dubai Mall is the most complete retail
            ecosystem in the region — and one of the most commercially productive on Earth.
          </p>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-3 gap-px bg-ivory/10 border border-ivory/10">
          {tenantCategories.map((t, i) => (
            <Reveal key={i}>
              <div className="bg-[#080808] p-8 md:p-10 hover:bg-[#0d0d0d] transition-colors group cursor-default min-h-[240px] flex flex-col justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/40 mb-6">
                    {String(i + 1).padStart(2, "0")} / Category
                  </div>
                  <div className="stat-num text-[#c9a96e] text-4xl md:text-5xl mb-4">{t.count}</div>
                  <div className="text-lg text-ivory">{t.name}</div>
                </div>
                <div className="mt-8 text-xs text-ivory/40 tracking-wide">
                  <span className="text-[#c9a96e]/70">●</span> {t.anchor}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Leasing paths */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-4 mb-10">
              <span className="text-[10px] tracking-[0.3em] uppercase text-ivory/40">Leasing Paths</span>
              <div className="h-px flex-1 bg-ivory/10" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {leasingPaths.map((l, i) => (
                <a href="#contact" key={i} className="group p-8 border border-ivory/10 hover:border-[#c9a96e]/50 transition-colors block">
                  <div className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase mb-4">Path {String(i + 1).padStart(2, "0")}</div>
                  <div className="font-display text-2xl mb-2">{l.path}</div>
                  <div className="text-xs text-ivory/50 mb-6">{l.audience}</div>
                  <div className="h-px w-8 bg-[#c9a96e]/40 mb-4 group-hover:w-16 transition-all" />
                  <div className="text-[10px] tracking-wider text-ivory/40 uppercase mb-2">{l.focus}</div>
                  <div className="text-sm text-ivory/75 leading-relaxed">{l.pitch}</div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// LUXURY — Fashion Avenue
// ───────────────────────────────────────────────────────────
function Luxury() {
  const brands = [...luxuryBrands, ...luxuryBrands];
  return (
    <section id="luxury" className="relative py-32 md:py-40 border-t border-ivory/10 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-30">
        <img src="/images/luxury-wing.jpg" loading="lazy" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-20">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">04 / Luxury</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <div className="text-[10px] tracking-[0.5em] uppercase text-ivory/40 mb-4">Fashion Avenue</div>
          <h2 className="font-display text-6xl md:text-9xl leading-[0.9] tracking-tight max-w-6xl">
            The <span className="italic">region's</span><br />
            <span className="text-gold-gradient">most photographed</span><br />
            runway.
          </h2>
          <p className="mt-10 text-lg text-ivory/70 max-w-2xl font-light">
            A triple-height, white-marble wing devoted to the world's leading maisons.
            Home to 240+ luxury brands, flagship ateliers, and the region's largest concentration of
            haute joaillerie.
          </p>
        </Reveal>

        {/* Brand marquee */}
        <Reveal className="mt-24">
          <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/40 mb-8">Maison Index — Partial</div>
          <div className="overflow-hidden border-y border-ivory/10 py-8">
            <div className="flex gap-16 animate-marquee whitespace-nowrap">
              {brands.map((b, i) => (
                <span key={i} className="font-display text-3xl md:text-4xl text-ivory/70 hover:text-[#c9a96e] transition-colors">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            { k: "240+", v: "Luxury & Haute Couture Maisons" },
            { k: "60+", v: "Regional & Middle East Flagship Firsts" },
            { k: "Triple", v: "Height Atrium with Bespoke Lighting" },
          ].map((s, i) => (
            <div key={i} className="border-l border-[#c9a96e]/30 pl-6">
              <div className="stat-num text-[#c9a96e] text-5xl mb-3">{s.k}</div>
              <div className="text-sm text-ivory/70">{s.v}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// DINING & LIFESTYLE
// ───────────────────────────────────────────────────────────
function Dining() {
  return (
    <section id="dining" className="relative py-32 md:py-40 px-6 md:px-20 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5 md:sticky md:top-32 self-start">
          <Reveal>
            <div className="flex items-center gap-4 mb-12">
              <span className="text-xs tracking-[0.4em] text-[#c9a96e]">05 / Dining & Lifestyle</span>
              <div className="h-px w-20 bg-[#c9a96e]/40" />
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.9] tracking-tight">
              250+ F&amp;B <br />
              <span className="italic text-gold-gradient">concepts.</span>
            </h2>
            <p className="mt-8 text-lg text-ivory/70 font-light">
              Food is no longer an afterthought — it's the primary reason 38% of visitors return.
              From Michelin-starred tasting rooms to street-food hawker halls, dining here is a
              destination in itself.
            </p>
            <div className="mt-10 space-y-3">
              {[
                "Celebrity chef outposts (Nobu, Zuma, LPM, Coya, La Petite Maison)",
                "Regional firsts & Middle Eastern launches",
                "The Village — open-air terrace with Burj Khalifa views",
                "Late-night lounge & speakeasy circuit",
                "Food hall & hawker concepts — fast, curated, high-turn",
              ].map((x, i) => (
                <div key={i} className="flex gap-4 text-sm text-ivory/75">
                  <span className="text-[#c9a96e] mt-1">◆</span>
                  <span>{x}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 gap-4">
          {[
            { t: "Michelin-Tier", n: "18", sub: "Tasting menus" },
            { t: "Casual Dining", n: "120+", sub: "High-turn concepts" },
            { t: "Fast / Food Hall", n: "80+", sub: "Quick-serve & hawker" },
            { t: "Bars & Lounges", n: "30+", sub: "After 10pm circuit" },
          ].map((c, i) => (
            <Reveal key={i}>
              <div className="aspect-square border border-ivory/10 p-6 md:p-8 flex flex-col justify-between hover:border-[#c9a96e]/50 transition-colors">
                <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/40">{c.t}</div>
                <div>
                  <div className="stat-num text-[#c9a96e] text-5xl md:text-6xl">{c.n}</div>
                  <div className="text-xs text-ivory/60 mt-2">{c.sub}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// ATTRACTIONS
// ───────────────────────────────────────────────────────────
function Attractions() {
  return (
    <section id="attractions" className="relative py-32 md:py-40 px-6 md:px-20 border-t border-ivory/10 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">06 / Attractions</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] tracking-tight max-w-5xl">
            The <span className="italic text-gold-gradient">difference-maker</span><br />
            between a mall and a destination.
          </h2>
          <p className="mt-8 text-lg text-ivory/70 max-w-2xl font-light">
            Six world-class attractions — and counting — keep visitors for an average of 4.5 hours
            and convert them into multi-category spenders across retail, F&amp;B, and hospitality.
          </p>
        </Reveal>

        {/* Featured aquarium */}
        <Reveal className="mt-20">
          <div className="relative aspect-[16/8] md:aspect-[16/7] overflow-hidden">
            <img src="/images/aquarium.jpg" loading="lazy" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-3xl">
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e] mb-4">Signature Attraction</div>
              <h3 className="font-display text-4xl md:text-6xl leading-tight mb-4">Dubai Aquarium &amp; Underwater Zoo</h3>
              <p className="text-ivory/75 font-light">
                A 10-million-litre suspended cathedral at the mall's vertical heart.
                32,880 living panels. 300+ species. The single most photographed interior in the Middle East.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-4 grid md:grid-cols-3 gap-px bg-ivory/10 border border-ivory/10">
          {attractions.slice(1).map((a, i) => (
            <Reveal key={i}>
              <div className="bg-[#080808] p-8 md:p-10 min-h-[260px] flex flex-col justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase mb-6">
                    {String(i + 2).padStart(2, "0")} / Attraction
                  </div>
                  <h3 className="font-display text-2xl mb-3 leading-tight">{a.name}</h3>
                  <div className="text-xs text-ivory/50 mb-4">{a.stat}</div>
                </div>
                <p className="text-sm text-ivory/70 leading-relaxed">{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// EVENTS & PLATFORM
// ───────────────────────────────────────────────────────────
function Events() {
  return (
    <section id="events" className="relative py-32 md:py-40 border-t border-ivory/10 overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <img src="/images/event-stage.jpg" loading="lazy" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-20">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">07 / Events & Platform</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] tracking-tight max-w-5xl">
            Not a building.<br />
            A <span className="italic text-gold-gradient">global platform</span>.
          </h2>
          <p className="mt-8 text-lg text-ivory/70 max-w-2xl font-light">
            Over 1,500 activations annually. From global superstar concerts to intimate brand
            premieres, The Dubai Mall is the most programmable retail surface in the region —
            a content engine, a media platform, a stage.
          </p>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-2 gap-px bg-ivory/10 border border-ivory/10">
          {events.map((e, i) => (
            <Reveal key={i}>
              <div className="bg-ink/80 backdrop-blur p-10 md:p-14 min-h-[280px] flex flex-col justify-between hover:bg-ink/60 transition-colors">
                <div>
                  <div className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase mb-6">
                    {String(i + 1).padStart(2, "0")} / Programming
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl mb-3">{e.name}</h3>
                  <div className="text-xs text-ivory/50 tracking-wider uppercase mb-6">{e.stat}</div>
                </div>
                <p className="text-sm md:text-base text-ivory/75 leading-relaxed">{e.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Sponsorship tiers */}
        <Reveal className="mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-[10px] tracking-[0.3em] uppercase text-ivory/40">Sponsorship Tiers</span>
            <div className="h-px flex-1 bg-ivory/10" />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {sponsorshipTiers.map((t, i) => (
              <div key={i} className={`p-8 md:p-10 border ${i === 0 ? "border-[#c9a96e]" : "border-ivory/10"} relative`}>
                {i === 0 && (
                  <div className="absolute -top-3 left-8 px-3 py-1 bg-[#c9a96e] text-ink text-[9px] tracking-[0.3em] uppercase">Recommended</div>
                )}
                <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/50 mb-4">Tier {String(i + 1).padStart(2, "0")}</div>
                <div className="font-display text-3xl mb-2">{t.tier}</div>
                <div className="text-sm text-[#c9a96e] mb-6">{t.price}</div>
                <div className="h-px bg-ivory/10 mb-6" />
                <ul className="space-y-3">
                  {t.perks.map((p, j) => (
                    <li key={j} className="flex gap-3 text-sm text-ivory/75">
                      <span className="text-[#c9a96e] mt-1">◆</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// VENUES
// ───────────────────────────────────────────────────────────
function Venues() {
  return (
    <section id="venues" className="relative py-32 md:py-40 px-6 md:px-20 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">08 / Venues</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] tracking-tight max-w-5xl">
            Purpose-built <span className="italic text-gold-gradient">stages</span>.
          </h2>
          <p className="mt-8 text-lg text-ivory/70 max-w-2xl font-light">
            Dedicated venues across performing arts, exposition, runway, and concert formats.
            Turn-key production. In-house technical team. Same-day permitting.
          </p>
        </Reveal>

        <div className="mt-20 space-y-px bg-ivory/10 border border-ivory/10">
          {venues.map((v, i) => (
            <Reveal key={i}>
              <div className="bg-ink grid md:grid-cols-12 gap-6 p-8 md:p-10 hover:bg-[#0d0d0d] transition-colors group">
                <div className="md:col-span-1 text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase pt-2">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl md:text-3xl mb-2 group-hover:text-[#c9a96e] transition-colors">{v.name}</h3>
                  <div className="text-xs text-ivory/50 tracking-wider uppercase">{v.type}</div>
                </div>
                <div className="md:col-span-3">
                  <div className="text-[10px] tracking-[0.3em] text-ivory/40 uppercase mb-2">Capacity</div>
                  <div className="stat-num text-[#c9a96e] text-2xl">{v.capacity}</div>
                </div>
                <div className="md:col-span-4 text-sm text-ivory/70 leading-relaxed">
                  {v.desc}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// CONTACT / CTA
// ───────────────────────────────────────────────────────────
function Contact() {
  const [intent, setIntent] = useState<"lease" | "sponsor" | "event">("lease");
  return (
    <section id="contact" className="relative py-32 md:py-40 px-6 md:px-20 border-t border-ivory/10 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs tracking-[0.4em] text-[#c9a96e]">09 / Partner</span>
            <div className="h-px w-20 bg-[#c9a96e]/40" />
          </div>
          <h2 className="font-display text-6xl md:text-9xl leading-[0.9] tracking-tight">
            Let's <span className="italic text-gold-gradient">build something</span><br />
            unforgettable.
          </h2>
          <p className="mt-8 text-lg text-ivory/70 max-w-2xl font-light">
            Tell us what you're building. We'll match you with the right space, the right audience,
            and the right moment.
          </p>
        </Reveal>

        <Reveal className="mt-16">
          <div className="grid md:grid-cols-[1fr_1.3fr] gap-12">
            {/* Intent selector */}
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/40 mb-6">I'm interested in</div>
              <div className="space-y-2">
                {[
                  { k: "lease", label: "Leasing — retail, F&B, flagship, pop-up" },
                  { k: "sponsor", label: "Sponsorship & brand partnership" },
                  { k: "event", label: "Event or venue booking" },
                ].map((o) => (
                  <button
                    key={o.k}
                    onClick={() => setIntent(o.k as typeof intent)}
                    className={`w-full text-left p-5 border transition-all flex items-center justify-between ${
                      intent === o.k ? "border-[#c9a96e] bg-[#c9a96e]/5" : "border-ivory/10 hover:border-ivory/30"
                    }`}
                  >
                    <span className="text-sm md:text-base">{o.label}</span>
                    <span className={`text-[#c9a96e] transition-opacity ${intent === o.k ? "opacity-100" : "opacity-0"}`}>◆</span>
                  </button>
                ))}
              </div>

              <div className="mt-10 space-y-4 text-sm text-ivory/60">
                <div className="flex gap-4">
                  <span className="text-[#c9a96e] text-xs mt-1">◆</span>
                  <div>
                    <div className="text-ivory/90">Commercial Partnerships</div>
                    <div>partnerships@thedubaimall.ae</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c9a96e] text-xs mt-1">◆</span>
                  <div>
                    <div className="text-ivory/90">Events & Programming</div>
                    <div>events@thedubaimall.ae</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-[#c9a96e] text-xs mt-1">◆</span>
                  <div>
                    <div className="text-ivory/90">Emaar HQ</div>
                    <div>Downtown Dubai · Sheikh Mohammed Bin Rashid Blvd</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={(e) => { e.preventDefault(); alert(`Thank you. Your ${intent} inquiry has been routed to our team. A partner will reach out within 24 hours.`); }}
              className="space-y-5 p-8 md:p-12 border border-ivory/10 bg-ink"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Full Name" name="name" required />
                <Field label="Company / Brand" name="company" required />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" />
              </div>
              <Field label="Project / Brief" name="brief" textarea required />
              <div className="pt-4 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                <div className="text-xs text-ivory/40">Confidential. Response within 24h.</div>
                <button type="submit" className="btn-gold">
                  Submit Inquiry
                  <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </Reveal>

        {/* Footer */}
        <div className="mt-32 pt-10 border-t border-ivory/10 flex flex-col md:flex-row justify-between gap-6 text-[10px] tracking-[0.3em] uppercase text-ivory/40">
          <div>The Dubai Mall · Emaar Properties PJSC · © 2026</div>
          <div>Interactive Commercial Deck · v1.0</div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", textarea, required }: { label: string; name: string; type?: string; textarea?: boolean; required?: boolean }) {
  return (
    <label className="block">
      <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/50 mb-2">{label}{required && " *"}</div>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          rows={4}
          className="w-full bg-transparent border-b border-ivory/20 focus:border-[#c9a96e] outline-none py-3 text-ivory transition-colors resize-none"
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          className="w-full bg-transparent border-b border-ivory/20 focus:border-[#c9a96e] outline-none py-3 text-ivory transition-colors"
        />
      )}
    </label>
  );
}

// ───────────────────────────────────────────────────────────
// APP SHELL
// ───────────────────────────────────────────────────────────
export default function App() {
  // Preloader / first impression
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative bg-ink text-ivory">
      {/* Preloader */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-0 z-[100] bg-ink flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-10 h-10 border border-[#c9a96e] mx-auto mb-6 flex items-center justify-center">
                <div className="w-2 h-2 bg-[#c9a96e] animate-pulse" />
              </div>
              <div className="text-[10px] tracking-[0.4em] text-ivory/40 uppercase">The Dubai Mall</div>
              <div className="text-[9px] tracking-[0.3em] text-[#c9a96e] uppercase mt-2">Loading Experience</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Nav />
      <main>
        <Hero />
        <Why />
        <Retail />
        <Luxury />
        <Dining />
        <Attractions />
        <Events />
        <Venues />
        <Contact />
      </main>
    </div>
  );
}
