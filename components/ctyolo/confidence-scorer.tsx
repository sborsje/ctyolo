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
    if (score >= 80) return "text-accent";
    if (score >= 60) return "text-warning";
    return "text-muted";
  }

  return (
    <div className="border border-border p-6">
      <h3 className="mb-4 font-semibold text-foreground-bright">
        Commit Confidence Scorer
      </h3>
      <p className="mb-4 text-sm text-muted">
        Evaluate the production-readiness of any commit message.
      </p>

      <div className="space-y-3">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="fix"
          rows={2}
          className="w-full resize-none border border-border bg-surface px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted/40 focus:border-accent focus:outline-none"
        />
        <button
          onClick={handleScore}
          disabled={!message.trim()}
          className="w-full border border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/20 disabled:opacity-30"
        >
          Analyze Confidence
        </button>
      </div>

      {result && (
        <div className="mt-4 animate-fade-in border border-border bg-surface p-5">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-muted">Confidence</span>
            <span
              className={`font-mono text-3xl font-bold ${confidenceColor(result.confidence)}`}
            >
              {result.confidence}%
            </span>
          </div>

          {result.badges.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {result.badges.map((badge) => (
                <span
                  key={badge}
                  className="border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 border-t border-border" />

          <p className="mt-3 font-mono text-xs text-muted">
            Signals: {result.signals.join(", ")}
          </p>
          <p className="mt-2 font-mono text-sm font-medium text-foreground">
            {result.verdict}
          </p>
        </div>
      )}
    </div>
  );
}
