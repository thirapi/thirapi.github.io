"use client";

import * as React from "react";
import { ArrowUpRight, FolderGit2, Lock } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./brand-mark";
import { Panel, PanelHeader, PanelTitle } from "./panel";

const CATEGORIES: ProjectCategory[] = ["All", "Web", "Backend", "AI"];

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<ProjectCategory>("All");

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Panel id="projects">
      <PanelHeader className="flex flex-wrap items-center justify-between gap-2">
        <PanelTitle count={filteredProjects.length}>Projects</PanelTitle>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs"
        >
          {CATEGORIES.map((category, idx) => {
            const isActive = selectedCategory === category;
            return (
              <React.Fragment key={category}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="select-none text-muted-foreground/40"
                  >
                    /
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-1 py-0.5 transition-colors cursor-pointer",
                    isActive
                      ? "font-medium text-foreground underline underline-offset-4"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </PanelHeader>

      <div className="divide-y divide-edge">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="flex items-start gap-3.5 p-4 transition-colors hover:bg-muted/30"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-edge bg-muted/60 text-muted-foreground">
              <FolderGit2 className="size-4" />
            </span>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <h3 className="font-mono text-sm font-semibold leading-7 text-foreground sm:text-base">
                    {project.title}
                  </h3>
                  <span className="rounded border border-edge bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {project.period}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      title="GitHub Repository"
                      className="inline-flex size-7 items-center justify-center rounded-md border border-edge bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <GithubIcon className="size-3.5" />
                    </a>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      title="Live Demo"
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-edge bg-background px-2 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  )}

                  {!project.repo && !project.link && (
                    <span className="inline-flex h-7 items-center gap-1 rounded-md border border-edge bg-muted/40 px-2 font-mono text-[11px] text-muted-foreground">
                      <Lock className="size-3" />
                      <span>Private</span>
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-edge bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
