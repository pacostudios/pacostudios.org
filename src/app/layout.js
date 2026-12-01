import { Montserrat, Public_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Providers from "./components/Providers";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import { contact } from "@/data/content";

import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const publicsans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://pacostudios.org"),
  title: "Paco Studios | Web Design, Branding & UX/UI in Melbourne",
  description:
    " We build websites, brands, and 3D experiences for startups and businesses in Melbourne and beyond. Paco Studios makes digital simple.",
  keywords: [
    "web development",
    "3D development",
    "website design",
    "UI/UX",
    "digital experiences",
    "Paco Studios",
    "Paco Studio",
    "Paco",
    "studios",
    "web",
    "development",
    "3D",
    "design",
    "UI/UX",
    "digital",
    "experiences",
    "modern",
    "partner",
    "pixel-perfect",
    "immersive",
    "websites",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://pacostudios.org",
  },
  verification: {
    google: "eQoaAe1VdXckMTrVmCDoRow_0rrtYPPFmMweEJvclzQ",
  },
  openGraph: {
    title: "Paco Studios | Web Design, Branding & UX/UI in Melbourne",
    description:
      "From pixel-perfect websites to immersive 3D experiences — Paco Studios is your modern development partner.",
    url: "https://pacostudios.org",
    siteName: "Paco Studios",
    images: [
      {
        url: "https://pacostudios.org/paco.png",
        width: 800,
        height: 600,
        alt: "Paco Studios Logo",
      },
    ],
    locale: "en_US",
    alternateLocale: ["en_IN", "en_AU"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paco Studios | Web Design, Branding & UX/UI in Melbourne",
    description:
      "From pixel-perfect websites to immersive 3D experiences — Paco Studios is your modern development partner.",
    images: ["https://pacostudios.org/paco.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [{ rel: "mask-icon", url: "/paco.png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
        <head>
          {/* Play the home page intro once per visit: later page loads in
              the same session show the hero straight away */}
          <script
            dangerouslySetInnerHTML={{
              __html: `try{sessionStorage.getItem("paco-intro-seen")?document.documentElement.setAttribute("data-intro-seen",""):sessionStorage.setItem("paco-intro-seen","1")}catch(e){}`,
            }}
          />
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link
            rel="icon"
            href="/favicon-16x16.png"
            type="image/png"
            sizes="16x16"
          />
          <link
            rel="icon"
            href="/favicon-32x32.png"
            type="image/png"
            sizes="32x32"
          />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />
          <meta name="theme-color" content="#ffffff" />
          <meta name="msapplication-TileColor" content="#ffffff" />
          <meta name="msapplication-config" content="/browserconfig.xml" />
          <link rel="shortcut icon" href="/favicon.ico" />
        </head>
        <body
          className={`${montserrat.variable} ${publicsans.variable} antialiased`}
        >
          <noscript>
            <div style={{ padding: "20px", textAlign: "center" }}>
              <h1>Paco Studios</h1>
              <p>Web Design, Branding & UX/UI in Melbourne</p>
              <p>We build websites, brands, and 3D experiences for startups and businesses in Melbourne and beyond.</p>
            </div>
          </noscript>
          <Providers>
            {children}
            <BackToTop />
            <WhatsAppButton
              options={contact.whatsappOptions}
              message={contact.whatsappMessage}
            />
          </Providers>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Paco Studios",
                url: "https://pacostudios.org/",
                logo: "https://pacostudios.org/paco.png",
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+61470541254",
                  email: "pacostudios.work@gmail.com",
                  contactType: "customer service",
                  areaServed: "AU",
                  availableLanguage: "en",
                },
              }),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                url: "https://pacostudios.org/",
                name: "Paco Studios",
                description: "Web Design, Branding & UX/UI in Melbourne",
              }),
            }}
          />
        </body>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </html>
  );
}
