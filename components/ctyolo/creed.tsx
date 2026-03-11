import { creed } from "@/lib/copy";

export function Creed() {
  return (
    <section className="border-t border-border bg-surface px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
          {creed.map((line, i) => (
            <span key={i}>
              {line}
              {i < creed.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
