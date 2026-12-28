import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { siteUrl } from "@/lib/config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aiyebola Taye — Software Engineer & Product Builder",
    template: "%s — Aiyebola Taye",
  },
  description:
    "Software engineer and product builder in Abuja, Nigeria. I ship web, mobile, and backend products with an AI-enabled workflow across Flutter, Next.js, TypeScript, NestJS, PostgreSQL, and Firebase.",
  keywords: [
    "Aiyebola Taye",
    "software engineer",
    "product builder",
    "full-stack engineer",
    "backend engineer",
    "Nigeria developer",
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Flutter",
    "Firebase",
    "AI-enabled workflow",
    "AI-assisted development",
  ],
  authors: [{ name: "Aiyebola Taye", url: "https://github.com/Aiyebolataye" }],
  openGraph: {
    title: "Aiyebola Taye — Software Engineer & Product Builder",
    description:
      "Software engineer and product builder shipping web, mobile, and backend systems with an AI-enabled workflow.",
    url: siteUrl,
    siteName: "Aiyebola Taye",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aiyebola Taye — Software Engineer & Product Builder",
    description:
      "Software engineer and product builder shipping web, mobile, and backend systems with an AI-enabled workflow.",
  },
  robots: { index: true, follow: true },
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var dark = stored ? stored === "dark" : prefersDark;
    if (dark) document.documentElement.classList.add("dark");
  } catch (error) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
