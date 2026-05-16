import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ML Sentiment Analyzer — Francisco Javier Guardado",
  description: "Real-time sentiment analysis using GPT-4o-mini with structured output. Classifies text as Positive, Negative, or Neutral with confidence scores.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface text-slate-200 antialiased">{children}</body>
    </html>
  );
}
