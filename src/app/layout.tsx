import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "BirdLife Nepal (BCN) — Bird Conservation Nepal",
    template: "%s | BirdLife Nepal (BCN)",
  },
  description:
    "Bird Conservation Nepal (BCN), the BirdLife International Partner in Nepal since 1982. Working to protect Nepal's birds, biodiversity and the ecosystems that sustain life.",
  icons: {
    icon: "/images/bcn/brand/favicon.png",
    shortcut: "/images/bcn/brand/favicon.png",
    apple: "/images/bcn/brand/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} ${devanagari.variable}`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://birdlifenepal.org" />
      </head>
      <body>
        <SmoothScrollProvider>
          <CartProvider>{children}</CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
