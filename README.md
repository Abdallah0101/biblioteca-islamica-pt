# Biblioteca Islâmica Portuguesa

Biblioteca digital gratuita de livros islâmicos em língua portuguesa, com gerenciamento e supervisão editorial de **Sheikh Abu Malik Abdullah**, sob o patrocínio da **WAMY Brasil**.

## Desenvolvimento

```bash
npm ci
npm run dev
```

Verificações do projeto:

```bash
npm run validate:catalog
npm run typecheck
npm run lint
npm run build
```

Para reproduzir o endereço do GitHub Pages:

```bash
NEXT_PUBLIC_BASE_PATH=/biblioteca-islamica-pt npm run build
```

No Git Bash do Windows, prefixe esse comando com `MSYS_NO_PATHCONV=1`.

## Catálogo

Os dados ficam em `src/data`, separados dos componentes. O catálogo contém 291 obras em língua portuguesa provenientes do Muslim Library, IslamHouse, The Islamic Bulletin, Islamic Message, Instituto Islâmico Brasileiro, Centro Islâmico de Taubaté, Rasoulallah, FAMBRAS e Hakikat Kitabevi. A autoria foi conferida nas páginas das instituições, no Quran For All, no IslamContent, nas páginas de rosto dos arquivos e em fontes bibliográficas públicas. Há 112 autores ou equipes identificados, com nomes em português e árabe; estudiosos e instituições da Arábia Saudita aparecem primeiro no índice de autores. Tradutores ficam em campos separados e diferentes edições são preservadas quando correspondem a obras distintas.

A curadoria está em `src/data/curation.json`, e o acervo complementar deduplicado está em `src/data/supplemental-books.json`. As 108 capas locais incluem imagens renderizadas da primeira página dos PDFs originais e capas fornecidas pelas novas fontes. As demais obras usam capas tipográficas institucionais. A geração das capas do Muslim Library requer Poppler (`pdftoppm`) e Pillow.

Para atualizar os dados públicos disponíveis:

```bash
npm run import:catalog
npm run validate:catalog
```

O importador também verifica o endpoint oficial do IslamHouse. Se uma fonte estiver indisponível, o processo informa a limitação e não cria registros ou metadados para substituí-la. A aplicação não hospeda PDFs: leitura e download são feitos pelas fontes originais.

## Publicação

O workflow `.github/workflows/deploy.yml` valida, compila e publica o diretório `out` no GitHub Pages a cada push na branch `main`.

Site: https://abdallah0101.github.io/biblioteca-islamica-pt/

Sugestões de livros, correções bibliográficas e links quebrados podem ser enviados pelos formulários de Issues do repositório.
