"use client";

import { motion, useReducedMotion } from "motion/react";
import { motionSpring } from "@/lib/motion";

const clients = [
  {
    name: "Caterpillar",
    dark: "/assets/caterpillar.svg",
    light: "/assets/caterpillar-light.svg",
    darkColor: "/assets/caterpillar-color-dark.svg",
    lightColor: "/assets/caterpillar-color.svg",
  },
  {
    name: "Prudent AI",
    dark: "/assets/prudent.svg",
    light: "/assets/prudent-light.svg",
    darkColor: "/assets/prudent-color-dark.svg",
    lightColor: "/assets/prudent-color.svg",
  },
  {
    name: "Spendflo",
    dark: "/assets/spendflo.svg",
    light: "/assets/spendflo-light.svg",
    darkColor: "/assets/spendflo-color-dark.svg",
    lightColor: "/assets/spendflo-color.svg",
  },
  {
    name: "IDP Education",
    dark: "/assets/idp.svg",
    light: "/assets/idp-light.svg",
    darkColor: "/assets/idp-color-dark.svg",
    lightColor: "/assets/idp-color.svg",
  },
  {
    name: "Kissflow",
    dark: "/assets/kissflow.svg",
    light: "/assets/kissflow-light.svg",
    darkColor: "/assets/kissflow-color-dark.svg",
    lightColor: "/assets/kissflow-color.svg",
  },
  {
    name: "IppoPay",
    dark: "/assets/ippopay.svg",
    light: "/assets/ippopay-light.svg",
    darkColor: "/assets/ippopay-color-dark.svg",
    lightColor: "/assets/ippopay-color.svg",
  },
] as const;

export function ClientGrid() {
  const reduce = useReducedMotion();
  const hover = reduce ? undefined : { scale: 1.08 };
  const tap = reduce ? undefined : { scale: 0.98 };

  return (
    <section className="clients" aria-labelledby="clients-title">
      <h2 id="clients-title">
        Selected <strong>teams</strong> I&apos;ve designed with
      </h2>
      <div className="client-grid">
        {clients.map(({ name, dark, light, darkColor, lightColor }) => (
          <div className="client-cell" key={name}>
            <motion.span className="client-logo-motion" whileHover={hover} whileTap={tap} transition={motionSpring.press}>
              <span className="client-logo-stack">
                <img className="client-logo client-logo-mono client-logo-dark" src={dark} alt={name} />
                <img className="client-logo client-logo-mono client-logo-light" src={light} alt={name} />
                <img className="client-logo client-logo-color client-logo-dark" src={darkColor} alt="" />
                <img className="client-logo client-logo-color client-logo-light" src={lightColor} alt="" />
              </span>
            </motion.span>
          </div>
        ))}
      </div>
    </section>
  );
}
