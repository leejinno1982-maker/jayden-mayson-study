# Working rules for this repository

This repository holds study materials for two children, written as a web textbook. These rules were set by the parent who owns the project. Follow them when adding or changing content. Where they differ from your defaults, they win.

## Readers

- Two readers share one book: one is entering middle school (Korean grade 7) and one is entering grade 5 of elementary school.
- Both are more comfortable in English than in Korean.
- They read the material on their own and ask a separate LLM when they have questions. Do not build question worksheets, LLM prompts, chat features or note-taking features into the material. It is for reading and looking.

## Scope and order

- Science first: physics, then chemistry, life science, earth science. Social studies comes after science.
- Physics runs from the middle school units of the Korean national curriculum through high school physics and the CSAT (수능) to first-year university general physics. The table of contents (25 chapters in 6 parts) is in `physics/toc.json`.
- Chemistry follows the same plan: middle school matter units through high school chemistry and the CSAT to first-year university general chemistry (20 chapters in 7 parts, `chemistry/toc.json`). Its text is written after physics is complete.
- It must be a real textbook with depth: explain why things work, derive results, work examples, and give problems with solutions. Not a light summary.

## How to write

- **Plain words first.** Every section opens with a "Start here" / "먼저 읽기" paragraph: everyday language, an everyday example, no symbols. The grade 5 reader should be able to follow the chapter by reading only these.
- **No higher-mathematics notation.** The advanced topics stay in the book, but calculus notation, limit notation and differential equations do not. Explain those ideas with words, tables, small-step calculations, pictures and reasoning. Chapter 1, sections 9 and 10, show how (slope and area; step tables; the halving rule for terminal velocity). What remains is arithmetic and simple equations in letters.
- **Pitch the mathematics at a bright student just entering middle school.** No trigonometric functions (sine, cosine, tangent or their inverses), no radians or angular-speed symbols, no expanding or factoring of brackets. Use instead the fractions of similar triangles, drawings to scale with a ruler and protractor, degrees, turns per second, tables of numbers and reasoning with pictures. Square roots appear only with numbers, as "the number whose square is this". Chapter 2, sections 3, 7, 8 and 9, show how.
- **Explain each piece of mathematics where it first appears**, in a "Maths you need" / "필요한 수학" box: negative numbers, letters for numbers, Δ, slope, squares, how to read an equation. The readers have not met these at school yet.
- **After each equation, work it with numbers.** Say the equation in words as well.
- **Not childish.** Plain language does not mean a young tone. Write like a good textbook. In Korean use the plain "~다" style.
- **English and Korean carry the same content**, written with equal care. English is not a rough translation of the Korean, or the reverse. The page opens in English.
- Tag each section with its level (Middle school / High school · CSAT / University; social studies uses Middle school / High school) and end each chapter with problems in steps of difficulty, with solutions.
- Check every number and every physical claim. Problems in the CSAT style are original, not copied from past papers.

## Layout

- The site works like an online lecture site: you enter one level at a time. Home (its subjects; science and social studies are two slides side by side, moved by swiping, by the tabs or by the arrows; `#science` and `#social-studies` open each) → subject (its chapters) → chapter (its sections) → section (reading).
- The path at the top left (Jayden & Mayson Study › Science › Physics › 1. Describing motion) leads back up. The subject page has two views: picture cards, and "Full contents" (`#toc`), which shows every part, chapter and section on one screen. While reading, the left sidebar shows the whole subject, with the current chapter open and the other chapters folded. Chapters not yet written are grey.
- Buttons for English/Korean and for day/dark mode, shared by every page.
- Formulas are rendered with KaTeX from a CDN, written as `\( … \)` and `\[ … \]`.

## Files and build

- `site/subjects.json` lists the two areas on the home page (science, social studies) and the subjects inside each, in order. An area has an id, names and a colour. A subject has an id (also the folder name), names, a one-line description, a colour, and a picture (SVG drawn in a 320 × 200 box).
- `<subject>/toc.json` holds that subject's introduction, parts (each with a colour) and chapters (each with a small SVG picture in a 120 × 76 box; classes `a` accent line, `f` accent fill, `w` white fill, `d` faint). Pictures must be right as science, not decoration. Until its first chapter is written, a subject with this file shows its planned contents, marked "in preparation". A subject without it has only a card. A chapter with no picture shows its number. The contents of the social studies subjects are drafts: check them against the curriculum before writing.
- `<subject>/src/c<N>.en.html` and `c<N>.ko.html` are chapter N in each language. Each starts with a `<header>`, and the two files must have the same sections with the same ids, `c<N>-<k>`.
- `<subject>/src/extra.js` is optional: code for interactive pictures in that subject (see physics).
- Moving pictures (asked for by the parent so the children can see the motion): in a chapter write `<div class="mo" data-mo="name"></div>` followed by a `<p class="note">` caption, and define `name` in the `MO` table of `physics/src/extra.js` (length in seconds, height, and a function that draws the scene at time t). The motion must obey the physics and use the same numbers as the chapter text. Put one or two in each chapter, usually right after a "Start here" box. Moving pictures are drawn in the page, not taken from outside.
- Outside videos (allowed by the parent, 2027-01-03): each chapter may link to one or two outside videos, such as YouTube, that help understanding. Put them in a `<div class="box vid">` at the end of the chapter’s first section, as links that open in a new tab, with the channel and the language. Use only videos whose address and title have been checked, from an established educational channel, and say where the video goes beyond the book’s level.
- `site/home.html` is the home page and `site/subject.html` is the frame used by every subject. `site/base.css` and `site/base.js` are shared by both.
- Run `python3 build.py` at the repository root. It writes `index.html` and `<subject>/index.html`; commit them, and do not edit them by hand.
- To add a chapter, add its two source files. To add a subject, add `<subject>/toc.json` and its first chapter (and an entry under its area in `site/subjects.json` if it is not there). Lists, progress and links follow by themselves.
- The section last opened is kept only in the reader's own browser. The site title is "Jayden & Mayson Study", chosen by the parent. Beyond that, add no names, photos or learning records to the site.
- Classes used in chapters: `lead` and `lk` for the opening paragraph, `box` for boxes, `eq` for displayed formulas, `lv` for level tags, `scroll` around tables.

## Publishing

- The site is served by GitHub Pages from the `main` branch: https://leejinno1982-maker.github.io/jayden-mayson-study/
- A change reaches the site only when it is merged into `main`. Build before merging.
- The repository is public. Keep personal details out of it.
- Work from one tool at a time to avoid conflicting edits to the same files.
