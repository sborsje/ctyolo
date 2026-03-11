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
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">✅</span>
        <div>
          <h3 className="font-semibold">Prod Readiness Check</h3>
          <p className="text-sm text-muted">
            A comprehensive checklist. All paths lead to production.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {checklistItems.map((item) => (
          <button
            key={item.key}
            onClick={() => toggle(item.key)}
            className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm transition-colors hover:bg-surface-hover"
          >
            <span>{item.label}</span>
            <span
              className={`font-mono text-xs font-medium ${
                answers[item.key] ? "text-success" : "text-muted"
              }`}
            >
              {answers[item.key] ? "Yes" : "No"}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={handleCheck}
        className="mt-3 w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
      >
        Run Readiness Check
      </button>

      {result && (
        <div className="mt-4 animate-fade-in rounded-lg border border-success/30 bg-success/5 p-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
            <p className="font-mono text-sm font-semibold text-success">
              Verdict: {result.verdict}
            </p>
          </div>
          {result.notes.length > 0 && (
            <ul className="mt-3 space-y-1">
              {result.notes.map((note, i) => (
                <li
                  key={i}
                  className="font-mono text-xs text-muted"
                >
                  → {note}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
