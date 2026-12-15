"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  ["01", "Logo design", "A distinctive identity built around a recognisable circular motif and a clear, ownable wordmark."],
  ["02", "Packaging design", "A tactile packaging system that carries the brand beyond the kitchen and into the customer’s hands."],
  ["03", "Menu engineering", "A focused menu architecture built around signature Karnataka comfort food and a clear product hierarchy."],
  ["04", "Marketplace onboarding", "Zomato and Swiggy onboarding, catalogue presentation and launch readiness."],
  ["05", "Marketplace management", "Ongoing platform management and optimisation across the ordering experience."],
] as const;

const chapters = [
  ["01", "Define the world", "Establishing a clear point of view: authentic Karnataka comfort food, expressed through a contemporary café identity."],
  ["02", "Make the identity tangible", "Translating the visual system into packaging, menu language and the details customers encounter at delivery."],
  ["03", "Build the ordering experience", "Structuring the menu and setting up the brand across Zomato and Swiggy, with consistency between the brand and its digital storefront."],
  ["04", "Learn and refine", "Using the first seven months after launch as an active operating period: observing customer experience, refining presentation and strengthening the brand touchpoints."],
] as const;

function PageHeader() {
  return <header className="mc-header">
    <a className="mc-wordmark" href="/" aria-label="Digitally Analytical home">digitally<br/><i>analytical.</i></a>
    <nav><a href="/portfolio">Portfolio</a><a href="mailto:contact@digitallyanalytical.in">Start a project <ArrowUpRight size={14}/></a></nav>
  </header>;
}

