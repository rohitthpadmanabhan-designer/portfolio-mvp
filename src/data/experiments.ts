export type ExperimentImage = {
  id: string
  type: "image"
  src: string
  alt: string
  area: "a" | "b" | "c" | "d" | "e" | "f"
}

export type ExperimentVideo = {
  id: string
  type: "video"
  src: string
  mobileSrc?: string
  uncropped?: boolean
  alt: string
}

export type Experiment = ExperimentImage | ExperimentVideo

export const experimentVideos: ExperimentVideo[] = [
  {
    id: "motion",
    type: "video",
    src: "/assets/experiments/motion.mp4",
    alt: "Mac dock experiment with a custom cat app icon and copy tooltip.",
  },
  {
    id: "dock-icons",
    type: "video",
    src: "/assets/experiments/dock-icons.mp4",
    mobileSrc: "/assets/experiments/dock-icons-square.mp4",
    uncropped: true,
    alt: "Interactive dark dock icon bar with colored hover glow states.",
  },
]

export const experiments: ExperimentImage[] = [
  {
    id: "menu",
    type: "image",
    src: "/assets/experiments/menu.png",
    alt: "Menu experiment with a compact command list and highlighted action.",
    area: "a",
  },
  {
    id: "dribbble",
    type: "image",
    src: "/assets/experiments/dribbble.png",
    alt: "Dribbble shot of a Mac showing a circular product interface.",
    area: "b",
  },
  {
    id: "bookings",
    type: "image",
    src: "/assets/experiments/bookings.png",
    alt: "Job type picker for booking with hourly and full-day options.",
    area: "c",
  },
  {
    id: "prompt",
    type: "image",
    src: "/assets/experiments/prompt.png",
    alt: "Prompt composer with a model picker and send control.",
    area: "d",
  },
  {
    id: "record",
    type: "image",
    src: "/assets/experiments/record.png",
    alt: "Record player on a rustic table.",
    area: "e",
  },
  {
    id: "handoff",
    type: "image",
    src: "/assets/experiments/handoff.png",
    alt: "Design handoff notes beside a product mockup.",
    area: "f",
  },
]
