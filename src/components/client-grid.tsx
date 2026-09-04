const clients = [
  ["Caterpillar", "/assets/caterpillar.png", "/assets/caterpillar-light.png"], ["Prudent AI", "/assets/prudent.svg", "/assets/prudent-light.svg"], ["Spendflo", "/assets/spendflo.png", "/assets/spendflo-light.png"], ["IDP Education", "/assets/idp.png", "/assets/idp-light.png"], ["Kissflow", "/assets/kissflow.png", "/assets/kissflow-light.png"], ["IppoPay", "/assets/ippopay.png", "/assets/ippopay-light.png"],
] as const;

export function ClientGrid() { return <section className="clients" aria-labelledby="clients-title"><h2 id="clients-title">Selected <strong>teams</strong> I&apos;ve designed with</h2><div className="client-grid">{clients.map(([name, darkSrc, lightSrc]) => <div className="client-cell" key={name}><img className="client-logo client-logo-dark" src={darkSrc} alt={name} /><img className="client-logo client-logo-light" src={lightSrc} alt={name} /></div>)}</div></section>; }
