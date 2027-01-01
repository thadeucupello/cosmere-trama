// Base das artes verticais (Stories) que a pessoa compartilha. Tudo é desenhado no aparelho dela.
export const W = 1080;
export const H = 1920;
export const YELLOW = '#f5c631';
export const FONT = "Inter, 'Helvetica Neue', Arial, sans-serif";

export const load = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});

/** Arte em branco: fundo preto com estrelas, já com as fontes carregadas. */
export async function startArt(): Promise<CanvasRenderingContext2D> {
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
  return ctx;
}

export const toFile = (ctx: CanvasRenderingContext2D) => new Promise<Blob>((resolve, reject) => {
  ctx.canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('sem imagem'))), 'image/jpeg', 0.92);
});
