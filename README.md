# Biblioteca Islâmica em Português

Biblioteca digital gratuita de livros islâmicos em língua portuguesa, desenvolvida por **Sheikh Abu Malik Abdullah** sob o patrocínio da **WAMY Brasil**.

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

Os dados ficam em `src/data`, separados dos componentes. O catálogo atual contém 88 obras catalogadas do Muslim Library, com autoria conferida no índice do Quran For All e 71 PDFs diretos validados. Diferentes edições e traduções são preservadas.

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
