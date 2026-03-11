"use client";

import { useState } from "react";
import { generateExcuse, generateExecutiveUpdate } from "@/lib/generators";

export function IncidentExcuse() {
  const [excuse, setExcuse] = useState<string | null>(null);
  const [update, setUpdate] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  async function handleCopy(text: string, type: string) {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">🛡️</span>
        <div>
          <h3 className="font-semibold">Incident Excuse Generator</h3>
          <p className="text-sm text-muted">
            Postmortem-ready language for resilience validation events.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => {
            setExcuse(generateExcuse());
            setCopied(null);
          }}
          className="w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Generate Postmortem Excuse
        </button>
        <button
          onClick={() => {
            setUpdate(generateExecutiveUpdate());
            setCopied(null);
          }}
          className="w-full rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
        >
          Generate Executive Update
        </button>
      </div>

      {excuse && (
        <div className="mt-4 animate-fade-in rounded-lg border border-border bg-background p-4">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Postmortem excerpt
          </p>
          <p className="mt-2 text-sm leading-relaxed">{excuse}</p>
          <button
            onClick={() => handleCopy(excuse, "excuse")}
            className="mt-3 rounded-md border border-border px-3 py-1 font-mono text-xs text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            {copied === "excuse" ? "Copied!" : "Copy"}
          </button>
        </div>
      )}

      {update && (
        <div className="mt-3 animate-fade-in rounded-lg border border-border bg-background p-4">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Executive update
          </p>
          <p className="mt-2 text-sm leading-relaxed">{update}</p>
          <button
            onClick={() => handleCopy(update, "update")}
            className="mt-3 rounded-md border border-border px-3 py-1 font-mono text-xs text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            {copied === "update" ? "Copied!" : "Copy"}
          </button>
        </div>
      )}
    </div>
  );
}
