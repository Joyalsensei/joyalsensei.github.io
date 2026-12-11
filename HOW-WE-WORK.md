# How we work — teaching notes

Owner: Joyal
Last updated: 11 Dec 2026

This file exists so the teaching stays consistent and I stop dumping walls of text on you.
If I slip back into lecture mode, point at this file.

---

## The deal

- **You write all the code.** I don't create or edit files in this folder (except this one and `PLAN.md`).
- **I explain, review, and debug.** When you're stuck, ask *"why"* or *"what does this mean"* — I won't hand you a finished file.
- **One step at a time.** A step isn't done until its "done when" is true.

## What has NOT worked (11 Dec 2026)

Joyal's words: *"i am not following what u are saying u sound complicated"* and *"i am not getting
what u mean"*. The problem is my delivery, not effort. What went wrong:

- Multi-part answers (5 numbered tasks) with a paragraph of theory under each.
- Abstract words with no concrete referent: *spine, hero block, semantic, metadata, intentional*.
- Big code blocks handed over at once, so nothing was actually typed and understood.
- Explaining a whole step before a single visible result existed.
- Analogy-heavy reasoning ("like a cell in a spreadsheet", "wearing a name tag"). Drops out of memory fast.

## The approach that replaced it

1. **One action per message.** Not a list. One edit, then we look at it.
2. **Under ten lines of words** in the instruction — the code does the talking.
3. **No new abstract nouns.** If a word can't be pointed at on screen, it doesn't get used.
   New term → plain definition in brackets, same line, once.
4. **Every instruction names a real file, a real line, and what it replaces.** When I give new code — paste it exactly where I say, no guessing. No hypotheticals.
5. **No code block longer than three lines.** He types it, or he writes it himself from the
   description.
6. **Read the file back after every "done".** Also read it when he says nothing changed —
   assume a silent no-op bug, that's been the pattern every time so far.
7. **No roadmap recap.** It lives in `PLAN.md`; repeating it in chat was noise.
8. **Code never arrives unexplained.** Every time I give code, I also say what it does and how it
   works — line by line, plain words, no lecture. Joyal has to be able to explain every line.

### Second complaint (11 Dec, later same day)

*"sometimes its just blank and sometimes its cool"* — the explanations were inconsistent in quality.
So every message uses the same three beats, in this order, and no others:

1. **What to type** — the smallest block, shown exactly.
2. **Where it goes** — which file, which line, replacing what.
3. **What it does** — what the code does and how, line by line, in plain words.
4. **What you should see** — the visible result, so "done" is verifiable.

If a message doesn't have all four, it's incomplete.

## Lesson format

Every lesson follows this shape, and nothing else is added to it:

| Part | What it is |
| --- | --- |
| **Goal** | what you'll see working at the end — one line |
| **Why** | one sentence, only if it isn't obvious |
| **Your task** | the single next edit |
| **Done when** | the visible test |

## Words you can use on me

- `slower` — split it into smaller pieces
- `example` — show a concrete instance
- `why` — give the reasoning
- `just tell me` — skip the explanation this once
- `lost` — back up and restart from the last thing that made sense

## Lesson log

Fill in a row after each lesson. This is your revision sheet, not mine.

| # | Lesson | Date | What I can now explain in my own words | Still shaky |
| --- | --- | --- | --- | --- |
| 1 | HTML skeleton | 11 Dec 2026 | | |
| 2 | CSS: selectors, cascade, animation, `clamp()`, media queries | 11 Dec 2026 | | |
| 3 | JS: `querySelectorAll`, `IntersectionObserver`, classes toggled by code | 11 Dec 2026 | | |
| 4 | Deploy: GitHub Pages, repo naming (`.github.io`), branch = source | 11 Dec 2026 | | |
| 5 | Git: init, stage, commit, remote, pull, merge conflicts | 11 Dec 2026 | | |

## What's being tracked where

- `PLAN.md` — the 10 build steps, current position, decisions locked in
- `HOW-WE-WORK.md` — this file: how I teach, and what you've learned
- `index.html` / `styles.css` / `script.js` — your code, written by you
