import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";

export const metadata: Metadata = {
  title: "Digitally Analytical — Make attention perform.",
  description: "Independent creative and performance agency. We build brands, demand and digital experiences that move business forward.",
  metadataBase: new URL("https://www.digitallyanalytical.in"),
  openGraph: { title: "Digitally Analytical", description: "We make attention perform.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SmoothScroll>{children}</SmoothScroll></body></html>;
}