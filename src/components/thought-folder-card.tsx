"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { motionSpring } from "@/lib/motion";

type FolderOpenValue = { open: boolean; reduce: boolean };

const FolderOpenContext = createContext<FolderOpenValue | null>(null);

const snap = { duration: 0 };

export function useFolderOpen() {
  const value = use(FolderOpenContext);
  if (!value) {
    throw new Error("useFolderOpen must be used inside ThoughtFolderCard");
  }
  return value;
}

export function folderItemTransition(open: boolean, reduce: boolean, openSpring: object) {
  if (reduce) return snap;
  return open ? openSpring : motionSpring.folderPageClose;
}

export function folderFlapTransition(open: boolean, reduce: boolean) {
  if (reduce) return snap;
  return open ? motionSpring.folderFlap : motionSpring.folderFlapClose;
}

export function ThoughtFolderCard({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion() ?? false;

  return (
    <FolderOpenContext value={{ open, reduce }}>
      <motion.article
        className="thought-folder-card"
        data-open={open ? "true" : undefined}
        onHoverStart={() => setOpen(true)}
        onHoverEnd={() => setOpen(false)}
      >
        <h2>{label}</h2>
        {children}
      </motion.article>
    </FolderOpenContext>
  );
}
