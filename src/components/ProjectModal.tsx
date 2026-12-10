"use client";

import React, { useEffect, useRef } from "react";
import { ProjectItem } from "@/data/portfolio";
import { 
  X, 
  Github, 
  ExternalLink, 
  CheckCircle, 
  AlertTriangle, 
  Lightbulb, 
  BarChart3, 
  Layers 
} from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      closeRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
      if (project) previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const arch = project.architectureDetails;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-zinc-700 bg-background-card p-6 sm:p-8 text-zinc-100 shadow-2xl space-y-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors bg-zinc-900"
          aria-label="Close Architecture Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              {project.category}
            </span>
            <span className="px-2.5 py-1 rounded text-xs font-mono text-zinc-400 bg-zinc-800/80 border border-zinc-700/60">
              {project.date}
            </span>
            <span className="px-2.5 py-1 rounded text-xs font-mono text-cyan-400 bg-cyan-950/20 border border-cyan-500/30">
              Status: {project.status}
            </span>
          </div>

          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
            {project.title}
          </h3>
          <p className="text-sm font-mono text-zinc-400">
            {project.tagline}
          </p>
        </div>

        {/* Summary */}
        <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 text-sm text-zinc-300 leading-relaxed">
          {project.summary}
        </div>

        {/* Architecture Deep Dive Sections */}
        {arch && (
          <div className="space-y-5 border-t border-zinc-800/80 pt-5">
            {/* System Design */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                <Layers className="w-4 h-4" />
                <span>System Design & Data Pipeline Flow</span>
              </div>
              <p className="text-sm text-zinc-300 pl-6 leading-relaxed">
                {arch.systemDesign}
              </p>
            </div>

            {/* Key Technical Challenge */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Key Technical Bottleneck & Challenge</span>
              </div>
              <p className="text-sm text-zinc-300 pl-6 leading-relaxed">
                {arch.keyChallenge}
              </p>
            </div>

            {/* Engineering Decisions */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                <Lightbulb className="w-4 h-4" />
                <span>Core Architectural Decisions</span>
              </div>
              <div className="pl-6 space-y-2">
                {arch.engineeringDecisions.map((decision, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-sm text-zinc-300 leading-relaxed">
                    <span className="text-emerald-400 font-mono font-bold mt-0.5">•</span>
                    <span>{decision}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benchmarks & Metrics */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                <BarChart3 className="w-4 h-4" />
                <span>Verified Metrics & Benchmarks</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-6">
                {arch.metricsOrBenchmarks.map((metric, mIdx) => (
                  <div 
                    key={mIdx} 
                    className="p-2.5 rounded bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-200 flex items-center gap-2"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="border-t border-zinc-800/80 pt-4 space-y-2">
          <div className="text-xs font-mono text-zinc-400">Technologies Utilized:</div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-900 text-zinc-200 border border-zinc-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="border-t border-zinc-800/80 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* GitHub Button */}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-mono transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}

            {/* Live Demo Button */}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-accent-ink font-medium text-xs font-mono transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            Close Overview (ESC)
          </button>
        </div>
      </div>
    </div>
  );
}
