"use client";

import { useState } from "react";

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

function ClientCell({
  name,
  dark,
  light,
  darkColor,
  lightColor,
}: (typeof clients)[number]) {
  const [showColor, setShowColor] = useState(false);

  return (
    <div className="client-cell" onPointerEnter={() => setShowColor(true)}>
      <span className="client-logo-motion">
        <span className="client-logo-stack">
          <img className="client-logo client-logo-mono client-logo-dark" src={dark} alt={name} />
          <img className="client-logo client-logo-mono client-logo-light" src={light} alt="" />
          {showColor ? (
            <>
              <img className="client-logo client-logo-color client-logo-dark" src={darkColor} alt="" />
              <img className="client-logo client-logo-color client-logo-light" src={lightColor} alt="" />
            </>
          ) : null}
        </span>
      </span>
    </div>
  );
}

export function ClientGrid() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <h2 id="clients-title">
        Selected <strong>teams</strong> I&apos;ve designed with
      </h2>
      <div className="client-grid">
        {clients.map((client) => (
          <ClientCell key={client.name} {...client} />
        ))}
      </div>
    </section>
  );
}
