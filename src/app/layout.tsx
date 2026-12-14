import type { Metadata } from "next";
import "@fontsource/permanent-marker/400.css";
import "@fontsource/barlow-condensed/400.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dafiq Fitrah A. | Spider-Verse Portfolio",
  description:
    "Personal portfolio of Dafiq Fitrah A. — Full-Stack Developer, Automotive Technology Enthusiast, and SMK Student from Indonesia.",
  keywords: [
    "Dafiq Fitrah A.",
    "Full-Stack Developer",
    "Automotive Technology",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Dafiq Fitrah A." }],
  openGraph: {
    title: "Dafiq Fitrah A. | Spider-Verse Portfolio",
    description:
      "Full-Stack Developer, Automotive Technology Enthusiast, and SMK Student from Indonesia.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#02030c] text-slate-100 antialiased selection:bg-[#e51923] selection:text-white">
        {children}
      </body>
    </html>
  );
}
