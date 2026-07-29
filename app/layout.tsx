import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Eltun Jalilli — AI Engineer and Creative Developer";
const description =
  "Portfolio of Eltun Jalilli, also known as PROBABIL — an AI engineer and software developer building intelligent systems at the intersection of probability, logic and creation.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title,
  description,
  applicationName: "PROBABIL",
  keywords: [
    "Eltun Jalilli",
    "PROBABIL",
    "AI Engineer",
    "Machine Learning Developer",
    "Software Engineer",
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
        url: "/og-cube.png",
        width: 1656,
        height: 936,
        alt: "PROBABIL — The Cube of Capabilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-cube.png"],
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
  themeColor: "#07090d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
