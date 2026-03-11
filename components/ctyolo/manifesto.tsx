import { manifesto } from "@/lib/copy";

export function Manifesto() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        {manifesto.map((item, i) => (
          <div
            key={i}
            className="border-b border-border py-16 last:border-b-0 sm:py-24"
          >
            <p className="text-3xl font-bold tracking-tight text-foreground-bright sm:text-4xl lg:text-5xl">
              {item.principle}
            </p>
            <p className="mt-4 text-base text-muted sm:text-lg">
              {item.subtext}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
