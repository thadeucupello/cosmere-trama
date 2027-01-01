import logo from '../assets/logos/trama-logo-yellow.png';
import { drawPlanet, HALO } from '../cosmos/renderer';
import { bookOf } from '../data/quiz';
import { stopId, type Stop } from '../data/routes';
import { getThumb } from '../data/thumbs';
import { FONT, load, startArt, toFile, W, YELLOW } from './art';

/** Arte vertical (Stories) com o campeão da batalha e os outros dois do pódio. */
export async function drawBattle(champion: Stop, podium: Stop[]): Promise<Blob> {
  const [mark, cover, ...others] = await Promise.all([load(logo), load(bookOf(champion).cover!), ...podium.map((s) => load(getThumb(stopId(s))!))]);
  const ctx = await startArt();
  const m = 80;

  const ball = document.createElement('canvas');
  const size = 1120 * HALO;
  if (drawPlanet(ball, champion.planet, size, 1, [-0.6, 0.65, 0.35])) ctx.drawImage(ball, W / 2 - size / 2, 910 - size / 2, size, size);
  // Escurece o pé da arte, para o texto não disputar com o planeta.
  const shade = ctx.createLinearGradient(0, 1130, 0, 1370);
  shade.addColorStop(0, 'rgba(10,10,10,0)');
  shade.addColorStop(1, 'rgba(10,10,10,.94)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 1130, W, 790);

  const text = (value: string, x: number, y: number, font: string, color = '#fff') => {
    ctx.font = `${font} ${FONT}`;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };
  ctx.drawImage(mark, m, 130, 190, (190 * mark.naturalHeight) / mark.naturalWidth);
  text('Batalha dos Livros', m, 300, '300 62px');
  text('Meu campeão é', m, 405, '900 104px');

  const box = (img: HTMLImageElement, x: number, bottom: number, h: number) => {
    const w = (h * img.naturalWidth) / img.naturalHeight;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.65)';
    ctx.shadowBlur = h * 0.08;
    ctx.shadowOffsetY = h * 0.035;
    ctx.drawImage(img, x, bottom - h, w, h);
    ctx.restore();
    return w;
  };
  const tall = 830;
  box(cover, (W - (tall * cover.naturalWidth) / cover.naturalHeight) / 2, 1315, tall);

  // Título em até duas linhas, no maior corpo que couber.
  const words = champion.label.split(' ');
  const wide = (line: string, px: number) => { ctx.font = `900 ${px}px ${FONT}`; return ctx.measureText(line).width; };
  const options = words.map((_, i) => [words.slice(0, i).join(' '), words.slice(i).join(' ')].filter(Boolean));
  const best = options
    .map((lines) => ({ lines, px: Math.min(lines.length > 1 ? 84 : 110, ...lines.map((l) => Math.floor((100 * (W - m * 2)) / wide(l, 100)))) }))
    .sort((a, b) => b.px * (b.lines.length > 1 ? 1 : 1.15) - a.px * (a.lines.length > 1 ? 1 : 1.15))[0];
  const first = best.lines.length > 1 ? 1422 : 1455;
  best.lines.forEach((line, i) => text(line, m, first + i * best.px * 1.05, `900 ${best.px}px`, YELLOW));

  let x = m;
  others.forEach((img, i) => {
    const w = box(img, x, 1748, 190);
    text(`${i + 2}º`, x + w + 20, 1740, '900 54px');
    x += w + 130;
  });
  text('E o seu?', x + 20, 1680, '900 72px');
  text('Monte a sua batalha', x + 20, 1740, '300 42px');
  text('campanhas.grupoediouro.com/cosmere/batalha', m, 1832, '600 36px');
  return toFile(ctx);
}
