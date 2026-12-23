import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { OfflineAware } from "@/components/OfflineAware";
import { Red1CursorAndGlow } from "@/components/Red1CursorAndGlow";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SITE } from "@/data/site";
import "./globals.css";
import "./hero.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  robots: process.env.NEXT_PUBLIC_LAUNCH === "true" ? undefined : { index: false, follow: false },
  title: {
    default: `${SITE.name} — Full-Stack Developer | Spirit 3.0 Buildathon Winner`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "Full-Stack Developer & B.Tech undergrad student. 1st Place winner of Spirit 3.0 Buildathon with SecureScan+ & FinGuard. Building offline-first systems and autonomous security tools.",
  openGraph: {
    title: `${SITE.name} — Full-Stack Developer | Spirit 3.0 Winner`,
    description: "Offline-first systems, security engineering, and full-stack software.",
    type: "website",
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Full-Stack Developer | Spirit 3.0 Winner`,
    description: "Offline-first systems, security engineering, and full-stack software.",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: "Full-Stack Developer",
    award: "1st Place Winner — Spirit 3.0 Buildathon (SecureScan+ & FinGuard)",
    url: SITE.url,
    knowsAbout: [
      "Full-Stack Development",
      "Rust",
      "Python",
      "Next.js",
      "Offline-first systems",
      "Web application security",
    ],
    sameAs: [SITE.githubPersonal, SITE.githubOrg],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${displayFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--surface)] focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--text)]"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Red1CursorAndGlow />
        <Navbar />
        <div className="site-shell">
          <main id="main-content">{children}</main>
          <OfflineAware />
        </div>
      </body>
    </html>
  );
}
