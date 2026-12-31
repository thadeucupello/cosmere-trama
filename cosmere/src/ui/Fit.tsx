import { useLayoutEffect, useRef, type CSSProperties } from 'react';

interface Props {
  /** Uma palavra por linha. */
  lines: string[];
  /** Largura da linha mais longa em "em" (Inter Black). */
  em: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  prefix?: string;
}

/** Título gigante que ocupa toda a largura do bloco, como nas artes da Trama. */
export default function Fit({ lines, em, as: Tag = 'h1', prefix }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  // Mede o texto de verdade: se o aparelho aumenta a letra, o título encolhe em vez de cortar.
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => {
      el.style.setProperty('--shrink', '1');
      const room = el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft);
      const range = document.createRange();
      const widest = Math.max(...[...el.querySelectorAll('[data-line]')].map((line) => {
        range.selectNodeContents(line);
        return range.getBoundingClientRect().width;
      }));
      if (room > 0 && widest > room * 1.03) el.style.setProperty('--shrink', String(room / widest));
    };
    const resize = new ResizeObserver(measure);
    resize.observe(el.parentElement!);
    document.fonts?.ready.then(measure);
    return () => resize.disconnect();
  }, [lines.join()]);

  return (
    <Tag ref={ref} className="fit" style={{ '--em': em } as CSSProperties}>
      {prefix && <span className="sr">{prefix} </span>}
      {lines.map((line, i) => <span key={line} data-line="">{line}{i < lines.length - 1 ? ' ' : ''}</span>)}
    </Tag>
  );
}
