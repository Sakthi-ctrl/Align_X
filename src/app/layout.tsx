import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AlignX ChannelOS — Partner Relationship Management",
  description: "One platform to align your partners, accelerate deal registration, and scale revenue.",
  icons: {
    icon: [
      { url: "/X-logo.png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/X-logo.png",
    apple: "/X-logo.png",
  },
};

import ChatWidget from "@/components/ChatWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
