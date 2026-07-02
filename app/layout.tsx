import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { BackToTop } from "@/components/layout/back-to-top";
import { PageLoader } from "@/components/shared/page-loader";
import { CustomCursor } from "@/components/shared/custom-cursor";
import { site } from "@/lib/data";

const SITE_URL = "https://mamadouyaly.vercel.app";
const TITLE = `${site.name} — Développeur Web Full Stack | Dakar, Sénégal`;
const DESCRIPTION =
  "Portfolio de Mamadou Yaly, développeur web full stack et étudiant en Master Ingénierie Logicielle à l'UN-CHK. Next.js, React, TypeScript, PostgreSQL — développement, maintenance et déploiement d'applications web.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${site.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    "Mamadou Yaly",
    "développeur web",
    "développeur full stack",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Dakar",
    "Sénégal",
    "UN-CHK",
    "Assistant Web",
    "Ingénierie Logicielle",
  ],
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: `${site.name} — Portfolio`,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — Portfolio développeur`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0e1a" },
    { media: "(prefers-color-scheme: light)", color: "#fafbfc" },
  ],
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("portfolio-theme");
    var theme = stored || "dark";
    if (theme === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: SITE_URL,
  sameAs: [site.github, site.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dakar",
    addressCountry: "SN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: site.university,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} min-h-full flex flex-col antialiased`}
      >
        <MotionConfig reducedMotion="user">
          <PageLoader />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </MotionConfig>
      </body>
    </html>
  );
}
