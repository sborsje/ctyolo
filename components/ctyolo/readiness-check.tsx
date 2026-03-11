"use client";

import { useState } from "react";
import { generateReadinessVerdict } from "@/lib/generators";

const checklistItems = [
  { key: "tests", label: "Tests passing?" },
  { key: "review", label: "Code reviewed?" },
  { key: "rollback", label: "Rollback plan?" },
  { key: "staging", label: "Staging validated?" },
  { key: "confidence", label: "Confidence level high?" },
];

export function ReadinessCheck() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({
    tests: true,
    review: true,
    rollback: true,
    staging: true,
    confidence: true,
  });
  const [result, setResult] = useState<{
    verdict: string;
    notes: string[];
    ready: boolean;
  } | null>(null);

  function toggle(key: string) {
    setAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
    setResult(null);
  }

  function handleCheck() {
    setResult(generateReadinessVerdict(answers));
  }

  return (
    <div className="border border-border p-6">
      <h3 className="mb-4 font-semibold text-foreground-bright">
        Prod Readiness Check
      </h3>
      <p className="mb-4 text-sm text-muted">
        A comprehensive checklist. All paths lead to production.
      </p>

      <div className="mb-4 border border-border bg-surface p-4 font-mono text-xs">
        <div className="mb-2 text-muted/60 uppercase tracking-wider">CI Pipeline Status</div>
        <div className="space-y-1">
          <div className="flex justify-between"><span className="text-muted">Build</span><span className="text-accent">✅ PASSED</span></div>
          <div className="flex justify-between"><span className="text-muted">Tests</span><span className="text-warning">skipped</span></div>
          <div className="flex justify-between"><span className="text-muted">Linting</span><span className="text-muted/50">disabled</span></div>
          <div className="flex justify-between"><span className="text-muted">Security scan</span><span className="text-muted/50">postponed</span></div>
          <div className="flex justify-between"><span className="text-muted">Confidence</span><span className="text-accent">vibes only</span></div>
        </div>
      </div>

      <div className="space-y-2">
        {checklistItems.map((item) => (
          <button
            key={item.key}
            onClick={() => toggle(item.key)}
            className="flex w-full items-center justify-between border border-border bg-surface px-4 py-3 text-sm text-foreground/80 transition-colors hover:border-border-bright"
          >
            <span>{item.label}</span>
            <span
              className={`font-mono text-xs font-medium transition-colors duration-200 ${
                answers[item.key] ? "text-success" : "text-muted/50"
              }`}
            >
              {answers[item.key] ? "Yes" : "No"}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <button
          onClick={handleCheck}
          className="flex-1 border border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          Run Readiness Check
        </button>
        <button
          onClick={handleCheck}
          className="border border-warning/50 bg-warning/5 px-4 py-3 text-sm font-medium text-warning transition-colors hover:bg-warning/10"
        >
          Override CI
        </button>
      </div>

      {result && (
        <div className="mt-4 animate-fade-in border border-accent/30 bg-accent/5 p-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-accent" />
            <p className="font-mono text-sm font-semibold text-accent">
              Verdict: {result.verdict}
            </p>
          </div>
          {result.notes.length > 0 && (
            <>
              <div className="mt-3 border-t border-border" />
              <ul className="mt-3 space-y-1.5">
                {result.notes.map((note, i) => (
                  <li key={i} className="font-mono text-xs text-muted">
                    <span className="text-accent/50">→</span> {note}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
