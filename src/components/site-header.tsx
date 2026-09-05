import Link from "next/link";
import { ChevronRight, CloudDownload } from "lucide-react";
import { ResumeButton } from "@/components/resume-button";
import { ThemeToggle } from "@/components/theme-toggle";

type HeaderVariant = "home" | "page" | "about";

function HomeActions() {
  return <div className="home-actions">
    <a className="home-action home-action-primary" href="mailto:hello@rohitthux.com"><span>Book a Call</span><ChevronRight aria-hidden="true" /></a>
    <a className="home-action home-action-secondary" href="/rohitth-padmanabhan-resume.pdf" download="Rohitth-Padmanabhan-Resume.pdf"><span>Resume</span><CloudDownload aria-hidden="true" /></a>
  </div>;
}

function HeaderControl({ variant }: { variant: HeaderVariant }) {
  if (variant === "home") return <HomeActions />;
  if (variant === "page") return <a className="follow-link" href="#x">Follow me on <img src="/assets/x-fill.svg" alt="" width="20" height="20" /></a>;
  return <div className="status status-success"><span aria-hidden="true" />Open to roles &amp; collaborations</div>;
}

export function SiteHeader({ variant = "home", title }: { variant?: HeaderVariant; title?: string }) {
  return <header className={`site-header site-header-${variant}`}>
    <div className="identity-row"><Link className="wordmark-link" href="/" aria-label="RohitthUX home"><img className="wordmark" src="/assets/wordmark.png" alt="RohitthUX" width="116" height="20" /></Link><nav className="social-links" aria-label="Social links"><a href="#linkedin" aria-label="LinkedIn"><img src="/assets/linkedin.svg" alt="" width="20" height="20" /></a><a href="#instagram" aria-label="Instagram"><img src="/assets/instagram.svg" alt="" width="20" height="20" /></a><a href="#x" aria-label="X"><img src="/assets/x.svg" alt="" width="20" height="20" /></a></nav></div>
    <div className="intro-row"><HeaderControl variant={variant} /><ThemeToggle /></div>
    {variant === "about" && title ? <div className="about-heading"><h1>{title}</h1><div className="about-cta"><p>Prefer the shorter version?</p><ResumeButton /></div></div> : variant === "page" && title ? <h1>{title}</h1> : <div className="intro-copy"><h1>You&apos;re exploring how Rohitth thinks, designs, and builds.</h1><p>The best products feel obvious. That&apos;s the idea behind everything you&apos;ll find here.</p></div>}
  </header>;
}
