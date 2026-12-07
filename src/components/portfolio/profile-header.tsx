"use client";

import Image from "next/image";
import * as React from "react";
import { USER } from "@/data/portfolio";
import { VerifiedBadge } from "./brand-mark";

export function ProfileHeader() {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % USER.flipSentences.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex border-x border-edge screen-line-after">
      <div className="relative shrink-0 border-r border-edge p-3 sm:p-4">
        <Image
          src={USER.avatarUrl}
          alt={USER.name}
          width={128}
          height={128}
          priority
          className="size-24 rounded-full bg-muted object-cover ring-1 ring-edge ring-offset-2 ring-offset-background sm:size-32"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex grow items-end justify-between border-b border-edge bg-hatch px-4 pb-1.5">
          <span className="hidden font-mono text-xs text-muted-foreground/80 sm:inline-block">
            {USER.handle}
          </span>
          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted-foreground sm:inline-flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available for work</span>
          </span>
        </div>

        <div className="flex items-center gap-2 border-b border-edge px-4 py-2">
          <h1 className="truncate text-2xl font-semibold tracking-tight sm:text-3xl">
            {USER.name}
          </h1>
          <VerifiedBadge className="size-5 shrink-0" />
        </div>

        <div className="flex h-10 items-center overflow-hidden px-4">
          <p
            key={index}
            className="animate-flip-in truncate font-mono text-xs text-muted-foreground sm:text-sm"
          >
            {USER.flipSentences[index]}
          </p>
        </div>
      </div>
    </div>
  );
}
