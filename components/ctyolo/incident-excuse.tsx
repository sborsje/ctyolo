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
    <div className="border border-border p-6">
      <h3 className="mb-4 font-semibold text-foreground-bright">
        Incident Excuse Generator
      </h3>
      <p className="mb-4 text-sm text-muted">
        Postmortem-ready language for resilience validation events.
      </p>

      <div className="space-y-2">
        <button
          onClick={() => {
            setExcuse(generateExcuse());
            setCopied(null);
          }}
          className="w-full border border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          Generate Postmortem Excuse
        </button>
        <button
          onClick={() => {
            setUpdate(generateExecutiveUpdate());
            setCopied(null);
          }}
          className="w-full border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-border-bright"
        >
          Generate Executive Update
        </button>
      </div>

      {excuse && (
        <div className="mt-4 animate-fade-in border border-border bg-surface p-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent/60">
            Postmortem excerpt
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">{excuse}</p>
          <button
            onClick={() => handleCopy(excuse, "excuse")}
            className="mt-3 inline-flex items-center gap-1.5 border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-foreground"
          >
            {copied === "excuse" ? (
              <>
                <svg className="h-3 w-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      )}

      {update && (
        <div className="mt-3 animate-fade-in border border-border bg-surface p-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent/60">
            Executive update
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">{update}</p>
          <button
            onClick={() => handleCopy(update, "update")}
            className="mt-3 inline-flex items-center gap-1.5 border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-foreground"
          >
            {copied === "update" ? (
              <>
                <svg className="h-3 w-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
