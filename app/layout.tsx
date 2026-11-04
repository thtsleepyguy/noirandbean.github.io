import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/noir";
import { MotionProvider } from "@/components/noir/motion-provider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "NOIR & BEAN is a specialty coffee demo: slow mornings, carefully sourced coffee, sample menu prices, and a room worth staying in. A fictional brand built as a design demonstration.";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NOIR & BEAN | Slow mornings, exceptional coffee",
    template: "%s | NOIR & BEAN",
  },
  description,
  applicationName: site.name,
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: site.name,
    title: "NOIR & BEAN | Slow mornings, exceptional coffee",
    description,
    images: [
      {
        url: `${siteUrl}/images/noir/og.jpg`,
        width: 1200,
        height: 630,
        alt: "NOIR & BEAN in cream type over a dark café interior.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOIR & BEAN | Slow mornings, exceptional coffee",
    description,
    images: [`${siteUrl}/images/noir/og.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17120F",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description:
    "A fictional specialty coffee shop demo. Sample menu, placeholder address, and demo forms.",
  url: siteUrl,
  image: `${siteUrl}/images/noir/og.jpg`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var off=window.sessionStorage.getItem('noir-intro')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(off){document.documentElement.dataset.intro='off';}}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`#noir-intro{display:none!important}[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
