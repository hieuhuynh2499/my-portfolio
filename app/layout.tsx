import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { defaultMetadata } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${jetBrainsMono.variable} antialiased`}>
        <a
          href="#main-content"
          className="focus-ring sr-only left-3 top-3 z-[100] rounded-md bg-slate-900 px-3 py-2 text-sm text-white focus:not-sr-only focus:fixed"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
