import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, UnifrakturMaguntia } from "next/font/google";
import "./globals.css";
import HUD from "@/components/HUD";
import { SocketProvider } from "@/providers/SocketProvider";
import GlobalBanner from "@/components/GlobalBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const unifra = UnifrakturMaguntia({ subsets: ["latin"], weight: "400", variable: "--font-unifra" });

export const metadata: Metadata = {
  title: {
    default: "LangQuest — Co‑op Language Quests",
    template: "%s • LangQuest",
  },
  description:
    "An AI-powered, co-op, quest-based language learning game with CFG/CYK parsing, DFA micro-checks, and cinematic UX.",
  applicationName: "LangQuest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${unifra.variable} antialiased`}>
        <SocketProvider>
          <div className="min-h-dvh flex flex-col bg-arcane">
            <HUD />
            <GlobalBanner />
            <div className="flex-1">{children}</div>
          </div>
        </SocketProvider>
      </body>
    </html>
  );
}
