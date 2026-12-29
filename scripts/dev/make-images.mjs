#!/usr/bin/env node
// Cuts the site's images from the logo (minimapping-logo.png, black background, no transparency). Only crops and resizes:
// the logo is never redrawn or restyled. Re-run after the logo changes:  node scripts/dev/make-images.mjs
//   src/assets/logo/hero.png   the hero picture, as in the design (the empty right edge cut off)
//   src/assets/logo/mark.png   the logo without its black margins (header, footer)
//   public/og.jpg              1200 × 630 sharing image
//   public/favicon.png, apple-touch-icon.png   a square detail: the projector's light
import sharp from 'sharp';

const logo = 'minimapping-logo.png';
await sharp(logo).extract({ left: 0, top: 0, width: 1411, height: 993 }).png({ compressionLevel: 9 }).toFile('src/assets/logo/hero.png');
await sharp(logo).extract({ left: 170, top: 10, width: 1200, height: 975 }).png({ compressionLevel: 9 }).toFile('src/assets/logo/mark.png');

const inner = await sharp(logo).resize({ height: 630 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#000' } })
  .composite([{ input: inner, gravity: 'center' }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og.jpg');

const icon = () => sharp(logo).extract({ left: 640, top: 140, width: 300, height: 300 });
await icon().resize(96, 96).png({ compressionLevel: 9 }).toFile('public/favicon.png');
await icon().resize(180, 180).png({ compressionLevel: 9 }).toFile('public/apple-touch-icon.png');
console.log('images written');
