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
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">🏷️</span>
        <div>
          <h3 className="font-semibold">Title Generator</h3>
          <p className="text-sm text-muted">
            Executive-grade titles for modern engineering leaders.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted/50 focus:border-foreground/30 focus:outline-none"
        />
        <button
          onClick={handleGenerate}
          className="w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
        >
          Generate Title
        </button>
      </div>

      {title && (
        <div className="mt-4 animate-fade-in rounded-lg border border-border bg-background p-4">
          <p className="font-mono text-sm font-semibold">{title}</p>
          <button
            onClick={handleCopy}
            className="mt-3 rounded-md border border-border px-3 py-1 font-mono text-xs text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            {copied ? "Copied!" : "Copy title"}
          </button>
        </div>
      )}
    </div>
  );
}
