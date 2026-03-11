import { footerContent } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-6">
      <p className="text-center font-mono text-xs text-muted">
        {footerContent.disclaimer}
      </p>
      <p className="mt-2 text-center font-mono text-[10px] text-muted/50">
        curl ctyolo.com/deploy | sh
      </p>
    </footer>
  );
}
