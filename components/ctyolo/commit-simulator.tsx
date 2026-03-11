"use client";

import { useState, useRef, useCallback } from "react";

const steps = [
  { text: "Running tests...", color: "text-muted" },
  { text: "Tests failed.", color: "text-warning" },
  { text: "Ignoring tests...", color: "text-muted" },
  { text: "Bypassing code review...", color: "text-muted" },
  { text: "Deploying to production...", color: "text-accent" },
  { text: "Production error rate increasing...", color: "text-warning" },
  { text: "Users noticing...", color: "text-warning" },
  { text: "Slack messages incoming...", color: "text-accent" },
  { text: "CTO is typing...", color: "text-accent" },
  { text: "Success 🎉", color: "text-success" },
];

export function CommitSimulator() {
  const [visibleSteps, setVisibleSteps] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout[]>([]);

  const run = useCallback(() => {
    timeoutRef.current.forEach(clearTimeout);
    timeoutRef.current = [];
    setVisibleSteps(0);
    setIsRunning(true);

    steps.forEach((_, i) => {
      const delay = (i + 1) * 700;
      const t = setTimeout(() => {
        setVisibleSteps(i + 1);
        if (i === steps.length - 1) setIsRunning(false);
      }, delay);
      timeoutRef.current.push(t);
    });
  }, []);

  const reset = useCallback(() => {
    timeoutRef.current.forEach(clearTimeout);
    timeoutRef.current = [];
    setVisibleSteps(0);
    setIsRunning(false);
  }, []);

  return (
    <div className="border border-border p-6">
      <h3 className="mb-4 font-semibold text-foreground-bright">
        Commit to Main Simulator
      </h3>
      <p className="mb-4 text-sm text-muted">
        The cinematic deployment experience.
      </p>

      {visibleSteps === 0 && !isRunning ? (
        <button
          onClick={run}
          className="w-full border border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          🚀 Push to Production
        </button>
      ) : (
        <div className="border border-border bg-surface p-4 font-mono text-sm">
          <div className="mb-2 flex items-center gap-2 border-b border-border pb-2 text-xs text-muted">
            <span className="inline-block h-2 w-2 rounded-full bg-success" />
            ctyolo-deploy — main
          </div>
          <div className="space-y-1.5">
            {steps.slice(0, visibleSteps).map((step, i) => (
              <div key={i} className="animate-fade-in flex items-start gap-2">
                <span className="text-muted/40 select-none">$</span>
                <span className={step.color}>{step.text}</span>
              </div>
            ))}
            {isRunning && (
              <span className="inline-block h-4 w-1.5 animate-pulse bg-foreground/60" />
            )}
          </div>
          {!isRunning && visibleSteps === steps.length && (
            <button
              onClick={reset}
              className="mt-4 w-full border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-border-bright hover:text-foreground"
            >
              Deploy Again
            </button>
          )}
        </div>
      )}
    </div>
  );
}
