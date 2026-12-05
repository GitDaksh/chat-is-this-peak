// All dimensions are final PNG pixels, independent of screen size and device pixel ratio.
const width = 1080, height = 1920;
const left = 60, right = width - left;
const inset = 62, textX = left + inset, textRight = right - inset;
const textWidth = textRight - textX;
const paper = '#fff7e5', ink = '#183a2f', coral = '#a43724', pistachio = '#e0e9bb';
const siteAddress = 'chat-is-this-peak.vercel.app';

const sans = (size, weight = 400) => weight + ' ' + size + 'px "DM Sans", sans-serif';
const serif = (size, italic = false) => (italic ? 'italic ' : '') + size + 'px "Instrument Serif", Georgia, serif';

function wrap(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const word of text.trim().split(/\s+/u)) {
    const next = line ? line + ' ' + word : word;
    if (ctx.measureText(next).width <= maxWidth) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const char of word) {
      if (line && ctx.measureText(line + char).width > maxWidth) {
        lines.push(line);
        line = '';
      }
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// For a headline on two or more lines, find the narrowest measure that
// preserves the line count and each word. This avoids a lone word at the end.
function wrapHeadline(ctx, text) {
  const maxWidth = textWidth - 10;
  const lines = wrap(ctx, text, maxWidth);
  if (lines.length === 1) return lines;
  let low = Math.min(maxWidth, Math.ceil(Math.max(...text.split(/\s+/u).map(word => ctx.measureText(word).width))));
  let high = maxWidth;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (wrap(ctx, text, mid).length <= lines.length) high = mid;
    else low = mid + 1;
  }
  return wrap(ctx, text, high);
}

function measure(ctx, roast, films, scale) {
  const headlineSize = Math.round(122 * scale);
  const bodySize = Math.round(47 * scale);
  const titleSize = Math.round(39 * scale);
  ctx.font = serif(headlineSize, true);
  const headline = wrapHeadline(ctx, roast.headline);
  ctx.font = sans(bodySize);
  const body = wrap(ctx, roast.punchline, textWidth);
  ctx.font = sans(titleSize, 600);
  const titles = films.map(film => ({
    lines: wrap(ctx, film.title, textWidth - 114), year: String(film.year),
  }));
  const headStep = Math.ceil(headlineSize * 1.04);
  const bodyStep = Math.ceil(bodySize * 1.26);
  const titleStep = Math.ceil(titleSize * 1.2);
  const header = 348 * scale;
  const verdict = 150 + headline.length * headStep + body.length * bodyStep;
  const stub = 96 + titles.reduce((h, title) => h + title.lines.length * titleStep + 13, 0);
  return { headline, body, titles, headlineSize, bodySize, titleSize, headStep, bodyStep,
    titleStep, header, verdict, total: header + verdict + stub + 116, stub };
}

function ticketShape(top, seam, bottom) {
  const path = new Path2D();
  const radius = 22, notch = 23;
  path.moveTo(left + radius, top);
  path.arcTo(right, top, right, top + radius, radius);
  path.lineTo(right, seam - notch);
  path.arc(right, seam, notch, -Math.PI / 2, Math.PI / 2, true);
  path.arcTo(right, bottom, right - radius, bottom, radius);
  path.arcTo(left, bottom, left, bottom - radius, radius);
  path.lineTo(left, seam + notch);
  path.arc(left, seam, notch, Math.PI / 2, -Math.PI / 2, true);
  path.arcTo(left, top, left + radius, top, radius);
  path.closePath();
  return path;
}

function printLines(ctx, font, lines, x, y, step) {
  ctx.font = font;
  for (const line of lines) {
    ctx.fillText(line, x, y);
    y += step;
  }
}

