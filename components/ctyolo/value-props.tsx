import { valueProps } from "@/lib/copy";

export function ValueProps() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Why CTYOLO
          </h2>
          <p className="mt-3 text-muted">
            Velocity-first principles for modern engineering leadership.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {valueProps.map((prop) => (
            <div key={prop.title} className="flex gap-4">
              <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-foreground/5">
                <span className="text-sm font-bold text-foreground">→</span>
              </div>
              <div>
                <h3 className="font-semibold">{prop.title}</h3>
                <p className="mt-1 text-sm text-muted">{prop.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
