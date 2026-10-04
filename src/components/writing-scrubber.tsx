"use client";

import { ChapterScrubber, Chapter } from "@/components/ui/chapter-scrubber";
import { useChapterScrollspy } from "@/lib/use-chapter-scrollspy";

interface WritingScrubberProps {
  chapters: Chapter[];
}

export function WritingScrubber({ chapters }: WritingScrubberProps) {
  const { currentIdx, scrollToChapter } = useChapterScrollspy(chapters);

  return (
    <aside
      className="writing-scrubber-rail"
      aria-label="Article navigation rail"
    >
      <ChapterScrubber
        chapters={chapters}
        currentIndex={currentIdx}
        onSelect={scrollToChapter}
        side="right"
      />
    </aside>
  );
}

export default WritingScrubber;
