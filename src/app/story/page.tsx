import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import { StoryExperience } from "./story-experience";

const caveat = Caveat({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Story",
  description:
    "I'm Rohitth, a product designer working where complex systems meet consequential decisions. A 15-minute narrative.",
  alternates: { canonical: "/story" },
  openGraph: {
    title: "Story — rohitth.space",
    description:
      "I'm Rohitth, a product designer working where complex systems meet consequential decisions.",
    type: "website",
  },
};

export default function StoryPage() {
  return (
    <div className={caveat.variable}>
      <StoryExperience />
    </div>
  );
}
