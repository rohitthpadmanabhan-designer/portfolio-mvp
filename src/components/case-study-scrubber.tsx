"use client";

import { ChapterScrubber, Chapter } from "@/components/ui/chapter-scrubber";
import { useChapterScrollspy } from "@/lib/use-chapter-scrollspy";

interface CaseStudyScrubberProps {
  chapters: Chapter[];
}

export function CaseStudyScrubber({ chapters }: CaseStudyScrubberProps) {
  const { currentIdx, scrollToChapter } = useChapterScrollspy(chapters);

  return (
    <aside
      className="case-study-scrubber-rail"
      aria-label="Case study navigation rail"
    >
      <ChapterScrubber
        chapters={chapters}
        currentIndex={currentIdx}
        onSelect={scrollToChapter}
        side="left"
      />
    </aside>
  );
}

export default CaseStudyScrubber;
