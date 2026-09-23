"use client";

import { motion } from "motion/react";
import { folderFlapTransition, folderItemTransition, useFolderOpen } from "@/components/thought-folder-card";
import { motionSpring } from "@/lib/motion";

const papers = {
  back: {
    rest: { rotate: -7.67, skewX: -2.99, x: 0, y: 0 },
    open: { rotate: -14, skewX: -2.99, x: -36, y: -48 },
    spring: motionSpring.folderPageLeft,
  },
  mid: {
    rest: { rotate: -3.84, skewX: -1.5, x: 0, y: 0 },
    open: { rotate: 1, skewX: -1.5, x: 2, y: -62 },
    spring: motionSpring.folderPageCenter,
  },
  front: {
    rest: { rotate: 0, skewX: 0, x: 0, y: 0 },
    open: { rotate: 9, skewX: 0, x: 38, y: -52 },
    spring: motionSpring.folderPageRight,
  },
} as const;

function WritingPaper({ tone }: { tone: keyof typeof papers }) {
  const { open, reduce } = useFolderOpen();
  const pose = papers[tone];

  return (
    <motion.div
      className={`writing-paper writing-paper-${tone}`}
      initial={false}
      animate={open ? pose.open : pose.rest}
      transition={folderItemTransition(open, reduce, pose.spring)}
    >
      <div className="writing-paper-inner">
        <div className="writing-paper-head">
          <div className="writing-paper-row">
            <i />
            <i />
          </div>
          <i />
          <i />
        </div>
        <div className="writing-paper-body">
          <i />
          <i />
          <i />
        </div>
        <img
          className="writing-paper-foot"
          src={`/assets/thoughts/writing-paper-foot-${tone}.svg`}
          alt=""
          width={52.095}
          height={15.331}
        />
      </div>
    </motion.div>
  );
}

export function WritingFolder() {
  const { open, reduce } = useFolderOpen();

  return (
    <div className="writing-folder">
      <div className="writing-folder-scene">
        <img
          className="writing-folder-back"
          src="/assets/thoughts/writing-folder-back.svg"
          alt=""
          width={200}
          height={200}
        />
        <div className="paper-stack">
          <div className="writing-paper-slot writing-paper-slot-back">
            <WritingPaper tone="back" />
          </div>
          <div className="writing-paper-slot writing-paper-slot-mid">
            <WritingPaper tone="mid" />
          </div>
          <WritingPaper tone="front" />
        </div>
        <motion.div
          className="writing-folder-flap"
          initial={false}
          animate={{ rotateX: open ? -40 : 0 }}
          transition={folderFlapTransition(open, reduce)}
        >
          <div className="writing-folder-glass" />
          <img
            className="writing-folder-front"
            src="/assets/thoughts/writing-folder-front.svg"
            alt=""
            width={199}
            height={150}
          />
        </motion.div>
      </div>
    </div>
  );
}