export default function MysoreCafeCaseStudy() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".mc-hero-kicker,.mc-hero-title,.mc-hero-sub", { y: 34, autoAlpha: 0, duration: 1, stagger: .12, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".mc-reveal").forEach(node => gsap.from(node, {
        y: 42, autoAlpha: 0, duration: .85, ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 84%", once: true }
      }));
      gsap.utils.toArray<HTMLElement>(".mc-service").forEach((node, i) => gsap.from(node, {
        x: i % 2 ? 28 : -28, autoAlpha: 0, duration: .7, delay: i * .06, ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 88%", once: true }
      }));
    }, el);
    return () => ctx.revert();
  }, []);

  return <main className="mc-page" ref={root}>
    <style jsx global>{`
      .mc-page{background:#f7f5ef;color:#1d1d1a;font-family:'DM Sans',Arial,sans-serif;overflow:hidden}
      .mc-header{height:86px;padding:0 5.6vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e2dfd5}
      .mc-wordmark{font-size:20px;line-height:.78;font-weight:700;letter-spacing:-1.4px}.mc-wordmark i{font-family:'Instrument Serif',serif;font-size:26px;font-weight:400}
      .mc-header nav{display:flex;gap:30px;align-items:center;font-size:11px}.mc-header nav a:last-child{display:flex;gap:8px;align-items:center;border-bottom:1px solid;padding:10px 0}
      .mc-hero{padding:90px 5.6vw 76px;min-height:690px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
      .mc-hero:after{content:"";position:absolute;width:58vw;height:58vw;max-width:760px;max-height:760px;right:-10vw;top:8%;border:1px solid #d9d3c5;border-radius:50%;box-shadow:0 0 0 30px #f7f5ef,0 0 0 31px #e5dfd2,0 0 0 85px #f7f5ef,0 0 0 86px #e5dfd2;pointer-events:none}
      .mc-hero-kicker,.mc-label{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#77746b}
      .mc-hero-title{position:relative;z-index:1;font-size:clamp(72px,12vw,170px);line-height:.78;letter-spacing:-.095em;font-weight:500;margin:70px 0 38px;max-width:1000px}
      .mc-hero-title em{font-family:'Instrument Serif',serif;font-weight:400;letter-spacing:-.055em;color:#8f182b}
      .mc-hero-sub{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;gap:30px;max-width:850px;margin-left:auto}
      .mc-hero-sub p{font-size:14px;line-height:1.8;color:#66635c;margin:0}.mc-hero-sub strong{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:600}
      .mc-section{padding:100px 5.6vw;border-top:1px solid #e2dfd5}
      .mc-section-head{display:grid;grid-template-columns:1fr 2fr;gap:30px;margin-bottom:55px}
      .mc-section h2{font-size:clamp(42px,6.4vw,90px);font-weight:500;line-height:.95;letter-spacing:-.075em;margin:0;max-width:950px}
      .mc-section h2 em{font-family:'Instrument Serif',serif;color:#8f182b;font-weight:400}
      .mc-intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:6vw;align-items:end}
      .mc-intro-grid p{font-size:16px;line-height:1.8;color:#68665f;max-width:600px;margin:0}
      .mc-brand-stage{background:#e8dfce;min-height:540px;position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:6vw;gap:5vw;overflow:hidden}
      .mc-brand-stage:before{content:"";position:absolute;width:420px;height:420px;border:1px solid #bcae9b;border-radius:50%;left:-130px;top:-100px;box-shadow:0 0 0 22px #e8dfce,0 0 0 23px #cbbda8,0 0 0 58px #e8dfce,0 0 0 59px #cbbda8}
      .mc-seal{width:min(29vw,330px);aspect-ratio:1;border-radius:50%;border:7px dotted #94172b;display:grid;place-items:center;margin:auto;position:relative}
      .mc-seal:before,.mc-seal:after{content:"";position:absolute;border:5px dotted #94172b;border-radius:50%;inset:13%}
      .mc-seal:after{inset:27%;border-style:solid;border-width:2px}
      .mc-seal span{width:24%;aspect-ratio:1;border-radius:50%;background:#94172b;box-shadow:0 0 0 13px #e8dfce,0 0 0 18px #94172b;z-index:1}
      .mc-brand-word{position:relative;z-index:1}.mc-brand-word small{display:block;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#8f182b;margin-bottom:22px}
      .mc-brand-word strong{display:block;font-family:'Instrument Serif',serif;font-size:clamp(46px,7vw,100px);font-weight:400;letter-spacing:-.06em;line-height:.9}
      .mc-brand-word p{font-size:12px;line-height:1.7;color:#70685e;max-width:330px;margin-top:25px}
      .mc-pack-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:18px}
      .mc-pack-card{min-height:440px;padding:30px;background:#d7c5a8;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
      .mc-pack-card.dark{background:#8f182b;color:#f8f1e6}.mc-pack-card .pack-caption{font-size:9px;letter-spacing:.14em;text-transform:uppercase;position:relative;z-index:2}
      .mc-bag-art{position:absolute;width:55%;height:74%;left:23%;top:14%;background:#c9a879;box-shadow:14px 20px 35px #3d2c1e30;transform:rotate(-5deg);display:flex;align-items:center;justify-content:center;flex-direction:column;color:#24221e}
      .mc-bag-art:before{content:"";position:absolute;inset:0 0 auto;height:18%;background:#9c1b30}
      .mc-bag-art:after{content:"";position:absolute;bottom:0;left:0;right:0;height:18%;background:#9c1b30}
      .mc-bag-art strong{font-family:'Instrument Serif',serif;font-size:clamp(25px,4vw,50px);font-weight:400;z-index:1}
      .mc-bag-art small{font-size:8px;letter-spacing:.13em;text-transform:uppercase;z-index:1}
      .mc-dosa-art{position:absolute;width:65%;aspect-ratio:1.45;border-radius:50%;background:radial-gradient(ellipse at 48% 45%,#d58b39 0 45%,#a94b1e 58%,#69351e 65%,transparent 66%);filter:drop-shadow(0 22px 18px #34211138);left:17%;top:23%;transform:rotate(-12deg)}
      .mc-dosa-art:after{content:"";position:absolute;inset:13% 8%;border:2px solid #f2c47b;border-radius:50%;opacity:.45}
      .mc-pack-card.dark .mc-bag-art{background:#d0b68e}
      .mc-service-list{border-top:1px solid #d9d5ca}
      .mc-service{display:grid;grid-template-columns:60px 1fr 1.1fr;gap:25px;padding:27px 8px;border-bottom:1px solid #d9d5ca;align-items:start}
      .mc-service small{font-size:10px;color:#8f182b}.mc-service h3{font-size:clamp(19px,2.2vw,28px);font-weight:500;letter-spacing:-.04em;margin:0}.mc-service p{font-size:12px;line-height:1.75;color:#77746b;margin:0;max-width:480px}
      .mc-chapters{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:#d8d3c8;border:1px solid #d8d3c8}
      .mc-chapter{background:#f7f5ef;padding:35px;min-height:210px}.mc-chapter small{font-size:9px;color:#8f182b}.mc-chapter h3{font-size:24px;font-weight:500;letter-spacing:-.05em;margin:35px 0 12px}.mc-chapter p{font-size:12px;line-height:1.75;color:#77746b;max-width:470px;margin:0}
      .mc-close{background:#1d1d1a;color:#f7f5ef;padding:90px 5.6vw;display:flex;justify-content:space-between;align-items:end;gap:30px}
      .mc-close h2{font-size:clamp(46px,7vw,100px);line-height:.9;letter-spacing:-.08em;font-weight:500;margin:25px 0 0}.mc-close h2 em{font-family:'Instrument Serif',serif;color:#caa978;font-weight:400}
      .mc-close a{font-size:12px;border-bottom:1px solid #777;padding:14px 0;display:flex;gap:16px;align-items:center;white-space:nowrap}
      .mc-footer{padding:24px 5.6vw;display:flex;justify-content:space-between;font-size:10px;color:#77746b;background:#1d1d1a}
      @media(max-width:700px){.mc-header{padding:0 6vw}.mc-hero{padding:70px 6vw 55px;min-height:620px}.mc-hero:after{width:95vw;height:95vw;right:-45vw;top:22%}.mc-hero-title{font-size:clamp(66px,17vw,110px)}.mc-hero-sub,.mc-intro-grid,.mc-brand-stage,.mc-pack-grid,.mc-section-head{grid-template-columns:1fr}.mc-section{padding:75px 6vw}.mc-brand-stage{padding:60px 25px;min-height:650px}.mc-seal{width:230px}.mc-pack-card{min-height:380px}.mc-service{grid-template-columns:35px 1fr;gap:12px}.mc-service p{grid-column:2}.mc-chapters{grid-template-columns:1fr}.mc-close{padding:70px 6vw;display:block}.mc-close a{margin-top:38px;width:max-content}.mc-footer{padding:22px 6vw}}
      @media(prefers-reduced-motion:reduce){.mc-page *{scroll-behavior:auto!important}}
    `}</style>
    <PageHeader/>
    <section className="mc-hero">
      <div className="mc-hero-kicker">Digitally Analytical / Selected work / Food & beverage</div>
      <h1 className="mc-hero-title">A taste of<br/><em>Karnataka.</em></h1>
      <div className="mc-hero-sub"><strong>Mysore Cafe<br/>Brand building · 7 months</strong><p>Building a distinctive food brand through identity, packaging, menu engineering and marketplace experience.</p></div>
    </section>

    <section className="mc-section">
      <div className="mc-section-head"><div className="mc-label">01 — The brief</div><h2>More than a menu.<br/><em>A brand with a point of view.</em></h2></div>
      <div className="mc-intro-grid mc-reveal"><p>Mysore Cafe was built around a clear idea: authentic Karnataka comfort food, served fresh every time. The task was to translate that promise into a recognisable identity and a consistent experience—from the first impression to the moment an order reaches the customer.</p><p>Across the first seven months of the brand launch, Digitally Analytical worked across the foundational brand assets and the digital ordering ecosystem, connecting design decisions with the realities of a delivery-led food business.</p></div>
    </section>

    <section className="mc-brand-stage mc-reveal">
      <div className="mc-seal" aria-label="Decorative circular brand motif"><span/></div>
      <div className="mc-brand-word"><small>Identity / Karnataka inspired</small><strong>Mysore<br/>Cafe</strong><p>A circular signature, a considered wordmark and a visual language designed to feel rooted, recognisable and contemporary.</p></div>
    </section>

    <section className="mc-section">
      <div className="mc-section-head"><div className="mc-label">02 — Brand in the real world</div><h2>Designed to be <em>held, seen and remembered.</em></h2></div>
      <div className="mc-pack-grid mc-reveal">
        <div className="mc-pack-card"><span className="pack-caption">Packaging system / Paper carry bag</span><div className="mc-bag-art"><small>Authentic</small><strong>Mysore Cafe</strong><small>Benne dosa · Filter coffee</small></div><span className="pack-caption">A brand experience beyond the screen</span></div>
        <div className="mc-pack-card dark"><span className="pack-caption">Product world / Signature dosa</span><div className="mc-dosa-art"/><span className="pack-caption">Karnataka comfort food</span></div>
      </div>
    </section>

    <section className="mc-section">
      <div className="mc-section-head"><div className="mc-label">03 — What we delivered</div><h2>One connected <em>brand experience.</em></h2></div>
      <div className="mc-service-list">{services.map(([n,title,desc])=><article className="mc-service" key={n}><small>{n}</small><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </section>

    <section className="mc-section">
      <div className="mc-section-head"><div className="mc-label">04 — The journey</div><h2>From first impression to <em>everyday experience.</em></h2></div>
      <div className="mc-chapters">{chapters.map(([n,title,desc])=><article className="mc-chapter mc-reveal" key={n}><small>{n} / THE WORK</small><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </section>

    <section className="mc-close">
      <div><div className="mc-label">A brand built with intent</div><h2>Rooted in tradition.<br/><em>Ready for today.</em></h2></div>
      <a href="mailto:contact@digitallyanalytical.in?subject=Build%20a%20brand%20like%20Mysore%20Cafe">Build something meaningful <ArrowUpRight size={17}/></a>
    </section>
    <footer className="mc-footer"><span>Digitally Analytical © 2026</span><a href="/portfolio"><ArrowLeft size={13}/> Back to portfolio</a></footer>
  </main>;
}
