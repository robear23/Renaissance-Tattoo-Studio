import type { Metadata } from "next";
import { Cormorant_Garamond, Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Renaissance Tattoo Studio | Premium Black & Grey Tattooing Dundee",
  description: "Renaissance Tattoo Studio is a premium tattoo studio located in Dundee, United Kingdom. We undertake all types of tattooing with a focus on black and grey fine art.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${bebas.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-brand-dark text-brand-white font-sans flex flex-col">{children}</body>
    </html>
  );
}
