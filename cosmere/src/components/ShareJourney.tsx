import { useEffect, useRef, useState } from 'react';
import type { Stop } from '../data/routes';
import { drawJourney } from '../lib/journeyImage';

interface Props { stops: Stop[]; read: string[]; onClose: () => void }

const NAME = 'minha-jornada-na-cosmere.jpg';

/** Janela com a arte pronta. A imagem é feita antes do toque em Compartilhar, como o iPhone exige. */
export default function ShareJourney({ stops, read, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [art, setArt] = useState<{ file: File; url: string } | null>(null);
  const [note, setNote] = useState('');
  const canShare = !!art && !!navigator.canShare?.({ files: [art.file] });

  useEffect(() => {
    const el = dialog.current!;
    if (!el.open) el.showModal();
    let url = '';
    let gone = false;
    drawJourney(stops, read).then((blob) => {
      if (gone) return;
      url = URL.createObjectURL(blob);
      setArt({ file: new File([blob], NAME, { type: 'image/jpeg' }), url });
    }).catch(() => { if (!gone) setNote('Não foi possível montar a imagem. Feche e tente de novo.'); });
    return () => { gone = true; if (url) URL.revokeObjectURL(url); };
  }, [stops, read]);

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
        <h2 id="share-title">Sua jornada está pronta</h2>
        {art ? <img src={art.url} alt="Mapa da sua jornada na Cosmere, com os livros já lidos em destaque" width={1080} height={1920} /> : <div className="share__wait" role="status">{note ? '' : 'Montando seu mapa'}</div>}
        {note && <p role="alert">{note}</p>}
        <div className="actions">
          {canShare && <button type="button" className="btn" onClick={share}>Compartilhar</button>}
          {art && <a className={`btn ${canShare ? 'btn--line' : ''}`} href={art.url} download={NAME}>Baixar imagem</a>}
          <button type="button" className="btn btn--line" onClick={() => dialog.current!.close()}>Fechar</button>
        </div>
      </div>
    </dialog>
  );
}
