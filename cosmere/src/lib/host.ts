/** Página que mostra este site numa moldura no endereço divulgado (repositório `ediouro`, api/campaign.js). */
export const HOST = 'https://campanhas.grupoediouro.com';
export const framed = window.parent !== window;

export const tellHost = (message: object) => { if (framed) window.parent.postMessage(message, HOST); };

/** Conta uma visita na medição da página de fora. Vai só o caminho, sem respostas do teste nem livros marcados. */
export const countVisit = (path: string) => tellHost({ type: 'cosmere:visita', caminho: path });
