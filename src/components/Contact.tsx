"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { 
  Mail, 
  Copy, 
  Check, 
  ExternalLink, 
  Github, 
  Linkedin, 
  FileText,
  MapPin,
  ShieldCheck,
  Terminal,
  ArrowUpRight
} from "lucide-react";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-b border-zinc-800/60 bg-background/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
            <span>// 05. INITIATE CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Let's Build Resilient Systems Together
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-normal">
            Currently open to high-impact Software Development Engineer, Applied AI, and Data Engineering roles. Let's discuss system architecture, distributed engineering, or production ML deployments.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card (Primary) */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-background-card flex flex-col justify-between space-y-5 hover:border-zinc-700 transition-card group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-emerald-400">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-500/30">
                  Direct Channel
                </span>
              </div>
              <h3 className="text-base font-bold font-mono text-zinc-100">
                Email Dispatch
              </h3>
              <p className="text-xs text-zinc-400">
                Guaranteed response for engineering opportunities, technical discussions, and code walkthroughs.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800/60">
              <div className="text-xs font-mono text-zinc-200 select-all font-semibold">
                {portfolioData.personal.email}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-zinc-100 text-zinc-950 text-xs font-mono font-semibold hover:bg-emerald-400 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-zinc-950" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="p-2 rounded bg-zinc-900 text-zinc-300 hover:text-emerald-400 border border-zinc-800 hover:border-zinc-700 transition-colors"
                  title="Open mail client"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-background-card flex flex-col justify-between space-y-5 hover:border-zinc-700 transition-card group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-cyan-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800">
                  Network
                </span>
              </div>
              <h3 className="text-base font-bold font-mono text-zinc-100">
                LinkedIn Profile
              </h3>
              <p className="text-xs text-zinc-400">
                Connect for professional network outreach, references, and career milestones.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800/60">
              <div className="text-xs font-mono text-zinc-400">
                linkedin.com/in/mahirhossain
              </div>
              <a
                href={portfolioData.personal.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-mono border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <span>Open LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-background-card flex flex-col justify-between space-y-5 hover:border-zinc-700 transition-card group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-md bg-zinc-900 border border-zinc-800 text-emerald-400">
                  <Github className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800">
                  Repositories
                </span>
              </div>
              <h3 className="text-base font-bold font-mono text-zinc-100">
                GitHub Repositories
              </h3>
              <p className="text-xs text-zinc-400">
                Review source code for a webhook queue, a C++ vector index, an election dashboard, and an Android mixer.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800/60">
              <div className="text-xs font-mono text-zinc-400">
                github.com/mahirxspencer
              </div>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-mono border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <span>View GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Privacy & Location Notice Bar */}
        <div className="mt-8 p-4 rounded-lg border border-zinc-800/80 bg-background-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Privacy Guardrail: Public contact is strictly gated via email and verified profiles. This page lists no phone number or street address.</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            <span>{portfolioData.personal.location} (Open to Relocation / Remote)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
