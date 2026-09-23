"use client";

import { motion } from "motion/react";
import { folderFlapTransition, folderItemTransition, useFolderOpen } from "@/components/thought-folder-card";
import { motionSpring } from "@/lib/motion";

const books = {
  atomic: {
    rest: { rotate: 6, x: 0, y: 0 },
    open: { rotate: -8, x: -36, y: -48 },
    spring: motionSpring.folderPageLeft,
    src: "/assets/thoughts/atomic-habits.png",
  },
  clarity: {
    rest: { rotate: -4, x: 0, y: 0 },
    open: { rotate: 1, x: 2, y: -64 },
    spring: motionSpring.folderPageCenter,
    src: "/assets/thoughts/book-of-clarity.png",
  },
  war: {
    rest: { rotate: 2, x: 0, y: 0 },
    open: { rotate: 9, x: 40, y: -52 },
    spring: motionSpring.folderPageRight,
    src: "/assets/thoughts/art-of-war.png",
  },
} as const;

function Book({ tone }: { tone: keyof typeof books }) {
  const { open, reduce } = useFolderOpen();
  const pose = books[tone];

  return (
    <motion.div
      className={`book book-${tone}`}
      initial={false}
      animate={open ? pose.open : pose.rest}
      transition={folderItemTransition(open, reduce, pose.spring)}
    >
      <img src={pose.src} alt="" />
    </motion.div>
  );
}

export function ReadingFolder() {
  const { open, reduce } = useFolderOpen();

  return (
    <div className="reading-folder">
      <div className="reading-folder-scene">
        <img
          className="reading-folder-back"
          src="/assets/thoughts/reading-folder.png"
          alt=""
        />
        <Book tone="atomic" />
        <Book tone="clarity" />
        <Book tone="war" />
        <motion.div
          className="reading-folder-flap"
          initial={false}
          animate={{ rotateX: open ? -40 : 0 }}
          transition={folderFlapTransition(open, reduce)}
        >
          <img
            className="reading-folder-front"
            src="/assets/thoughts/reading-folder-front.svg"
            alt=""
          />
        </motion.div>
      </div>
    </div>
  );
}
