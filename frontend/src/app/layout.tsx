import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://hajree.pages.dev"),
  title: "Hajree | Biometric Attendance & Facial Recognition · Krish Ujeniya",
  description:
    "Hajree is an open-source biometric attendance management platform with anti-spoofing liveness detection and facial recognition by Krish Ujeniya.",
  authors: [{ name: "Krish Ujeniya" }],
  keywords:
    "Hajree, attendance management, facial recognition, anti-spoofing liveness, computer vision attendance, biometric attendance, Krish Ujeniya, Krish Ujeniya projects",
  alternates: { canonical: "https://hajree.pages.dev/" },
  openGraph: {
    type: "website",
    url: "https://hajree.pages.dev/",
    title: "Hajree | Biometric Attendance & Facial Recognition · Krish Ujeniya",
    description:
      "An open-source biometric attendance platform with anti-spoofing liveness detection and facial recognition. Built by Krish Ujeniya.",
    images: ["./logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@krishujeniya",
    title: "Hajree | Biometric Attendance & Facial Recognition · Krish Ujeniya",
    description:
      "An open-source biometric attendance platform with anti-spoofing liveness detection. Built by Krish Ujeniya.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://krishujeniya.dev/#krishujeniya",
      name: "Krish Ujeniya",
      url: "https://github.com/krishujeniya",
      jobTitle: "Software Engineer & AI Systems Architect",
      sameAs: [
        "https://github.com/krishujeniya",
        "https://www.linkedin.com/in/krishujeniya",
        "https://x.com/krishujeniya",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://hajree.pages.dev/#software",
      name: "Hajree",
      applicationCategory: "SecurityApplication",
      operatingSystem: "All",
      description:
        "Open-source biometric attendance management platform with facial recognition and liveness verification.",
      url: "https://hajree.pages.dev/",
      author: { "@id": "https://krishujeniya.dev/#krishujeniya" },
      creator: { "@id": "https://krishujeniya.dev/#krishujeniya" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://hajree.pages.dev/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Hajree?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Hajree is an open-source biometric attendance management platform integrating edge facial recognition, passive anti-spoofing liveness verification, and faculty review workflows.",
          },
        },
        {
          "@type": "Question",
          name: "Who created Hajree?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Hajree was engineered and developed by Krish Ujeniya (@krishujeniya), a software engineer and AI systems researcher.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="alternate icon" type="image/png" href="/logo.png" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="color-scheme" content="light dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
        <noscript>
          <main style={{ fontFamily: "system-ui,sans-serif", maxWidth: 850, margin: "8vh auto", padding: 24, color: "#20212a" }}>
            <header>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Hajree Logo" width="48" height="48" />
            </header>
            <h1>Hajree — Attendance with clarity.</h1>
            <p>
              Open-source attendance management for administrators, faculty, and students.
              Hajree offers course enrollment, human-reviewed image matching, manual roll call,
              attendance summaries, and CSV/PDF export.
            </p>
            <p>
              The interactive web application requires JavaScript. You can still read project
              documentation and installation instructions in the public repository.
            </p>
            <p>
              <a href="https://github.com/krishujeniya/Hajree">Source and documentation</a> ·{" "}
              <a href="https://github.com/krishujeniya/Hajree/blob/main/docs/QUICK_START.md">
                Quick start
              </a>
            </p>
          </main>
        </noscript>
      </body>
    </html>
  );
}
