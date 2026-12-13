"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  ["Digital Strategy & Marketing", "Strategic marketing plans, channel management and campaigns focused on business objectives."],
  ["Branding & Creative", "Brand identities, creative communication and visual experiences that make businesses distinctive."],
  ["Performance Marketing", "Advertising campaigns, qualified lead generation and optimisation tied to measurable outcomes."],
  ["Website & Technology", "Websites, e-commerce platforms and digital solutions designed to support business growth."],
  ["Analytics & Insights", "Data translated into practical insights that evaluate performance and guide better decisions."],
  ["AI & Automation", "AI-powered applications and automated workflows that improve efficiency without losing the human point of view."],
] as const;

const projects = [
  { client: "BuildStreet", type: "Brand system · B2B", title: "Building crewmates. Making systems succeed.", result: "361%", detail: "Increase in unique visitors", href: "/portfolio/buildstreet", tone: "blue" },
  { client: "Karvaan Travels", type: "Lead generation · Travel", title: "Turning travel intent into conversations.", result: "1100%", detail: "ROAS since 2021", href: "/portfolio/karvaan", tone: "sand" },
  { client: "Sheetal Infrastructure", type: "Performance · Real estate", title: "Finding high-intent buyers for premium commercial spaces.", result: "100%", detail: "Decrease in CPL", href: "/portfolio/sheetal-infrastructure", tone: "magenta" },
  { client: "CollegeChalo", type: "Automation · Education", title: "Turning education intent into admissions at scale.", result: "200K+", detail: "Leads in database", href: "/portfolio/collegechalo", tone: "education" },
  { client: "On The Moon", type: "E-commerce · Consumer", title: "A launch with lift from month one.", result: "220%", detail: "ROAS in second month", href: "#", tone: "night" },
] as const;

const wixProjects = [
  { number: "01", name: "Bay Area Cabs", type: "Transportation · Conversion website", copy: "A mobile-first booking experience for a Bay Area transportation service. We clarified airport transfers, private rides and scheduled transportation, then made the next action — request a ride — impossible to miss.", outcome: "Clear routes to a booked ride.", href: "https://www.bayareacab.com/", snapshot: "https://www.wix.com/site-thumbnail/d6fd03a8-0eba-4f99-8e46-5ae1248c8273?h=379&w=675", tone: "sand" },
  { number: "02", name: "Comfonomics", type: "Engineering · MEP · B2B", copy: "A B2B presence for a turnkey engineering firm working across mechanical, electrical and plumbing systems. The story translates technical capability into a clearer promise: better infrastructure, lower waste and more sustainable operations.", outcome: "Complex expertise, made easier to understand.", href: "https://www.comfonomics.com/", snapshot: "https://www.wix.com/site-thumbnail/320fcd3f-ceac-4e64-bc3d-8139ca1c0b29?h=379&w=675", tone: "blue" },
  { number: "03", name: "A1Cab LLC", type: "Transportation · Local service", copy: "A service-first web presence for a California cab company. The experience is written around immediate clarity: what the service is, where it operates and how a customer can get in touch without friction.", outcome: "Local transport, made easy to choose.", href: "https://www.wix.com/studio/community/partners/digitally-analytical", snapshot: "https://www.wix.com/site-thumbnail/f0577fb4-a179-4c3f-b1cf-6cd5bcd73df9?h=379&w=675", tone: "night" },
  { number: "04", name: "Indian Street Food", type: "Restaurant · Local discovery", copy: "A restaurant website direction for Indian Street Food in Fremont, California. The digital experience puts appetite, menu discovery and location-led action in the same frame — helping a visitor move from craving to visit.", outcome: "A food-first path from discovery to table.", href: "https://streetfoodpunjab.com/", snapshot: "https://www.wix.com/site-thumbnail/06c8f51a-9740-4128-8b81-3e060129cb3d?h=379&w=675", tone: "magenta" },
] as const;

function PageChrome() {
  return (
    <header className="inner-header">
      <a className="wordmark" href="/" aria-label="Digitally Analytical home">digitally<br/><i>analytical.</i></a>
      <nav aria-label="Page navigation">
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/portfolio">Portfolio</a>
        <a className="inner-header-cta" href="mailto:contact@digitallyanalytical.in">Contact <ArrowUpRight size={15}/></a>
      </nav>
    </header>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`inner-reveal ${className}`}>{children}</div>;
}

