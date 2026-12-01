# Portfólio Vinicius Soares Martins

Site estático para GitHub Pages. Sem framework, sem dependências, sem imagens. Publicado em `https://viniciussm07.github.io/`.

## Direção visual

Editorial monocromático: 3 cores, 1 fonte (Space Grotesk), tipografia grande.

- Fundo `#0A0A0A`, texto `#EDEDE8`, acento `#FF4D00`
- Uma página, seis seções numeradas
- Movimento mínimo e acessível: reveal no scroll, faixa rolante, `prefers-reduced-motion`

## Estrutura

```
index.html              página única
404.html                página de erro, mesmo estilo
assets/css/site.css     tokens + layout + movimento
assets/js/site.js       reveal, hora local, ano, menu mobile
assets/img/favicon.svg              mark: V laranja sobre tile preto
assets/img/favicon-16.png
assets/img/favicon-32.png
assets/img/favicon-48.png
assets/img/apple-touch-icon.svg
assets/img/apple-touch-icon.png
favicon.ico             raiz, 16/32/48 para requests a /favicon.ico
robots.txt
sitemap.xml
```

## Contato

O site não exibe e-mail. Contato por LinkedIn e GitHub.

## Pré-visualizar

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Política editorial

- Nenhum travessão.
- Sem imagens de banco de imagens.
- Sem e-mail no HTML, CSS, JS ou metadados.
- Conteúdo visível sem JavaScript.
