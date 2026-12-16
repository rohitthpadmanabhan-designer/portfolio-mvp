import Link from "next/link";
import { ListeningControl } from "@/components/listening-control";
import { ResumeButton } from "@/components/resume-button";
import { SocialLinks } from "@/components/social-links";
import { StoryModeLink } from "@/components/story-mode-link";
import { ThemeToggle } from "@/components/theme-toggle";

type HeaderVariant = "home" | "page" | "about";

function AvailabilityStatus() {
  return <div className="status"><span aria-hidden="true" />Open to roles &amp; collaborations</div>;
}

function HeaderControl({ variant }: { variant: HeaderVariant }) {
  if (variant === "home") return <AvailabilityStatus />;
  if (variant === "page") {
    return (
      <a className="follow-link" href="https://x.com/heyrohitth" target="_blank" rel="noreferrer" aria-label="Follow me on X">
        Follow me on{" "}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M13.878 3.90625H15.9455L11.4286 9.06875L16.7424 16.0938H12.5818L9.323 11.8331L5.59427 16.0938H3.52552L8.35678 10.5719L3.25927 3.90625H7.52553L10.4711 7.80062L13.878 3.90625ZM13.1524 14.8563H14.298L6.90302 5.07875H5.67365L13.1524 14.8563Z"
            fill="currentColor"
          />
        </svg>
      </a>
    );
  }
  return null;
}

function IdentityRow() {
  return (
    <div className="identity-row">
      <Link className="wordmark-link" href="/" aria-label="rohitth.space home">
        <img className="wordmark wordmark-dark" src="/assets/wordmark-dark.svg" alt="" width={114} height={26} />
        <img className="wordmark wordmark-light" src="/assets/wordmark-light.svg" alt="" width={114} height={26} />
      </Link>
      <div className="header-tools">
        <SocialLinks />
        <ListeningControl />
        <StoryModeLink />
        <ThemeToggle />
      </div>
    </div>
  );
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
    <IdentityRow />
    {variant === "about" && title ? <div className="about-heading"><h1>{title}</h1><div className="about-cta"><p>Prefer the shorter version?</p><ResumeButton /></div></div> : variant === "page" ? follow ? <div className="intro-row">{title ? <h1>{title}</h1> : null}{control}</div> : title ? <h1>{title}</h1> : null : <div className="intro-copy">{control}<h1>You&apos;re exploring how Rohitth thinks, designs, and builds.</h1><p>The best products feel obvious. That&apos;s the idea behind everything you&apos;ll find here.</p></div>}
  </header>;
}
