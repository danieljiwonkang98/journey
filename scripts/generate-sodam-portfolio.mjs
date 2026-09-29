import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'design/sodam/sources');
const output = path.join(root, 'public/images/works/sodam');
const images = {};
for (const name of await fs.readdir(source)) {
  if (name.endsWith('.png')) {
    images[name] = `data:image/png;base64,${(await fs.readFile(path.join(source, name))).toString('base64')}`;
  }
}
const cream = '#F8F5F2';
const peach = '#FFE8D8';
let serial = 0;

function image(name, x, y, width, height, fit = 'xMidYMid meet') {
  return `<image href="${images[name]}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="${fit}"/>`;
}
function crop(name, x, y, width, height, sw, sh, vx, vy, vw, vh) {
  return `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMin slice" overflow="hidden">${image(name, 0, 0, sw, sh)}</svg>`;
}
function rounded(content, x, y, width, height, radius = 48) {
  const id = `clip-${serial++}`;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/></clipPath><g clip-path="url(#${id})">${content}</g>`;
}
// Flat, correctly proportioned UI frames match the existing Kindletters gallery.
function screen(name, x, y, width) {
  const height = width * 2622 / 1206;
  return rounded(image(name, x, y, width, height), x, y, width, height, width * 0.08);
}
function bubble(x, y, width, height, fill, rotation = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rotation} ${width / 2} ${height / 2})"><rect width="${width}" height="${height}" rx="${height * 0.26}" fill="${fill}"/><path d="M ${width * 0.2} ${height * 0.9} L ${width * 0.2} ${height * 1.18} L ${width * 0.45} ${height * 0.9} Z" fill="${fill}"/></g>`;
}
const only = new Set(process.argv.slice(2));

async function save(name, width, height, background, content) {
  if (only.size && !only.has(name)) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${background}"/>${content}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 93, effort: 6 }).toFile(path.join(output, `${name}.webp`));
}

