"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, Award, BookOpen, CheckCircle, MapPin, Calendar } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24 border-b border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
            <span>// 04. ACADEMIC & TECHNICAL PEDIGREE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Education, Mentorship & Honors
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-normal">
            Dual computer science and applied mathematics foundations with specialized coursework in artificial intelligence, systems, and rigorous algorithmic complexity.
          </p>
        </div>

        <div className="space-y-6">
          {portfolioData.education.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-lg border border-zinc-800 bg-background-card hover:border-zinc-700 transition-card space-y-4"
            >
              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-zinc-800/60">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <GraduationCap className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-xl font-bold text-zinc-100">
                      {edu.institution}
                    </h3>
                    {edu.gpa && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        GPA: {edu.gpa}
                      </span>
                    )}
                  </div>

                  <div className="text-sm font-mono text-zinc-300">
                    {edu.degree}
                  </div>

                  {edu.specialization && (
                    <div className="text-xs font-mono text-emerald-400/90">
                      {edu.specialization}
                    </div>
                  )}

                  {edu.honors && (
                    <div className="inline-flex items-start gap-1.5 max-w-full text-xs font-mono leading-5 text-amber-300 bg-amber-950/20 px-2.5 py-1 rounded border border-amber-800/40 mt-1">
                      <Award className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-[3px]" />
                      <span>{edu.honors}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-1.5 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2 text-sm text-zinc-300 leading-relaxed">
                {edu.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Relevant Coursework */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="pt-3 border-t border-zinc-800/50 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                    <BookOpen className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Key Coursework:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2 py-0.5 rounded text-xs font-mono bg-zinc-900/80 text-zinc-300 border border-zinc-800 hover:border-zinc-700 transition-colors"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
