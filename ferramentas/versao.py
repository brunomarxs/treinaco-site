#!/usr/bin/env python3
"""Coloca ?v=<hash> nos arquivos de estilo e script da página inicial.

Rode depois de mudar landing.css, parallax.css ou landing.js, para o
navegador de quem já visitou o site buscar a versão nova em vez da do cache.
Uso: python3 ferramentas/versao.py
"""
import hashlib, pathlib, re

raiz = pathlib.Path(__file__).resolve().parent.parent
pagina = raiz / "index.html"
html = pagina.read_text()
for arq in ["assets/landing/landing.css", "assets/landing/parallax.css", "assets/landing/landing.js"]:
    h = hashlib.sha256((raiz / arq).read_bytes()).hexdigest()[:10]
    html, n = re.subn(r'(/' + re.escape(arq) + r')(\?v=[0-9a-f]+)?"', r'\1?v=' + h + '"', html)
    assert n == 1, arq
    print(arq, h)
pagina.write_text(html)
