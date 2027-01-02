# Working rules for this repository

This repository holds study materials for two children, written as a web textbook. These rules were set by the parent who owns the project. Follow them when adding or changing content. Where they differ from your defaults, they win.

## Readers

- Two readers share one book: one is entering middle school (Korean grade 7) and one is entering grade 5 of elementary school.
- Both are more comfortable in English than in Korean.
- They read the material on their own and ask a separate LLM when they have questions. Do not build question worksheets, LLM prompts, chat features or note-taking features into the material. It is for reading and looking.

## Scope and order

- Science first: physics, then chemistry, life science, earth science. Social studies comes after science.
- Physics runs from the middle school units of the Korean national curriculum through high school physics and the CSAT (수능) to first-year university general physics. The table of contents (25 chapters in 6 parts) is in `physics/src/shell.html`.
- It must be a real textbook with depth: explain why things work, derive results, work examples, and give problems with solutions. Not a light summary.

## How to write

- **Plain words first.** Every section opens with a "Start here" / "먼저 읽기" paragraph: everyday language, an everyday example, no symbols. The grade 5 reader should be able to follow the chapter by reading only these.
- **No higher-mathematics notation.** The advanced topics stay in the book, but calculus notation, limit notation and differential equations do not. Explain those ideas with words, tables, small-step calculations, pictures and reasoning. Chapter 1, sections 9 and 10, show how (slope and area; step tables; the halving rule for terminal velocity). What remains is arithmetic and simple equations in letters.
- **Pitch the mathematics at a bright student just entering middle school.** No trigonometric functions (sine, cosine, tangent or their inverses), no radians or angular-speed symbols, no expanding or factoring of brackets. Use instead the fractions of similar triangles, drawings to scale with a ruler and protractor, degrees, turns per second, tables of numbers and reasoning with pictures. Square roots appear only with numbers, as "the number whose square is this". Chapter 2, sections 3, 7, 8 and 9, show how.
- **Explain each piece of mathematics where it first appears**, in a "Maths you need" / "필요한 수학" box: negative numbers, letters for numbers, Δ, slope, squares, how to read an equation. The readers have not met these at school yet.
- **After each equation, work it with numbers.** Say the equation in words as well.
- **Not childish.** Plain language does not mean a young tone. Write like a good textbook. In Korean use the plain "~다" style.
- **English and Korean carry the same content**, written with equal care. English is not a rough translation of the Korean, or the reverse. The page opens in English.
- Tag each section with its level (Middle school / High school · CSAT / University) and end each chapter with problems in steps of difficulty, with solutions.
- Check every number and every physical claim. Problems in the CSAT style are original, not copied from past papers.

## Layout

- One page that works like a PDF reader: contents only in the left sidebar as a tree, and the chosen section in the centre. The sidebar stays visible down to narrow windows.
- Buttons for English/Korean and for day/dark mode.
- Formulas are rendered with KaTeX from a CDN, written as `\( … \)` and `\[ … \]`.

## Files and build

- `physics/src/shell.html` is the frame: styles, table of contents, script.
- `physics/src/c<N>.en.html` and `physics/src/c<N>.ko.html` are chapter N in each language. The two files must have the same sections with the same ids, `c<N>-<k>`.
- `home/shell.html` is the home page (the site's first screen): subjects, progress, and a link back to the section last opened. Chapter titles and progress come from the physics sources at build time. The last-opened section is kept only in the reader's own browser. Add no names, photos or learning records to it.
- Run `python3 physics/build.py` to produce `physics/index.html` and the home page `index.html`, and commit both. Do not edit either by hand.
- To add a chapter, add its two source files. The table of contents links it automatically.
- Classes used in chapters: `lead` and `lk` for the opening paragraph, `box` for boxes, `eq` for displayed formulas, `lv` for level tags, `scroll` around tables.

## Publishing

- The site is served by GitHub Pages from the `main` branch: https://leejinno1982-maker.github.io/jayden-mayson-study/
- A change reaches the site only when it is merged into `main`. Build before merging.
- The repository is public. Keep personal details out of it.
- Work from one tool at a time to avoid conflicting edits to the same files.
