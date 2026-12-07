import { ArrowUpRight, Mail } from "lucide-react";
import { USER } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer id="contact" className="px-2">
      <div className="mx-auto max-w-5xl border-x border-edge">
        <div className="flex flex-col gap-4 border-b border-edge p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              Let&apos;s work together
            </h2>
            <p className="text-sm text-muted-foreground">
              Open for collaborations, full-stack projects, and interesting
              engineering problems.
            </p>
          </div>

          <a
            href={`mailto:${USER.email}`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" />
            <span>Get in Touch</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 px-4 py-4 font-mono text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 {USER.name}</p>

          <a
            href="#top"
            className="transition-colors hover:text-foreground"
          >
            Back to top ↑
          </a>
        </div>

        <div
          aria-hidden="true"
          className="h-8 border-t border-edge bg-hatch"
        />
      </div>
    </footer>
  );
}
