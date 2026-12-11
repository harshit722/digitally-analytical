"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Menu, X } from "lucide-react";
import CounterNumber from "../components/CounterNumber";
import { mediaAssets } from "../src/config/mediaAssets";

gsap.registerPlugin(ScrollTrigger);

const services = [
  ["01", "Paid media", "Be visible to the customers who matter, with campaigns shaped by data and human insight.", "Meta · Google · LinkedIn"],
  ["02", "Branding", "Build a distinctive identity and a clear reason for people to choose you.", "Positioning · Voice · Identity"],
  ["03", "Design", "Turn strategy into digital experiences, campaigns and content people want to engage with.", "Web · Campaigns · Content"],
  ["04", "Strategy", "Find the clearest path from business ambition to measurable market movement.", "Research · Planning · Growth"],
  ["05", "Media & PR", "Earn attention across the channels where your audience already spends time.", "Media · PR · Partnerships"],
  ["06", "AI intelligence", "Combine human emotion with AI intelligence to move faster without losing the point of view.", "AI · Automation · Analytics"],
] as const;

const cases = [
  {
    client: "BuildStreet",
    type: "Social media · B2B",
    title: "Social media that made expertise impossible to ignore.",
    description: "A LinkedIn content strategy aligned to BuildStreet’s goals, vision and tone, creating stronger reach, meaningful engagement and a more credible digital presence.",
    image: mediaAssets.cases.buildStreet,
    first: { value: 361, suffix: "%", label: "Increase in unique visitors" },
    second: { value: 1200, suffix: "%", label: "Increase in followers" },
  },
  {
    client: "Karvaan Travels",
    type: "Lead generation · Travel",
    title: "Turning travel intent into conversations.",
    description: "Audience targeting and campaign optimisation aligned to Karvaan’s destinations and offers, driving measurable demand and sustained customer conversations.",
    image: mediaAssets.cases.karvaan,
    first: { value: 1100, suffix: "%", label: "ROAS since 2021" },
    second: { value: 23690, suffix: "", label: "Communications started" },
  },
  {
    client: "On The Moon",
    type: "E-commerce · Consumer",
    title: "A launch with lift from month one.",
    description: "A focused phone-covers launch combining audience insight, paid social and a clear product story to build early sales momentum.",
    image: mediaAssets.cases.onTheMoon,
    first: { value: 100, suffix: "%", label: "ROAS in first month" },
    second: { value: 220, suffix: "%", label: "ROAS in second month" },
  },
] as const;

const logos = ["SRM", "BuildStreet", "Karvaan", "On The Moon", "Comfonomics", "Amity", "LPU", "Sathyabama"];

const partnerCategories = [
  { name: "Education", partners: [
    { name: "GlobeGrad", href: null },
    { name: "CollegeChalo", href: "https://www.collegechalo.com/" },
    { name: "University Enquiry", href: "https://universityenquiry.com/" },
    { name: "IMS DIA Design & Innovation Academy", href: "https://www.imsdia.in/" },
  ]},
  { name: "Media Agencies", partners: [
    { name: "Hashtag Orange", href: "https://www.hashtagorange.in/" },
    { name: "The Perfectionist", href: "https://www.theperfectionist.in/" },
    { name: "Visivo", href: "https://www.visivo.in/" },
  ]},
  { name: "Fashion & Clothing", partners: [
    { name: "Struct", href: "https://structshop.com/" },
    { name: "Msafiri", href: null },
  ]},
  { name: "Real Estate / B2B", partners: [
    { name: "Comfonomics", href: "https://www.comfonomics.com/" },
    { name: "BuildStreet", href: null },
    { name: "Sheetal Infrastructure", href: "https://sheetalinfra.com/" },
  ]},
  { name: "F&B", partners: [
    { name: "Imperfecto", href: null },
    { name: "Mysore Cafe", href: null },
    { name: "A Diabetic Chef", href: null },
  ]},
  { name: "Manufacturing", partners: [
    { name: "RNS", href: "https://www.rnssafety.com/" },
    { name: "G-Lender", href: "https://www.hydraulicsbharat.com/" },
    { name: "Essar International", href: "https://essarinternational.com/" },
  ]},
  { name: "Software", partners: [
    { name: "AIgent Data", href: "https://www.aigentdata.com/" },
  ]},
  { name: "App & Ecommerce", partners: [
    { name: "On The Moon", href: null },
    { name: "The Anupama Closet", href: "http://theanupamacloset.com/" },
    { name: "Freshhaat", href: null },
  ]},
  { name: "Travel / Hospitality", partners: [
    { name: "Karvaan Experiences", href: "https://www.karvaannexperiences.com/" },
    { name: "Appurv Gupta", href: null },
  ]},
  { name: "Health & Wellness", partners: [
    { name: "Aum Netraaya", href: null },
    { name: "Ulia Wellness", href: "https://uliawellness.com" },
    { name: "Dharmadhikari Ayurveda", href: "https://www.dharmadhikariayurved.com/" },
    { name: "Leela Hospital", href: null },
  ]},
] as const;
const navLinks = [
  ["01", "Home", "#top"],
  ["02", "About", "/about"],
  ["03", "Services", "/services"],
  ["04", "Portfolio", "/portfolio"],
  ["05", "Blogs", "/blogs"],
] as const;

