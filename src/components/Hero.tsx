"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { 
  ArrowDown, 
  FileText, 
  Copy, 
  Check, 
  MapPin, 
  Sparkles, 
  Github, 
  Linkedin,
  Mail,
  Cpu,
  Database,
  Terminal as TerminalIcon,
  Layers
} from "lucide-react";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-zinc-800/60">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-emerald-500/[0.04] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        {/* Status Pill & Location */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{portfolioData.hero.badge}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 text-xs font-mono">
            <MapPin className="w-3 h-3 text-zinc-500" />
            <span>{portfolioData.personal.location}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">Open to Relocation / NYC</span>
          </div>
        </div>

        {/* Candidate Identity */}
        <div className="space-y-4 max-w-4xl">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-100">
              {/* CRITICAL: NEVER put a period/dot after "Md" */}
              <span className="text-zinc-100">{portfolioData.personal.fullName}</span>
            </h1>
            <p className="text-xl sm:text-2xl font-mono text-emerald-400/90 font-medium tracking-tight">
              {portfolioData.hero.headline}
            </p>
          </div>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl font-normal">
            {portfolioData.hero.subheadline}
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-100 text-zinc-900 font-medium text-sm hover:bg-emerald-400 hover:text-zinc-950 transition-all shadow-sm"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-700 bg-zinc-900/80 text-zinc-200 font-medium text-sm hover:border-zinc-500 hover:bg-zinc-800 transition-all"
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>Download Resume</span>
          </a>

          {/* 1-Click Copy Email */}
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-sm font-mono hover:border-zinc-700 hover:text-zinc-100 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Email Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-zinc-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          {/* Social Links */}
          <div className="flex items-center gap-2 ml-auto sm:ml-0">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              aria-label="Mail To"
              className="p-2.5 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Proof Pills Bento Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800/60">
          <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Systems & Impact Metrics</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioData.hero.proofPills.map((pill, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-zinc-800/90 bg-background-card hover:border-zinc-700 hover:bg-background-elevated transition-card group relative"
              >
                <div className="text-2xl font-bold font-mono text-zinc-100 group-hover:text-emerald-400 transition-colors">
                  {pill.metric}
                </div>
                <div className="text-xs font-medium text-emerald-400/90 font-mono mt-1">
                  {pill.label}
                </div>
                <div className="text-xs text-zinc-400 mt-1 leading-snug">
                  {pill.context}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
