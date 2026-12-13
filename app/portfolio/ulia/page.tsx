"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = ["Social Media", "Paid Media", "Website Design & Development", "Brand Guidelines", "Logo Design", "Clinic Interior & Storefront Colours and Combinations"];
const contentFormats = [
  { label: "02 / Reel", title: "EMSculpt: technology does the work", text: "You could count reps till your muscles give up. Or lie back while technology does the work. EMSculpt activates deep muscle contractions that workouts can’t reach, building strength, toning, and definition in just 30 minutes.", tone: "olive", video: "/ulia-carousel/ems-culpt-reel.mp4", caption: "Book your EMSculpt session at #ULIA. DM us to get started! #EMSculpt #Toned #Wellness" },
  { label: "03 / Reel", title: "QR678: science for hair recovery", text: "ULIA’s QR678 hair treatment is clinically designed to slow shedding, reactivate follicles, and restore density exactly where thinning begins, all under medical supervision.", tone: "gold", video: "/ulia-carousel/qr678-hair-treatment.mp4", caption: "Because hair restoration needs science, not hope! DM #ULIA to begin your hair recovery journey. #HairThinning #Hairfall #HairfallTreatments #Wellness" },
  { label: "04 / Static", title: "Real wellness begins within", text: "Wellness isn’t just about looking better. It’s about feeling balanced, supported and healthier in ways that last ✨ At #ULIA, personalised wellness consultations look beyond surface-level concerns, from gut health and hormones to skin, energy and overall wellbeing.", tone: "mocha", image: "/ulia-carousel/wellness-consultation-static.jpeg", caption: "Book your consultation today and begin your journey towards long term wellness! #WellnessJourney #GutHealth #HormoneBalance #Skin" },
];
const carouselSlides = [
  { src: "/ulia-carousel/01-quick-beauty-fixes.jpeg", alt: "Quick Beauty Fixes" },
  { src: "/ulia-carousel/02-did-you-know.jpeg", alt: "Did you know?" },
  { src: "/ulia-carousel/03-hydration-boost.jpeg", alt: "Hydration Boost" },
  { src: "/ulia-carousel/04-puffy-face.jpeg", alt: "Puffy Face" },
  { src: "/ulia-carousel/05-tired-skin.jpeg", alt: "Tired Skin" },
  { src: "/ulia-carousel/06-love-these-beauty-fixes.jpeg", alt: "Love these beauty fixes?" },
];
const carouselSlidesTwo = [
  { src: "/ulia-carousel/2-01-between-light.jpeg", alt: "Between light" },
  { src: "/ulia-carousel/2-02-stillness.jpeg", alt: "Moments of stillness" },
  { src: "/ulia-carousel/2-03-feels-like-you.jpeg", alt: "What feels like you" },
  { src: "/ulia-carousel/2-04-stars.jpeg", alt: "Soft light and stars" },
  { src: "/ulia-carousel/2-05-eid-mubarak.jpeg", alt: "Eid Mubarak" },
];

