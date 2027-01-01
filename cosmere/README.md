# Descubra a Cosmere — Editora Trama

Site oficial da Editora Trama para apresentar Brandon Sanderson e a Cosmere a
novos leitores brasileiros. Construído com React, TypeScript, Vite e React
Router, em um modelo **híbrido de navegação**:

- A **página inicial** (`/`) continua sendo uma experiência imersiva de
  rolagem única — Herói → Autor → O que é a Cosmere → Escolha seu caminho →
  grade de mundos.
- **Scadrial, Roshar, Nalthis, Projetos Secretos, Sua Jornada e a Biblioteca
  Trama** são páginas próprias, com URL real (`/scadrial`, `/biblioteca`
  etc.), o que permite compartilhar links diretos (ex.: em QR Codes ou
  posts) e melhora a indexação de cada mundo/catálogo separadamente.
- A Bússola de navegação e o rodapé funcionam em todas as páginas: itens que
  apontam para a Home (Autor, O que é a Cosmere, Por onde começar) rolam até
  a seção correspondente; itens de mundos e catálogo navegam para a página
  dedicada.
- A newsletter e o rodapé são compartilhados por todas as páginas (definidos
  uma única vez no layout raiz).

Este README foi escrito para quem vai manter o projeto no dia a dia — não é
necessário ser desenvolvedor para atualizar catálogo, imagens e links.

---

## 0. Identidade visual (redesenho)

O site segue as artes do **guia de leitura** da Trama:

- **Preto e amarelo Trama** são a base (`--black` e `--yellow` em `site.css`).
- **Sistema de planetas** da abertura: `src/cosmos/CosmereSystem.tsx`. Mundos, órbitas e
  tamanhos ficam em `src/data/cosmos.ts`; o desenho de cada planeta, em
  `src/cosmos/renderer.ts`.
- **Uma cor por mundo**, em `src/data/theme.ts` (também define os pôsteres da
  página inicial).
- **Rotas de leitura** entre os planetas: paradas em `src/data/routes.ts`, desenho em
  `src/cosmos/RouteMap.tsx`.
- **Títulos do tamanho da tela** em Inter Black (`src/ui/Fit.tsx`). O valor `em`
  é a largura da palavra; ao criar um título novo, ajuste até ocupar a linha.
- **Capas como protagonistas**, sobre cor chapada ou branco.
- Todo o estilo está em um arquivo: `src/styles/site.css`.
- As páginas de mundo usam o mesmo modelo, `src/ui/WorldPage.tsx`.
- **Livro em destaque** (faixa amarela da home): `campaignHighlight`, em
  `src/data/content.ts`.
- **Miniaturas da home**: `src/assets/books/thumbs/<id-do-livro>.webp`, 360 px.

### Compra

O site não tem links de compra. Livros `published` mostram "Disponível nas livrarias"
(`src/components/Availability.tsx`).

---

## 1. Como instalar

