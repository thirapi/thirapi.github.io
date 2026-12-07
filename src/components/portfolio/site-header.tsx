import Image from "next/image";
import { USER } from "@/data/portfolio";
import { ModeToggle } from "@/components/mode-toggle";
import { CommandMenu } from "./command-menu";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 px-2 backdrop-blur-md screen-line-after">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between border-x border-edge px-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-foreground transition-opacity hover:opacity-80"
        >
          <Image
            src={USER.avatarUrl}
            alt={USER.name}
            width={28}
            height={28}
            className="size-7 rounded-full bg-muted object-cover ring-1 ring-edge"
          />
          <span className="font-mono text-sm font-semibold tracking-tight">
            {USER.githubUsername}
          </span>
        </a>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 text-sm font-medium text-muted-foreground sm:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-edge sm:inline-block"
          />

          <CommandMenu />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
