"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { SOCIAL_LINKS, USER, type SocialLinkItem } from "@/data/portfolio";
import { GithubIcon, XIcon } from "./brand-mark";
import { Panel } from "./panel";

function SocialTileIcon({ icon }: { icon: SocialLinkItem["icon"] }) {
  switch (icon) {
    case "github":
      return <GithubIcon className="size-5" />;
    case "x":
      return <XIcon className="size-4" />;
    case "mail":
      return <Mail className="size-5" />;
    case "file":
      return <FileText className="size-5" />;
  }
}

export function SocialLinks() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(USER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${USER.email}`;
    }
  };

  return (
    <Panel>
      <h2 className="sr-only">Social Links</h2>
      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
        {SOCIAL_LINKS.map((item) => {
          const isExternal =
            item.href.startsWith("http") || item.href.endsWith(".pdf");

          if (item.icon === "mail") {
            return (
              <div
                key={item.title}
                className="group flex items-center gap-2 rounded-xl border border-edge bg-background p-3.5 transition-colors hover:bg-muted/50"
              >
                <a
                  href={item.href}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-edge bg-muted/60 text-foreground">
                    <SocialTileIcon icon={item.icon} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {item.title}
                    </p>
                    <p className="truncate font-mono text-xs text-muted-foreground">
                      {item.handle}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-edge bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            );
          }

          return (
            <a
              key={item.title}
              href={item.href}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-center gap-3.5 rounded-xl border border-edge bg-background p-3.5 transition-colors hover:bg-muted/50"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-edge bg-muted/60 text-foreground">
                <SocialTileIcon icon={item.icon} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {item.title}
                </p>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  {item.handle}
                </p>
              </div>

              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </a>
          );
        })}
      </div>
    </Panel>
  );
}
