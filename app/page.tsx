import { Hero } from "@/components/ctyolo/hero";
import { FeatureGrid } from "@/components/ctyolo/feature-grid";
import { ValueProps } from "@/components/ctyolo/value-props";
import { Testimonials } from "@/components/ctyolo/testimonials";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <ValueProps />
      <Testimonials />

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to ship with confidence?
          </h2>
          <p className="mt-3 text-muted">
            Open the toolkit and start making faster engineering decisions
            today.
          </p>
          <div className="mt-8">
            <Link
              href="/toolkit"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-8 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Open Toolkit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
