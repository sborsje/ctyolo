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
    <div className="border border-border p-6">
      <h3 className="mb-4 font-semibold text-foreground-bright">
        Deploy Decision Engine
      </h3>
      <p className="mb-4 text-sm text-muted">
        Leadership-grade shipping decisions in one click.
      </p>

      <button
        onClick={handleClick}
        className="w-full border border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
      >
        Should I deploy?
      </button>

      {result && (
        <div className="mt-4 animate-fade-in border border-border p-4">
          <p className="font-mono text-sm font-semibold text-accent">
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
