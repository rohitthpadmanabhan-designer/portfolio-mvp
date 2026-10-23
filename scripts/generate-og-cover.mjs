import { existsSync } from "node:fs"
import path from "node:path"
import sharp from "sharp"

const root = process.cwd()
const source = path.join(root, "public/assets/Cover.png")
const output = path.join(root, "public/assets/og-cover.png")

const OG_WIDTH = 1200
const OG_HEIGHT = 630
const PAGE_BG = { r: 23, g: 23, b: 23, alpha: 1 }

if (!existsSync(source)) {
  console.error(`Missing social banner source: ${path.relative(root, source)}`)
  process.exit(1)
}

await sharp(source)
  .resize(OG_WIDTH, OG_HEIGHT, {
    fit: "contain",
    position: "centre",
    background: PAGE_BG,
  })
  .png({ compressionLevel: 9 })
  .toFile(output)

const meta = await sharp(output).metadata()
console.log(`og ${path.relative(root, output)} (${meta.width}x${meta.height})`)