Pré-requisito: [Node.js](https://nodejs.org) versão 18 ou superior instalado.

```bash
npm install
```

## 2. Como rodar localmente

```bash
npm run dev
```

Isso abre o projeto em `http://localhost:5173`. As alterações em arquivos são
refletidas automaticamente no navegador.

## 3. Como gerar a versão de produção

```bash
npm run build
```

Os arquivos finais são gerados na pasta `dist/`. Para conferir o resultado
antes de publicar:

```bash
npm run preview
```

## 4. Como publicar na Vercel

1. Crie um projeto novo na Vercel apontando para este repositório.
2. Framework preset: **Vite**.
3. Build command: `npm run build` (já é o padrão detectado pela Vercel).
4. Output directory: `dist` (padrão detectado automaticamente).
5. O arquivo `vercel.json` já está configurado para redirecionar todas as
   rotas para `index.html`, o que é necessário porque a navegação entre
   páginas (Scadrial, Biblioteca etc.) acontece no navegador, via React
   Router, e não em arquivos separados no servidor.

Ou, pela linha de comando, dentro da pasta do projeto:

```bash
npx vercel
```

---

## 5. Mapa de rotas

| Rota | Conteúdo |
|---|---|
| `/` | Home imersiva: Herói, Autor, O que é a Cosmere, Escolha seu caminho, grade de mundos |
| `/scadrial` | Mundo de Mistborn |
| `/roshar` | Mundo de Relatos da Guerra das Tempestades |
| `/nalthis` | Mundo de Warbreaker |
| `/projetos-secretos` | Edições especiais dos Projetos Secretos |
| `/jornada` | Sua Jornada — trilhas de leitura recomendadas |
| `/biblioteca` | Biblioteca Trama — catálogo completo com filtros |

Cada uma dessas páginas define seu próprio título e meta description (ver
`usePageMeta` em `src/hooks/`), o que ajuda o SEO individual de cada mundo.

---

## 6. Onde editar o conteúdo

Todo o conteúdo variável do site fica em arquivos de dados dentro de
`src/data/`, separados dos componentes visuais. Isso significa que a equipe
da Trama pode atualizar textos, links e status sem mexer em código React.

| O que você quer mudar | Onde editar |
|---|---|
| Livros, capas, status de publicação, links de compra | `src/data/books.ts` |
| Textos e cores de cada mundo (Scadrial, Roshar, Nalthis, Projetos Secretos) | `src/data/worlds.ts` |
| Trilhas de leitura recomendadas | `src/data/content.ts` → `readingPaths` |
| Itens do menu e do rodapé | `src/data/menu.ts` → `menuGroups` |
| Banner de campanha em destaque (ex.: lançamento de um livro) | `src/data/content.ts` → `campaignHighlight` |

### Adicionando ou atualizando um livro

Abra `src/data/books.ts` e edite (ou copie) um objeto de livro:

```ts
{
  id: 'mistborn-era2-1',
  title: 'Título oficial em português',
  series: 'Mistborn — Era Dois',
  world: 'scadrial',
  order: 4,
  description: 'Descrição curta e sem spoilers.',
  status: 'preorder', // 'published' | 'preorder' | 'coming-soon'
  cover: '/src/assets/books/mistborn-era2-1.jpg',
}
```

- Se `cover` não for definido, o site mostra um placeholder elegante no lugar
  da capa — nunca uma imagem quebrada.
- O card de "Vento e Verdade" está marcado com `featured: true`, o que ativa
  o destaque visual de lançamento mais recente na seção Roshar.

### Atualizando a campanha em destaque

Abra `src/data/content.ts` e edite o objeto `campaignHighlight`. Se `ctaUrl`
não for definido, o botão fica visível mas desabilitado, para nunca apontar
para um link inválido.

---

## 7. Onde adicionar as imagens oficiais

O projeto já está preparado com pastas de destino e comentários no código
indicando exatamente onde cada arquivo deve entrar:

| Imagem | Pasta |
|---|---|
| Logo da Trama | `src/assets/logos/` (referenciado em `Header.tsx` e `Footer.tsx`) |
| Fotografia aprovada de Brandon Sanderson | ✅ já adicionada em `src/assets/brandon/portrait.webp` |
| Capas dos livros | ✅ 17 capas já adicionadas em `src/assets/books/` |
| Imagens ambientais dos mundos (se desejar substituir os efeitos em CSS) | `src/assets/worlds/` |

**Proporção das capas**: cada capa entra na proporção original do arquivo
oficial (720px de largura, altura livre), sem esticar nem cortar. O site apoia
as capas na mesma linha, então alturas um pouco diferentes não desalinham a
grade. A versão pequena usada nos mapas fica em `src/assets/books/thumbs/`
(360px de largura, em webp) e precisa ser refeita junto com a capa.

**Capas já integradas**: O Império Final, O Poço da Ascensão, O Herói das Eras,
Mistborn: História Secreta, Box Mistborn Wax & Wayne, A Liga da Lei, As
Sombras de Si Mesmo, Os Braceletes da Perdição, O Metal Perdido, O Caminho
dos Reis, Palavras de Radiância, Sacramentadora, Ritmo da Guerra, Warbreaker,
Tress, Yumi e o Pintor de Pesadelos, O Manual do Mago Frugal, O Homem
Iluminado — **catálogo principal 100% com capas reais.** Todas foram
redimensionadas e comprimidas (máx. 900px, JPEG otimizado) para manter o
site rápido.

**Mistborn — Era Dois**: além do box (já publicado), o catálogo já inclui os
quatro romances avulsos (A Liga da Lei, As Sombras de Si Mesmo, Os
Braceletes da Perdição, O Metal Perdido) marcados como `coming-soon`, prontos
para virar `published` assim que as vendas individuais abrirem — basta trocar
o `status` de cada um em `books.ts`.

---

## 8. Conectando a newsletter ao RD Station

O formulário de newsletter (`src/sections/Newsletter.tsx`) exige e-mail
válido e o consentimento marcado antes de enviar. Toda a lógica de
integração fica centralizada em `src/lib/newsletter.ts`:

1. Defina `NEWSLETTER_ENDPOINT` nesse arquivo com a URL do seu formulário
   do RD Station (ou de uma função serverless que você controle, caso seja
   necessária uma chave privada — nunca inclua chaves privadas diretamente
   no código do site).
2. Ajuste o corpo/headers da requisição em `subscribeToNewsletter` conforme
   o que esse endpoint esperar.
3. Enquanto `NEWSLETTER_ENDPOINT` estiver vazio (padrão), o site é honesto
   com o visitante: em vez de simular uma inscrição bem-sucedida, mostra um
   aviso amigável de que o formulário ainda está a caminho, com links para
   as redes sociais da Trama (`src/data/social.ts`) como alternativa.

---

## 9. Estrutura do projeto

```
src/
  assets/        Imagens locais (logos, fotos, capas)
  components/    Componentes reutilizáveis (cards, cabeçalho, navegação)
  data/          Arquivos de conteúdo editável (livros, mundos, trilhas)
  hooks/         Hooks de React (localStorage, seção ativa, meta de página)
  layout/        Layout raiz compartilhado por todas as rotas (bússola, newsletter, rodapé)
  pages/         Página inicial imersiva (Home)
  sections/      Conteúdo de cada mundo/página (também usados como as rotas dedicadas)
  styles/        CSS organizado por escopo (global, cabeçalho, seções)
  types/         Tipos TypeScript compartilhados
  utils/         Pequenos utilitários (ex.: construção de links da bússola)
  App.tsx        Define as rotas da aplicação
  main.tsx       Ponto de entrada do React, com o BrowserRouter
```

## 10. Principais dependências

- **React 18 + TypeScript + Vite** — base do projeto, sem back-end nem banco
  de dados.
- **React Router** — navegação entre a Home imersiva e as páginas dedicadas
  de cada mundo, da Biblioteca e da Jornada de leitura.
- **Framer Motion** — transições e animações controladas.
- **Lucide React** — ícones de interface.

## 11. Acessibilidade e desempenho

- Navegação por teclado completa, incluindo o painel da Bússola (foco
  travado dentro do painel, fecha com Esc).
- `prefers-reduced-motion` é respeitado: partículas, paralaxe e transições
  cinematográficas são desativadas para quem ativou essa preferência no
  sistema.
- Imagens abaixo da primeira tela usam `loading="lazy"` e reservam espaço
  para evitar saltos de layout.
- O catálogo funciona mesmo com JavaScript limitado, pois o conteúdo
  principal é HTML real, não depende de canvas ou de animações para ser lido.

## Progresso de leitura ("Já li")

Na página Jornada, a pessoa marca os livros que já leu. A lista fica só no aparelho
dela (`cosmere:lidos`, em `src/hooks/useRead.ts`), sem cadastro. Como o endereço
divulgado mostra este site dentro de uma moldura, a lista também é guardada pela
página de fora (`api/campaign.js`, no repositório `ediouro`), por mensagens
`cosmere:pedir`, `cosmere:guardar` e `cosmere:lidos`. A arte de compartilhar
(1080×1920) é desenhada no próprio aparelho por `src/lib/journeyImage.ts`.

## Teste "Qual é o seu próximo livro?"

Página `/proximo-livro`. Perguntas, pontos de cada resposta e motivos ficam em
`src/data/quiz.ts`. O teste nunca indica um livro já marcado como lido nem pula a
ordem de uma série: a Era Dois só aparece depois de O Herói das Eras, e O Homem
Iluminado só depois de Ritmo da Guerra.

## Batalha dos Livros

Página `/batalha`. De 2 a 8 livros se enfrentam em duelos sorteados, até sobrar o
campeão. Começa com os livros marcados em "Já li", mas a escolha da batalha não altera
essa lista. As regras ficam em `src/data/battle.ts`, e a arte de compartilhar, em
`src/lib/battleImage.ts`. Nenhum voto é guardado nem enviado.

## Medição de visitas

O site avisa a página de fora a cada página aberta (`src/lib/host.ts`), e ela conta a
visita no Vercel Analytics do projeto `ediouro`, sem cookies. Além das páginas, contam
`/proximo-livro/resultado`, `/jornada/compartilhar`, `/batalha/resultado` e
`/batalha/compartilhar`. Respostas do teste, escolhas da batalha e livros marcados não são enviados. Quem abre pelo endereço da Vercel não é contado.

## Páginas e horas de leitura

`src/data/pages.ts` guarda as páginas de cada edição da Trama e o ritmo usado na
estimativa (40 páginas por hora). Ao entrar um livro novo na jornada, inclua as páginas dele.
