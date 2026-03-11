import Link from "next/link";
import { features } from "@/lib/copy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toolkit — CTYOLO",
  description: "Instruments for the vibecoding leader.",
};

export default function ToolkitPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="mb-12 text-2xl font-bold tracking-tight text-foreground-bright sm:text-3xl">
        Instruments
      </h1>

      <ul className="space-y-1 font-mono text-sm">
        {features.map((tool) => (
          <li key={tool.slug}>
            <Link
              href={`/toolkit/${tool.slug}`}
              className="block border-b border-border py-4 text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {tool.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
