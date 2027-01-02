import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { CursorManager } from "@/components/ui/cursor-manager";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider, themeInitScript } from "@/components/theme/theme-provider";
import { ThemedToaster } from "@/components/theme/themed-toaster";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blueprint — Turn ideas into projects everyone understands",
  description:
    "Transform scattered client requirements into beautiful visual project plans. Organize features, connect workflows, collaborate, and get everyone on the same page.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        {/* Applies the persisted theme before first paint (no theme flash). */}
        <Script id="blueprint-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink antialiased">
        <ThemeProvider>
          <CursorManager>{children}</CursorManager>
          <ThemedToaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
