import Link from "next/link";

export default function BlogsPage() {
  return (
    <main className="section" style={{ minHeight: "100svh", background: "#F7F6F2" }}>
      <div className="section-label"><span>Digitally Analytical / Journal</span><span>Ideas · Perspective · Practice</span></div>
      <h1 style={{ fontSize: "clamp(56px, 10vw, 130px)", lineHeight: .95, letterSpacing: "-.075em", fontWeight: 500, margin: "16vh 0 24px" }}>Ideas in<br/><em style={{ fontFamily: "'Instrument Serif',serif" }}>motion.</em></h1>
      <p style={{ maxWidth: 520, color: "#77766f", lineHeight: 1.8 }}>Our journal is being curated. Check back soon for perspectives on brand, creative, technology and growth.</p>
      <Link className="cta" href="/">Back to the studio ↗</Link>
    </main>
  );
}
