"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, Play, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reels = [
  { number: "01", label: "Kasol · Kheerganga", tone: "mountain", video: "https://www.youtube.com/embed/hkZ8qkh65fI?autoplay=1&mute=1&loop=1&playlist=hkZ8qkh65fI&controls=0&modestbranding=1&rel=0&playsinline=1" },
  { number: "02", label: "Manali voyage", tone: "sunset", video: "https://www.youtube.com/embed/bW1SbSVMYLA?autoplay=1&mute=1&loop=1&playlist=bW1SbSVMYLA&controls=0&modestbranding=1&rel=0&playsinline=1" },
  { number: "03", label: "Sikkim expedition", tone: "forest", video: "https://www.youtube.com/embed/7IxquDFSBuA?autoplay=1&mute=1&loop=1&playlist=7IxquDFSBuA&controls=0&modestbranding=1&rel=0&playsinline=1" },
  { number: "04", label: "Remarketing story", tone: "night", video: "https://www.youtube.com/embed/lw7Z6dSKl3I?autoplay=1&mute=1&loop=1&playlist=lw7Z6dSKl3I&controls=0&modestbranding=1&rel=0&playsinline=1" },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`kv-reveal ${className}`}>{children}</div>;
}

export default function KarvaanPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.from(".kv-hero-word", { yPercent: 120, autoAlpha: 0, duration: 1.05, stagger: .11, ease: "power4.out" });
      gsap.from(".kv-hero-orbit", { scale: .35, rotate: -30, autoAlpha: 0, duration: 1.3, delay: .25, ease: "back.out(1.5)" });
      gsap.utils.toArray<HTMLElement>(".kv-reveal").forEach((block) => gsap.from(block, { y: 44, autoAlpha: 0, duration: .82, ease: "power3.out", scrollTrigger: { trigger: block, start: "top 84%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".kv-reel").forEach((card, index) => gsap.from(card, { y: 70, rotate: index % 2 ? 2 : -2, autoAlpha: 0, duration: .8, delay: index * .06, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } }));
      gsap.to(".kv-hero-orbit", { y: 90, rotate: 18, ease: "none", scrollTrigger: { trigger: ".kv-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".kv-float-object").forEach((object, index) => gsap.to(object, { y: index % 2 ? -32 : 26, x: index % 2 ? 14 : -10, rotate: index % 2 ? 12 : -10, ease: "none", scrollTrigger: { trigger: object, start: "top bottom", end: "bottom top", scrub: true } }));
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main className="karvaan-page" ref={pageRef}>
      <header className="kv-header"><a href="/portfolio"><ArrowLeft size={16}/> Portfolio</a><span>Karvaan Travels / Performance story</span><a href="/">Digitally Analytical</a></header>

      <section className="kv-hero">
        <div className="kv-hero-orbit" aria-hidden="true"><span/><i/><b/></div>
        <div className="kv-hero-content"><p className="kv-kicker">01 / Case study · travel, performance, conversation</p><h1><span className="kv-hero-line"><span className="kv-hero-word">Karvaan</span></span><span className="kv-hero-line"><span className="kv-hero-word"><em>Travels.</em></span></span></h1><p className="kv-hero-deck">Turning travel intent<br/><em>into conversations.</em></p></div>
        <div className="kv-hero-foot"><span>Scroll to follow the journey ↓</span><span>Instagram ads / 2022—23</span></div>
      </section>

      <section className="kv-section kv-intro"><div className="kv-label">02 / The opportunity</div><Reveal><h2>Travel is not a transaction. It is a <em>feeling waiting to become a plan.</em></h2></Reveal><Reveal className="kv-intro-grid"><p>Karvaan Travels wanted to turn the pull of the next journey into direct, qualified conversations across Instagram and WhatsApp.</p><p>We built a performance system around compelling itineraries, automated responses, audience empathy and disciplined remarketing.</p></Reveal></section>

      <section className="kv-section kv-dark"><div className="kv-label">03 / 2022 · The first route</div><Reveal><div className="kv-chapter"><span>700%</span><p>ROAS in the last quarter</p><small>500% across the full year</small></div></Reveal><div className="kv-strategy-grid"><article><MessageCircle size={20}/><h3>Conversations first</h3><p>Instagram and WhatsApp chat became the shortest route from curiosity to an itinerary.</p></article><article><Play size={20}/><h3>Many ways in</h3><p>Reels, single posts and carousels let every traveller find the right pace, price and destination.</p></article><article><ArrowUpRight size={20}/><h3>Return journeys</h3><p>Remarketing kept Karvaan present after the first view, bringing undecided travellers back into the story.</p></article></div></section>

      <section className="kv-section kv-reel-section"><div className="kv-label">04 / Reels in the wild</div><Reveal><h2>Stories made to <em>move.</em></h2></Reveal><Reveal><p className="kv-reel-intro">Vertical films made to stop the scroll, build desire and turn a destination into a conversation.</p></Reveal><div className="kv-reel-wall">{reels.map((reel) => <article className={`kv-reel kv-reel-${reel.tone}`} key={reel.number}><div className="kv-reel-screen"><iframe src={reel.video} title={`${reel.label} reel`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/><div className="kv-reel-sheen"/><div className="kv-float-object" aria-hidden="true"><span/></div><div className="kv-reel-gradient"/></div><div className="kv-reel-meta"><span>{reel.number}</span><strong>{reel.label}</strong><small>Vertical film · 9:16</small></div></article>)}</div></section>

      <section className="kv-section kv-light"><div className="kv-label">05 / 2023 · The audience gets personal</div><Reveal><h2>Micro-targeting made the message <em>feel like it was meant for them.</em></h2></Reveal><Reveal className="kv-results"><div><strong>100%</strong><span>booking growth during the festive season</span></div><div><strong>50%</strong><span>increase in average ticket size</span></div><div><strong>2500%</strong><span>ROAS from focused audience strategy</span></div></Reveal><Reveal className="kv-intro-grid"><p>Students saw pocket-friendly backpack routes. Working professionals found escapes that fit their leave windows. Newlyweds met romantic getaways.</p><p>The campaign stopped speaking to a broad crowd and started speaking to distinct travellers with distinct reasons to leave.</p></Reveal></section>

      <section className="kv-end"><span>Karvaan Travels / 06</span><h2>Keep the journey <em>moving.</em></h2><a href="mailto:contact@digitallyanalytical.in?subject=Karvaan%20reel%20links">Share the reel links <ArrowUpRight size={18}/></a><a href="/portfolio">Back to all work <ArrowUpRight size={18}/></a></section>
    </main>
  );
}