function draw(ctx, roast, films, photo) {
  // Keep the ticket inside the Story margins even for five two-line titles.
  let layout = measure(ctx, roast, films, 1);
  for (let scale = 0.96; layout.total > 1510 && scale >= 0.70; scale -= 0.04) {
    layout = measure(ctx, roast, films, scale);
  }
  const top = Math.round((height - layout.total) / 2);
  const photoEnd = top + layout.header;
  const seam = photoEnd + layout.verdict;
  const footer = seam + layout.stub;
  const bottom = top + layout.total;
  const ticketWidth = right - left;
  const backdrop = ctx.createLinearGradient(0, 0, width, height);
  backdrop.addColorStop(0, '#385d46');
  backdrop.addColorStop(0.46, '#193d31');
  backdrop.addColorStop(1, '#071e1b');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, width, height);

  const shape = ticketShape(top, seam, bottom);
  ctx.save();
  ctx.shadowColor = '#071a16aa';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 20;
  ctx.fillStyle = paper;
  ctx.fill(shape);
  ctx.restore();

  ctx.save();
  ctx.clip(shape);
  ctx.fillStyle = '#15382c';
  ctx.fillRect(left, top, ticketWidth, layout.header);
  if (photo) {
    const zoom = Math.max(ticketWidth / photo.naturalWidth, layout.header / photo.naturalHeight);
    const w = photo.naturalWidth * zoom, h = photo.naturalHeight * zoom;
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, ticketWidth, layout.header);
    ctx.clip();
    ctx.drawImage(photo, right - w, top + (layout.header - h) / 2, w, h);
    ctx.restore();
  }
  const shade = ctx.createLinearGradient(left, 0, right, 0);
  shade.addColorStop(0, '#08251ee6');
  shade.addColorStop(0.5, '#08251e60');
  shade.addColorStop(1, '#08251e00');
  ctx.fillStyle = shade;
  ctx.fillRect(left, top, ticketWidth, layout.header);
  ctx.textBaseline = 'alphabetic';
  const brandSize = layout.header * 0.32;
  ctx.font = serif(brandSize);
  ctx.fillStyle = paper;
  ctx.fillText('chat, is', textX, top + layout.header * 0.46);
  ctx.font = serif(brandSize, true);
  ctx.fillStyle = '#e0ed9d';
  ctx.fillText('this peak?', textX, top + layout.header * 0.78);

  ctx.fillStyle = paper;
  ctx.fillRect(left, photoEnd, ticketWidth, layout.verdict);
  ctx.fillStyle = coral;
  ctx.font = sans(26, 750);
  ctx.fillText('MISO’S VERDICT', textX, photoEnd + 56);
  ctx.fillStyle = ink;
  const headY = photoEnd + 72 + layout.headlineSize * 0.82;
  printLines(ctx, serif(layout.headlineSize, true), layout.headline, textX, headY, layout.headStep);
  const bodyY = photoEnd + 99 + layout.headline.length * layout.headStep + layout.bodySize * 0.8;
  printLines(ctx, sans(layout.bodySize), layout.body, textX, bodyY, layout.bodyStep);

  ctx.fillStyle = pistachio;
  ctx.fillRect(left, seam, ticketWidth, bottom - seam);
  ctx.strokeStyle = '#879675';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(left, seam);
  ctx.lineTo(right, seam);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#476043';
  ctx.font = sans(26, 750);
  ctx.fillText(films.length === 1 ? 'MY PICK' : 'MY PICKS', textX, seam + 55);
  let rowY = seam + 84 + layout.titleSize * 0.8;
  for (const title of layout.titles) {
    ctx.fillStyle = ink;
    printLines(ctx, sans(layout.titleSize, 600), title.lines, textX, rowY, layout.titleStep);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#456047';
    ctx.font = sans(29);
    ctx.fillText(title.year, textRight, rowY);
    ctx.textAlign = 'left';
    rowY += title.lines.length * layout.titleStep + 13;
  }

  ctx.fillStyle = ink;
  ctx.fillRect(left, footer, ticketWidth, bottom - footer);
  ctx.font = sans(25, 700);
  ctx.fillStyle = '#d9ec96';
  ctx.fillText('GET ROASTED AT', textX, footer + 44);
  ctx.fillStyle = paper;
  ctx.font = sans(38, 650);
  ctx.fillText(siteAddress, textX, footer + 89);
  ctx.restore();
}

function loadPhoto() {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = '/art/hero.webp';
  });
}

export async function createVerdictCard(roast, films) {
  const fonts = document.fonts;
  const [photo] = await Promise.all([
    loadPhoto(),
    fonts && Promise.allSettled([serif(100), serif(100, true), sans(40), sans(40, 600), sans(40, 750)]
      .map(font => fonts.load(font))),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  draw(ctx, roast, films, photo);
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG unavailable')), 'image/png');
  });
}
