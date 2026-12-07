"use client";

import * as React from "react";
import { ArrowUpRight, Briefcase, ChevronDown, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Panel, PanelHeader, PanelTitle } from "./panel";

export function Experience() {
  const [expandedIds, setExpandedIds] = React.useState<string[]>(() =>
    EXPERIENCES.length > 0 ? [EXPERIENCES[0].id] : []
  );

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <Panel id="experience">
      <PanelHeader>
        <PanelTitle count={EXPERIENCES.length}>Experience</PanelTitle>
      </PanelHeader>

      <div className="divide-y divide-edge">
        {EXPERIENCES.map((exp) => {
          const isOpen = expandedIds.includes(exp.id);
          return (
            <div key={exp.id} className="p-4">
              <button
                type="button"
                onClick={() => toggleItem(exp.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-3 text-left transition-colors hover:text-foreground cursor-pointer"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
                  <Briefcase className="size-3.5" />
                </span>

                <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-sm font-semibold leading-6 tracking-tight text-foreground sm:text-base">
                      {exp.role}{" "}
                      <span className="font-normal text-muted-foreground">
                        @
                      </span>{" "}
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        ← now
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {exp.period}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="mt-3 ml-3.5 space-y-3 border-l border-edge pl-6">
                  <ul className="space-y-1.5 text-sm leading-6 text-muted-foreground">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.clients && exp.clients.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                      <span>Clients:</span>
                      {exp.clients.map((client) => (
                        <a
                          key={client.href}
                          href={client.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-foreground underline decoration-edge underline-offset-4 transition-colors hover:decoration-foreground"
                        >
                          <span>{client.name}</span>
                          <ArrowUpRight className="size-3 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-edge bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

export function Education() {
  return (
    <Panel id="education">
      <PanelHeader>
        <PanelTitle count={EDUCATION.length}>Education</PanelTitle>
      </PanelHeader>

      <div className="divide-y divide-edge">
        {EDUCATION.map((edu) => (
          <div key={edu.id} className="flex items-start gap-3 p-4">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-edge bg-muted/60 text-muted-foreground">
              <GraduationCap className="size-3.5" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold leading-6 tracking-tight sm:text-base">
                    {edu.institution}
                  </h3>
                  {edu.current && (
                    <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      ← now
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {edu.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm leading-6 text-muted-foreground">
                {edu.degree}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
