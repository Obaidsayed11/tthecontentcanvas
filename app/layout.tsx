import type { Metadata, Viewport } from "next";
import { Anton, Cormorant_Garamond, Manrope, Caveat } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import JsonLd from "@/components/seo/JsonLd";
import SmoothScroll from "@/components/motion/SmoothScroll";
import MotionDirector from "@/components/motion/MotionDirector";
import PageTransition from "@/components/motion/PageTransition";
import Cursor from "@/components/motion/Cursor";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Four faces, four jobs: condensed display, editorial serif, workhorse sans, hand-written notes.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const cormorant = Cormorant_Garamond({
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const caveat = Caveat({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-caveat", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Content Canvas — Creative Marketing & Digital Solutions Studio",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Marketing",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f3ebdd",
  width: "device-width",
  initialScale: 1,
};

/**
 * Marks JS as available before first paint so animated elements can start hidden (no flash),
 * while no-JS visitors and crawlers always receive fully visible content.
 * A failsafe reveals everything if hydration is unusually slow.
 */
const bootScript = `(function(d){var h=d.documentElement;h.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('reduced');setTimeout(function(){h.classList.add('failsafe')},4000)})(document)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      id="top"
      className={`${anton.variable} ${cormorant.variable} ${manrope.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="grain">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a
          href="#main"
          data-no-transition
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-ivory"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <PageTransition />
          <MotionDirector />
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
