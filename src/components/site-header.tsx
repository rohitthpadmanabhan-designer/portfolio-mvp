import Link from "next/link";
import { ResumeButton } from "@/components/resume-button";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";

type HeaderVariant = "home" | "page" | "about";

function AvailabilityStatus() {
  return <div className="status"><span aria-hidden="true" />Open to roles &amp; collaborations</div>;
}

function HeaderControl({ variant }: { variant: HeaderVariant }) {
  if (variant === "home") return <AvailabilityStatus />;
  if (variant === "page") return <a className="follow-link" href="https://x.com/RohitthUX" target="_blank" rel="noreferrer">Follow me on <img src="/assets/x-fill.svg" alt="X" width="20" height="20" /></a>;
  return null;
}

export function SiteHeader({
  variant = "home",
  title,
  follow = variant === "page",
}: {
  variant?: HeaderVariant;
  title?: string;
  follow?: boolean;
}) {
  const control = <HeaderControl variant={variant} />;
  return <header className={`site-header site-header-${variant}`}>
    <div className="identity-row"><Link className="wordmark-link" href="/" aria-label="RohitthUX home"><img className="wordmark" src="/assets/wordmark.png" alt="RohitthUX" width="116" height="20" /></Link><div className="header-tools"><SocialLinks /><ThemeToggle /></div></div>
    {variant === "about" && title ? <div className="about-heading"><h1>{title}</h1><div className="about-cta"><p>Prefer the shorter version?</p><ResumeButton /></div></div> : variant === "page" ? <div className="page-intro">{follow ? <div className="intro-row">{control}</div> : null}{title ? <h1>{title}</h1> : null}</div> : <div className="intro-copy">{control}<h1>You&apos;re exploring how Rohitth thinks, designs, and builds.</h1><p>The best products feel obvious. That&apos;s the idea behind everything you&apos;ll find here.</p></div>}
  </header>;
}
