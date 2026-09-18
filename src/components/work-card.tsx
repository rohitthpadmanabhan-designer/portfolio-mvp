"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { motionSpring } from "@/lib/motion";

export function WorkCard({ title, description, image, imageAlt, imageFit, href }: { title: string; description: string; image: string; imageAlt: string; imageFit: "wide" | "centered"; href: string }) {
  const reduce = useReducedMotion();
  return <motion.a className="work-card" href={href} whileHover={reduce ? undefined : { y: -3 }} whileTap={reduce ? undefined : { scale: .985 }} transition={motionSpring.gentle}><div className="work-card-media"><Image className="work-card-image" data-fit={imageFit} src={image} alt={imageAlt} width={480} height={363} sizes="(max-width: 720px) 100vw, 50vw" /></div><div className="work-card-copy"><h2>{title}</h2><p>{description}</p></div></motion.a>;
}
