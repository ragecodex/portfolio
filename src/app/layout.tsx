import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { isPreview, siteUrl } from "./site";

const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ragib Smajic - AI-Enabled Software Engineer",
    template: "%s | Ragib Smajic",
  },
  description:
    "Portfolio of Ragib Smajic, AI-enabled Senior Software Engineer building multimodal AI agents, RAG systems, and scalable cloud applications with Python, AWS Bedrock, .NET, and Next.js.",
  keywords: [
    "Ragib Smajic",
    "Senior Software Engineer",
    "Full-Stack Developer",
    "React Developer",
    "Node.js Developer",
    "AWS Cloud Engineer",
    "AI Engineer",
    "RAG Engineer",
    "AWS Bedrock",
    "Python Developer",
    "FastAPI Developer",
    "Software Engineer Portfolio",
    "Tech Lead",
  ],
  authors: [{ name: "Ragib Smajic" }],
  creator: "Ragib Smajic",
  publisher: "Ragib Smajic",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: !isPreview,
    follow: !isPreview,
    googleBot: {
      index: !isPreview,
      follow: !isPreview,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ragib Smajic Portfolio",
    title: "Ragib Smajic - AI-Enabled Software Engineer",
    description:
      "AI-enabled Senior Software Engineer building multimodal AI agents, RAG systems, and scalable cloud applications",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ragib Smajic - AI-Enabled Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ragib Smajic - AI-Enabled Software Engineer",
    description:
      "AI-enabled Senior Software Engineer building multimodal AI agents, RAG systems, and scalable cloud applications",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.className}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
