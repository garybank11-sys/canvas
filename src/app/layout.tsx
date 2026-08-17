import type { Metadata, Viewport } from "next";
import { Newsreader, Work_Sans, Caveat } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Cursor from "@/components/motion/Cursor";
import Grain from "@/components/motion/Grain";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import MobileBar from "@/components/sections/MobileBar";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const SITE = "https://canvasjodhpur.example";

/* Title, description and the JSON-LD shape below are the ones specified in
   the design document's SEO panel — not invented here. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Preschool in Jodhpur | Canvas International Pre-School CHB",
  description:
    "A warm, play-led preschool in Chopasni Housing Board, Jodhpur. Explore our approach, see a day at Canvas and book a school visit with our principal.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE,
    siteName: "Canvas International Pre-School CHB",
    title: "Preschool in Jodhpur | Canvas International Pre-School CHB",
    description:
      "A warm, play-led preschool in Chopasni Housing Board, Jodhpur. Explore our approach, see a day at Canvas and book a school visit with our principal.",
    images: [{ url: "/photos/hp-1.jpg", width: 1600, height: 1067 }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffe500",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: "Canvas International Pre-School",
  alternateName: "Canvas International Pre-School CHB Jodhpur",
  url: SITE,
  description:
    "A warm, play-led preschool in Chopasni Housing Board, Jodhpur, where children explore, express themselves and build confidence.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12/249 Chopasni Housing Board",
    addressLocality: "Jodhpur",
    addressRegion: "Rajasthan",
    postalCode: "342008",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-77376-65414",
    email: "canvas.jodhpur@gmail.com",
    contactType: "admissions",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
  sameAs: ["https://www.instagram.com/canvas_chb_official/"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${newsreader.variable} ${workSans.variable} ${caveat.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // Static object we control — no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:bg-plum focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <Cursor />
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
          <MobileBar />
          <Grain />
        </SmoothScroll>
      </body>
    </html>
  );
}
