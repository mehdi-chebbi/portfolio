import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mehdi Chebbi Portfolio",
  description: "Portfolio of Mehdi Chebbi ",
  keywords: ["", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "React"],
  authors: [{ name: "Mehdi Chebbi" }],
  openGraph: {
    title: "Mehdi Chebbi Portfolio",
    description: "Mehdi Chebbi Portfolio",
    url: "Mehdi Chebbi Portfolio",
    siteName: "Mehdi Chebbi Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehdi Chebbi Portfolio",
    description: "Mehdi Chebbi Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
