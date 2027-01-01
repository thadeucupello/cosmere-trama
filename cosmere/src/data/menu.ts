// Links do menu e do rodapé. Os dois leem esta mesma lista.
export const menuGroups = [
  {
    title: 'Mundos',
    links: [
      { to: '/scadrial', label: 'Scadrial' },
      { to: '/roshar', label: 'Roshar' },
      { to: '/nalthis', label: 'Nalthis' },
      { to: '/projetos-secretos', label: 'Projetos Secretos' },
    ],
  },
  {
    title: 'Leitura',
    links: [
      { to: '/jornada', label: 'Por onde começar' },
      { to: '/proximo-livro', label: 'Próximo livro' },
      { to: '/batalha', label: 'Batalha dos Livros' },
      { to: '/biblioteca', label: 'Livros' },
      { to: '/arquivos', label: 'Guias' },
    ],
  },
];
