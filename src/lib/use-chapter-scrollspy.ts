"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { Chapter } from "@/components/ui/chapter-scrubber";

export function useChapterScrollspy(chapters: Chapter[]) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!chapters || chapters.length === 0) return;

    let rafId: number | null = null;

    const checkActive = () => {
      if (isScrollingRef.current) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Bottom of page: always highlight the last chapter
      if (scrollY + viewportHeight >= docHeight - 80) {
        setCurrentIdx(chapters.length - 1);
        return;
      }

      // Read position: 160px from viewport top (below header breathing room)
      const targetLine = 160;
      let active = 0;

      for (let i = 0; i < chapters.length; i++) {
        const el = document.getElementById(chapters[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetLine) {
          active = i;
        } else {
          break;
        }
      }

      setCurrentIdx(active);
    };

    const handleScroll = () => {
      // If we are currently smooth-scrolling from a click, debounce until scroll stops
      if (isScrollingRef.current) {
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
          isScrollingRef.current = false;
          checkActive();
        }, 140);
        return;
      }

      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkActive);
    };

    // User manual intervention (mouse wheel or touch) immediately breaks programmatic scroll lock
    const handleUserScroll = () => {
      if (isScrollingRef.current) {
        isScrollingRef.current = false;
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleUserScroll, { passive: true });
    window.addEventListener("touchmove", handleUserScroll, { passive: true });

    // Initial positioning check
    checkActive();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleUserScroll);
      window.removeEventListener("touchmove", handleUserScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [chapters]);

  const scrollToChapter = useCallback((chapter: Chapter, index: number) => {
    setCurrentIdx(index);
    isScrollingRef.current = true;
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

    // Safety timeout in case smooth scroll ends or element is already in place
    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 1200);

    const element = document.getElementById(chapter.id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return { currentIdx, scrollToChapter };
}
