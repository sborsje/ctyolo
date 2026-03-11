"use client";

import { openingContent } from "@/lib/copy";
import { ScrambledText } from "@/components/ui/scrambled-text";

export function Opening() {
  return (
    <section className="flex min-h-[90vh] flex-col items-center justify-center px-6">
      <h1 className="text-center text-6xl font-bold tracking-tighter sm:text-8xl lg:text-9xl">
        <ScrambledText radius={150}>CTYOLO</ScrambledText>
      </h1>
      <p className="mt-6 text-center text-lg text-foreground sm:text-xl lg:text-2xl">
        <ScrambledText radius={100}>{openingContent.declaration}</ScrambledText>
      </p>
    </section>
  );
}
