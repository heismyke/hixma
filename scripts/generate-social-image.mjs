import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const width = 1200;
const height = 630;
const outputPath = path.resolve("public/social-share-v2.png");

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

const pixels = Buffer.alloc(width * height * 4);

function setPixel(x, y, color, alpha = 1) {
  if (x < 0 || x >= width || y < 0 || y >= height) return;

  const index = (Math.floor(y) * width + Math.floor(x)) * 4;
  const inv = 1 - alpha;
  pixels[index] = Math.round(pixels[index] * inv + color[0] * alpha);
  pixels[index + 1] = Math.round(pixels[index + 1] * inv + color[1] * alpha);
  pixels[index + 2] = Math.round(pixels[index + 2] * inv + color[2] * alpha);
  pixels[index + 3] = 255;
}

function fillRect(x, y, rectWidth, rectHeight, color, alpha = 1) {
  for (let row = y; row < y + rectHeight; row += 1) {
    for (let col = x; col < x + rectWidth; col += 1) {
      setPixel(col, row, color, alpha);
    }
  }
}

function fillCircle(cx, cy, radius, color, alpha = 1) {
  const startX = Math.floor(cx - radius - 1);
  const endX = Math.ceil(cx + radius + 1);
  const startY = Math.floor(cy - radius - 1);
  const endY = Math.ceil(cy + radius + 1);

  for (let y = startY; y <= endY; y += 1) {
    for (let x = startX; x <= endX; x += 1) {
      const distance = Math.hypot(x - cx, y - cy);
      if (distance <= radius + 1) {
        setPixel(x, y, color, Math.max(0, Math.min(alpha, radius + 1 - distance)));
      }
    }
  }
}

function strokeCircle(cx, cy, radius, thickness, color, alpha = 1) {
  const half = thickness / 2;
  const startX = Math.floor(cx - radius - half - 1);
  const endX = Math.ceil(cx + radius + half + 1);
  const startY = Math.floor(cy - radius - half - 1);
  const endY = Math.ceil(cy + radius + half + 1);

  for (let y = startY; y <= endY; y += 1) {
    for (let x = startX; x <= endX; x += 1) {
      const edgeDistance = Math.abs(Math.hypot(x - cx, y - cy) - radius);
      if (edgeDistance <= half + 1) {
        setPixel(x, y, color, Math.max(0, Math.min(alpha, half + 1 - edgeDistance)));
      }
    }
  }
}

function roundedBar(x, y, barWidth, barHeight, radius, color, alpha = 1) {
  fillRect(x + radius, y, barWidth - radius * 2, barHeight, color, alpha);
  fillRect(x, y + radius, barWidth, barHeight - radius * 2, color, alpha);
  fillCircle(x + radius, y + radius, radius, color, alpha);
  fillCircle(x + barWidth - radius, y + radius, radius, color, alpha);
  fillCircle(x + radius, y + barHeight - radius, radius, color, alpha);
  fillCircle(x + barWidth - radius, y + barHeight - radius, radius, color, alpha);
}

function drawLogo(cx, cy) {
  fillCircle(cx, cy, 182, [20, 20, 19], 1);
  strokeCircle(cx, cy, 176, 8, [48, 48, 45], 1);
  fillCircle(cx, cy, 113, [35, 40, 29], 1);
  strokeCircle(cx, cy, 109, 9, [216, 227, 111], 1);
  fillCircle(cx + 75, cy - 83, 36, [216, 227, 111], 1);
}

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const glow = Math.max(0, 1 - Math.hypot(x - 980, y - 110) / 580);
    const base = [10 + glow * 15, 11 + glow * 18, 10 + glow * 9];
    setPixel(x, y, base);
  }
}

for (let x = 0; x < width; x += 54) {
  fillRect(x, 0, 1, height, [241, 239, 231], 0.055);
}

for (let y = 0; y < height; y += 54) {
  fillRect(0, y, width, 1, [241, 239, 231], 0.055);
}

fillCircle(960, 112, 250, [216, 227, 111], 0.045);
fillCircle(220, 500, 220, [216, 227, 111], 0.03);
drawLogo(315, 315);

roundedBar(585, 172, 480, 62, 12, [241, 239, 231], 1);
roundedBar(585, 252, 390, 62, 12, [241, 239, 231], 1);
roundedBar(585, 358, 430, 32, 16, [216, 227, 111], 1);
roundedBar(585, 422, 315, 28, 14, [154, 154, 148], 0.85);
roundedBar(585, 505, 235, 58, 29, [216, 227, 111], 1);

const raw = Buffer.alloc((width * 4 + 1) * height);

for (let y = 0; y < height; y += 1) {
  const rowStart = y * (width * 4 + 1);
  raw[rowStart] = 0;
  pixels.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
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
