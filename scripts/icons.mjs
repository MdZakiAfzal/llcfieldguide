#!/usr/bin/env node
/**
 * Regenerates raster icons from public/favicon.svg (run after changing the mark):
 *   npm run icons  →  public/favicon.ico (32px) and public/apple-touch-icon.png (180px, square, no transparency)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const pub = new URL('../public/', import.meta.url);
const svg = readFileSync(new URL('favicon.svg', pub), 'utf8');

// favicon.ico: a single 32x32 PNG wrapped in an ICO container.
const png32 = await sharp(Buffer.from(svg), { density: 384 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png32.length, 14); // image size
header.writeUInt32LE(22, 18); // image offset
writeFileSync(new URL('favicon.ico', pub), Buffer.concat([header, png32]));

// apple-touch-icon: iOS rounds corners itself and turns transparency black, so render square.
const square = svg.replace('rx="7"', 'rx="0"');
await sharp(Buffer.from(square), { density: 1200 }).resize(180, 180).flatten({ background: '#0b5e70' }).png().toFile(new URL('apple-touch-icon.png', pub).pathname);

console.log('Wrote public/favicon.ico and public/apple-touch-icon.png');
