import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"
import { mkdir } from "node:fs/promises"
import path from "node:path"
import { createRequire } from "node:module"
import sharp from "sharp"

const root = process.cwd()
const require = createRequire(import.meta.url)

function ffmpegPath() {
  try {
    return require("ffmpeg-static")
  } catch {
    return null
  }
}

async function convertWebp(input, output, width) {
  await mkdir(path.dirname(output), { recursive: true })
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(output)
  console.log(`webp ${path.relative(root, output)}`)
}

const images = [
  ["public/assets/work/rocketlane/section-image-1-bg.png", 1296],
  ["public/assets/work/rocketlane/section-image-2-bg.png", 1296],
  ["public/assets/work/rocketlane/section-image-3-bg.png", 1296],
  ["public/assets/work/rocketlane/section-image-1-fg.png", 1200],
  ["public/assets/work/rocketlane/section-image-2-fg.png", 1200],
  ["public/assets/work/rocketlane/section-image-3-fg.png", 1200],
  ["public/assets/thoughts/atomic-habits.png", 300],
  ["public/assets/thoughts/art-of-war.png", 300],
  ["public/assets/thoughts/book-of-clarity.png", 300],
  ["public/assets/work/aus/gallery-1.png", 1296],
  ["public/assets/work/aus/gallery-2.png", 1296],
  ["public/assets/work/aus/gallery-3.png", 1296],
  ["public/assets/about/lovable.png", 96],
  ["public/assets/about/codex.png", 96],
]

for (const [relative, width] of images) {
  const input = path.join(root, relative)
  if (!existsSync(input)) continue
  const output = input.replace(/\.png$/i, ".webp")
  await convertWebp(input, output, width)
}

const ffmpeg = ffmpegPath()
if (ffmpeg) {
  const videoIn = path.join(root, "public/assets/work/rocketlane/walkthrough.mp4")
  const videoOut = path.join(root, "public/assets/work/rocketlane/walkthrough-opt.mp4")
  const webmOut = path.join(root, "public/assets/work/rocketlane/walkthrough.webm")
  const audioIn = path.join(root, "public/assets/audio/quietphase-calm-ambient-491577.mp3")
  const audioOut = path.join(root, "public/assets/audio/quietphase-calm-ambient.m4a")

  if (existsSync(videoIn)) {
    spawnSync(
      ffmpeg,
      ["-y", "-i", videoIn, "-vf", "scale=-2:1080", "-c:v", "libx264", "-crf", "28", "-preset", "fast", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", videoOut],
      { stdio: "inherit" },
    )
  }

  if (existsSync(audioIn)) {
    spawnSync(
      ffmpeg,
      ["-y", "-i", audioIn, "-c:a", "aac", "-b:a", "64k", "-ac", "1", audioOut],
      { stdio: "inherit" },
    )
  }
} else {
  console.warn("ffmpeg-static not available; skipped video/audio re-encode")
}
