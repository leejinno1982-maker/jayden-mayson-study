"""Builds the whole site. Run: python3 build.py

site/subjects.json          the areas on the home page (science, social studies) and their subjects, in order
<subject>/toc.json          a subject's parts and chapters (a subject with no toc.json has a card but no page yet)
<subject>/src/c<N>.<en|ko>.html   chapter N in each language
<subject>/src/extra.js      optional script for that subject's interactive pictures

Writes index.html (home) and <subject>/index.html. Do not edit those by hand.
"""
import json, pathlib, re

root = pathlib.Path(__file__).parent
read = lambda p: (root / p).read_text(encoding="utf-8")
js = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")


def fill(page, **extra):
    marks = {"<!--HEAD-->": read("site/head.html"), "/*BASE.CSS*/": read("site/base.css"), "/*BASE.JS*/": read("site/base.js")}
    marks.update(extra)
    for mark, text in marks.items():
        assert page.count(mark) == 1, mark
        page = page.replace(mark, text)
    return page


areas = json.loads(read("site/subjects.json"))["areas"]
subjects = [(a, s) for a in areas for s in a["subjects"]]
ids = [s["id"] for _, s in subjects] + [a["id"] for a in areas]
assert len(ids) == len(set(ids)), "an id is used twice in subjects.json"
home = []
for area, s in subjects:
    here = root / s["id"]
    if not (here / "toc.json").exists():
        home.append({**s, "area": area["id"], "ready": 0})
        continue
    toc = json.loads((here / "toc.json").read_text(encoding="utf-8"))
    planned = [c["n"] for p in toc["parts"] for c in p["chapters"]]
    assert len(planned) == len(set(planned)), f"{s['id']}: a chapter number is used twice"
    chapters, secs = [], {}
    files = {(int(m[1]), m[2]): f for f in (here / "src").glob("c*.html") if (m := re.fullmatch(r"c(\d+)\.(en|ko)\.html", f.name))}
    for (n, lang), f in sorted(files.items()):
        assert n in planned, f"{f}: chapter {n} is not in toc.json"
        text = f.read_text(encoding="utf-8")
        assert "<header" in text, f"{f}: no <header>"
        chapters.append(f'<template id="c{n}-{lang}">\n{text}</template>')
        found = re.findall(r'<section[^>]*\bid="(c\d+-\d+)".*?<h2[^>]*>(.*?)</h2>', text, re.S)
        assert found, f"{f}: no sections"
        for sid, title in found:
            assert sid.startswith(f"c{n}-"), f"{f}: wrong section id {sid}"
            secs.setdefault(sid, {})[lang] = re.sub(r"<[^>]+>", "", title).strip()
    bad = [k for k, v in secs.items() if len(v) != 2]
    assert not bad, f"{s['id']}: sections missing in one language: {bad}"
    ready = len({n for n, _ in files})
    home.append({**s, "area": area["id"], "ready": ready, "total": len(planned), "secs": secs})
    script = here / "src" / "extra.js"
    (here / "index.html").write_text(fill(read("site/subject.html"), **{
        "<!--TITLE-->": f"{s['name']['en']} {s['name']['ko']}",
        "/*SUBJECT*/": js({**{k: s[k] for k in ("id", "name", "about", "color", "picture")}, "area": {"id": area["id"], "name": area["name"]}, **toc}),
        "/*EXTRA.JS*/": script.read_text(encoding="utf-8") if script.exists() else "",
        "<!--CHAPTERS-->": "\n".join(chapters),
    }), encoding="utf-8")
    print(s["id"], ready, "of", len(planned), "chapters")
(root / "index.html").write_text(fill(read("site/home.html"), **{
    "/*SUBJECTS*/": js(home),
    "/*AREAS*/": js([{k: v for k, v in a.items() if k != "subjects"} for a in areas]),
}), encoding="utf-8")
