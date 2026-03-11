"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-mono text-lg font-bold tracking-tight">
            CTYOLO
          </span>
          <span className="hidden sm:inline-block rounded-full bg-foreground/5 px-2.5 py-0.5 font-mono text-xs text-muted">
            v1.0.0
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/"
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-foreground/5 text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            Home
          </Link>
          <Link
            href="/toolkit"
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              pathname === "/toolkit"
                ? "bg-foreground/5 text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            Toolkit
          </Link>
          <div className="ml-3 hidden items-center gap-1.5 sm:flex">
            <span className="h-2 w-2 rounded-full bg-success" />
            <span className="font-mono text-xs text-muted">
              Operational-ish
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
