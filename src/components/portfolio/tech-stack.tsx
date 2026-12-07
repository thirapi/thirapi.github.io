import { TECH_STACK } from "@/data/portfolio";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";
import { TechIcon } from "./tech-icons";

export function TechStack() {
  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle count={TECH_STACK.length}>Stack</PanelTitle>
      </PanelHeader>
      <PanelContent className="bg-dot-grid">
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
          {TECH_STACK.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              title={`${item.name} (${item.category})`}
              className="group flex flex-col items-center justify-center gap-2 rounded-lg border border-edge bg-background p-3 transition-colors hover:bg-muted/60"
            >
              <TechIcon
                name={item.key}
                className="size-6 text-foreground/80 transition-transform duration-200 group-hover:scale-110 group-hover:text-foreground"
              />
              <span className="truncate font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                {item.name}
              </span>
            </a>
          ))}
        </div>
      </PanelContent>
    </Panel>
  );
}
