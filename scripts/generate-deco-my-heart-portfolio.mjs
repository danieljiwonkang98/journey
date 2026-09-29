import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'design/deco-my-heart/sources');
const output = path.join(root, 'public/images/works/deco-my-heart');
const images = {};
for (const name of await fs.readdir(source)) {
  if (name.endsWith('.png')) {
    images[name] = `data:image/png;base64,${(await fs.readFile(path.join(source, name))).toString('base64')}`;
  }
}

const blush = '#FBC6DA';
const cream = '#FBF6EF';
const screenWidth = 1179;
const screenHeight = 2556;
const brandWidth = 1024;
const brandHeight = 2480;
let serial = 0;

function image(name, x, y, width, height, fit = 'xMidYMid meet') {
  return `<image href="${images[name]}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="${fit}"/>`;
}
function crop(name, x, y, width, height, sw, sh, vx, vy, vw, vh) {
  return `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid slice" overflow="hidden">${image(name, 0, 0, sw, sh)}</svg>`;
}
function rounded(content, x, y, width, height, radius) {
  const id = `clip-${serial++}`;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/></clipPath><g clip-path="url(#${id})">${content}</g>`;
}
function screen(name, x, y, width) {
  const height = width * screenHeight / screenWidth;
  return rounded(image(name, x, y, width, height), x, y, width, height, width * 0.11);
}
function brandCrop(x, y, width, vy, vh) {
  const height = width * vh / brandWidth;
  return crop('welcome-bg.png', x, y, width, height, brandWidth, brandHeight, 0, vy, brandWidth, vh);
}

const only = new Set(process.argv.slice(2));

async function save(name, width, height, background, content) {
  if (only.size && !only.has(name)) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${background}"/>${content}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 93, effort: 6 }).toFile(path.join(output, `${name}.webp`));
}

await fs.mkdir(output, { recursive: true });

// The plush wordmark, lifted off the welcome illustration so it can sit on a
// flat field the way Sodam's logo and the Kindletters wordmark do.
const heartPng = await (async () => {
  const left = 40, top = 480, width = 1100, height = 1150;
  const { data, info } = await sharp(path.join(source, 'welcome.png'))
    .extract({ left, top, width, height })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const red = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    if (r > 140 && r - g > 35 && r - b > 25 && g < 170) red[i] = 1;
  }
  const seen = new Uint8Array(width * height);
  let bestStart = 0, bestCount = 0;
  const stack = [];
  for (let i = 0; i < red.length; i++) {
    if (!red[i] || seen[i]) continue;
    let count = 0;
    const start = i;
    stack.push(i);
    seen[i] = 1;
    while (stack.length) {
      const p = stack.pop();
      count++;
      const x = p % width, y = (p / width) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const n = ny * width + nx;
        if (red[n] && !seen[n]) { seen[n] = 1; stack.push(n); }
      }
    }
    if (count > bestCount) { bestCount = count; bestStart = start; }
  }
  const keep = new Uint8Array(width * height);
  const seenKeep = new Uint8Array(width * height);
  stack.push(bestStart);
  seenKeep[bestStart] = 1;
  keep[bestStart] = 1;
  while (stack.length) {
    const p = stack.pop();
    const x = p % width, y = (p / width) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const n = ny * width + nx;
      if (red[n] && !seenKeep[n]) { seenKeep[n] = 1; keep[n] = 1; stack.push(n); }
    }
  }
  const dilate = 18;
  const grown = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!keep[y * width + x]) continue;
      for (let dy = -dilate; dy <= dilate; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        const span = Math.sqrt(dilate * dilate - dy * dy) | 0;
        for (let dx = -span; dx <= span; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          grown[ny * width + nx] = 1;
        }
      }
    }
  }
  const outside = new Uint8Array(width * height);
  const queue = [];
  const seed = (i) => { if (!grown[i] && !outside[i]) { outside[i] = 1; queue.push(i); } };
  for (let x = 0; x < width; x++) { seed(x); seed((height - 1) * width + x); }
  for (let y = 0; y < height; y++) { seed(y * width); seed(y * width + width - 1); }
  while (queue.length) {
    const p = queue.pop();
    const x = p % width, y = (p / width) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const n = ny * width + nx;
      if (!grown[n] && !outside[n]) { outside[n] = 1; queue.push(n); }
    }
  }
  for (let i = 0; i < width * height; i++) data[i * 4 + 3] = outside[i] ? 0 : 255;
  return sharp(Buffer.from(data), { raw: { width, height, channels: 4 } }).trim().png().toBuffer();
})();
const heartMeta = await sharp(heartPng).metadata();
const heartUri = `data:image/png;base64,${heartPng.toString('base64')}`;
function heartMark(x, y, height) {
  const width = height * heartMeta.width / heartMeta.height;
  return `<image href="${heartUri}" x="${x}" y="${y}" width="${width}" height="${height}"/>`;
}
function blob(x, y, width, height, fill, rotation = 0) {
  const rx = Math.min(width, height) * 0.46;
  return `<g transform="translate(${x} ${y}) rotate(${rotation} ${width / 2} ${height / 2})"><rect width="${width}" height="${height}" rx="${rx}" fill="${fill}"/></g>`;
}

// A brand header, like Sodam and Kindletters: the mark large in the center,
// with quiet brand shapes reaching in from the corners.
const heroHeartH = 760;
const heroHeartW = heroHeartH * heartMeta.width / heartMeta.height;
await save('deco-my-heart-hero', 2752, 1080, '#FFF6F2',
  blob(-260, -210, 920, 640, '#F8D5E3', -14) +
  blob(2140, 650, 880, 580, '#FBC6DA', 12) +
  heartMark((2752 - heroHeartW) / 2, (1080 - heroHeartH) / 2, heroHeartH));

// The invitation, then the ornaments friends actually place.
await save('deco-my-heart-1', 1360, 1560, blush,
  crop('welcome-bg.png', 0, 0, 1360, 1560, brandWidth, brandHeight, 0, 520, brandWidth, brandWidth * 1560 / 1360));
await save('deco-my-heart-2', 1360, 1560, cream,
  crop('decors.png', 0, 0, 1360, 1560, screenWidth, screenHeight, 48, 300, 1083, 1083 * 1560 / 1360));

// Create a heart, visit one a friend has filled, then pick an ornament.
await save('deco-my-heart-3', 2752, 1560, cream,
  screen('welcome.png', 431, 220, 490) +
  screen('amy.png', 1131, 220, 490) +
  screen('decors.png', 1831, 220, 490));

// A heart already carrying notes, beside one that has just been started.
await save('deco-my-heart-4', 1360, 1560, cream,
  screen('amy.png', 390, 140, 580));

// One ornament in, and a countdown still running.
await save('deco-my-heart-5', 1360, 1560, cream,
  screen('daniel.png', 390, 140, 580));

// Share the link, then the letter that waits until Valentine's Day.
await save('deco-my-heart-6', 2752, 1560, blush,
  screen('share.png', 580, 180, 530) +
  screen('letter.png', 1642, 180, 530));

await save('deco-my-heart-7', 1360, 1560, cream,
  crop('decors-selected.png', 0, 0, 1360, 1560, screenWidth, screenHeight, 48, 500, 1083, 1083 * 1560 / 1360));
await save('deco-my-heart-8', 1360, 1560, cream,
  screen('welcome.png', 390, 140, 580));

// Portrait card matches Sodam: the mark above two product screens.
const cardHeartH = 500;
const cardHeartW = cardHeartH * heartMeta.width / heartMeta.height;
await save('deco-my-heart-card', 1360, 1560, blush,
  heartMark((1360 - cardHeartW) / 2, 88, cardHeartH) +
  screen('amy.png', 210, 660, 400) +
  screen('welcome.png', 750, 800, 400));

// Works-page card is the wide frame. Keep the mark clear of the tag column
// and the title band, the same way the Sodam card does.
const wideHeartH = 500;
const wideHeartW = wideHeartH * heartMeta.width / heartMeta.height;
const widePhoneW = 378;
const widePhoneGap = 40;
const widePhoneY = 72 + wideHeartH + 48;
const widePairW = widePhoneW * 2 + widePhoneGap;
await save('deco-my-heart-card-wide', 1740, 1580, blush,
  heartMark((1740 - wideHeartW) / 2, 64, wideHeartH) +
  screen('amy.png', (1740 - widePairW) / 2, widePhoneY, widePhoneW) +
  screen('welcome.png', (1740 - widePairW) / 2 + widePhoneW + widePhoneGap, widePhoneY + 80, widePhoneW));

console.log('Rendered Deco My Heart hero, eight gallery panels, and project cards.');
