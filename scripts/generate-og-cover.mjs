import { existsSync } from "node:fs"
import path from "node:path"
import sharp from "sharp"

const root = process.cwd()
const source = path.join(root, "public/assets/social-banner.svg")
const output = path.join(root, "public/assets/og-cover.png")

const OG_WIDTH = 1200
const OG_HEIGHT = 630

if (!existsSync(source)) {
  console.error(`Missing social banner source: ${path.relative(root, source)}`)
  process.exit(1)
}

await sharp(source)
  .resize(OG_WIDTH, OG_HEIGHT, { fit: "cover", position: "centre" })
  .png({ compressionLevel: 9 })
  .toFile(output)

console.log(`og ${path.relative(root, output)} (${OG_WIDTH}x${OG_HEIGHT})`)
