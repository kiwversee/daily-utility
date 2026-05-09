import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toggle";
import { Toaster } from "@/components/ui/sonner";
import Link from "next/link";
import { PocketKnife } from "lucide-react";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daily Utility",
  description: "Simple tools for everyday decisions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
              <div className="flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-md group-hover:bg-primary/90 transition-colors">
                    <PocketKnife className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-lg tracking-tight">Daily Utility</span>
                </Link>
                <ModeToggle />
              </div>
            </div>
          </header>
          <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-8">
            {children}
          </main>
          <footer className="py-6 border-t border-border/40 mt-auto">
            <div className="container mx-auto px-4 text-center">
              <p className="text-sm text-muted-foreground">
                Designed & Engineered by <span className="text-primary">Rad Company</span> @ 2026
              </p>
            </div>
          </footer>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
