"use client";

import * as React from "react";
import { Clock, Code2, Globe, GraduationCap, MapPin } from "lucide-react";
import { USER } from "@/data/portfolio";
import { Panel } from "./panel";

export function Overview() {
  const [timeStr, setTimeStr] = React.useState<string | null>(null);

  React.useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: USER.timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setTimeStr(`${formatted} WIB (UTC+7)`);
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <Panel id="overview">
      <h2 className="sr-only">Overview</h2>
      <div className="divide-y divide-edge">
        <div className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-40">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
              <Code2 className="size-3.5" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Role
            </span>
          </div>
          <p className="min-w-0 font-mono text-sm leading-6 text-foreground">
            {USER.role} @ <span className="font-semibold">{USER.company}</span>
          </p>
        </div>

        <div className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-40">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
              <GraduationCap className="size-3.5" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Education
            </span>
          </div>
          <p className="min-w-0 font-mono text-sm leading-6 text-foreground">
            {USER.education}
          </p>
        </div>

        <div className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-40">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
              <MapPin className="size-3.5" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Location
            </span>
          </div>
          <p className="min-w-0 font-mono text-sm leading-6 text-foreground">
            {USER.location}
          </p>
        </div>

        <div className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-40">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
              <Clock className="size-3.5" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Local Time
            </span>
          </div>
          <p className="min-w-0 font-mono text-sm leading-6 tabular-nums text-foreground">
            {timeStr ?? "--:--:-- WIB (UTC+7)"}
          </p>
        </div>

        <div className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex w-full shrink-0 items-center gap-2.5 sm:w-40">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
              <Globe className="size-3.5" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Website
            </span>
          </div>
          <p className="min-w-0 font-mono text-sm leading-6 text-foreground">
            <a
              href={USER.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-edge underline-offset-4 transition-colors hover:decoration-foreground"
            >
              {USER.websiteDisplay}
            </a>
          </p>
        </div>
      </div>
    </Panel>
  );
}
