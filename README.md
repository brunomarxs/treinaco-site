# treinaco.app

Site do Treinaço, publicado pelo GitHub Pages.

- `/c/#TOKEN` e `/lab/c/#TOKEN`: página do convite do personal (app oficial e Treinaço Lab). O token fica depois do `#`, então não chega a nenhum servidor.
- `/.well-known/assetlinks.json`: autoriza o Android a abrir os links do convite direto no app (pacotes `app.boratreinar` e `app.treinaco.lab`, mesma chave de assinatura).
- `/` (`index.html`): landing page. Estilo, script, fontes, telas do app e fotos em `/assets/landing/` (sem bibliotecas; CSP sem nada inline). `/nova/` e `/parallax/` só redirecionam para `/`. Parallax em `parallax.css` (animações guiadas pela rolagem, só CSS; sem suporte ou com "reduzir movimento", a página fica parada).
- `/privacidade.html`: política de privacidade.
- `/assets/guard.js`: carregado no início da página inicial, do convite e do download; esconde a página se ela for aberta dentro de outro site (o app web já faz o mesmo em `webguard.js`).
- `robots.txt` e `sitemap.xml`: o convite (`/c/`) fica fora dos buscadores.

A fonte fica na pasta `site/` do repositório do app; este repositório é só a cópia publicada.

## Versão dos arquivos da página inicial

Depois de mudar `assets/landing/landing.css`, `parallax.css` ou `landing.js`,
rode `python3 ferramentas/versao.py`. Ele coloca `?v=<hash>` nos links do
`index.html`, para quem já visitou o site receber os arquivos novos em vez dos
que estão no cache do navegador.

## Google Search Console

O `index.html` tem a tag `<meta name="google-site-verification" ...>` no `<head>`.
Ela prova ao Google que o site é nosso e **não pode ser apagada**: o Search Console
confere de tempos em tempos se ela continua lá e, se sumir, perde o acesso ao site.

## Páginas de conteúdo (Google)

- `ficha-de-treino-no-celular/`: como passar a ficha em PDF ou Word para o app. Usa `landing.css`, `paginas.css` e `landing.js`.
- Só descreve o que a importação faz de verdade (`web/src/lib/importer.js` no app). Mudou a importação, reveja a página.
- Página nova: título e descrição próprios, `canonical`, link a partir da página inicial, linha no `sitemap.xml` e entrada em `ferramentas/versao.py`.
