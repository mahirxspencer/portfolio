"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { ArrowUp, Terminal, Shield, CheckCircle2 } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-[#27272a]/60 bg-[#07070a] text-zinc-400 font-mono text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] text-emerald-400 font-bold">
              MH
            </div>
            <div>
              {/* CRITICAL: NEVER put a period/dot after "Md" */}
              <span className="text-zinc-200 font-semibold">{portfolioData.personal.fullName}</span>
              <span className="text-zinc-400 ml-2">| {portfolioData.personal.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              GitHub
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href={portfolioData.personal.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              Email
            </a>
            <span className="text-zinc-700">•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Verification badges */}
        <div className="pt-6 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Static Export Ready (`output: 'export'`) • Zero Client Tracking • High-Craft Engineering</span>
          </div>

          <div>
            {/* CRITICAL: NEVER put a period/dot after "Md" */}
            © {new Date().getFullYear()} Md Mahir Hossain. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
