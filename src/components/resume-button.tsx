"use client";

import { motion, useReducedMotion } from "motion/react";
import { motionSpring } from "@/lib/motion";

export function ResumeButton() {
  const reduce = useReducedMotion();
  const hover = reduce ? undefined : { y: -1, scale: 1.04 };
  const tap = reduce ? undefined : { scale: 0.97 };

  return (
    <motion.a
      className="home-action home-action-primary resume-button"
      href="/rohitth-padmanabhan-resume.pdf"
      download="Rohitth-Padmanabhan-Resume.pdf"
      whileHover={hover}
      whileTap={tap}
      transition={motionSpring.press}
    >
      <span>Download Resume</span>
    </motion.a>
  );
}
