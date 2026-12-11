import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";

export const metadata: Metadata = {
  title: "Digitally Analytical — We inspire. Engage. Impact.",
  description: "Digitally Analytical combines human emotion, AI intelligence, advertising, media, PR and strategy to help brands inspire, engage and impact.",
  metadataBase: new URL("https://www.digitallyanalytical.in"),
  openGraph: { title: "Digitally Analytical", description: "We make attention perform.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll>{children}</SmoothScroll></body></html>;
}