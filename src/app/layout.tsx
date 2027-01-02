import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "@/styles/theme.css";
import "@/styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://velo-motions.vercel.app"),
  title: "Velo Motions",
  description:
    "Modular 1080p product demo motion scenes for hackathons, built with Next.js and Remotion.",
  openGraph: {
    title: "Velo Motions",
    description:
      "38 standalone 1080p 30fps Remotion motion scenes ready for hackathon demo day.",
    url: "https://velo-motions.vercel.app",
    siteName: "Velo Motions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
