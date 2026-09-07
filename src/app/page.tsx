import { ClientGrid } from "@/components/client-grid";
import { HomeActions } from "@/components/home-actions";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return <div className="app-shell"><main className="content-rail"><SiteHeader /><ClientGrid /><section className="bio" aria-label="About Rohitth">
    <p>I&apos;m a <strong>Product Designer, Founder</strong> whose journey has moved through industrial systems, education, SaaS, fintech, and AI. Along the way, I grew from shaping interfaces to influencing product direction, building design systems, leading teams, and experiencing design from the founder&apos;s seat.</p>
    <p>Each chapter changed what I pay attention to: the <strong>people</strong> using the product, the <strong>business</strong> behind it, and the <strong>decisions</strong> that hold everything together.</p>
    <p>This portfolio brings those chapters together through selected work, ongoing experiments, and thoughts I&apos;m still exploring.</p>
    <p>If this way of thinking could help your team, let&apos;s talk.</p>
  </section><HomeActions /></main></div>;
}
