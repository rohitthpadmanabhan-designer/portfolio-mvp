"use client";

import { useChapterScrollspy } from "@/lib/use-chapter-scrollspy";
import { storyChapters, storyTocItems } from "@/data/story";
import styles from "@/app/story/story.module.css";

export function StoryScrubber() {
  const { currentIdx, scrollToChapter } = useChapterScrollspy(storyChapters);

  return (
    <nav className={`story-scrubber-rail ${styles.toc}`} aria-label="The Story">
      <p className={styles.tocTitle}>The Story</p>
      <ol className={styles.tocList}>
        {storyTocItems.map((item) => {
          const chapterIndex = storyChapters.findIndex((chapter) => chapter.id === item.id);
          const isActive = chapterIndex !== -1 && chapterIndex === currentIdx;
          const chapter = chapterIndex === -1 ? null : storyChapters[chapterIndex];

          if (!chapter || !item.href) {
            return (
              <li key={item.id}>
                <span className={styles.tocItem}>{item.title}</span>
              </li>
            );
          }

          return (
            <li key={item.id}>
              <a
                href={item.href}
                className={isActive ? `${styles.tocItem} ${styles.tocItemActive}` : styles.tocItem}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToChapter(chapter, chapterIndex);
                }}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
