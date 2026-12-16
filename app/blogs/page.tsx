import type { Metadata } from "next";
import BlogJournal from "../../components/BlogJournal";

export const metadata: Metadata = {
  title: "Marketing Insights, Strategy & Growth Journal | Digitally Analytical",
  description: "Practical insights on digital marketing, performance advertising, SEO, GEO, AEO, branding, social media, AI and business growth from Digitally Analytical.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "The Journal — Digitally Analytical",
    description: "Ideas, intelligence and practical perspectives for businesses ready to grow.",
    type: "website"
  }
};

export default function BlogsPage() {
  return <BlogJournal />;
}
