"""Builds physics/index.html from src/shell.html and the chapter files src/c<N>.<en|ko>.html,
and the home page (index.html at the repository root) from home/shell.html.

The home page takes its chapter list and progress from the same sources, so it never needs editing
when a chapter is added.

Run: python3 physics/build.py
"""
import json, pathlib, re

here = pathlib.Path(__file__).parent
src = here / "src"
parts = []
secs = {}  # section id -> title in each language, for the home page
for f in sorted(src.glob("c*.html"), key=lambda p: (int(re.match(r"c(\d+)", p.name)[1]), p.name)):
    n, lang = re.match(r"c(\d+)\.(en|ko)\.html", f.name).groups()
    text = f.read_text(encoding="utf-8")
    parts.append(f'<template id="c{n}-{lang}">\n{text}</template>')
    for sid, title in re.findall(r'<section[^>]*\bid="(c\d+-\d+)".*?<h2[^>]*>(.*?)</h2>', text, re.S):
        secs.setdefault(sid, {})[lang] = re.sub(r"<[^>]+>", "", title).strip()
bad = [k for k, v in secs.items() if len(v) != 2]
assert not bad, f"sections missing in one language: {bad}"
shell = (src / "shell.html").read_text(encoding="utf-8")
assert shell.count("<!--CHAPTERS-->") == 1
(here / "index.html").write_text(shell.replace("<!--CHAPTERS-->", "\n".join(parts)), encoding="utf-8")

toc = re.search(r"^const TOC=\[.*?\]\}\];$", shell, re.S | re.M)[0]
home = (here.parent / "home" / "shell.html").read_text(encoding="utf-8")
assert home.count("/*DATA*/") == 1
data = toc + "\nconst SECS=" + json.dumps(secs, ensure_ascii=False).replace("</", "<\\/") + ";"
(here.parent / "index.html").write_text(home.replace("/*DATA*/", data), encoding="utf-8")
print("built", len(parts), "chapter files")
