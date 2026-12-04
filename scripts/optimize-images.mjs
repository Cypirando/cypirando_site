// Converts every PNG/JPG under public/ to WebP (resized) and removes the original.
// Usage: drop images into public/ (e.g. public/me.jpg, public/projects/foo.png), then `npm run images`.
import { readdir, unlink } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('../public/', import.meta.url))
// Files that must stay PNG (icons and the social preview image).
const keep = new Set(['favicon-32.png', 'apple-touch-icon.png', 'og-image.png'])

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(path)
    else yield path
  }
}

let count = 0
for await (const file of walk(root)) {
  const rel = relative(root, file)
  if (keep.has(rel) || !/\.(png|jpe?g)$/i.test(file)) continue
  const out = file.slice(0, -extname(file).length) + '.webp'
  // Portrait: 448px (2× its displayed size). Everything else: max 1200px wide.
  const width = /^me\./.test(rel) ? 448 : 1200
  await sharp(file)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out)
  await unlink(file)
  console.log(`${rel} → ${relative(root, out)}`)
  count++
}
console.log(count ? `Converted ${count} image(s).` : 'No PNG/JPG images to convert.')
