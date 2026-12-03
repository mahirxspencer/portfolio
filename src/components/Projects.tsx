"use client";

import React, { useState } from "react";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Maximize2, 
  ChevronRight, 
  FlaskConical, 
  Layers,
  Sparkles,
  ArrowUpRight
} from "lucide-react";

type CategoryFilter = "All" | "AI & Data" | "Full-Stack" | "Systems";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showLabProjects, setShowLabProjects] = useState(false);

  const categories: CategoryFilter[] = ["All", "AI & Data", "Full-Stack", "Systems"];

  const filteredProjects = portfolioData.projects.filter((proj) => {
    if (activeCategory === "All") return true;
    return proj.categories.includes(activeCategory);
  });

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-zinc-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400">
              <span>// 02. FEATURED PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
              Systems, Applied AI & Data Engineering
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl font-normal">
              Production-oriented software: low-level C network concurrency, 2.5M-record geospatial ETL, leak-free financial ML pipelines, and full-stack systems.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg border border-zinc-800 bg-background-card shrink-0 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-zinc-800 text-emerald-400 font-semibold border border-zinc-700/80 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col rounded-lg border border-zinc-800 bg-background-card hover:border-zinc-700 hover:bg-background-elevated transition-card overflow-hidden group"
            >
              {/* Card Header */}
              <div className="p-6 pb-4 border-b border-zinc-800/60 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {project.category}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-400 bg-zinc-800/60 border border-zinc-700/40">
                      {project.date}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-zinc-400">
                    {project.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1 leading-snug">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Card Body: Highlights */}
              <div className="p-6 pt-4 flex-1 space-y-3">
                <div className="space-y-2 text-xs sm:text-sm text-zinc-300">
                  {project.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tech Stack & Actions */}
              <div className="p-6 pt-0 space-y-4">
                {/* Tech pills */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/50">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    {/* GitHub Repo */}
                    {project.githubUrl && project.githubUrl !== "#" ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition-colors border border-zinc-700/60"
                        title="View GitHub repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    ) : (
                      <span 
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 text-xs font-mono border border-zinc-800 cursor-help"
                        title="Repository link can be updated in src/data/portfolio.ts"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repo (Config)</span>
                      </span>
                    )}

                    {/* Live Demo */}
                    {project.liveUrl && project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 text-xs font-mono transition-colors border border-emerald-500/30"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>

                  {/* Architecture Deep Dive Modal Trigger */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Architecture Dive</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Lab & Upcoming Projects Toggle */}
        <div className="mt-12 pt-8 border-t border-zinc-800/60">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-mono font-semibold text-zinc-200 uppercase tracking-wider">
                Engineering Lab & Active Prototypes
              </h3>
            </div>

            <button
              onClick={() => setShowLabProjects(!showLabProjects)}
              className="text-xs font-mono text-zinc-400 hover:text-zinc-200 px-3 py-1.5 rounded border border-zinc-800 bg-background-card transition-colors"
            >
              {showLabProjects ? "Hide Lab Prototypes" : "View Lab Prototypes (3)"}
            </button>
          </div>

          {showLabProjects && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 animate-in fade-in duration-200">
              {portfolioData.inProgressProjects.map((labProj) => (
                <div
                  key={labProj.id}
                  className="p-5 rounded-lg border border-zinc-800/80 bg-background-card space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/30 text-cyan-400 border border-cyan-800/40">
                      {labProj.category}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">In Development</span>
                  </div>

                  <h4 className="text-base font-bold text-zinc-100 font-mono">
                    {labProj.title}
                  </h4>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {labProj.description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {labProj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Deep Dive Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
