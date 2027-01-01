"""Builds physics/index.html from src/shell.html and the chapter files src/c<N>.<en|ko>.html.

Run: python3 physics/build.py
"""
import pathlib, re

here = pathlib.Path(__file__).parent
src = here / "src"
parts = []
for f in sorted(src.glob("c*.html"), key=lambda p: (int(re.match(r"c(\d+)", p.name)[1]), p.name)):
    n, lang = re.match(r"c(\d+)\.(en|ko)\.html", f.name).groups()
    parts.append(f'<template id="c{n}-{lang}">\n{f.read_text(encoding="utf-8")}</template>')
shell = (src / "shell.html").read_text(encoding="utf-8")
assert shell.count("<!--CHAPTERS-->") == 1
(here / "index.html").write_text(shell.replace("<!--CHAPTERS-->", "\n".join(parts)), encoding="utf-8")
print("built", len(parts), "chapter files")