const manifesto = "We are here to revolutionize the world of marketing.".split(" ");

const comparison = [
  ["Emotion", "Creative without a commercial point of view.", "Human emotion gives the work a reason to be remembered."],
  ["Intelligence", "Data treated as a rear-view measurement.", "AI intelligence and insight make better decisions possible."],
  ["Customisation", "Off-the-shelf playbooks for every business.", "A tactical approach shaped around your market position."],
  ["Integrity", "Activity and output are the end of the conversation.", "Transparency, honesty and fairness guide every interaction."],
  ["Impact", "Ideas that attract attention but stop there.", "Creative, technology and strategy focused on business goals."],
] as const;

const principles = [
  ["01", "Vision", "We transform the digital marketing landscape with integrity, trust and ethics."],
  ["02", "Emotion", "We build narratives that make brands human, relevant and memorable."],
  ["03", "Intelligence", "We use data, technology and AI to make informed decisions."],
  ["04", "Impact", "We measure ourselves by the sustainable growth we create."],
] as const;

const industries = [
  ["Education", "Build reach, trust and qualified demand around the decision that matters."],
  ["Real estate", "Make complex offers clear, visible and easier to act on."],
  ["E-commerce", "Connect creative, media and conversion into a growth loop."],
  ["Travel & consumer", "Turn attention into conversations, bookings and repeat demand."],
  ["B2B & technology", "Translate expertise into a brand people understand and remember."],
] as const;

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const serviceVisualRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const caseStageRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);
  const [selectedCase, setSelectedCase] = useState(0);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activePartnerCategory, setActivePartnerCategory] = useState(0);
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);

  // All page-wide motion and ScrollTriggers live in one scoped GSAP context.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanupFns: Array<() => void> = [];
    let mediaMatch: ReturnType<typeof gsap.matchMedia> | null = null;
    let alive = true;
    const context = gsap.context(() => {
      const hero = root.querySelector<HTMLElement>(".hero-stage");
      const header = root.querySelector<HTMLElement>(".header");
      const scrollProgress = root.querySelector<HTMLElement>(".scroll-progress");
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
      const heroImage = root.querySelector<HTMLElement>("[data-hero-image]");
      const floatingMenu = root.querySelector<HTMLElement>(".floating-menu");
      const magnetic = root.querySelector<HTMLElement>("[data-magnetic]");
      const manifestoBlock = root.querySelector<HTMLElement>(".manifesto-copy");
      const manifestoWords = gsap.utils.toArray<HTMLElement>("[data-manifesto-word]");
      const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]");
      const comparisonRows = gsap.utils.toArray<HTMLElement>("[data-comparison-row]");
      const dividers = gsap.utils.toArray<HTMLElement>("[data-comparison-divider]");
      const marquee = root.querySelector<HTMLElement>(".logo-marquee-track");
      const approachImage = root.querySelector<HTMLElement>("[data-approach-image]");

      const updateChrome = () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        if (scrollProgress) gsap.set(scrollProgress, { scaleX: progress });
        header?.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      updateChrome();
      window.addEventListener("scroll", updateChrome, { passive: true });
      cleanupFns.push(() => window.removeEventListener("scroll", updateChrome));

      gsap.from(heroLines, {
        yPercent: 100,
        autoAlpha: 0,
        duration: 1.05,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.16,
      });

      gsap.from(".hero-kicker, .hero-description, .hero-cta", {
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.45,
      });

      const heroFrame = root.querySelector<HTMLElement>(".hero-visual-frame");
      const heroDot = root.querySelector<HTMLElement>("[data-hero-dot]");
      const logoI = root.querySelector<HTMLElement>(".wordmark-first-i");
      if (hero && heroFrame) {
        const syncHeroExit = () => {
          const progress = Math.min(1, Math.max(0, window.scrollY / 560));
          const dotStart = 0.55;
          const dotProgress = Math.min(1, Math.max(0, (progress - dotStart) / (1 - dotStart)));
          const frameScale = 1 - progress * 0.96;
          gsap.set(heroFrame, {
            autoAlpha: 1 - Math.max(0, progress - 0.92) * 12.5,
            scale: frameScale,
            borderRadius: progress > 0.72 ? "50%" : "0%",
            transformOrigin: "50% 50%",
          });
          gsap.set(heroLines, {
            autoAlpha: 1 - progress,
            yPercent: progress * -24,
          });
          if (heroDot) {
            const logoRect = logoI?.getBoundingClientRect();
            const startX = window.innerWidth * 0.68;
            const startY = window.innerHeight * 0.58;
            const targetX = logoRect ? logoRect.left + logoRect.width / 2 : 160;
            const targetY = logoRect ? logoRect.top + logoRect.height * 0.18 : 34;
            gsap.set(heroDot, {
              position: "fixed",
              left: 0,
              top: 0,
              x: startX + (targetX - startX) * dotProgress,
              y: startY + (targetY - startY) * dotProgress,
              scale: 0.5 + dotProgress * 0.5,
              autoAlpha: dotProgress,
            });
          }
        };
        syncHeroExit();
        window.addEventListener("scroll", syncHeroExit, { passive: true });
        window.addEventListener("resize", syncHeroExit);
        cleanupFns.push(() => {
          window.removeEventListener("scroll", syncHeroExit);
          window.removeEventListener("resize", syncHeroExit);
        });
      }

      if (magnetic) {
        const xTo = gsap.quickTo(magnetic, "x", { duration: 0.38, ease: "power3.out" });
        const yTo = gsap.quickTo(magnetic, "y", { duration: 0.38, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          const bounds = magnetic.getBoundingClientRect();
          const x = (event.clientX - bounds.left - bounds.width / 2) * 0.14;
          const y = (event.clientY - bounds.top - bounds.height / 2) * 0.18;
          xTo(x);
          yTo(y);
        };
        const reset = () => { xTo(0); yTo(0); };
        magnetic.addEventListener("pointermove", move);
        magnetic.addEventListener("pointerleave", reset);
        cleanupFns.push(() => {
          magnetic.removeEventListener("pointermove", move);
          magnetic.removeEventListener("pointerleave", reset);
        });
      }

      if (manifestoBlock && manifestoWords.length) {
        const syncManifesto = () => {
          const rect = manifestoBlock.getBoundingClientRect();
          const travel = Math.max(1, rect.height + window.innerHeight * 0.3);
          const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.86 - rect.top) / travel));
          const dark = { r: 82, g: 82, b: 76 };
          const light = { r: 243, g: 239, b: 231 };
          manifestoWords.forEach((word, index) => {
            const start = index / manifestoWords.length * 0.82;
            const wordProgress = Math.min(1, Math.max(0, (progress - start) / 0.22));
            const color = {
              r: Math.round(dark.r + (light.r - dark.r) * wordProgress),
              g: Math.round(dark.g + (light.g - dark.g) * wordProgress),
              b: Math.round(dark.b + (light.b - dark.b) * wordProgress),
            };
            gsap.set(word, {
              opacity: 0.12 + wordProgress * 0.88,
              color: "rgb(" + color.r + ", " + color.g + ", " + color.b + ")",
              y: 18 * (1 - wordProgress),
              clipPath: "inset(0 " + ((1 - wordProgress) * 100) + "% 0 0)",
            });
          });
        };
        syncManifesto();
        window.addEventListener("scroll", syncManifesto, { passive: true });
        cleanupFns.push(() => window.removeEventListener("scroll", syncManifesto));
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal-lines]").forEach((block) => {
        const lines = block.querySelectorAll<HTMLElement>(".reveal-line-inner");
        gsap.from(lines, {
          yPercent: 110,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: block, start: "top 82%", once: true },
        });
      });

      rows.forEach((row, index) => {
        gsap.from(row, {
          y: 34,
          autoAlpha: 0,
          duration: 0.75,
          delay: index * 0.04,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
        });
        ScrollTrigger.create({
          trigger: row,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveService(index),
          onEnterBack: () => setActiveService(index),
        });
      });

      dividers.forEach((divider) => {
        gsap.fromTo(
          divider,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: divider, start: "top 88%", once: true },
          },
        );
      });

      if (marquee) {
        const ticker = gsap.to(marquee, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
        const pause = () => ticker.pause();
        const play = () => ticker.play();
        marquee.addEventListener("pointerenter", pause);
        marquee.addEventListener("pointerleave", play);
        cleanupFns.push(() => {
          marquee.removeEventListener("pointerenter", pause);
          marquee.removeEventListener("pointerleave", play);
        });
      }

      if (approachImage) {
        gsap.fromTo(
          approachImage,
          { scale: 1.1 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: approachImage,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      }

      // Desktop: pin the principles stage and translate its card track.
      const mm = gsap.matchMedia();
      mediaMatch = mm;
      mm.add("(min-width: 1024px)", () => {
        const stage = root.querySelector<HTMLElement>(".principles-stage");
        const viewport = root.querySelector<HTMLElement>(".principles-viewport");
        const track = root.querySelector<HTMLElement>(".principles-track");
        const progress = root.querySelector<HTMLElement>(".principles-progress-fill");
        const cards = gsap.utils.toArray<HTMLElement>(".principle-card");
        if (!stage || !viewport || !track || !progress) return;

        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const endDistance = () => "+=" + Math.max(distance(), window.innerHeight * 0.7);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top+=136",
            end: endDistance,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 42, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stage,
              start: "top top+=136",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          },
        );
        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top top+=136",
              end: endDistance,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      mm.add("(max-width: 1023px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".principle-card");
        cards.forEach((card) => {
          gsap.from(card, {
            y: 35,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          });
        });
      });

      // Recalculate trigger geometry as editorial images and fonts finish loading.
      const images = Array.from(root.querySelectorAll("img"));
      const refresh = () => { if (alive) ScrollTrigger.refresh(); };
      images.forEach((image) => image.addEventListener("load", refresh));
      const fontsReady = document.fonts?.ready;
      fontsReady?.then(refresh);
      requestAnimationFrame(refresh);
      window.addEventListener("load", refresh, { once: true });

      cleanupFns.push(() => {
        images.forEach((image) => image.removeEventListener("load", refresh));
        window.removeEventListener("load", refresh);
      });
    }, root);

    return () => {
      alive = false;
      cleanupFns.forEach((cleanup) => cleanup());
      mediaMatch?.revert();
      context.revert();
    };
  }, []);

  // Crossfade the pinned service image when a row becomes active.
  useEffect(() => {
    const container = serviceVisualRef.current;
    if (!container) return;
    const activeImage = container.querySelector<HTMLElement>(`[data-service-image="${activeService}"]`);
    const allImages = gsap.utils.toArray<HTMLElement>("[data-service-image]", container);
    const context = gsap.context(() => {
      gsap.to(allImages, { autoAlpha: 0, scale: 1.08, duration: 0.55, ease: "power2.out" });
      if (activeImage) {
        gsap.fromTo(activeImage, { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "power3.out" });
      }
    }, container);
    return () => context.revert();
  }, [activeService]);

  // Projects advance as the user scrolls, rather than through clickable tabs.
  useEffect(() => {
    const stage = caseStageRef.current;
    if (!stage) return;
    const track = stage.querySelector<HTMLElement>(".case-scroll-track");
    if (!track) return;
    const updateActive = (self: ScrollTrigger) => {
      const index = Math.min(cases.length - 1, Math.max(0, Math.round(self.progress * (cases.length - 1))));
      setSelectedCase(index);
    };
    const context = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top+=136",
          end: () => "+=" + Math.max(distance(), window.innerHeight * 1.35),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: updateActive,
        },
      });
    }, stage);
    return () => context.revert();
  }, []);

  // Editorial drawer: full-screen slide with staggered navigation links.
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    const context = gsap.context(() => {
      const links = drawer.querySelectorAll(".drawer-link");
      if (drawerOpen) {
        gsap.fromTo(drawer, { yPercent: -100 }, { yPercent: 0, duration: 0.78, ease: "power4.out" });
        gsap.from(links, { y: 30, autoAlpha: 0, duration: 0.58, stagger: 0.06, delay: 0.2, ease: "power3.out" });
        gsap.from(".drawer-footer", { y: 14, autoAlpha: 0, duration: 0.5, delay: 0.48 });
      } else {
        gsap.to(drawer, { yPercent: -100, duration: 0.62, ease: "power3.inOut", onComplete: () => setDrawerVisible(false) });
      }
    }, drawer);
    return () => context.revert();
  }, [drawerOpen]);

  const openDrawer = () => {
    setDrawerVisible(true);
    setDrawerOpen(true);
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <main ref={rootRef}>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="header">
        <a className="wordmark" href="#top" aria-label="Digitally Analytical home">
          digit<span className="wordmark-first-i">i</span>tally<br/><i>analytical.</i>
        </a>
        <span className="header-note"><b/> Independent creative & growth studio · Kanpur</span>
      </header>

      {drawerVisible && (
        <div className="menu-overlay" ref={drawerRef}>
          <div className="menu-top">
            <a className="wordmark inverse" href="#top" onClick={closeDrawer}>digit<span className="wordmark-first-i">i</span>tally<br/><i>analytical.</i></a>
            <button className="drawer-close" onClick={closeDrawer} aria-label="Close navigation"><X size={21}/> Close</button>
          </div>
          <nav className="menu-nav-scroll" aria-label="Main navigation">
            {navLinks.map(([number, title, href]) => (
              <a className="drawer-link" key={number} href={href} onClick={closeDrawer}>
                <small>{number}</small><span>{title}</span><ArrowUpRight/>
              </a>
            ))}
          </nav>
          <div className="drawer-footer">
            <span>Make attention perform.</span>
            <a href="mailto:contact@digitallyanalytical.in">contact@digitallyanalytical.in</a>
          </div>
        </div>
      )}

      <button className="floating-menu" onClick={drawerVisible ? closeDrawer : openDrawer} aria-expanded={drawerOpen} aria-label={drawerOpen ? "Close menu" : "Open menu"}>
        <span>{drawerOpen ? "Close" : "Menu"}</span>{drawerOpen ? <X size={18}/> : <Menu size={18}/>}
      </button>
      <span className="hero-dot" data-hero-dot aria-hidden="true"/>

      <section className="hero-stage" id="top" aria-label="Digitally Analytical introduction">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><b/> Kanpur / India · Heritage × Industry × Now</p>
          <h1 className="hero-title">
            <span className="hero-line"><span data-hero-line>WE</span></span>
            <span className="hero-line"><span data-hero-line><em>INSPIRE</em></span></span>
            <span className="hero-line"><span data-hero-line>ENGAGE</span></span>
            <span className="hero-line"><span data-hero-line><em>IMPACT</em></span></span>
          </h1>
          <p className="hero-description">Powered with human emotion and AI intelligence, we help brands engage globally through advertising, media, PR and creative strategy.</p>
          <a href="#contact" className="hero-cta" data-magnetic>
            <span>Book a discovery call</span><ArrowUpRight size={18}/>
          </a>
          <div className="hero-footnote"><span>Independent by nature. Analytical by design.</span><span>Kanpur · India · Everywhere</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-frame">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={mediaAssets.hero}
              aria-label="Digitally Analytical hero film"
              data-hero-image
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            <div className="hero-image-shade"/>
            <div className="hero-visual-coordinate">DA / 01<br/>STRATEGY × CREATIVE × SIGNAL</div>
            <div className="hero-status-pill"><b/> Accepting Q1/Q2 Growth Partners</div>
            <div className="hero-visual-index"><span>01 / 05</span><span>Scroll to explore ↓</span></div>
          </div>
        </div>
      </section>

      <section className="thesis-transition" aria-label="Our vision">
        <div className="thesis-label">01 — Vision</div>
        <div className="manifesto-wrap">
          <span className="manifesto-overline">Our vision</span>
          <p className="manifesto-copy">
            {manifesto.map((word, index) => (
              <span data-manifesto-word key={index}>{word}{index < manifesto.length - 1 ? " " : ""}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="section intro" id="about">
        <div className="section-label"><span>02 — Vision in practice</span><span>Branding / Design / Strategy</span></div>
        <div className="intro-lower">
          <strong>We’re here to revolutionize marketing.</strong>
          <p>Our vision is to transform the digital marketing landscape by upholding integrity, trust and ethics in every strategy and interaction. We build enduring partnerships through innovative solutions, exceptional results and transparent communication.</p>
          <a className="round-link" href="#services" aria-label="Explore services">↘</a>
        </div>
        <div className="metrics">
          <div className="metric">
            <strong><CounterNumber value={50} suffix="+"/></strong>
            <b>Clients</b><small>Across sectors and growth stages.</small>
          </div>
          <div className="metric">
            <strong><CounterNumber value={350} suffix="+"/></strong>
            <b>Cups of coffee</b><small>Always one more before the next idea.</small>
          </div>
          <div className="metric">
            <strong><CounterNumber value={2.5} suffix="+ yrs" decimals={1}/></strong>
            <b>Client retention</b><small>Historical site-reported figure.</small>
          </div>
          <div className="metric">
            <strong><CounterNumber value={200} suffix="+"/></strong>
            <b>Projects completed</b><small>Creative, digital and performance.</small>
          </div>
        </div>
        <div className="partners-band">
          <div className="partners-heading">
            <span className="micro">Our valued associates</span>
            <h3>Partners across<br/><em>different worlds.</em></h3>
          </div>
          <div className="partners-interactive">
            <nav className="partner-categories" aria-label="Partner categories">
              {partnerCategories.map((category, index) => (
                <button
                  type="button"
                  key={category.name}
                  className={activePartnerCategory === index ? "partner-category is-active" : "partner-category"}
                  onClick={() => { setActivePartnerCategory(index); setHoveredPartner(null); }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>{category.name}
                </button>
              ))}
            </nav>
            <div className="partner-grid" aria-live="polite">
              {partnerCategories[activePartnerCategory].partners.map((partner) => (
                <div className="partner-card-wrap" key={partner.name}>
                  {partner.href ? (
                    <a
                      className="partner-card"
                      href={partner.href}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => setHoveredPartner(partner.href)}
                      onMouseLeave={() => setHoveredPartner(null)}
                      onFocus={() => setHoveredPartner(partner.href)}
                    >
                      <span className="partner-card-mark">DA / PARTNER</span>
                      <strong>{partner.name}</strong>
                      <span className="partner-card-arrow">↗</span>
                    </a>
                  ) : (
                    <article className="partner-card">
                      <span className="partner-card-mark">DA / PARTNER</span>
                      <strong>{partner.name}</strong>
                      <span className="partner-card-arrow">—</span>
                    </article>
                  )}
                  {partner.href && hoveredPartner === partner.href && (
                    <div className="partner-preview" aria-hidden="true">
                      <iframe src={partner.href} title={partner.name} loading="lazy" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section services services-section" id="services">
        <div className="section-label"><span>02 — Our services</span><span>Branding / Design / Strategy</span></div>
        <div className="services-split">
          <aside className="service-visual-column">
            <div className="service-visual-sticky" ref={serviceVisualRef}>
              <div className="service-visual-frame">
                {services.map((item, index) => (
                  <img
                    key={item[0]}
                    src={mediaAssets.services[index]}
                    alt={`${item[1]} visual`}
                    data-service-image={index}
                    className="service-visual-image"
                    style={{ opacity: index === 0 ? 1 : 0 }}
                  />
                ))}
                <div className="service-visual-shade"/>
                <div className="service-visual-top"><span>DA / CAPABILITIES</span><span>{services[activeService][0]} / 06</span></div>
                <div className="service-visual-bottom">
                  <span className="service-visual-badge">{services[activeService][1]}</span>
                  <strong>Strategy.<br/>Creative.<br/><em>Performance.</em></strong>
                  <span className="service-kpi"><b>10L+</b> Leads generated · agency-reported ↗</span>
                </div>
              </div>
            </div>
          </aside>
          <div className="service-content-column">
            <div className="section-heading services-heading">
              <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">Our</span></span><span className="reveal-line"><span className="reveal-line-inner"><em>services.</em></span></span></h2>
              <p>Our adept teams combine advertising, media, PR, design and technology to deliver top-tier results for the brands we work with.</p>
            </div>
            <div className="service-list">
              {services.map((service, index) => (
                <button
                  className={activeService === index ? "service-row active" : "service-row"}
                  data-service-row
                  key={service[0]}
                  onMouseEnter={() => setActiveService(index)}
                  onFocus={() => setActiveService(index)}
                  onClick={() => setActiveService(index)}
                >
                  <small>{service[0]}</small>
                  <span className="service-row-copy"><strong>{service[1]}</strong><i>{service[3]}</i><span>{service[2]}</span></span>
                  <ArrowUpRight className="service-row-arrow" size={22}/>
                </button>
              ))}
            </div>
            <div className="services-foot"><span><b/> Curious by default. Focused by design.</span><a href="#contact" className="cta">Find your fit <ArrowUpRight size={17}/></a></div>
          </div>
        </div>
      </section>

      <section className="section industries-section">
        <div className="section-label"><span>03 — For which industries</span><span>Are we working?</span></div>
        <div className="section-heading industries-heading">
          <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">Different markets.</span></span><span className="reveal-line"><span className="reveal-line-inner"><em>One clear metric.</em></span></span></h2>
          <p>Every industry uses a different measure of progress. We identify the relevant one with you before we begin.</p>
        </div>
        <div className="industry-grid">
          {industries.map(([name, description], index) => (
            <article className="industry-card" key={name}>
              <small>0{index + 1}</small>
              <h3>{name}</h3>
              <p>{description}</p>
              <span>Define the signal <ArrowUpRight size={15}/></span>
            </article>
          ))}
        </div>
      </section>

      <section className="section comparison-section">
        <div className="section-label"><span>03 — Why Digitally Analytical</span><span>A creative approach, backed with numbers</span></div>
        <div className="comparison-heading">
          <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">Creative</span></span><span className="reveal-line"><span className="reveal-line-inner"><em>backed with numbers.</em></span></span></h2>
          <p>We tailor every strategy to the business, market position and goals in front of us. Decisions are driven by data and insight, not assumptions.</p>
        </div>
        <div className="comparison-table">
          <div className="comparison-table-head"><span>Dimension</span><span>Typical agencies</span><span>With Digitally Analytical</span></div>
          {comparison.map(([dimension, typical, da]) => (
            <div className="comparison-row" data-comparison-row key={dimension}>
              <div className="comparison-highlight"/>
              <strong>{dimension}</strong><span>{typical}</span><b>{da}</b>
              <div className="comparison-divider" data-comparison-divider/>
            </div>
          ))}
        </div>
      </section>

      <section className="section work" id="work">
        <div className="section-label"><span>04 — Portfolio</span><span>Proof, not promises</span></div>
        <div className="section-heading work-heading">
          <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">Work that</span></span><span className="reveal-line"><span className="reveal-line-inner"><em>works harder.</em></span></span></h2>
          <p>A selection of outcomes from partnerships built on clear goals, considered creative and continuous optimisation.</p>
        </div>
        <div className="case-scroll-stage" ref={caseStageRef}>
          <div className="case-scroll-track">
            {cases.map((item, index) => (
              <article className="case-card" role="group" aria-label={`Project ${index + 1} of ${cases.length}: ${item.client}`} key={item.client}>
                <div className="case-image">
                  <img src={item.image} alt={item.client+" case study"} />
                  <div className="case-image-shade"/>
                  <span>{item.type}</span><strong>{item.client}</strong>
                </div>
                <div className="case-copy">
                  <div className="case-top"><span className="micro">Case study / 0{index + 1}</span><span className="micro">India</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="results">
                    <div className="case-result"><strong><CounterNumber value={item.first.value} suffix={item.first.suffix}/></strong><span>{item.first.label}</span></div>
                    <div className="case-result"><strong><CounterNumber value={item.second.value} suffix={item.second.suffix}/></strong><span>{item.second.label}</span></div>
                  </div>
                  <small className="disclaimer">Historical results supplied for the original agency website. Measurement periods and attribution methodologies may vary by engagement.</small>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="case-scroll-indicator" aria-hidden="true">
          {cases.map((item, index) => <span className={selectedCase === index ? "is-active" : ""} key={item.client}>{String(index + 1).padStart(2, "0")}</span>)}
        </div>
        <div className="work-foot"><span>More stories are being curated.</span><a href="mailto:contact@digitallyanalytical.in?subject=Show%20me%20more%20work" className="cta">Request the full portfolio <ArrowUpRight size={17}/></a></div>
      </section>

      <section className="section change-section">
        <div className="section-label"><span>05 — What’s changing</span><span>With us?</span></div>
        <div className="section-heading change-heading">
          <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">Work that</span></span><span className="reveal-line"><span className="reveal-line-inner"><em>moves the number.</em></span></span></h2>
          <p>Our work is judged by the shift it creates, not by how busy the activity looks.</p>
        </div>
        <div className="change-grid">
          {cases.map((item, index) => (
            <article className="change-card" key={item.client}>
              <small>0{index + 1} / {item.client}</small>
              <h3>{item.first.value}{item.first.suffix}</h3>
              <p>{item.first.label}</p>
              <span>{item.type}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section approach" id="approach">
        <div className="section-label"><span>05 — Company</span><span>DA in numbers / Collaboration</span></div>
        <div className="approach-manifesto">
          <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">People</span></span><span className="reveal-line"><span className="reveal-line-inner">make the <em>difference.</em></span></span></h2>
          <div className="approach-image"><img src={mediaAssets.approach} alt="Editorial creative workspace" data-approach-image/></div>
        </div>
        <div className="approach-grid">
          <span className="micro">● Collaboration</span>
          <div><p>Our result-oriented team combines creativity, technological prowess and strategic intelligence, focused on achieving your business goals.</p><a href="#contact" className="cta">Start a conversation <ArrowUpRight size={17}/></a></div>
        </div>
        <div className="principles-stage">
          <div className="principles-stage-head"><span>How we move</span><span>01 — 04</span></div>
          <div className="principles-progress"><div className="principles-progress-fill"/></div>
          <div className="principles-viewport">
            <div className="principles-track">
              {principles.map(([number, title, description]) => (
                <article className="principle-card" key={number}>
                  <div className="principle-card-top"><small>{number}</small><ArrowUpRight size={22}/></div>
                  <h3>{title}</h3><p>{description}</p>
                  <span className="principle-card-mark">DA / 0{number.replace("0", "")}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="section-label"><span>06 — Start a conversation</span><span>Good things start with a hello</span></div>
        <div className="contact-main">
          <h2 data-reveal-lines><span className="reveal-line"><span className="reveal-line-inner">Have a good</span></span><span className="reveal-line"><span className="reveal-line-inner"><em>problem?</em></span></span></h2>
          <div><p>Tell us where you want to go. We’ll bring the questions, perspective and a plan for what comes next.</p><a href="mailto:contact@digitallyanalytical.in" className="contact-link">Let’s talk <ArrowUpRight size={20}/></a></div>
        </div>
        <div className="contact-details">
          <div><small>Email</small><a href="mailto:contact@digitallyanalytical.in">contact@digitallyanalytical.in</a></div>
          <div><small>Call</small><a href="tel:+919840386008">+91 98403 86008</a></div>
          <div><small>Based in</small><span>India · Working everywhere</span></div>
        </div>
        <footer>
          <a className="wordmark inverse" href="#top">digit<span className="wordmark-first-i">i</span>tally<br/><i>analytical.</i></a>
          <span>© {new Date().getFullYear()} Digitally Analytical</span>
          <div><a href="#services">Services</a><a href="#work">Work</a><a href="mailto:contact@digitallyanalytical.in">Contact</a></div>
          <b>Make attention perform. ↗</b>
        </footer>
      </section>
    </main>
  );
}
