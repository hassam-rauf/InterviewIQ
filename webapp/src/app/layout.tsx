import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InterviewIQ — Your AI Interview Coach",
  description:
    "Universal AI Interview Coach & Skill Gap Analyzer. Any field, any level. Powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-card py-8">
          <div className="mx-auto max-w-6xl px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-primary">Interview</span>
              <span className="font-bold">IQ</span>
              <span className="text-xs text-muted ml-2">AI-Powered Interview Coach</span>
            </div>
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} InterviewIQ. Built for Panaversity Hackathon 4.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
