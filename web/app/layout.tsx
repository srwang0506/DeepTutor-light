import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "@/features/ui-layout/classic/classic.css";
import "@/features/ui-layout/modern/modern.css";
import ThemeScript from "@/components/ThemeScript";
import ToastViewport from "@/components/common/ToastViewport";
import MotionProvider from "@/components/common/MotionProvider";
import SettingsReturnTracker from "@/components/settings/SettingsReturnTracker";
import { WorkspaceNavigation } from "@/components/workspaces/WorkspaceNavigation";
import { AppShellProvider } from "@/context/AppShellContext";
import { I18nClientBridge } from "@/i18n/I18nClientBridge";

// Keep DeepTutor's original typefaces available in local and offline builds.
const fontSans = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-sans",
  fallback: ["Arial", "PingFang SC", "Microsoft YaHei", "sans-serif"],
});
const fontSerif = localFont({
  src: "./fonts/lora-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-serif",
  fallback: ["Georgia", "Songti SC", "serif"],
  // Only the few editorial surfaces use it; preloading it on every route
  // charged ~37 KB to the knowledge and settings pages that never render it.
  preload: false,
});

// Hangul subset of Pretendard Variable 1.3.9 (SIL OFL 1.1; "Pretendard" is a
// Reserved Font Name, so the subset is renamed — license in app/fonts/OFL.txt).
// Geist and Lora cover Latin and stay first in every stack. This face has no
// Hanzi or kana, and its unicode-range is Hangul only, so a page with no
// Korean text never downloads it. Not preloaded: the variable file is the
// full syllable set, and English routes should not pay for it.
const fontHangul = localFont({
  src: "./fonts/hangul-sans-variable.woff2",
  display: "swap",
  weight: "45 930",
  style: "normal",
  variable: "--font-hangul",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7A3, U+D7B0-D7FF",
    },
  ],
});

export const viewport: Viewport = { interactiveWidget: "resizes-content" };

export const metadata: Metadata = {
  title: "DeepTutor",
  description: "Agent-native intelligent learning companion",
  icons: {
    icon: [
      { url: "/brand/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon.png",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${fontSans.variable} ${fontSerif.variable} ${fontHangul.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body
        className="font-sans bg-[var(--background)] text-[var(--foreground)]"
        suppressHydrationWarning
      >
        <AppShellProvider>
          <SettingsReturnTracker />
          <WorkspaceNavigation />
          <MotionProvider>
            <I18nClientBridge>{children}</I18nClientBridge>
          </MotionProvider>
          <ToastViewport />
        </AppShellProvider>
      </body>
    </html>
  );
}
