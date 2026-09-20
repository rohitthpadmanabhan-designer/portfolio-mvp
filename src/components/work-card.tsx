"use client";

import { motion, useReducedMotion } from "motion/react";
import { motionSpring } from "@/lib/motion";

export function WorkCard({
  title,
  description,
  image,
  imageAlt,
  href,
}: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.a
      className="work-card"
      href={href}
      whileHover={reduce ? undefined : { y: -2, scale: 1.015 }}
      whileTap={reduce ? undefined : { y: 0, scale: 0.99 }}
      whileFocus={reduce ? undefined : { y: -2, scale: 1.015 }}
      transition={motionSpring.press}
    >
      <div className="work-card-media">
        <img className="work-card-image" src={image} alt={imageAlt} width={616} height={332} />
      </div>
      <div className="work-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </motion.a>
  );
}
