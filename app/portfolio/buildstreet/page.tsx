"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  ["01", "Crewmate First", "Strong crewmates create resilient systems."],
  ["02", "Systems That Succeed", "Service providers. Not consultants."],
  ["03", "Disciplined Speed", "Controlled execution at operational speed."],
  ["04", "Connected Ecosystem", "Knowledge flows faster. Decisions align better."],
] as const;

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bs-reveal ${className}`}>{children}</div>;
}

export default function BuildStreetPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.from(".bs-hero-line-inner", { yPercent: 110, autoAlpha: 0, duration: 1, stagger: .12, ease: "power4.out" });
      gsap.from(".bs-hero-image", { scale: 1.12, duration: 1.6, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".bs-reveal").forEach((block) => gsap.from(block, { y: 42, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: block, start: "top 84%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".bs-pillar").forEach((card) => gsap.from(card, { y: 55, rotate: 1.5, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".bs-blueprint-mark").forEach((mark, index) => gsap.from(mark, { scale: .4, rotate: index % 2 ? -25 : 25, autoAlpha: 0, duration: 1, ease: "back.out(1.8)", scrollTrigger: { trigger: mark, start: "top 86%", once: true } }));
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main className="buildstreet-page" ref={pageRef}>
      <header className="bs-header">
        <a href="/portfolio" aria-label="Back to portfolio"><ArrowLeft size={16}/> Portfolio</a>
        <span>BuildStreet / Brand system</span>
        <a href="/" aria-label="Digitally Analytical home">Digitally Analytical</a>
      </header>

      <section className="bs-hero">
        <img className="bs-hero-image" src="/buildstreet/cover.png" alt="BuildStreet bridge and brand guide cover" />
        <div className="bs-hero-overlay"/>
        <div className="bs-hero-content">
          <p className="bs-kicker">01 / Case study · identity, strategy, system</p>
          <h1><span className="bs-hero-line"><span className="bs-hero-line-inner">Build</span></span><span className="bs-hero-line"><span className="bs-hero-line-inner">Street</span></span></h1>
          <p className="bs-hero-deck">Building crewmates.<br/><em>Making systems succeed.</em></p>
        </div>
        <div className="bs-hero-foot"><span>Scroll to construct the story ↓</span><span>Digital identity / 2026</span></div>
      </section>

      <section className="bs-section bs-intro">
        <div className="bs-section-label">02 / Brand essence</div>
        <Reveal><h2>Execution becomes scalable when <em>people, systems and decisions move together.</em></h2></Reveal>
        <Reveal className="bs-intro-grid"><p>BuildStreet helps businesses operating in complex environments create operational stability from within.</p><p>We translated that belief into a brand system built around structure, movement, clarity and human capability.</p></Reveal>
      </section>

      <section className="bs-section bs-dark">
        <div className="bs-section-label">03 / Strategic pillars</div>
        <Reveal><h2>A system is only as strong as the people who <em>move it.</em></h2></Reveal>
        <div className="bs-pillars">{pillars.map(([number, title, line]) => <article className="bs-pillar" key={title}><span>{number}</span><h3>{title}</h3><p>{line}</p><ArrowUpRight size={18}/></article>)}</div>
      </section>

      <section className="bs-section bs-logo-story">
        <div className="bs-section-label">04 / Logo construction</div>
        <Reveal><h2>Structure with <em>intelligence inside.</em></h2></Reveal>
        <div className="bs-logo-grid">
          <Reveal><img src="/buildstreet/logo-construction.png" alt="BuildStreet logo construction sketch" /></Reveal>
          <Reveal className="bs-logo-copy"><p>The B form references built environments, structural integrity and engineered systems.</p><p>The internal cuts introduce airflow, movement and intelligence within the structure. The identity is rigid enough to feel dependable, but open enough to move.</p><a href="mailto:contact@digitallyanalytical.in?subject=Request%20BuildStreet%20brand%20guide">Request full brand guide <Download size={15}/></a></Reveal>
        </div>
      </section>

      <section className="bs-section bs-system">
        <div className="bs-section-label">05 / The system in motion</div>
        <div className="bs-system-grid">
          <Reveal><img src="/buildstreet/type.png" alt="BuildStreet stencil typography" /></Reveal>
          <Reveal><img src="/buildstreet/colour.png" alt="BuildStreet colour palette" /></Reveal>
        </div>
        <Reveal><p className="bs-caption">Industrial cuts. Structured forms. Blueprint overlays. Deep structural blue. The visual language is deliberately clear, useful and calm.</p></Reveal>
      </section>

      <section className="bs-section bs-applications">
        <div className="bs-section-label">06 / From identity to environment</div>
        <Reveal><h2>Designed to work <em>in the real world.</em></h2></Reveal>
        <div className="bs-application-grid"><div className="bs-app-large"><img src="/buildstreet/spaces.png" alt="BuildStreet office interior and exterior applications"/><span className="bs-blueprint-mark">↗</span></div><div><img src="/buildstreet/safety.png" alt="BuildStreet safety jackets and helmets"/><p>Safety systems</p></div><div><img src="/buildstreet/stationery.png" alt="BuildStreet stationery applications"/><p>Everyday touchpoints</p></div></div>
      </section>

      <section className="bs-end">
        <span>BuildStreet / 07</span><h2>Make the system <em>move.</em></h2><a href="/portfolio">Back to all work <ArrowUpRight size={18}/></a>
      </section>
    </main>
  );
}
