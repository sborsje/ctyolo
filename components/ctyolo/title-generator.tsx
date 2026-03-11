"use client";

import { useState } from "react";
import { generateTitle } from "@/lib/generators";

export function TitleGenerator() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleGenerate() {
    setTitle(generateTitle(name));
    setCopied(false);
  }

  async function handleCopy() {
    if (!title) return;
    await navigator.clipboard.writeText(title);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="border border-border p-6">
      <h3 className="mb-4 font-semibold text-foreground-bright">
        Title Generator
      </h3>
      <p className="mb-4 text-sm text-muted">
        Executive-grade titles for modern engineering leaders.
      </p>

      <div className="space-y-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/40 transition-all duration-200 focus:border-accent focus:outline-none"
        />
        <button
          onClick={handleGenerate}
          className="w-full border border-accent bg-accent/10 px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          Generate Title
        </button>
      </div>

      {title && (
        <div className="mt-4 animate-fade-in border border-border bg-surface p-5">
          <p className="font-mono text-sm font-bold text-accent">{title}</p>
          <button
            onClick={handleCopy}
            className="mt-3 inline-flex items-center gap-1.5 border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-foreground"
          >
            {copied ? (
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
                Copy title
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
