import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const SVG_PATH = 'data/logo.svg'
const OUTPUT_DIR = 'public/static/favicons'

const SIZES = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
  { name: 'mstile-150x150.png', size: 150 },
  { name: '../images/logo.png', size: 200 }, // Generate main logo.png too
]

async function generateFavicons() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  }

  // Generate PNGs
  for (const icon of SIZES) {
    console.log(`Generating ${icon.name}...`)
    await sharp(SVG_PATH).resize(icon.size, icon.size).toFile(path.join(OUTPUT_DIR, icon.name))
  }

  // Copy SVG for Safari Pinned Tab
  console.log('Copying safari-pinned-tab.svg...')
  fs.copyFileSync(SVG_PATH, path.join(OUTPUT_DIR, 'safari-pinned-tab.svg'))

  // Generate favicon.ico (multi-size)
  console.log('Generating favicon.ico...')
  // favicon.ico often contains 16, 32, 48 buffers. Sharp can output to .ico if configured or we just use 32x32.
  // For simplicity here, we'll convert 32x32 png to ico if sharp supports it, or just use png as modern browsers support it.
  // Actually, sharp does NOT write .ico natively without plugins.
  // We can just rename standard 32x32 or use a library, but simplest is keeping favicon.ico as a copy of 32x32 (Next.js creates it usually).
  // Let's rely on standard pngs. Some legacy browsers might need explicit .ico.
  // Creating a simple 32x32 .ico by copying the png content is not valid .ico format.
  // We will skip .ico generation here and rely on the PNGs which modern Next.js setups prioritize,
  // OR we simply create a 48x48 PNG and rename it to favicon.ico (some systems accept this "fake" ico).
  // Better: Convert to 32x32 png, then just tell user .ico might be legacy.
  // Wait, `sharp` can output raw buffers. We can't easily make a valid multi-res .ico without a specific library.
  // We will SKIP favicon.ico generation in this script effectively, or just overwrite it with the 32x32 png (browsers tolerate this often).
  await sharp(SVG_PATH).resize(32, 32).toFile(path.join(OUTPUT_DIR, 'favicon.ico'))
}

generateFavicons().catch(console.error)