function UliaCarousel({ slides = carouselSlides, label = "01 / Carousel", title = "Quick beauty fixes" }: { slides?: typeof carouselSlides; label?: string; title?: string }) {
  const [active, setActive] = useState(0);
  const previous = () => setActive((index) => (index - 1 + slides.length) % slides.length);
  const next = () => setActive((index) => (index + 1) % slides.length);
  const slide = slides[active];
  return <div className="ulia-carousel-shell ulia-reveal">
    <div className="ulia-carousel-stage">
      <img key={slide.src} src={slide.src} alt={slide.alt} className="ulia-carousel-image" />
      <button className="ulia-carousel-control ulia-carousel-prev" onClick={previous} aria-label="Previous carousel slide">←</button>
      <button className="ulia-carousel-control ulia-carousel-next" onClick={next} aria-label="Next carousel slide">→</button>
      <div className="ulia-carousel-count">{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</div>
    </div>
    <div className="ulia-carousel-footer"><div><small>{label}</small><h3>{title}</h3><p>ULIA social content in its final visual direction — ready to expand with the remaining campaign assets.</p></div><div className="ulia-carousel-dots">{slides.map((item, index) => <button key={item.src} className={index === active ? "is-active" : ""} onClick={() => setActive(index)} aria-label={`Show slide ${index + 1}`} />)}</div></div>
  </div>;
}

export default function UliaPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const onPointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - .5) * 2;
      const y = (event.clientY / window.innerHeight - .5) * 2;
      gsap.to(".ulia-hero-orbit", { x: x * 14, y: y * 10, duration: 1.2, ease: "power3.out" });
      gsap.to(".ulia-hero-copy", { x: x * -5, y: y * -3, duration: 1.2, ease: "power3.out" });
    };
    window.addEventListener("pointermove", onPointerMove);
    const context = gsap.context(() => {
      gsap.from(".ulia-reveal", { y: 42, autoAlpha: 0, duration: .85, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: ".ulia-reveal", start: "top 84%", once: true } });
      gsap.to(".ulia-hero-orbit", { rotation: 360, duration: 28, repeat: -1, ease: "none" });
      gsap.to(".ulia-hero-orbit span", { scale: 1.35, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.utils.toArray<HTMLElement>(".ulia-motion-object").forEach((object, index) => gsap.to(object, { y: index % 2 ? -12 : 12, x: index % 3 ? 5 : -5, duration: 3.2 + index * .25, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      gsap.utils.toArray<HTMLElement>(".ulia-brand-gallery-grid figure").forEach((figure, index) => gsap.from(figure, { y: 30, autoAlpha: 0, duration: .9, delay: index * .08, ease: "power3.out", scrollTrigger: { trigger: figure, start: "top 88%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".ulia-services-grid>div").forEach((row, index) => gsap.from(row, { x: index % 2 ? 28 : -28, autoAlpha: 0, duration: .7, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 90%", once: true } }));
      gsap.utils.toArray<HTMLElement>(".ulia-format-card").forEach((card, index) => gsap.from(card, { y: 55, rotate: index % 2 ? 1 : -1, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 86%", once: true } }));
    }, root);
    return () => { window.removeEventListener("pointermove", onPointerMove); context.revert(); };
  }, []);

  return <main className="ulia-page" ref={pageRef}>
    <header className="inner-header ulia-header"><a className="wordmark" href="/" aria-label="Digitally Analytical home">digitally<br/><i>analytical.</i></a><nav><a href="/portfolio"><ArrowLeft size={14}/> Portfolio</a><a href="https://uliawellness.com/" target="_blank" rel="noreferrer">ULIA website <ArrowUpRight size={14}/></a></nav></header>

    <section className="ulia-hero">
      <div className="ulia-hero-orbit" aria-hidden="true"><span/></div>
      <div className="ulia-hero-copy"><span className="ulia-kicker">Case study / Wellness · Aesthetics</span><h1>ULIA <em>Aesthetics & Wellness.</em></h1><p>A complete brand and digital experience for a clinic where science-backed treatments meet holistic care.</p></div>
    </section>

    <section className="ulia-section ulia-intro"><div className="ulia-label">01 — The brief</div><div className="ulia-two-col"><h2>Care that feels <em>considered.</em></h2><div><p>ULIA needed a premium identity and a digital system that could communicate trust, purity, transformation and care without feeling clinical or distant.</p><p>We shaped the brand around the Caregiver and the Sage: nurturing enough to feel personal, informed enough to feel credible, and refined enough to feel luxurious.</p></div></div></section>

    <section className="ulia-section ulia-dark"><div className="ulia-label">02 — The system</div><div className="ulia-system-grid"><div><span>Brand archetype</span><strong>The Caregiver<br/><em>+ The Sage</em></strong></div><div><span>Brand promise</span><strong>Inner and outer wellbeing through science-backed care.</strong></div><div><span>Visual language</span><strong>Ivory. Muted beige. Luxe gold. Earthy olive.</strong></div></div></section>

    <section className="ulia-section"><div className="ulia-label">03 — Brand direction</div><div className="ulia-brand-board"><div className="ulia-brand-copy ulia-reveal"><span>Primary mark</span><img className="ulia-logo-image" src="/ulia-carousel/ulia-logo.png" alt="ULIA Aesthetics & Wellness logo" /><p>Gold monogram with leaf and feminine profile. Spacious, calm and unmistakably premium.</p></div><div className="ulia-palette ulia-reveal"><div className="ulia-swatch gold"><b>#C7A873</b><span>Luxe Gold</span></div><div className="ulia-swatch ivory"><b>#F8F5F1</b><span>Ivory White</span></div><div className="ulia-swatch beige"><b>#E6DCCF</b><span>Muted Beige</span></div><div className="ulia-swatch olive"><b>#6F7258</b><span>Earthy Olive</span></div><div className="ulia-swatch mocha"><b>#B8A89A</b><span>Soft Mocha</span></div></div></div></section>
    <section className="ulia-section ulia-brand-gallery"><div className="ulia-label">03.1 — Physical brand world</div><div className="ulia-two-col"><h2>From screen to <em>space.</em></h2><p>The identity extends into the clinic environment: warm light, calm material choices, storefront presence and considered packaging that make the brand feel tangible.</p></div><div className="ulia-brand-gallery-grid"><figure><img src="/ulia-brand/01-clinic-interior.jpg" alt="ULIA clinic interior direction"/><figcaption>Clinic interior direction</figcaption></figure><figure><img src="/ulia-brand/02-storefront.jpg" alt="ULIA storefront direction"/><figcaption>Storefront direction</figcaption></figure><figure><img src="/ulia-brand/03-packaging.jpg" alt="ULIA packaging direction"/><figcaption>Packaging direction</figcaption></figure></div></section>

    <section className="ulia-section ulia-content-section"><div className="ulia-label">04 — Content direction</div><div className="ulia-two-col"><h2>Content that turns <em>attention into trust.</em></h2><p>The supplied social work is presented as interactive carousels, reel previews and a static creative, with each asset moving as part of the story.</p></div><div className="ulia-carousel-pair"><UliaCarousel/><UliaCarousel slides={carouselSlidesTwo} label="02 / Carousel" title="Between light and stillness"/></div><div className="ulia-format-grid">{contentFormats.map((item) => <article className={`ulia-format-card ${item.tone} ulia-motion-object`} key={item.label}><div className="ulia-format-art">{item.video ? <video src={item.video} autoPlay muted loop playsInline aria-label={item.title}/> : item.image ? <img src={item.image} alt={item.title}/> : <span>{"ULIA"}</span>}<b>{item.video ? "REEL PREVIEW" : "STATIC PREVIEW"}</b></div><div className="ulia-format-meta"><small>{item.label}</small><h3>{item.title}</h3><p>{item.text}</p>{item.caption && <p className="ulia-reel-caption">{item.caption}</p>}</div></article>)}</div></section>

    <section className="ulia-section ulia-services"><div className="ulia-label">05 — Scope of work</div><h2>One brand, <em>many touchpoints.</em></h2><div className="ulia-services-grid">{services.map((service, index) => <div key={service}><span>0{index + 1}</span><strong>{service}</strong><ArrowUpRight size={16}/></div>)}</div></section>

    <section className="ulia-end"><span>06 — The result</span><h2>A softer, sharper way to experience <em>wellness.</em></h2><a href="https://uliawellness.com/" target="_blank" rel="noreferrer">Visit ULIA website <ArrowUpRight size={17}/></a></section>
    <footer className="inner-footer"><span>Digitally Analytical</span><a href="/portfolio">Back to portfolio ↑</a><a href="mailto:contact@digitallyanalytical.in">Start a conversation <ArrowUpRight size={14}/></a></footer>
  </main>;
}
