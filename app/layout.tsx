import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pubudini Rathnayake — AI & Full Stack Developer",
  description:
    "Full Stack Developer & AI Undergraduate specializing in Natural Language Processing, RAG systems, and Multilingual Development.",
  keywords: [
    "Pubudini Rathnayake",
    "Full Stack Developer",
    "AI Developer",
    "NLP",
    "Multilingual AI",
    "Next.js",
    "Spring Boot",
    "FastAPI",
    "Sri Lanka",
  ],
  authors: [{ name: "Pubudini Rathnayake" }],
  openGraph: {
    title: "Pubudini Rathnayake — AI & Full Stack Developer",
    description:
      "I build intelligent, multilingual web experiences — from pixel to model.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pubudini Rathnayake — AI & Full Stack Developer",
    description:
      "I build intelligent, multilingual web experiences — from pixel to model.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#f8f7f3] text-slate-900 dark:bg-[#060914] dark:text-slate-100 antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