export default function EditorialInnerPage({ kind }: { kind: "about" | "services" | "portfolio" }) {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const context = gsap.context(() => {
      gsap.from(".inner-hero-line", { yPercent: 110, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power4.out" });
      gsap.from(".inner-hero-copy", { y: 28, autoAlpha: 0, duration: 0.8, delay: 0.25, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".inner-reveal").forEach((block) => {
        gsap.from(block, {
          y: 42,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: block, start: "top 84%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".wix-project-tile").forEach((tile, index) => {
        gsap.from(tile, {
          y: 48,
          rotate: index % 2 ? 1.2 : -1.2,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: tile, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".inner-number").forEach((number) => {
        const value = Number(number.dataset.value || 0);
        const state = { value: 0 };
        gsap.to(state, {
          value,
          duration: 1.4,
          ease: "power3.out",
          snap: { value: 1 },
          scrollTrigger: { trigger: number, start: "top 86%", once: true },
          onUpdate: () => { number.textContent = Math.round(state.value).toLocaleString("en-IN") + (number.dataset.suffix || ""); },
        });
      });
    }, root);
    return () => context.revert();
  }, []);

  const title = kind === "about" ? ["About", "Digitally", "Analytical."] : kind === "services" ? ["What we", "do."] : ["Work that", "moves", "business."];

  return (
    <main className="inner-page" ref={pageRef}>
      <PageChrome />
      <section className="inner-hero">
        <p className="eyebrow"><b/> Digitally Analytical</p>
        <h1>{title.map((line, index) => <span className="inner-hero-line" key={line}>{index === title.length - 1 ? <em>{line}</em> : line}</span>)}</h1>
        <p className="inner-hero-copy">
          {kind === "about" && "We turn ideas into impact through strategy, creative excellence, technology and data."}
          {kind === "services" && "Integrated solutions for modern businesses, from brand identity and digital strategy to performance, technology and AI."}
          {kind === "portfolio" && "A selection of outcomes built through clear thinking, considered creative and continuous optimisation."}
        </p>
      </section>

      {kind === "about" && (
        <>
          <section className="inner-section inner-intro">
            <div className="inner-section-label">01 — What we believe</div>
            <Reveal><h2>We turn ideas <em>into impact.</em></h2></Reveal>
            <Reveal><p>Digitally Analytical is a digital strategy, creative and technology company helping businesses build stronger brands, connect with their audiences and achieve meaningful business growth.</p><p>We bring together strategic thinking, creative excellence, technology and data to solve business challenges and create effective digital experiences.</p></Reveal>
          </section>
          <section className="inner-section inner-dark">
            <div className="inner-section-label">02 — What we do</div>
            <Reveal><h2>One connected <em>point of view.</em></h2></Reveal>
            <div className="inner-service-grid">{services.map(([name, description], index) => <article key={name}><small>0{index + 1}</small><h3>{name}</h3><p>{description}</p></article>)}</div>
          </section>
          <section className="inner-section">
            <div className="inner-section-label">03 — Innovation & technology</div>
            <Reveal><h2>Technology should solve <em>real problems.</em></h2></Reveal>
            <Reveal><p>Through our AI initiative, <strong>CROWLI</strong>, we are developing an AI-powered Marketing Employee designed to help businesses streamline marketing operations through brand understanding, marketing strategy, content planning, creative generation and performance analysis.</p><p>Our broader vision extends beyond marketing: a portfolio of intelligent applications and technology solutions focused on accessibility, scalability and practical innovation.</p></Reveal>
          </section>
          <section className="inner-section inner-founder">
            <div className="inner-section-label">04 — Meet the founder</div>
            <Reveal><h2>Harshit <em>Srivastava.</em></h2></Reveal>
            <Reveal><p><strong>Founder, Digitally Analytical</strong></p><p>Digitally Analytical was founded by Harshit Srivastava with the vision of bringing together creativity, analytical thinking and technology to help businesses grow in an increasingly digital world.</p><p>His experience spans digital marketing, business strategy, performance advertising, lead generation and technology-led initiatives, including consulting experience with Dentsu.</p><p>He brings a business-first perspective to DA, focusing on understanding real challenges, identifying opportunities and building solutions that combine strategic thinking with effective execution.</p></Reveal>
          </section>
          <section className="inner-section inner-dark">
            <div className="inner-section-label">05 — Our approach</div>
            <Reveal><h2>Understand. <em>Measure. Improve.</em></h2></Reveal>
            <Reveal><p>Every strategy needs direction. Every creative needs purpose. Every technology solution needs to solve a problem.</p><p>We focus on understanding before executing, measuring before assuming and continuously improving through insights and innovation.</p></Reveal>
          </section>
          <section className="inner-section">
            <div className="inner-section-label">06 — Our vision</div>
            <Reveal><h2>Inspire <em>| Engage | Impact</em></h2></Reveal>
            <Reveal><p>To build a technology-driven company that helps businesses grow through creativity, intelligence and innovation, while developing scalable digital products that create value across industries and markets.</p></Reveal>
          </section>
        </>
      )}

      {kind === "services" && (
        <>
          <section className="inner-section inner-dark">
            <div className="inner-section-label">01 — Capabilities</div>
            <Reveal><h2>Creative thinking, <em>built to perform.</em></h2></Reveal>
            <div className="inner-service-grid">{services.map(([name, description], index) => <article key={name}><small>0{index + 1}</small><h3>{name}</h3><p>{description}</p><a href="mailto:contact@digitallyanalytical.in">Talk about this <ArrowUpRight size={15}/></a></article>)}</div>
          </section>
          <section className="inner-section">
            <div className="inner-section-label">02 — How we work</div>
            <Reveal><h2>Strategy, creative and technology in <em>one system.</em></h2></Reveal>
            <div className="inner-process">{["Understand the business and audience.", "Create a clear strategic direction.", "Build the right expression and experience.", "Measure, learn and keep improving."].map((step, index) => <div key={step}><span>0{index + 1}</span><p>{step}</p></div>)}</div>
          </section>
        </>
      )}

      {kind === "portfolio" && (
        <section className="inner-section portfolio-board-section">
          <div className="inner-section-label">01 — Select a world to enter</div>
          <Reveal><h2>Portfolio as an <em>experience.</em></h2></Reveal>
          <Reveal><p className="portfolio-board-intro">Choose a project and move through the thinking, identity and outcomes behind it. Every tile is a doorway, not just a thumbnail.</p></Reveal>
          <div className="portfolio-board">
            {projects.map((project, index) => (
              <a className={`portfolio-tile portfolio-tile-${project.tone}`} href={project.href} key={project.client}>
                <span className="portfolio-tile-index">0{index + 1} / {project.type}</span>
                <span className="portfolio-tile-object" aria-hidden="true"><span/></span>
                <span className="portfolio-tile-copy"><strong>{project.client}</strong><em>{project.title}</em></span>
                <span className="portfolio-tile-foot"><span>Enter case study</span><ArrowUpRight size={18}/></span>
              </a>
            ))}
            <a className="portfolio-tile portfolio-tile-outline portfolio-tile-contact" href="mailto:contact@digitallyanalytical.in?subject=Portfolio%20enquiry">
              <span className="portfolio-tile-index">04 / More stories</span>
              <span className="portfolio-tile-copy"><strong>What are we building next?</strong><em>Bring us a complex problem.</em></span>
              <span className="portfolio-tile-foot"><span>Start a conversation</span><ArrowUpRight size={18}/></span>
            </a>
          </div>
          <div className="wix-projects-heading"><div className="inner-section-label">02 — Wix Studio client projects</div><Reveal><h2>Different businesses. <em>Specific moves.</em></h2></Reveal><Reveal><p>Selected work from the Digitally Analytical Wix Studio profile, rewritten as clear project stories rather than a gallery of screenshots.</p></Reveal></div>
          <div className="wix-project-grid">{wixProjects.map((project) => <a className={`wix-project-tile wix-project-tile-${project.tone}`} href={project.href} target="_blank" rel="noreferrer" key={project.name}><span className="wix-project-tile-image"><img src={project.snapshot} alt={`${project.name} website preview`} /><span/></span><span className="wix-project-tile-meta">{project.number} / {project.type}</span><span className="wix-project-tile-copy"><strong>{project.name}</strong><em>{project.outcome}</em><p>{project.copy}</p></span><span className="wix-project-tile-foot"><span>View project</span><ArrowUpRight size={18}/></span></a>)}</div>
        </section>
      )}

      <footer className="inner-footer">
        <span>Digitally Analytical</span><a href="mailto:contact@digitallyanalytical.in">contact@digitallyanalytical.in <ArrowUpRight size={14}/></a><a href="/">Back to home ↑</a>
      </footer>
    </main>
  );
}
