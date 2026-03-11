"use client";

import { useState } from "react";
import { generateDeployDecision } from "@/lib/generators";

export function DeployDecision() {
  const [result, setResult] = useState<{
    decision: string;
    rationale: string;
  } | null>(null);

  function handleClick() {
    setResult(generateDeployDecision());
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">🚀</span>
        <div>
          <h3 className="font-semibold">Deploy Decision Engine</h3>
          <p className="text-sm text-muted">
            Leadership-grade shipping decisions in one click.
          </p>
        </div>
      </div>

      <button
        onClick={handleClick}
        className="w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
      >
        Should I deploy?
      </button>

      {result && (
        <div className="mt-4 animate-fade-in rounded-lg border border-border bg-background p-4">
          <p className="font-mono text-sm font-semibold text-success">
            Decision: {result.decision}
          </p>
          <p className="mt-2 font-mono text-xs text-muted">
            Rationale: {result.rationale}
          </p>
        </div>
      )}
    </div>
  );
}
