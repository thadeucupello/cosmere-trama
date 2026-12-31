import type { CSSProperties } from 'react';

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
  return (
    <Tag className="fit" style={{ '--em': em } as CSSProperties}>
      {prefix && <span className="sr">{prefix} </span>}
      {lines.map((line, i) => <span key={line}>{line}{i < lines.length - 1 ? ' ' : ''}</span>)}
    </Tag>
  );
}
