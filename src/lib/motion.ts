export const motionDuration = {
  instant: 0.1,
  fast: 0.16,
  standard: 0.24,
  deliberate: 0.52,
} as const

export const motionEase = {
  standard: [0.22, 1, 0.36, 1] as [number, number, number, number],
  enter: [0.16, 1, 0.3, 1] as [number, number, number, number],
  exit: [0.4, 0, 1, 1] as [number, number, number, number],
} as const

export const motionSpring = {
  dockMagnify: {
    type: 'spring',
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  },
  press: {
    type: 'spring',
    mass: 0.55,
    stiffness: 520,
    damping: 32,
  },
  gentle: {
    type: 'spring',
    mass: 0.75,
    stiffness: 100,
    damping: 18,
  },
  folderPageLeft: {
    type: 'spring',
    duration: 0.6,
    bounce: 0.15,
    stiffness: 160,
    damping: 22,
  },
  folderPageCenter: {
    type: 'spring',
    duration: 0.55,
    bounce: 0.12,
    stiffness: 190,
    damping: 24,
  },
  folderPageRight: {
    type: 'spring',
    duration: 0.58,
    bounce: 0.17,
    stiffness: 170,
    damping: 21,
  },
  folderFlap: {
    type: 'spring',
    duration: 0.5,
    bounce: 0.2,
  },
  folderPageClose: {
    type: 'spring',
    stiffness: 260,
    damping: 34,
    mass: 0.85,
    bounce: 0,
  },
  folderFlapClose: {
    type: 'spring',
    stiffness: 240,
    damping: 32,
    mass: 0.9,
    bounce: 0,
    delay: 0.05,
  },
} as const

export const motionTransition = {
  enter: {
    duration: motionDuration.standard,
    ease: motionEase.enter,
  },
  exit: {
    duration: motionDuration.fast,
    ease: motionEase.exit,
  },
  state: {
    duration: motionDuration.standard,
    ease: motionEase.standard,
  },
} as const
