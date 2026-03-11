import Link from "next/link";
import { features } from "@/lib/copy";

export function ToolkitLinks() {
  return (
    <section className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-widest text-muted">
          Instruments
        </h2>
        <ul className="space-y-1 font-mono text-sm">
          {features.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={`/toolkit/${tool.slug}`}
                className="text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {tool.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
