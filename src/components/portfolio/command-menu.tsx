"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  GraduationCap,
  Hash,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { USER } from "@/data/portfolio";
import { toggleThemeWithTransition } from "@/lib/theme-transition";
import { GithubIcon, XIcon } from "./brand-mark";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  group: "Sections" | "Actions" | "Links";
  keywords?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const scrollToSection = React.useCallback((id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleCopyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(USER.email);
      setCopiedEmail(true);
      window.setTimeout(() => {
        setCopiedEmail(false);
        setOpen(false);
      }, 650);
    } catch {
      window.location.href = `mailto:${USER.email}`;
      setOpen(false);
    }
  }, []);

  const items: CommandItem[] = React.useMemo(
    () => [
      {
        id: "overview",
        label: "Overview",
        group: "Sections",
        keywords: "home profile intro",
        icon: <Hash className="size-4" />,
        onSelect: () => scrollToSection("overview"),
      },
      {
        id: "about",
        label: "About",
        group: "Sections",
        keywords: "bio philosophy quote",
        icon: <User className="size-4" />,
        onSelect: () => scrollToSection("about"),
      },
      {
        id: "stack",
        label: "Stack",
        group: "Sections",
        keywords: "tech skills typescript go nextjs react",
        icon: <Code2 className="size-4" />,
        onSelect: () => scrollToSection("stack"),
      },
      {
        id: "experience",
        label: "Experience",
        group: "Sections",
        keywords: "work career exantara kazeem",
        icon: <Briefcase className="size-4" />,
        onSelect: () => scrollToSection("experience"),
      },
      {
        id: "education",
        label: "Education",
        group: "Sections",
        keywords: "university school udinus",
        icon: <GraduationCap className="size-4" />,
        onSelect: () => scrollToSection("education"),
      },
      {
        id: "projects",
        label: "Projects",
        group: "Sections",
        keywords: "62ch aternos komunikasi portfolio",
        icon: <FolderGit2 className="size-4" />,
        onSelect: () => scrollToSection("projects"),
      },
      {
        id: "contact",
        label: "Contact",
        group: "Sections",
        keywords: "email footer reach out",
        icon: <Mail className="size-4" />,
        onSelect: () => scrollToSection("contact"),
      },
      {
        id: "copy-email",
        label: copiedEmail
          ? `Copied ${USER.email}`
          : `Copy Email (${USER.email})`,
        group: "Actions",
        keywords: "clipboard mail",
        icon: copiedEmail ? (
          <Check className="size-4 text-emerald-500" />
        ) : (
          <Copy className="size-4" />
        ),
        onSelect: () => {
          void handleCopyEmail();
        },
      },
      {
        id: "toggle-theme",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        group: "Actions",
        keywords: "theme appearance dark light",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          ),
        onSelect: () => {
          const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
          setOpen(false);
          toggleThemeWithTransition(nextTheme, setTheme);
        },
      },
      {
        id: "resume",
        label: "Download Resume (PDF)",
        group: "Actions",
        keywords: "cv pdf",
        icon: <FileText className="size-4" />,
        onSelect: () => {
          window.open(USER.resumeUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "github",
        label: "GitHub (@thirapi)",
        group: "Links",
        keywords: "code repositories",
        icon: <GithubIcon className="size-4" />,
        onSelect: () => {
          window.open(
            `https://github.com/${USER.githubUsername}`,
            "_blank",
            "noopener,noreferrer"
          );
          setOpen(false);
        },
      },
      {
        id: "x",
        label: "X (@faiqthirapi)",
        group: "Links",
        keywords: "twitter social",
        icon: <XIcon className="size-4" />,
        onSelect: () => {
          window.open(
            "https://x.com/faiqthirapi",
            "_blank",
            "noopener,noreferrer"
          );
          setOpen(false);
        },
      },
    ],
    [copiedEmail, handleCopyEmail, resolvedTheme, scrollToSection, setTheme]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.keywords && item.keywords.toLowerCase().includes(q))
    );
  }, [items, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  };

  const groups: Array<CommandItem["group"]> = ["Sections", "Actions", "Links"];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="inline-flex h-8 items-center gap-2 rounded-full border border-edge bg-muted/50 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
      >
        <Search className="size-3.5" />
        <span className="hidden sm:inline font-mono text-[11px]">Search</span>
        <kbd className="hidden sm:inline-flex items-center rounded border border-edge bg-background px-1 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-background/80 px-4 pt-[14vh] backdrop-blur-xs"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-edge bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-edge px-3.5 py-2.5">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command menu"
                className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-muted-foreground">
                  No results found.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter(
                    (item) => item.group === group
                  );
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {group}
                      </p>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.indexOf(item);
                          const isActive = flatIdx === activeIndex;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={item.onSelect}
                              className={cn(
                                "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors cursor-pointer",
                                isActive
                                  ? "bg-muted text-foreground"
                                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                              )}
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="text-muted-foreground">
                                  {item.icon}
                                </span>
                                <span>{item.label}</span>
                              </span>
                              {item.group === "Links" && (
                                <ArrowUpRight className="size-3.5 text-muted-foreground" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-edge bg-muted/40 px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
