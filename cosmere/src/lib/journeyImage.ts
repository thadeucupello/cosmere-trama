import logo from '../assets/logos/trama-logo-yellow.png';
import { drawPlanet, HALO } from '../cosmos/renderer';
import { stopId, type Stop } from '../data/routes';
import { readingTotal } from '../data/pages';
import { getThumb } from '../data/thumbs';

const W = 1080;
const H = 1920;
const YELLOW = '#f5c631';
const FONT = "Inter, 'Helvetica Neue', Arial, sans-serif";

const load = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});

/** Arte vertical (Stories) com o mapa da pessoa: o que ela já leu aparece aceso. */
export async function drawJourney(stops: Stop[], read: string[]): Promise<Blob> {
  const [mark, ...covers] = await Promise.all([load(logo), ...stops.map((s) => load(getThumb(stopId(s))!))]);
  await Promise.all(['300', '600', '900'].map((w) => document.fonts.load(`${w} 60px Inter`))).catch(() => undefined);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, W, H);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 900; i += 1) {
    ctx.globalAlpha = 0.15 + rnd() * 0.55;
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 0.5 + rnd() * 1.3, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Mapa em faixas, percorridas em serpentina como no site.
  const n = stops.length;
  const lanes = n > 9 ? 4 : 2;
  const perLane = Math.ceil(n / lanes);
  const top = 575;
  const laneH = 920 / lanes;
  const isRead = stops.map((s) => read.includes(stopId(s)));
  const laneOf = (i: number) => Math.floor(i / perLane);
  const inLane = (lane: number) => Math.min(perLane, n - lane * perLane);
  const coverW = Math.min(230, (W / perLane) * 0.62);
  const points = stops.map((_, i) => {
    const lane = laneOf(i);
    const along = ((i % perLane) + 0.5) / inLane(lane);
    return { x: W * (lane % 2 ? 1 - along : along), y: top + laneH * (lane + (i % 2 ? 0.56 : 0.44)) };
  });

  const ball = document.createElement('canvas');
  for (let i = 0; i < n;) {
    let j = i;
    while (j + 1 < n && stops[j + 1].planet === stops[i].planet && laneOf(j + 1) === laneOf(i)) j += 1;
    const count = j - i + 1;
    const group = points.slice(i, j + 1);
    const size = Math.min(laneH * 1.25, (W / inLane(laneOf(i))) * (count > 1 ? count * 0.95 : 1.2)) * HALO;
    const x = group.reduce((s, p) => s + p.x, 0) / count;
    const y = group.reduce((s, p) => s + p.y, 0) / count;
    ctx.globalAlpha = 0.16 + (0.84 * isRead.slice(i, j + 1).filter(Boolean).length) / count;
    if (drawPlanet(ball, stops[i].planet, size, 1, [-0.6, 0.65, 0.35])) ctx.drawImage(ball, x - size / 2, y - size / 2, size, size);
    i = j + 1;
  }
  ctx.globalAlpha = 1;

  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  points.forEach((p, i) => {
    if (!i) return;
    const q = points[i - 1];
    const turn = laneOf(i) !== laneOf(i - 1);
    const edge = laneOf(i) % 2 ? W * 1.02 : -W * 0.02;
    const mid = (q.x + p.x) / 2;
    ctx.strokeStyle = isRead[i - 1] && isRead[i] ? YELLOW : 'rgba(255,255,255,.35)';
    ctx.setLineDash(isRead[i - 1] && isRead[i] ? [] : [2, 14]);
    ctx.beginPath();
    ctx.moveTo(q.x, q.y);
    ctx.bezierCurveTo(turn ? edge : mid, q.y, turn ? edge : mid, p.y, p.x, p.y);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  covers.forEach((img, i) => {
    const h = (coverW * img.naturalHeight) / img.naturalWidth;
    const x = points[i].x - coverW / 2;
    const y = points[i].y - h / 2;
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(x, y, coverW, h);
    ctx.globalAlpha = isRead[i] ? 1 : 0.3;
    ctx.drawImage(img, x, y, coverW, h);
    ctx.globalAlpha = 1;
    if (!isRead[i]) return;
    const r = coverW * 0.15;
    const cx = x + coverW - r * 0.5;
    const cy = y + r * 0.5;
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 7);
    ctx.fill();
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = r * 0.26;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.42, cy);
    ctx.lineTo(cx - r * 0.1, cy + r * 0.34);
    ctx.lineTo(cx + r * 0.45, cy - r * 0.32);
    ctx.stroke();
  });

  const text = (value: string, x: number, y: number, font: string, color = '#fff') => {
    ctx.font = `${font} ${FONT}`;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };
  const m = 80;
  ctx.drawImage(mark, m, 150, 190, (190 * mark.naturalHeight) / mark.naturalWidth);
  text('Minha jornada na', m, 372, '300 62px');
  if ('letterSpacing' in ctx) ctx.letterSpacing = '-8px';
  ctx.font = `900 200px ${FONT}`;
  const fitted = Math.floor((200 * (W - m * 2)) / ctx.measureText('COSMERE').width);
  text('COSMERE', m - 8, 390 + fitted * 0.72, `900 ${fitted}px`);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

  const done = isRead.filter(Boolean).length;
  const total = readingTotal(stops.map(stopId).filter((id) => read.includes(id)));
  text(total.pages, m - 4, 1642, '900 150px', YELLOW);
  const after = m + ctx.measureText(total.pages).width + 24;
  ctx.font = `900 54px ${FONT}`;
  const side = Math.min(54, Math.floor((54 * (W - m - after)) / ctx.measureText('Brandon Sanderson').width));
  text('páginas de', after, 1642 - side * 1.12, `900 ${side}px`);
  text('Brandon Sanderson', after, 1642, `900 ${side}px`);
  text(`${done} de ${n} livros, cerca de ${total.hours} horas de leitura`, m, 1716, '300 40px');
  text('Monte a sua: campanhas.grupoediouro.com/cosmere', m, 1794, '600 34px');

  return new Promise((resolve, reject) => { canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('sem imagem'))), 'image/jpeg', 0.92); });
}
