"use client";

import { useState } from "react";
import { scoreCommitMessage } from "@/lib/scoring";

interface ScoreResult {
  confidence: number;
  signals: string[];
  verdict: string;
  badges: string[];
}

export function ConfidenceScorer() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<ScoreResult | null>(null);

  function handleScore() {
    if (!message.trim()) return;
    setResult(scoreCommitMessage(message));
  }

  function confidenceColor(score: number) {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-red-500";
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">📊</span>
        <div>
          <h3 className="font-semibold">Commit Confidence Scorer</h3>
          <p className="text-sm text-muted">
            Evaluate the production-readiness of any commit message.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="fix"
          rows={2}
          className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm placeholder:text-muted/50 focus:border-foreground/30 focus:outline-none"
        />
        <button
          onClick={handleScore}
          disabled={!message.trim()}
          className="w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:opacity-40"
        >
          Analyze Confidence
        </button>
      </div>

      {result && (
        <div className="mt-4 animate-fade-in rounded-lg border border-border bg-background p-4">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-xs text-muted">Confidence</span>
            <span
              className={`font-mono text-2xl font-bold ${confidenceColor(result.confidence)}`}
            >
              {result.confidence}%
            </span>
          </div>

          {result.badges.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {result.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-foreground/5 px-2.5 py-0.5 font-mono text-xs text-foreground"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}

          <p className="mt-3 font-mono text-xs text-muted">
            Signals: {result.signals.join(", ")}
          </p>
          <p className="mt-2 font-mono text-sm font-medium">
            {result.verdict}
          </p>
        </div>
      )}
    </div>
  );
}
