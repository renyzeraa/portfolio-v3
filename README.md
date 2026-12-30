# Portfólio | Renan Leandro da Silva

Código-fonte do meu site pessoal: uma aplicação React pré-renderizada em HTML estático, em português e inglês, com foco em performance, acessibilidade e SEO.

**[devrenansilva.netlify.app](https://devrenansilva.netlify.app/)** · [English version](https://devrenansilva.netlify.app/en/)

[![Página inicial do portfólio](docs/preview.png)](https://devrenansilva.netlify.app/)

## Destaques

- **HTML pronto no primeiro acesso:** as páginas são geradas no build e hidratadas no navegador, então o conteúdo não depende de JavaScript para ser lido ou indexado.
- **Dois idiomas com URLs próprias:** `/` em pt-BR e `/en/` em inglês, ligados por `hreflang`.
- **SEO técnico em um só lugar:** metadados, Open Graph, JSON-LD, sitemap e robots são gerados a partir do mesmo conteúdo que aparece na página.
- **Lighthouse 100** em Performance, Acessibilidade, Boas Práticas e SEO, nos dois idiomas (medido localmente sobre o build de produção).

## Stack

| Camada | Tecnologias |
|---|---|
| Interface | React 19, TypeScript, Tailwind CSS 4, Radix UI |
| Build | Vite 7, com pré-renderização própria em Node.js |
| Qualidade | ESLint, `typescript-eslint`, TypeScript em modo `strict` |
| Hospedagem | Netlify, com deploy a cada push na `main` |

## Como funciona o build

`npm run build` executa quatro etapas:

1. `tsc -b` verifica os tipos.
2. `vite build` gera os arquivos do navegador em `dist/`.
3. `vite build --ssr` compila `src/entry-server.tsx` em `dist-ssr/`.
4. `scripts/prerender.js` renderiza cada idioma e grava as páginas, a `404.html`, o `sitemap.xml` e o `robots.txt`.

## Decisões técnicas

- **Pré-renderização em vez de Next.js.** O site tem duas páginas e nenhum dado dinâmico. Um script pequeno sobre o Vite entrega HTML estático sem trazer um framework com servidor.
- **Conteúdo separado dos componentes.** Os textos ficam em `src/content`, e o inglês é tipado a partir do português. Se faltar uma tradução, o build falha.
- **Contexto do React em vez de biblioteca de i18n.** Com dois idiomas e textos estáticos, não há pluralização nem carregamento sob demanda que justifique a dependência.

## Estrutura

```text
├── public/              arquivos estáticos, cabeçalhos e redirecionamentos do Netlify
├── scripts/
│   └── prerender.js     geração das páginas estáticas
└── src/
    ├── components/      seções da página e componentes de interface
    ├── content/         textos em português e inglês
    ├── seo/             metadados, dados estruturados, sitemap e robots
    ├── entry-server.tsx entrada da pré-renderização
    └── main.tsx         entrada do navegador
```

## Executando localmente

Requer Node.js 22.12 ou superior.

```bash
git clone https://github.com/renyzeraa/portfolio-v3.git
cd portfolio-v3
npm install
npm run dev
```

O site abre em `http://localhost:3000`. O servidor de desenvolvimento renderiza no navegador; para ver o HTML pré-renderizado, use o build de produção:

```bash
npm run build
npx vite preview
```

Para verificar o código, use `npm run lint`.

## Contato

[LinkedIn](https://www.linkedin.com/in/renyzeraa) · [renansilvaytb@gmail.com](mailto:renansilvaytb@gmail.com)
