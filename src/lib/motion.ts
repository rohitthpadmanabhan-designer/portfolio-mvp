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
