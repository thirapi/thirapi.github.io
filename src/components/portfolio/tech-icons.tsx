import type { TechStackKey } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface TechIconProps extends React.SVGProps<SVGSVGElement> {
  name: TechStackKey;
}

export function TechIcon({ name, className, ...props }: TechIconProps) {
  const shared = cn("size-6 shrink-0", className);

  switch (name) {
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 11.5H12.5M10 11.5V17.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17.2 12.6C16.8 11.9 16.1 11.5 15.2 11.5C14.1 11.5 13.4 12.1 13.4 13C13.4 13.9 14.1 14.2 15.2 14.5C16.4 14.8 17.3 15.1 17.3 16.1C17.3 17 16.5 17.6 15.3 17.6C14.2 17.6 13.4 17.1 13 16.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11.2 11.5V16C11.2 17 10.6 17.6 9.6 17.6C8.9 17.6 8.3 17.3 8 16.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17.2 12.6C16.8 11.9 16.1 11.5 15.2 11.5C14.1 11.5 13.4 12.1 13.4 13C13.4 13.9 14.1 14.2 15.2 14.5C16.4 14.8 17.3 15.1 17.3 16.1C17.3 17 16.5 17.6 15.3 17.6C14.2 17.6 13.4 17.1 13 16.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case "go":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <path d="M3 10H8M2 13H6.5M4 16H7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.5 9.2C11.6 8.6 9.5 9.8 9.2 12C8.9 14.3 10.4 16.1 12.5 16.1C14 16.1 15 15.2 15.2 13.6H12.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="19" cy="12.5" rx="3" ry="3.6" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 16V8L17.5 19" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8V13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case "astro":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <path d="M9.2 3.5L5.2 15.5L9.5 13.5L12 5.5L14.5 13.5L18.8 15.5L14.8 3.5H9.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 16.5C10 18.5 11.2 19.5 12 20.5C12.8 19.5 14 18.5 14.5 16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <path d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.2 12.4 9.8C13.3 10.8 14.4 11.9 16.8 11.9C19.5 11.9 21.1 10.6 21.8 7.9C20.8 9.2 19.6 9.7 18.3 9.4C17.5 9.2 17 8.7 16.4 8.1C15.5 7.1 14.4 6 12 6ZM7.2 12.1C4.5 12.1 2.9 13.4 2.2 16.1C3.2 14.8 4.4 14.3 5.7 14.6C6.5 14.8 7 15.3 7.6 15.9C8.5 16.9 9.6 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.8 11.6 14.2C10.7 13.2 9.6 12.1 7.2 12.1Z" fill="currentColor" />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 6.5V17.5C5 19.2 8.1 20.5 12 20.5C15.9 20.5 19 19.2 19 17.5V6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case "prisma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <path d="M12.5 3L4.5 16.8L11.5 21L19.5 17.8L12.5 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12.5 3L11.5 21" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case "drizzle":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <path d="M7 13L5.5 17.5M11.5 8.5L9 16.5M15.5 11.5L13.5 18M19 6.5L16.5 14.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case "pusher":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={shared} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path d="M7.8 16.2A6 6 0 0 1 7.8 7.8M16.2 7.8A6 6 0 0 1 16.2 16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4.9 19.1A10 10 0 0 1 4.9 4.9M19.1 4.9A10 10 0 0 1 19.1 19.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
