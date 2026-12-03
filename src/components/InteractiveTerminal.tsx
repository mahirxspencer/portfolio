"use client";

import React, { useState, useRef, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, RefreshCw } from "lucide-react";

interface HistoryEntry {
  command: string;
  output: string;
}

export function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      command: "metrics",
      output: portfolioData.terminal.commands["metrics"],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalScreenRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const availableCommands = Object.keys(portfolioData.terminal.commands);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const response = portfolioData.terminal.commands[trimmed] || 
      `Command not found: '${trimmed}'. Type 'help' to see available commands.`;

    setHistory((prev) => [...prev, { command: trimmed, output: response }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    }
  };

  useEffect(() => {
    // Prevent scrolling on initial page mount so the page stays at the hero top
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Scroll only the internal terminal container, never the outer window
    if (terminalScreenRef.current) {
      terminalScreenRef.current.scrollTop = terminalScreenRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <section className="py-12 border-b border-zinc-800/60 bg-background/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-lg border border-zinc-800 bg-background-card shadow-2xl overflow-hidden">
          {/* Terminal Window Header */}
          <div className="px-4 py-3 bg-background-card border-b border-zinc-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              <div className="ml-3 flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>mahir@denver: ~ (posix-sh)</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-zinc-400 hidden sm:block">
              Interactive Systems Console
            </div>
          </div>

          {/* Quick Command Chips */}
          <div className="px-4 py-2.5 bg-background-elevated border-b border-zinc-800/50 flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-zinc-400">Quick run:</span>
            {availableCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => executeCommand(cmd)}
                className="px-2 py-0.5 rounded bg-zinc-800/80 hover:bg-emerald-500/20 hover:text-emerald-300 text-zinc-300 border border-zinc-700/60 transition-colors"
              >
                {cmd}
              </button>
            ))}
            <button
              onClick={() => executeCommand("clear")}
              className="ml-auto px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800 flex items-center gap-1 transition-colors"
              title="Clear terminal"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              <span>clear</span>
            </button>
          </div>

          {/* Terminal Screen Body */}
          <div 
            ref={terminalScreenRef}
            className="p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-3 min-h-[200px] max-h-[340px] overflow-y-auto"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="text-zinc-400 text-xs pb-1 border-b border-zinc-800/40">
              {portfolioData.terminal.welcomeMessage}
            </div>

            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-zinc-300">
                  <span className="text-emerald-400">mahir@denver:~$</span>
                  <span className="font-semibold text-zinc-100">{entry.command}</span>
                </div>
                <div className="text-zinc-300 pl-4 border-l-2 border-emerald-500/30 whitespace-pre-wrap leading-relaxed">
                  {entry.output}
                </div>
              </div>
            ))}

            {/* Live Command Prompt */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-emerald-400 font-mono text-xs sm:text-sm">mahir@denver:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type command (e.g. 'stack' or 'projects') and hit enter..."
                className="flex-1 bg-transparent border-none outline-none text-zinc-100 font-mono text-xs sm:text-sm placeholder:text-zinc-600"
              />
              <button
                onClick={() => executeCommand(input)}
                aria-label="Send terminal command"
                className="text-zinc-500 hover:text-emerald-400 transition-colors p-1"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
