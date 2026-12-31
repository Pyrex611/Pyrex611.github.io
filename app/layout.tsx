import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Pyrexx" },
  description: site.description,
  applicationName: "Pyrexx — Clifford Sesugh Bulya",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Clifford Sesugh Bulya",
    "Pyrexx",
    "Forward Deployed Engineer",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "AI Integration Engineer",
    "Machine Learning Engineer",
    "Voice AI",
    "Retell AI",
    "ElevenLabs",
    "LLM Agents",
    "RAG",
    "MCP",
    "Multi-tenant SaaS",
    "Next.js Developer",
    "Abuja Nigeria developer",
    "remote software engineer",
    "PyrexxAI",
    "Midas",
    "Pyro",
    "Wazobia",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Pyrexx",
    title: site.title,
    description: site.description,
    locale: "en_US",
    firstName: "Clifford",
    lastName: "Bulya",
    username: "Pyrexx611",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="backdrop" aria-hidden="true">
          <div className="backdrop-noise" />
        </div>
        {children}
      </body>
    </html>
  );
}
