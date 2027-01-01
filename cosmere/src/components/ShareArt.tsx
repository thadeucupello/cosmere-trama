import { useEffect, useRef, useState } from 'react';
import { countVisit } from '../lib/host';

interface Props {
  title: string;
  alt: string;
  /** Nome do arquivo salvo. */
  name: string;
  /** Página contada na medição. */
  visit: string;
  /** Precisa ser estável (useCallback): a arte é refeita quando muda. */
  draw: () => Promise<Blob>;
  onClose: () => void;
}

/** No iPhone e no iPad, baixar manda para o app Arquivos. Só a janela de compartilhar salva nas Fotos. */
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/** Janela com a arte pronta. A imagem é feita antes do toque em Compartilhar, como o iPhone exige. */
export default function ShareArt({ title, alt, name, visit, draw, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [art, setArt] = useState<{ file: File; url: string } | null>(null);
  const [note, setNote] = useState('');
  const canShare = !!art && !!navigator.canShare?.({ files: [art.file] });

  useEffect(() => countVisit(visit), [visit]);

  useEffect(() => {
    const el = dialog.current!;
    if (!el.open) el.showModal();
    let url = '';
    let gone = false;
    draw().then((blob) => {
      if (gone) return;
      url = URL.createObjectURL(blob);
      setArt({ file: new File([blob], name, { type: 'image/jpeg' }), url });
    }).catch(() => { if (!gone) setNote('Não foi possível montar a imagem. Feche e tente de novo.'); });
    return () => { gone = true; if (url) URL.revokeObjectURL(url); };
  }, [draw, name]);

  const share = async () => {
    try {
      await navigator.share({ files: [art!.file] });
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setNote('Seu navegador não abriu o compartilhamento. Toque e segure a imagem para salvar.');
    }
  };

  return (
    <dialog ref={dialog} className="share" aria-labelledby="share-title" onClose={onClose}
      onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="share__body">
        <h2 id="share-title">{title}</h2>
        {art ? <img src={art.url} alt={alt} width={1080} height={1920} /> : <div className="share__wait" role="status">{note ? '' : 'Montando a imagem'}</div>}
        {art && isApple && !note && (
          <p>{canShare ? <>Para guardar na galeria, toque no botão e escolha <strong>Salvar Imagem</strong>.</> : <>Para guardar na galeria, toque e segure a imagem e escolha <strong>Salvar em Fotos</strong>.</>}</p>
        )}
        {note && <p role="alert">{note}</p>}
        <div className="actions">
          {canShare && <button type="button" className="btn" onClick={share}>{isApple ? 'Salvar ou compartilhar' : 'Compartilhar'}</button>}
          {art && !isApple && <a className={`btn ${canShare ? 'btn--line' : ''}`} href={art.url} download={name}>Baixar imagem</a>}
          <button type="button" className="btn btn--line" onClick={() => dialog.current!.close()}>Fechar</button>
        </div>
      </div>
    </dialog>
  );
}
