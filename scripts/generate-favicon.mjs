import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const size = 512;
const outputPath = path.resolve("public/favicon.png");

function crc32(buffer) {
  let crc = 0xffffffff;

  for (let i = 0; i < buffer.length; i += 1) {
    crc ^= buffer[i];
    for (let j = 0; j < 8; j += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function insideCircle(x, y, cx, cy, radius) {
  return Math.hypot(x - cx, y - cy) <= radius;
}

function onRing(x, y, cx, cy, radius, stroke) {
  const distance = Math.hypot(x - cx, y - cy);
  return distance >= radius - stroke / 2 && distance <= radius + stroke / 2;
}

function colorForPixel(x, y) {
  const cx = 256;
  const cy = 256;
  let r = 0;
  let g = 0;
  let b = 0;
  let a = 0;

  if (insideCircle(x, y, cx, cy, 236)) {
    r = 44;
    g = 45;
    b = 41;
    a = 255;
  }

  if (insideCircle(x, y, cx, cy, 216)) {
    r = 20;
    g = 20;
    b = 18;
    a = 255;
  }

  if (insideCircle(x, y, cx, cy, 128)) {
    r = 35;
    g = 39;
    b = 25;
    a = 255;
  }

  if (onRing(x, y, cx, cy, 128, 22) || insideCircle(x, y, 351, 158, 42)) {
    r = 222;
    g = 244;
    b = 88;
    a = 255;
  }

  return [r, g, b, a];
}

const raw = Buffer.alloc((size * 4 + 1) * size);

for (let y = 0; y < size; y += 1) {
  const rowStart = y * (size * 4 + 1);
  raw[rowStart] = 0;

  for (let x = 0; x < size; x += 1) {
    const pixelStart = rowStart + 1 + x * 4;
    const [r, g, b, a] = colorForPixel(x, y);
    raw[pixelStart] = r;
    raw[pixelStart + 1] = g;
    raw[pixelStart + 2] = b;
    raw[pixelStart + 3] = a;
  }
}

const header = Buffer.alloc(13);
header.writeUInt32BE(size, 0);
header.writeUInt32BE(size, 4);
header[8] = 8;
header[9] = 6;

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", header),
  chunk("IDAT", zlib.deflateSync(raw)),
  chunk("IEND", Buffer.alloc(0)),
]);

fs.writeFileSync(outputPath, png);
console.log(`Generated ${outputPath} (${size}x${size})`);
