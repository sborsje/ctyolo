"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-12 max-w-4xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-foreground hover:text-accent"
        >
          CTYOLO
        </Link>
        <Link
          href="/toolkit"
          className={`font-mono text-xs transition-colors hover:text-accent ${
            pathname?.startsWith("/toolkit") ? "text-accent" : "text-muted"
          }`}
        >
          Toolkit
        </Link>
      </div>
    </nav>
  );
}
