import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bluto.co"),
  title: "Bluto | Your day, in one place",
  description:
    "Tasks, reminders, money, workouts and notes on one Home. Type or say it once and Bluto puts it in the right place. Make your own tools, and share them with the people you live with.",
  openGraph: {
    title: "Bluto | Your day, in one place",
    description:
      "Tasks, reminders, money, workouts and notes on one Home. Say it once and Bluto files it. Free to start, no subscription.",
    url: "https://www.bluto.co",
    siteName: "Bluto",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bluto | Your day, in one place",
    description:
      "Tasks, reminders, money, workouts and notes on one Home. Say it once and Bluto files it. Free to start, no subscription.",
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
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
