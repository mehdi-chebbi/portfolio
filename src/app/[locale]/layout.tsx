import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import "../globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const locales = ['en', 'fr', 'de'];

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

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Toaster />
      </body>
    </html>
  );
}