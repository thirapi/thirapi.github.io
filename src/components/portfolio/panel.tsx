import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PanelProps extends React.ComponentPropsWithoutRef<"section"> {
  children: ReactNode;
}

export function Panel({ className, children, ...props }: PanelProps) {
  return (
    <section
      className={cn(
        "border-x border-edge screen-line-before screen-line-after",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

interface PanelHeaderProps extends React.ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}

export function PanelHeader({
  className,
  children,
  ...props
}: PanelHeaderProps) {
  return (
    <div
      className={cn("border-b border-edge px-4 py-2", className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface PanelTitleProps extends React.ComponentPropsWithoutRef<"h2"> {
  count?: number;
  children: ReactNode;
}

export function PanelTitle({
  className,
  count,
  children,
  ...props
}: PanelTitleProps) {
  return (
    <h2
      className={cn(
        "flex items-baseline gap-1.5 text-2xl font-semibold tracking-tight sm:text-3xl",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {typeof count === "number" && (
        <sup className="font-mono text-xs font-normal text-muted-foreground">
          ({count})
        </sup>
      )}
    </h2>
  );
}

interface PanelContentProps extends React.ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}

export function PanelContent({
  className,
  children,
  ...props
}: PanelContentProps) {
  return (
    <div className={cn("p-4", className)} {...props}>
      {children}
    </div>
  );
}

export function Separator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-8 w-full border-x border-edge bg-hatch screen-line-after",
        className
      )}
      {...props}
    />
  );
}
