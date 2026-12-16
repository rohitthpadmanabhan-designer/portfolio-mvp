"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function StoryModeLink() {
  const pathname = usePathname();
  const active = pathname === "/story" || pathname.startsWith("/story/");

  return (
    <Link
      className="story-mode-link"
      href={active ? "/" : "/story"}
      aria-label={active ? "Turn story mode off" : "Turn story mode on"}
      aria-pressed={active}
      data-active={active || undefined}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 18.5V5C3 3.34315 4.34315 2 6 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22H6.5C4.567 22 3 20.433 3 18.5ZM19 20V17H6.5C5.67157 17 5 17.6716 5 18.5C5 19.3284 5.67157 20 6.5 20H19ZM5 15.3368C5.45463 15.1208 5.9632 15 6.5 15H19V4H6C5.44772 4 5 4.44772 5 5V15.3368Z"
          fill="currentColor"
        />
      </svg>
    </Link>
  );
}
