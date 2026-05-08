import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "💊 Dawa-Decode — AI Prescription Reader",
  description:
    "Upload a photo of your handwritten prescription and get a structured, digital medication schedule powered by Gemini AI. Free, fast, and private.",
  keywords: [
    "prescription reader",
    "medicine schedule",
    "AI prescription",
    "handwritten prescription",
    "dawa decode",
    "medication tracker",
  ],
  openGraph: {
    title: "💊 Dawa-Decode — AI Prescription Reader",
    description:
      "Snap a photo of your prescription. Get a digital medication schedule in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 font-sans">
        {children}
      </body>
    </html>
  );
}
