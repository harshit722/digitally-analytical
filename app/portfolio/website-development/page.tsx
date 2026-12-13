"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const websites = [
  { name: "Bay Area Cabs", type: "Transportation · Conversion website", title: "Clear routes to a booked ride.", description: "A mobile-first booking experience for a Bay Area transportation service. Airport transfers, private rides and scheduled transportation are organised around one unmistakable action: request a ride.", href: "https://www.bayareacab.com/", image: "https://www.wix.com/site-thumbnail/d6fd03a8-0eba-4f99-8e46-5ae1248c8273?h=379&w=675" },
  { name: "Comfonomics", type: "Engineering · MEP · B2B", title: "Complex expertise, made easier to understand.", description: "A B2B presence for a turnkey engineering firm working across mechanical, electrical and plumbing systems. Technical capability becomes a clearer promise around better infrastructure, lower waste and sustainable operations.", href: "https://www.comfonomics.com/", image: "https://www.wix.com/site-thumbnail/320fcd3f-ceac-4e64-bc3d-8139ca1c0b29?h=379&w=675" },
  { name: "A1Cab LLC", type: "Transportation · Local service", title: "Local transport, made easy to choose.", description: "A service-first web presence for a California cab company. The experience brings the service, operating area and contact action into one clear path with minimal friction.", href: "https://www.wix.com/studio/community/partners/digitally-analytical", image: "https://www.wix.com/site-thumbnail/f0577fb4-a179-4c3f-b1cf-6cd5bcd73df9?h=379&w=675" },
  { name: "Indian Street Food", type: "Restaurant · Local discovery", title: "A food-first path from discovery to table.", description: "A restaurant website direction for Indian Street Food in Fremont, California. Appetite, menu discovery and location-led action share the same frame, helping a visitor move naturally from craving to visit.", href: "https://streetfoodpunjab.com/", image: "https://www.wix.com/site-thumbnail/06c8f51a-9740-4128-8b81-3e060129cb3d?h=379&w=675" },
  { name: "The Anupama Closet", type: "E-commerce · Fashion", title: "A more considered path to the product.", description: "An e-commerce experience for a fashion-led brand, bringing product discovery, collection browsing and purchase intent into a more focused digital storefront.", href: "https://theanupamacloset.com/", image: "https://image.thum.io/get/width/1200/crop/800/https://theanupamacloset.com/" },
  { name: "Dharmadhikari Ayurveda", type: "Wellness · Ayurveda", title: "Trust, tradition and a clearer digital journey.", description: "A wellness website experience that gives Ayurvedic remedies, product discovery and the brand story a calmer, more credible structure for modern visitors.", href: "https://www.dharmadhikariayurved.com/", image: "https://image.thum.io/get/width/1200/crop/800/https://www.dharmadhikariayurved.com/" },
] as const;

export default function WebsiteDevelopmentPage() {
  const stageRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const track = stage?.querySelector<HTMLElement>(".website-scroll-track");
    if (!stage || !track) return;
    const context = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth);
      gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: stage, start: "top top+=92", end: () => "+=" + Math.max(distance(), window.innerHeight * 1.5), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: self => setActive(Math.min(websites.length - 1, Math.max(0, Math.round(self.progress * (websites.length - 1)))) ) },
      });
    }, stage);
    return () => context.revert();
  }, []);

  return <main className="website-page">
    <header className="inner-header"><a className="wordmark" href="/" aria-label="Digitally Analytical home">digitally<br/><i>analytical.</i></a><nav><a href="/portfolio"><ArrowLeft size={14}/> Portfolio</a><a href="mailto:contact@digitallyanalytical.in">Contact <ArrowUpRight size={14}/></a></nav></header>
    <section className="website-intro"><span className="inner-section-label">02 — Website development</span><h1>Digital spaces that <em>move.</em></h1><p>Four website experiences designed around clarity, character and the next action — from local services to technical B2B and food-led discovery.</p></section>
    <section className="website-scroll-stage" ref={stageRef} aria-label="Website development projects">
      <div className="website-scroll-track">{websites.map((site, index) => <article className="website-slide" key={site.name}>
        <div className="website-slide-image"><img src={site.image} alt={`${site.name} website preview`}/><span/></div>
        <div className="website-slide-top"><span>Website / 0{index + 1}</span><span>{site.type}</span></div>
        <div className="website-slide-copy"><h2>{site.name}</h2><em>{site.title}</em><p>{site.description}</p></div>
        <a className="website-slide-link" href={site.href} target="_blank" rel="noreferrer"><span>View website</span><ArrowUpRight size={18}/></a>
      </article>)}</div>
    </section>
    <div className="website-indicator" aria-hidden="true">{websites.map((site, index) => <span className={active === index ? "is-active" : ""} key={site.name}>{String(index + 1).padStart(2, "0")}</span>)}</div>
    <footer className="inner-footer"><span>Digitally Analytical</span><a href="/portfolio">Back to portfolio ↑</a><a href="mailto:contact@digitallyanalytical.in">Start a conversation <ArrowUpRight size={14}/></a></footer>
  </main>;
}
