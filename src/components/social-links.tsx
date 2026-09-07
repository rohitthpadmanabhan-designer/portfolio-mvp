"use client";

import { motion, useReducedMotion } from "motion/react";
import { motionSpring } from "@/lib/motion";

const links = [
  {
    href: "https://www.linkedin.com/in/rohitth-padmanabhan-0a6614ba/",
    label: "LinkedIn",
    src: "/assets/linkedin.svg",
  },
  {
    href: "https://www.instagram.com/rohitth_padmanabhan",
    label: "Instagram",
    src: "/assets/instagram.svg",
  },
  {
    href: "https://x.com/RohitthUX",
    label: "X",
    src: "/assets/x.svg",
  },
] as const;

export function SocialLinks() {
  const reduce = useReducedMotion();
  const hover = reduce ? undefined : { y: -2, scale: 1.12 };
  const tap = reduce ? undefined : { scale: 0.92 };

  return (
    <nav className="social-links" aria-label="Social links">
      {links.map((link) => (
        <motion.a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={hover}
          whileTap={tap}
          transition={motionSpring.press}
        >
          <img src={link.src} alt="" width="20" height="20" />
        </motion.a>
      ))}
    </nav>
  );
}
