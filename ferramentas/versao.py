#!/usr/bin/env python3
"""Coloca ?v=<hash> nos arquivos de estilo e script da página inicial e das páginas de conteúdo.

Rode depois de mudar landing.css, parallax.css ou landing.js, para o
navegador de quem já visitou o site buscar a versão nova em vez da do cache.
Uso: python3 ferramentas/versao.py
"""
import hashlib, pathlib, re

raiz = pathlib.Path(__file__).resolve().parent.parent
base = "assets/landing/"
paginas = {
    "index.html": ["landing.css", "parallax.css", "landing.js"],
    "ficha-de-treino-no-celular/index.html": ["landing.css", "paginas.css", "landing.js"],
}
for nome, arquivos in paginas.items():
    pagina = raiz / nome
    html = pagina.read_text()
    for arq in arquivos:
        h = hashlib.sha256((raiz / base / arq).read_bytes()).hexdigest()[:10]
        html, n = re.subn(r'(/' + re.escape(base + arq) + r')(\?v=[0-9a-f]+)?"', r'\1?v=' + h + '"', html)
        assert n == 1, (nome, arq)
    pagina.write_text(html)
    print(nome, "ok")
