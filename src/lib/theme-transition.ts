"use client";

import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (cb: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function toggleThemeWithTransition(
  nextTheme: string,
  setTheme: (theme: string) => void,
  originEl?: HTMLElement | null
) {
  if (typeof window === "undefined") {
    setTheme(nextTheme);
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    setTheme(nextTheme);
    return;
  }

  const root = document.documentElement;
  const doc = document as ViewTransitionDocument;

  if (typeof doc.startViewTransition === "function") {
    const rect = originEl?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    root.classList.add("no-theme-transition");

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 480,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Ignore aborted transitions
      });

    transition.finished
      .finally(() => {
        root.classList.remove("no-theme-transition");
      })
      .catch(() => {
        root.classList.remove("no-theme-transition");
      });

    return;
  }

  root.classList.add("theme-transition");
  setTheme(nextTheme);
  window.setTimeout(() => {
    root.classList.remove("theme-transition");
  }, 380);
}
