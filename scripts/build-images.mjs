// Builds optimized portrait assets and social share image from assets-src/portrait.jpg.
// Replace assets-src/portrait.jpg and re-run `npm run images` whenever updating the portrait.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const src = sharp('assets-src/portrait.jpg');
const meta = await src.metadata();
const naturalW = meta.width ?? 413;

// Generate responsive WebP portrait assets (never over-upscaling past 720px to keep it crisp)
for (const targetW of [420, 720]) {
  const w = Math.min(targetW, Math.max(naturalW, targetW === 420 ? naturalW : 640));
  await sharp('assets-src/portrait.jpg')
    .resize({ width: w, kernel: 'lanczos3', withoutEnlargement: targetW <= naturalW })
    .webp({ quality: 92 })
    .toFile(`${OUT}/portrait-${targetW}.webp`);
}

// Typographic social share image (1200x630) in the black, crimson & purple atmospheric palette
// (Personal portrait is intentionally kept strictly on the About page.)
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="crimsonGlow" cx="80%" cy="35%" r="50%">
            <stop offset="0%" stop-color="#e5132b" stop-opacity="0.42"/>
            <stop offset="55%" stop-color="#e5132b" stop-opacity="0.08"/>
            <stop offset="100%" stop-color="#e5132b" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="purpleGlow" cx="18%" cy="85%" r="55%">
            <stop offset="0%" stop-color="#5a1478" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#5a1478" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="630" fill="url(#crimsonGlow)"/>
        <rect width="1200" height="630" fill="url(#purpleGlow)"/>
        <text x="80" y="295" font-family="Impact, 'Arial Narrow', sans-serif" font-size="126" fill="#f4f1ec" letter-spacing="5">MABUSUBHANI</text>
        <text x="84" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE EXPERIENCE</text>
        <text x="84" y="422" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="5">B.TECH CSE  •  MAHE BENGALURU</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`);

console.log('Mabusubhani images built successfully.');