// The home screenshot's page color forms a second white plate behind the dock.
// Knock that plate out so the nav pill and record button sit directly on the field.
async function saveDockPanel(name) {
  if (only.size && !only.has(name)) return;
  const srcTop = 2200;
  const srcH = 422;
  const { data, info } = await sharp(path.join(source, 'home-current.png'))
    .extract({ left: 0, top: srcTop, width: 1206, height: srcH })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const width = info.width;
  const height = info.height;
  const isBackground = (r, g, b) => {
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    return chroma < 42 && r > 190 && r < 254 && g > 170 && b > 150;
  };
  const background = new Uint8Array(width * height);
  const stack = [];
  for (let x = 0; x < width; x++) stack.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) stack.push(y * width, y * width + (width - 1));
  while (stack.length) {
    const index = stack.pop();
    if (background[index]) continue;
    const pixel = index * 3;
    if (!isBackground(data[pixel], data[pixel + 1], data[pixel + 2])) continue;
    background[index] = 1;
    const x = index % width;
    const y = (index / width) | 0;
    if (x > 0) stack.push(index - 1);
    if (x < width - 1) stack.push(index + 1);
    if (y > 0) stack.push(index - width);
    if (y < height - 1) stack.push(index + width);
  }
  const rgba = Buffer.alloc(width * height * 4);
  for (let index = 0; index < width * height; index++) {
    const pixel = index * 3;
    const offset = index * 4;
    rgba[offset] = data[pixel];
    rgba[offset + 1] = data[pixel + 1];
    rgba[offset + 2] = data[pixel + 2];
    rgba[offset + 3] = background[index] ? 0 : 255;
  }
  const trimmed = await sharp(rgba, { raw: { width, height, channels: 4 } }).trim().png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const canvasW = 1360;
  const canvasH = 1560;
  const targetW = 1140;
  const targetH = Math.round(meta.height * (targetW / meta.width));
  const widget = await sharp(trimmed).resize(targetW, targetH).png().toBuffer();
  const alpha = await sharp(trimmed).resize(targetW, targetH).extractChannel(3).raw().toBuffer();
  // Matches the dock's BoxShadow: 10% black, 4pt offset, blur radius 16 at 3x.
  // sharp clips blur to the bitmap, and this cutout is trimmed flush to the pills,
  // so pad with transparency first. Otherwise the offset is a flat 20% slab.
  const sigma = 28;
  const opacity = 0.1;
  const offsetY = 12;
  const pad = Math.ceil(sigma * 3);
  const shadow = Buffer.alloc(targetW * targetH * 4);
  for (let index = 0; index < targetW * targetH; index++) {
    shadow[index * 4 + 3] = Math.round(alpha[index] * opacity);
  }
  const shadowBlurred = await sharp(shadow, { raw: { width: targetW, height: targetH, channels: 4 } })
    .extend({
      top: pad,
      bottom: pad,
      left: pad,
      right: pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .blur(sigma)
    .png()
    .toBuffer();
  const left = Math.round((canvasW - targetW) / 2);
  const top = Math.round((canvasH - targetH) / 2);
  await sharp({ create: { width: canvasW, height: canvasH, channels: 4, background: '#FF9B65' } })
    .composite([
      { input: shadowBlurred, left: left - pad, top: top + offsetY - pad },
      { input: widget, left, top },
    ])
    .webp({ quality: 93, effort: 6 })
    .toFile(path.join(output, `${name}.webp`));
}

// A brand-led header, like Kindletters: original lettering and quiet brand forms.
await save('sodam-hero-v3', 2752, 1080, cream,
  bubble(-240, -220, 960, 650, '#FFE5D2', -16) +
  bubble(2270, 630, 800, 550, '#FFD7BC', 16) +
  image('logo.png', 936, 288, 880, 484));

// Photography and original illustration form the opening pair.
await save('sodam-v3-1', 1360, 1560, peach,
  crop('lifestyle.png', 0, 0, 1360, 1560, 1024, 2380, 0, 1120, 1024, 1175));
await save('sodam-v3-2', 1360, 1560, '#FFFFFF',
  image('family.png', 55, 365, 1250, 797));

// Three equal-size screens with the same quiet spacing as the peer galleries.
await save('sodam-v3-3', 2752, 1560, peach,
  screen('home-current.png', 431, 247, 490) +
  screen('record.png', 1131, 247, 490) +
  screen('chat.png', 1831, 247, 490));

// Component close-ups preserve Sodam's own Korean typography and iconography.
await saveDockPanel('sodam-v3-4');
await save('sodam-v3-5', 1360, 1560, cream,
  crop('summary.png', 230, 170, 900, 1210, 1206, 2622, 60, 350, 1086, 1460));

// A large feature view with space to read both the recording and sharing flows.
await save('sodam-v3-6', 2752, 1560, '#F0ECE7',
  screen('record.png', 580, 204, 530) +
  screen('share.png', 1642, 204, 530));

await save('sodam-v3-7', 1360, 1560, peach,
  rounded(crop('next-steps.png', 180, 370, 1000, 820, 1170, 3200, 25, 615, 1120, 918), 180, 370, 1000, 820, 48));
await save('sodam-v3-8', 1360, 1560, cream,
  screen('chat.png', 390, 150, 580));

// Card uses the same original brand lettering and flat app frames.
await save('sodam-card-v3', 1360, 1560, peach,
  image('logo.png', 395, 150, 570, 314) +
  screen('record.png', 220, 580, 420) +
  screen('chat.png', 720, 760, 420));

// Works-page card is 870×790. This 2× canvas keeps the wordmark and both screens
// inside that frame, clear of the tag column and the title band.
const wideLogoWidth = 680;
const wideLogoHeight = wideLogoWidth * 225 / 410;
const widePhoneWidth = 378;
const widePhoneGap = 40;
const wideLogoY = 72;
const widePhoneY = wideLogoY + wideLogoHeight + 52;
const widePairWidth = widePhoneWidth * 2 + widePhoneGap;
await save('sodam-card-wide', 1740, 1580, peach,
  image('logo.png', (1740 - wideLogoWidth) / 2, wideLogoY, wideLogoWidth, wideLogoHeight) +
  screen('record.png', (1740 - widePairWidth) / 2, widePhoneY, widePhoneWidth) +
  screen('chat.png', (1740 - widePairWidth) / 2 + widePhoneWidth + widePhoneGap, widePhoneY, widePhoneWidth));
console.log('Rendered Sodam brand hero, eight product-led panels, and project cards.');
