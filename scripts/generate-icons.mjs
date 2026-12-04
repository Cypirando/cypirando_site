// Renders the PNG icons and the Open Graph image from SVG.
// Usage: node scripts/generate-icons.mjs  (outputs are committed in public/)
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const pub = new URL('../public/', import.meta.url)
const favicon = await readFile(new URL('favicon.svg', pub))

await sharp(favicon, { density: 300 })
  .resize(32, 32)
  .png()
  .toFile(new URL('favicon-32.png', pub).pathname)
await sharp(favicon, { density: 600 })
  .resize(180, 180)
  .flatten({ background: '#0f766e' })
  .png()
  .toFile(new URL('apple-touch-icon.png', pub).pathname)

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#09090b"/>
  <rect x="0" y="0" width="16" height="630" fill="#2dd4bf"/>
  <g font-family="DejaVu Sans, Arial, sans-serif">
    <text x="96" y="230" font-size="34" font-weight="700" fill="#2dd4bf" letter-spacing="4">CYPIRANDO.COM.BR</text>
    <text x="96" y="330" font-size="86" font-weight="800" fill="#fafafa">Fábio Cypriano</text>
    <text x="96" y="410" font-size="42" fill="#d4d4d8">Full-Stack Developer · React · TypeScript</text>
    <text x="96" y="500" font-size="30" fill="#a1a1aa">Florianópolis, Brazil · Open to remote work</text>
  </g>
</svg>`
await sharp(Buffer.from(og))
  .png({ compressionLevel: 9 })
  .toFile(new URL('og-image.png', pub).pathname)

console.log('Generated favicon-32.png, apple-touch-icon.png and og-image.png in public/')
