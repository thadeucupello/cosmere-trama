import { useCallback, useEffect, useRef } from 'react';
import { useLocalStorage } from './useLocalStorage';

/**
 * Página que mostra este site numa moldura no endereço divulgado. Alguns navegadores apagam o que
 * um site guarda dentro de moldura, então a lista também fica guardada na página de fora.
 */
const HOST = 'https://campanhas.grupoediouro.com';

/** Livros que a pessoa marcou como lidos. Fica só no aparelho dela. */
export function useRead() {
  const [stored, setRead] = useLocalStorage<string[]>('cosmere:lidos', []);
  const read = Array.isArray(stored) ? stored : [];
  const latest = useRef(read);
  latest.current = read;
  const framed = window.parent !== window;
  const send = useCallback((message: object) => { if (framed) window.parent.postMessage(message, HOST); }, [framed]);

  useEffect(() => {
    if (!framed) return undefined;
    const receive = (event: MessageEvent) => {
      if (event.origin !== HOST || event.source !== window.parent || event.data?.type !== 'cosmere:lidos') return;
      const saved: unknown = event.data.lidos;
      if (Array.isArray(saved)) setRead(saved.filter((id): id is string => typeof id === 'string'));
      else if (latest.current.length) send({ type: 'cosmere:guardar', lidos: latest.current });
    };
    window.addEventListener('message', receive);
    send({ type: 'cosmere:pedir' });
    return () => window.removeEventListener('message', receive);
  }, [framed, send, setRead]);

  const toggle = (id: string) => {
    const next = read.includes(id) ? read.filter((x) => x !== id) : [...read, id];
    setRead(next);
    send({ type: 'cosmere:guardar', lidos: next });
  };
  return { read, toggle };
}
