import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "./globals.css";
import "./archive.css";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const title = "Eltun Jalilli — AI Engineer and Software Developer";
const description =
  "Portfolio of Eltun Jalilli, also known as PROBABIL — an AI-focused software developer building intelligent systems from complex ideas.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://probabil-eltun-jalilli.elton5celilli.chatgpt.site",
  ),
  title: {
    default: title,
    template: "%s — Eltun Jalilli",
  },
  description,
  applicationName: "PROBABIL",
  keywords: [
    "Eltun Jalilli",
    "PROBABIL",
    "AI Engineer",
    "Machine Learning Developer",
    "Software Developer",
  ],
  authors: [{ name: "Eltun Jalilli" }],
  creator: "Eltun Jalilli",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "PROBABIL",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "PROBABIL — Eltun Jalilli, AI Engineer and Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1e9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0d0f" },
  ],
};

const themeScript = `
  (() => {
    try {
      const value = localStorage.getItem("probabil-theme") || "system";
      const dark = value === "dark" || (value === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.documentElement.dataset.themePreference = value;
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
    } catch {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <SiteHeader />
          <RouteTransition>{children}</RouteTransition>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
