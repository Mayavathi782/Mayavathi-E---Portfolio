import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bebas_Neue, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MAYA — Mayavathi E. | Full-Stack Developer",
    template: "%s | MAYA Portfolio",
  },
  description:
    "Cinematic developer portfolio of Mayavathi E., third-year B.Tech Information Technology undergraduate at National Engineering College focused on Full-Stack Development and Software Engineering.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${bebasNeue.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#090909] text-white antialiased">
        <AnimationProvider>
          <Navbar />
          {children}
          <Footer />
        </AnimationProvider>
      </body>
    </html>
  );
}
