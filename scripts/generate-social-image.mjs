import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const width = 1200;
const height = 630;
const outputPath = path.resolve("public/social-share.png");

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

function colorForPixel(x, y) {
  const gridLine = x % 54 === 0 || y % 54 === 0;
  const glow = Math.max(0, 1 - Math.hypot(x - 910, y - 118) / 520);
  const orbital = Math.abs(Math.hypot(x - 385, y - 330) - 120) < 5;
  const dot = Math.hypot(x - 480, y - 230) < 24;
  const panel = x > 590 && x < 1070 && y > 180 && y < 455;
  const panelBorder = panel && (x < 596 || x > 1064 || y < 186 || y > 449);
  const textBlock = x > 122 && x < 510 && y > 214 && y < 360;
  const accentBar = x > 122 && x < 366 && y > 390 && y < 426;

  let r = 9;
  let g = 10;
  let b = 9;

  if (gridLine) {
    r = 24;
    g = 27;
    b = 23;
  }

  r += Math.round(glow * 17);
  g += Math.round(glow * 22);
  b += Math.round(glow * 10);

  if (panel) {
    r = Math.max(r, 18);
    g = Math.max(g, 19);
    b = Math.max(b, 17);
  }

  if (panelBorder) {
    r = 48;
    g = 52;
    b = 43;
  }

  if (textBlock) {
    r = 242;
    g = 241;
    b = 234;
  }

  if (accentBar || orbital || dot) {
    r = 222;
    g = 244;
    b = 88;
  }

  return [r, g, b, 255];
}

const raw = Buffer.alloc((width * 4 + 1) * height);

for (let y = 0; y < height; y += 1) {
  const rowStart = y * (width * 4 + 1);
  raw[rowStart] = 0;

  for (let x = 0; x < width; x += 1) {
    const pixelStart = rowStart + 1 + x * 4;
    const [r, g, b, a] = colorForPixel(x, y);
    raw[pixelStart] = r;
    raw[pixelStart + 1] = g;
    raw[pixelStart + 2] = b;
    raw[pixelStart + 3] = a;
  }
}

const header = Buffer.alloc(13);
header.writeUInt32BE(width, 0);
header.writeUInt32BE(height, 4);
header[8] = 8;
header[9] = 6;
header[10] = 0;
header[11] = 0;
header[12] = 0;

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", header),
  chunk("IDAT", zlib.deflateSync(raw)),
  chunk("IEND", Buffer.alloc(0)),
]);

fs.writeFileSync(outputPath, png);
console.log(`Generated ${outputPath} (${width}x${height})`);
