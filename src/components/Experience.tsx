"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

export function Experience() {
  // Respect candidate's show toggle
  const visibleExperiences = portfolioData.experiences.filter((exp) => exp.show !== false);

  return (
    <section id="experience" className="py-16 md:py-24 border-b border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
            <span>// 01. WORK EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Engineering & Industry Track Record
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-normal">
            Production engineering across enterprise AI pods, quantitative data analytics, low-latency LLM inference, and automated data pipelines.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-zinc-800 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10">
          {visibleExperiences.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-zinc-700 bg-background group-hover:border-emerald-400 group-hover:bg-emerald-500 transition-colors" />

              {/* Card Container */}
              <div className="p-6 rounded-lg border border-zinc-800 bg-background-card hover:border-zinc-700 hover:bg-background-elevated transition-card">
                {/* Header row: Company, Role, Badges, Dates */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-zinc-800/60">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {exp.company}
                      </h3>
                      {exp.badge && (
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {exp.badge}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-400 bg-zinc-800/60 border border-zinc-700/40">
                        {exp.type}
                      </span>
                    </div>

                    <div className="text-sm font-medium font-mono text-zinc-300 mt-1">
                      {exp.role}
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs font-mono text-zinc-400">
                    <div className="flex items-center gap-1.5 bg-zinc-900/80 px-2 py-1 rounded border border-zinc-800">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullets & Impact */}
                <div className="mt-4 space-y-2.5 text-sm text-zinc-300">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-5 pt-4 border-t border-zinc-800/40 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-zinc-400 mr-1">Stack:</span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-900/80 text-zinc-300 border border-zinc-800 hover:border-zinc-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
