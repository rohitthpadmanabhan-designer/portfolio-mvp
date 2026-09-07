"use client";

import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { motionSpring } from "@/lib/motion";

export function HomeActions() {
  const reduce = useReducedMotion();
  const hover = reduce ? undefined : { y: -1, scale: 1.04 };
  const tap = reduce ? undefined : { scale: 0.97 };

  return (
    <div className="home-actions">
      <motion.a
        className="home-action home-action-primary"
        href="https://calendar.notion.so/meet/rpadmanabhan/748h4yk8"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={hover}
        whileTap={tap}
        transition={motionSpring.press}
      >
        <span>Book a Call</span>
        <ChevronRight aria-hidden="true" />
      </motion.a>
      <Button
        variant="secondary"
        nativeButton={false}
        className="home-action-secondary rounded-[8px] active:translate-y-0"
        render={
          <a
            href="/rohitth-padmanabhan-resume.pdf"
            download="Rohitth-Padmanabhan-Resume.pdf"
          />
        }
      >
        <span>Download Resume</span>
      </Button>
    </div>
  );
}
