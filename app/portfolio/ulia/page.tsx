"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = ["Social Media", "Paid Media", "Website Design & Development", "Brand Guidelines", "Logo Design", "Clinic Interior & Storefront Colours and Combinations"];
const contentFormats = [
  { label: "01 / Carousel", title: "The ritual of care", text: "A seven-frame educational carousel explaining a treatment journey with calm, science-led language.", tone: "gold" },
  { label: "02 / Reel", title: "A closer look at care", text: "A short-form treatment-room reel with soft transitions, close-up textures and a quiet premium pace.", tone: "olive" },
  { label: "03 / Static", title: "Beauty, with balance", text: "A single-image brand post pairing a treatment insight with the ULIA visual system and a clear enquiry action.", tone: "mocha" },
];

export default function UliaPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const context = gsap.context(() => {
      gsap.from(".ulia-reveal", { y: 42, autoAlpha: 0, duration: .85, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: ".ulia-reveal", start: "top 84%", once: true } });
      gsap.utils.toArray<HTMLElement>(".ulia-format-card").forEach((card, index) => gsap.from(card, { y: 55, rotate: index % 2 ? 1 : -1, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 86%", once: true } }));
    }, root);
    return () => context.revert();
  }, []);

  return <main className="ulia-page" ref={pageRef}>
    <header className="inner-header ulia-header"><a className="wordmark" href="/" aria-label="Digitally Analytical home">digitally<br/><i>analytical.</i></a><nav><a href="/portfolio"><ArrowLeft size={14}/> Portfolio</a><a href="https://uliawellness.com/" target="_blank" rel="noreferrer">ULIA website <ArrowUpRight size={14}/></a></nav></header>

    <section className="ulia-hero">
      <div className="ulia-hero-orbit" aria-hidden="true"><span/></div>
      <div className="ulia-hero-copy"><span className="ulia-kicker">Case study / Wellness · Aesthetics</span><h1>ULIA <em>Aesthetics & Wellness.</em></h1><p>A complete brand and digital experience for a clinic where science-backed treatments meet holistic care.</p></div>
      <div className="ulia-hero-mark">U<br/><small>ULIA</small></div>
    </section>

    <section className="ulia-section ulia-intro"><div className="ulia-label">01 — The brief</div><div className="ulia-two-col"><h2>Care that feels <em>considered.</em></h2><div><p>ULIA needed a premium identity and a digital system that could communicate trust, purity, transformation and care without feeling clinical or distant.</p><p>We shaped the brand around the Caregiver and the Sage: nurturing enough to feel personal, informed enough to feel credible, and refined enough to feel luxurious.</p></div></div></section>

    <section className="ulia-section ulia-dark"><div className="ulia-label">02 — The system</div><div className="ulia-system-grid"><div><span>Brand archetype</span><strong>The Caregiver<br/><em>+ The Sage</em></strong></div><div><span>Brand promise</span><strong>Inner and outer wellbeing through science-backed care.</strong></div><div><span>Visual language</span><strong>Ivory. Muted beige. Luxe gold. Earthy olive.</strong></div></div></section>

    <section className="ulia-section"><div className="ulia-label">03 — Brand direction</div><div className="ulia-brand-board"><div className="ulia-brand-copy ulia-reveal"><span>Primary mark</span><strong>ULIA</strong><em>Aesthetics & Wellness</em><p>Gold monogram with leaf and feminine profile. Spacious, calm and unmistakably premium.</p></div><div className="ulia-palette ulia-reveal"><div className="ulia-swatch gold"><b>#C7A873</b><span>Luxe Gold</span></div><div className="ulia-swatch ivory"><b>#F8F5F1</b><span>Ivory White</span></div><div className="ulia-swatch beige"><b>#E6DCCF</b><span>Muted Beige</span></div><div className="ulia-swatch olive"><b>#6F7258</b><span>Earthy Olive</span></div><div className="ulia-swatch mocha"><b>#B8A89A</b><span>Soft Mocha</span></div></div></div></section>

    <section className="ulia-section ulia-content-section"><div className="ulia-label">04 — Content direction</div><div className="ulia-two-col"><h2>Content that turns <em>attention into trust.</em></h2><p>Dummy content blocks are placed below as a working presentation layer. They can be replaced later with the final ULIA carousels, reels and static creatives without changing the case-study structure.</p></div><div className="ulia-format-grid">{contentFormats.map((item) => <article className={`ulia-format-card ${item.tone}`} key={item.label}><div className="ulia-format-art"><span>{item.tone === "olive" ? <Play size={22} fill="currentColor"/> : "ULIA"}</span><b>PLACEHOLDER</b></div><div className="ulia-format-meta"><small>{item.label}</small><h3>{item.title}</h3><p>{item.text}</p><a href="mailto:contact@digitallyanalytical.in?subject=ULIA%20content%20assets">Replace dummy content <ArrowUpRight size={14}/></a></div></article>)}</div></section>

    <section className="ulia-section ulia-services"><div className="ulia-label">05 — Scope of work</div><h2>One brand, <em>many touchpoints.</em></h2><div className="ulia-services-grid">{services.map((service, index) => <div key={service}><span>0{index + 1}</span><strong>{service}</strong><ArrowUpRight size={16}/></div>)}</div></section>

    <section className="ulia-end"><span>06 — The result</span><h2>A softer, sharper way to experience <em>wellness.</em></h2><a href="https://uliawellness.com/" target="_blank" rel="noreferrer">Visit ULIA website <ArrowUpRight size={17}/></a></section>
    <footer className="inner-footer"><span>Digitally Analytical</span><a href="/portfolio">Back to portfolio ↑</a><a href="mailto:contact@digitallyanalytical.in">Start a conversation <ArrowUpRight size={14}/></a></footer>
  </main>;
}
