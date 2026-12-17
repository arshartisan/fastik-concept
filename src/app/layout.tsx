import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "lenis/dist/lenis.css";
import "@/styles/globals.css";

// BoardUI reads its typeface from --font-inter; Archivo takes that slot.
const archivo = Archivo({ variable: "--font-inter", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Fastik | Flexible & Sustainable Packaging Solutions",
  description:
    "North American flexible and sustainable packaging manufacturer for food brands. Locations in Vancouver BC, Phoenix AZ, and Charlotte NC.",
};

export const viewport: Viewport = { themeColor: "#0e0e0d" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" id="top" className={`${archivo.variable} antialiased`}>
      <body className="bg-background-full text-text-primary">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
