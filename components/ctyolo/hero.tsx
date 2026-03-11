import Link from "next/link";
import { heroContent, socialProof } from "@/lib/copy";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-block rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-xs text-muted">
            Confidence-accelerated deployment tooling
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {heroContent.headline}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            {heroContent.subhead}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/toolkit"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              {heroContent.primaryCta}
            </Link>
            <Link
              href="/toolkit"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
            >
              {heroContent.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {socialProof.map((badge) => (
            <span
              key={badge}
              className="font-mono text-xs uppercase tracking-wider text-muted/70"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
