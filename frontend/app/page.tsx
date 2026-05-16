"use client";

import { Github } from "lucide-react";
import SentimentAnalyzer from "@/components/SentimentAnalyzer";

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      {/* Intro Banner */}
      <section
        className="flex-shrink-0"
        style={{ background: "linear-gradient(135deg, #0f0c2e 0%, #1e1b4b 30%, #3730a3 65%, #6366f1 100%)" }}
      >
        <div className="flex items-center justify-between px-8 py-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-indigo-300">
              AI Engineer
            </p>
            <h2 className="text-lg font-bold text-white leading-tight">
              Francisco Javier Guardado
            </h2>
          </div>
          <div className="bg-black/40 border border-white/10 rounded-xl px-5 py-3 max-w-lg">
            <p className="text-xs font-semibold tracking-widest uppercase text-indigo-300 mb-1">
              Tech Stack
            </p>
            <p className="text-xs font-medium text-white/90 tracking-wide leading-relaxed">
              GPT-4o-mini · OpenAI API · LangChain · FastAPI · Python · Next.js 14 · TypeScript · Tailwind CSS
            </p>
          </div>
        </div>
      </section>

      {/* Header */}
      <header className="flex-shrink-0 h-14 border-b border-surface-border flex items-center px-4 gap-3 bg-surface-card">
        <span className="font-semibold text-slate-100">ML Sentiment Analyzer</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent-light border border-accent/30">
          Machine Learning
        </span>
        <div className="flex-1" />
        <a
          href="https://github.com/franciscojavierguardado101"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          <Github className="w-4 h-4" />
          <span className="hidden sm:inline">franciscojavierguardado101</span>
        </a>
      </header>

      {/* Main */}
      <main className="flex-1 overflow-hidden">
        <SentimentAnalyzer />
      </main>
    </div>
  );
}
