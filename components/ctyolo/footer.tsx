import { footerContent } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-8 text-center">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success" />
          <span className="font-mono text-xs text-muted">
            System Status: {footerContent.status}
          </span>
        </div>
        <p className="max-w-md text-xs text-muted">
          {footerContent.disclaimer}
        </p>
        <p className="text-xs text-muted/60">{footerContent.copyright}</p>
      </div>
    </footer>
  );
}
