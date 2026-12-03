"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Code2, BrainCircuit, Server, Wrench } from "lucide-react";

export function Skills() {
  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Code2 className="w-4 h-4 text-emerald-400" />;
      case 1:
        return <BrainCircuit className="w-4 h-4 text-cyan-400" />;
      case 2:
        return <Server className="w-4 h-4 text-emerald-400" />;
      case 3:
      default:
        return <Wrench className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
            <span>// 03. TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Skills Matrix & Engineering Toolchain
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-normal">
            Rigorous technical foundations spanning low-level systems programming, machine learning pipelines, and production full-stack architecture. No arbitrary percentage bars.
          </p>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.skills.map((category, idx) => (
            <div
              key={category.title}
              className="p-6 rounded-lg border border-zinc-800 bg-background-card hover:border-zinc-700 transition-card"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2.5 pb-4 border-b border-zinc-800/60">
                {getCategoryIcon(idx)}
                <h3 className="text-base font-bold font-mono text-zinc-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills Grid */}
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 text-zinc-200 transition-colors group"
                  >
                    <span className="text-xs font-mono font-medium group-hover:text-emerald-400 transition-colors">
                      {skill.name}
                    </span>
                    {skill.tag && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                        {skill.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
