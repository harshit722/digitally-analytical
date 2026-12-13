"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, MousePointer2, Target, TrendingDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const moves = [
  ["01", "Conversion first", "Every touchpoint was designed around a meaningful action: a form, a call or a serious expression of intent."],
  ["02", "Precision audiences", "Remarketing and custom-data audiences focused spend on people already close to the decision."],
  ["03", "Continuous tuning", "Creative, targeting and budget allocation were monitored and refined around lead quality."],
] as const;

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`si-reveal ${className}`}>{children}</div>;
}

export default function SheetalInfrastructurePage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.from(".si-hero-word", { yPercent: 115, autoAlpha: 0, duration: 1, stagger: .1, ease: "power4.out" });
      gsap.from(".si-logo-card", { scale: .75, rotate: -8, autoAlpha: 0, duration: 1.2, delay: .25, ease: "back.out(1.5)" });
      gsap.utils.toArray<HTMLElement>(".si-reveal").forEach((block) => gsap.from(block, { y: 44, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: block, start: "top 84%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".si-move").forEach((card, index) => gsap.from(card, { y: 58, rotate: index === 1 ? 1.5 : -1.5, autoAlpha: 0, duration: .8, delay: index * .1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 86%", once: true } }));
      gsap.to(".si-hero-grid", { y: 75, rotate: 3, ease: "none", scrollTrigger: { trigger: ".si-hero", start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main className="sheetal-page" ref={pageRef}>
      <header className="si-header"><a href="/portfolio"><ArrowLeft size={16}/> Portfolio</a><span>Sheetal Infrastructure / Performance case study</span><a href="/">Digitally Analytical</a></header>

      <section className="si-hero">
        <div className="si-hero-grid" aria-hidden="true"/>
        <div className="si-logo-card"><img src="/sheetal/logo.png" alt="Sheetal Infrastructure logo"/><span>Brand mark / supplied identity</span></div>
        <div className="si-hero-content"><p className="si-kicker">01 / Case study · real estate, performance, demand</p><h1><span className="si-hero-line"><span className="si-hero-word">Sheetal</span></span><span className="si-hero-line"><span className="si-hero-word"><em>Infrastructure.</em></span></span></h1><p className="si-deck">Finding high-intent buyers<br/><em>for premium commercial spaces.</em></p></div>
        <div className="si-hero-foot"><span>Scroll to follow the signal ↓</span><span>Google + Meta / conversion ads</span></div>
      </section>

      <section className="si-section si-intro"><div className="si-label">02 / The brief</div><Reveal><h2>Premium property needs more than <em>attention.</em></h2></Reveal><Reveal className="si-intro-grid"><p>Sheetal Infrastructure needed a reliable flow of high-quality prospects for high-end commercial properties.</p><p>We focused the campaign on intent: reaching the right people, reducing waste and creating a clearer path from consideration to enquiry.</p></Reveal></section>

      <section className="si-section si-dark"><div className="si-label">03 / The performance system</div><Reveal><h2>Less noise. More <em>signal.</em></h2></Reveal><div className="si-moves">{moves.map(([number, title, body]) => <article className="si-move" key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight size={19}/></article>)}</div></section>

      <section className="si-section si-audience"><div className="si-label">04 / Audience architecture</div><Reveal><h2>We followed the people already <em>looking closer.</em></h2></Reveal><div className="si-audience-grid"><article><Target size={22}/><span>Remarketing</span><p>Re-engage people who had already visited, explored or shown interest but had not yet completed a lead form.</p></article><article><MousePointer2 size={22}/><span>Custom data</span><p>Use existing customer signals and lookalike audiences to find more people with the shape of a high-value buyer.</p></article><article><TrendingDown size={22}/><span>Lead efficiency</span><p>Optimise creative, targeting and allocation around a lower cost per lead without losing quality.</p></article></div></section>

      <section className="si-section si-result"><div className="si-label">05 / The outcome</div><Reveal><div className="si-result-number">100<sup>%</sup></div></Reveal><Reveal><h2>A dramatic decrease in <em>cost per lead.</em></h2></Reveal><Reveal className="si-result-grid"><p>Conversion campaigns across Google and Facebook created a stronger and steadier flow of potential buyers for premium commercial real estate.</p><p>Remarketing and custom-data audiences emerged as the strongest performers, proving the value of precision over reach for a considered purchase.</p></Reveal></section>

      <section className="si-end"><span>Sheetal Infrastructure / 06</span><h2>Build the next <em>signal.</em></h2><a href="/portfolio">Back to all work <ArrowUpRight size={18}/></a></section>
    </main>
  );
}
