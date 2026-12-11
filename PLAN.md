# Portfolio site — build plan

**Owner:** Joyal
**Started:** 11 Dec 2026
**Target live URL:** `https://<your-github-username>.github.io/`
**Project folder:** `C:\Users\joyal\portfolio`

A one-page personal portfolio: who you are, what you've built, how to reach you.
Built by hand, one layer at a time. The point is that you can explain every line.

---

## Where we left off

> **Update this section at the end of every session.** It's the first thing to read next time.

      - **Current step:** 10 — optional polish (nothing required)
- **Last session:** 11 Dec 2026 — steps 2–9 done. **Site is live at `https://joyalsensei.github.io/`**, verified: hero, About, Projects heading, three cards, Contact all render. Repo `Joyalsensei/joyalsensei.github.io` (public, default branch `main`), 4 commits, local and remote in sync.
- **Next action:** none required. Optional: LinkedIn/resume link in Contact, merge the duplicate `h1` rules, or step 10 extras.
- **Open questions:** do you want LinkedIn or a resume PDF link added to Contact?
- **Bugs flagged:** none open. Fixed this session: `</main>` scope, missing `#` in `a:hover`, `querySelecotAll` typo (this one hid every section), `8vm` → `8vw`, missing `Projects` heading, mangled git remote URL, pull conflicts.

---

## Rules of engagement (both of us)

1. **You write the code. Buffy explains, reviews, and debugges.** No handing over finished
   files. If you're stuck, ask *"how does X work"* or *"why is this broken"*, not *"write it"*.
2. **Buffy never edits files in this folder** except this plan file.
3. **One step at a time.** Don't start step N+1 until step N is marked done. The list is
   ordered so each step only uses things from the steps before it.
4. **Anything visual can wait.** Colour, fonts, animation — none of it until the structure
   is done. This is the rule that saves the project.
5. **Update this file** when a step is finished. Tick the box, fill in "Where we left off".

---

## Locked decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Look | Between minimal and bold — clean base, one strong accent, generous space, motion as the personality | Ages well, but isn't boring |
| Animations | Plain CSS for the small stuff (hover, transitions, entrance); one library for scroll reveals, with the underlying mechanism explained | Learn it, then compare |
| Deployment | GitHub Pages | Free, permanent URL, no config |
| Git | Already installed (2.54). Learn it *after* the first deploy | Get the URL first, no blockers |
| Content | All ready — real projects and links | No placeholder stalling |
| Editor | VS Code (installed at `D:\Microsoft VS Code`) | Live preview + built-in terminal |

**Not using:** any framework, any CSS library, any build tool. Plain HTML/CSS/JS only.
Every one of those would hide the thing you're trying to learn.

---

## Progress

| # | Step | Est. | Status |
| --- | --- | --- | --- |
| 1 | HTML skeleton | 15 min | ✅ done 11 Dec |
| 2 | CSS base (type, space, accent) | 45 min | ✅ done 11 Dec |
| 3 | Sections + navigation | 60 min | ✅ done 11 Dec |
| 4 | Real content pass | 45 min | ✅ done 11 Dec |
| 5 | Motion layer 1 — CSS transitions & keyframes | 60 min | ✅ done 11 Dec |
| 6 | Motion layer 2 — scroll reveals + the library | 60 min | ✅ done 11 Dec |
| 7 | Responsive + accessibility pass | 45 min | ✅ done 11 Dec |
| 8 | Deploy → live URL | 45 min | ✅ done 11 Dec |
| 9 | Git basics (init, commit, push) | 45 min | ✅ done 11 Dec |
| 10 | Polish & extras | open-ended | ⬜ |

---

## The steps

### Step 1 — HTML skeleton (15 min)

**Goal:** a page in Chrome that shows your name.

**Learn:** what `<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>` are for. Why content
goes in `<body>` and metadata goes in `<head>`.

**Your tasks**
- [ ] In VS Code: File → New File → save as `index.html` **inside** `C:\Users\joyal\portfolio`
- [ ] Type the HTML skeleton by hand (don't copy it from anywhere — typing it is the practice)
- [ ] `<title>` = your name
- [ ] In `<body>`: an `<h1>` with your name, a `<p>` saying what you study and where
- [ ] Double-click the file to open in Chrome

**Done when:** your name appears in the browser in plain default text. It's allowed to be ugly.

**Explain-back:** what's the difference between `<head>` and `<body>`?

---

### Step 2 — CSS base (45 min)

**Goal:** not ugly. Readable, spaced, one accent colour.

**Learn:** linking a stylesheet, selectors, `color` vs `background-color`, `font-family` with
fallbacks, `max-width` + `margin: 0 auto` for centring a column, `line-height`, `rem` units,
`padding` vs `margin`.

**Your tasks**
- [ ] Create `styles.css`
- [ ] Link it from `<head>` with a `<link rel="stylesheet" href="styles.css">`
- [ ] Set page background, text colour, a font stack starting with `system-ui`
- [ ] Constrain content width (~700–800px), centre it, add breathing room
- [ ] Pick **one** accent colour and define it as a CSS variable on `:root`
- [ ] Colour the `<h1>` or a link with it

**Done when:** the page looks intentional at desktop size — not designed, just deliberate.

**Explain-back:** why `max-width` + `margin: 0 auto` instead of `text-align: center` on everything?

---

### Step 3 — Sections + navigation (60 min)

**Goal:** a page with a spine: Hero, About, Projects, Contact.

**Learn:** semantic tags (`<header>`, `<nav>`, `<section>`, `<main>`, `<footer>`), `id`,
anchor links (`href="#projects"`), `scroll-behavior: smooth`, flexbox for a one-row nav.

**Your tasks**
- [ ] Wrap everything in `<main>`
- [ ] Hero `<header>`: name, one line about you, one call-to-action link (e.g. "See my work")
- [ ] `<nav>` with 3–4 anchor links to the sections below
- [ ] `<section id="about">`, `<section id="projects">`, `<section id="contact">`
- [ ] Smooth scrolling between them
- [ ] Footer with a copyright line

**Done when:** clicking a nav link jumps smoothly to the right section.

**Explain-back:** why an `<a href="#projects">` works with no JavaScript at all?

---

### Step 4 — Real content pass (45 min)

**Goal:** the page says something true and specific.

**Learn:** writing for a reader who skims. One line per project: what it does, who it's for,
what you built it with.

**Your tasks**
- [ ] About: 2–3 sentences, first person, no "passionate about technology"
- [ ] Each project: title, one-line description, tech used, link (live or repo)
- [ ] Contact: `mailto:` email, GitHub, LinkedIn — all real, all tested by clicking
- [ ] Delete any sentence that could be on anyone else's portfolio

**Done when:** a stranger could read it in 30 seconds and know what you do and how to reach you.

---

### Step 5 — Motion layer 1: CSS transitions & keyframes (60 min)

**Goal:** it feels alive without a single line of JavaScript.

**Learn:** `transition` (what you can and can't animate), `:hover` and `:focus-visible`,
`transform` vs `top/left` (and why transform is faster), `@keyframes`, `animation-*`
properties, `prefers-reduced-motion`.

**Your tasks**
- [ ] Smooth hover on all links and buttons (colour, underline, or `translateY`)
- [ ] Project cards lift slightly on hover with a shadow — `transform` + `transition`
- [ ] One `@keyframes` entrance on the hero: fade + slide up on page load
- [ ] Stagger it: hero name, then tagline, then button (delay each)
- [ ] Wrap all of it in `@media (prefers-reduced-motion: no-preference)` or disable under
      `reduce` — this is what separates amateur from careful

**Done when:** the page animates on load and reacts to your cursor, and it still animates
*nothing* if your OS has reduced motion turned on.

**Explain-back:** why animate `transform: translateY()` instead of `margin-top`?

---

### Step 6 — Motion layer 2: scroll reveals (60 min)

**Goal:** sections fade in as they enter the viewport.

**Learn, in this order:**
1. **The mechanism** — scroll position, `getBoundingClientRect()`, and why you never want to
   run a function on every scroll event.
2. **IntersectionObserver** — the browser tells you when an element becomes visible. ~15 lines
   of JS. This is the honest way to do it and it's worth writing yourself once.
3. **Then the library** — AOS is just a packaged version of that idea: it reads
   `data-aos="fade-up"` attributes from your HTML, attaches the same kind of observer, and
   toggles a CSS class that plays a transition. Nothing magic — you'll see it.

**Your tasks**
- [ ] Write `script.js`, link it before `</body>`
- [ ] Observe each `<section>`; add a `.is-visible` class when it enters
- [ ] In CSS: elements start `opacity: 0; translateY(20px)`, `.is-visible` resets them with a
      transition
- [ ] Confirm it's smooth in Chrome's Performance panel or just by feel
- [ ] Then try AOS on one section and compare the amount of code

**Done when:** sections reveal as you scroll, they don't re-animate annoyingly on scroll-up,
and you can explain what an IntersectionObserver is in one sentence.

**Explain-back:** why is `scroll` + `getBoundingClientRect()` worse than IntersectionObserver?

---

### Step 7 — Responsive + accessibility (45 min)

**Goal:** it works on your phone and with a keyboard.

**Learn:** mobile-first thinking, `@media` breakpoints, relative units, `clamp()` for fluid
type, focus states, colour contrast, `alt` text.

**Your tasks**
- [ ] Open DevTools → toggle device toolbar → check 375px wide
- [ ] Fix whatever breaks: nav wrapping, overflowing text, cramped cards
- [ ] Make the hero heading fluid with `clamp(min, preferred, max)`
- [ ] Tab through the whole page: every link reachable, focus ring visible
- [ ] Check accent-on-background contrast (aim 4.5:1 for body text)

**Done when:** nothing overflows sideways at 375px, and you can use the site without a mouse.

---

### Step 8 — Deploy (45 min)

**Goal:** a URL you can paste into an application.

**Two routes — do the fast one first, learn git in step 9:**

**Route A (today, no git):** create a repo named `<your-username>.github.io` on github.com →
"uploading an existing file" → drag `index.html`, `styles.css`, `script.js` → commit →
Settings → Pages → source `main` / root. Live in ~1 minute.

**Route B (step 9):** push from VS Code's terminal instead.

**Your tasks**
- [ ] Create the repo with the exact special name
- [ ] Upload the three files
- [ ] Enable Pages, wait, open the URL on your phone
- [ ] Fix anything that only breaks when served over the internet

**Done when:** your portfolio is live at a public URL and it's on your phone's home screen.

---

### Step 9 — Git basics (45 min)

**Goal:** you can save and publish work from the terminal.

**Learn:** what a repo, commit, remote, and branch actually are. `git init`, `status`, `add`,
`commit -m`, `remote add origin`, `push`. Why commit messages matter.

**Your tasks**
- [ ] `git init` in the folder
- [ ] `git status` until you understand what "untracked" means
- [ ] First commit of all three files
- [ ] Connect the GitHub remote and push
- [ ] Make one small change, commit it, push it, watch the site update

**Done when:** you can edit a file and get it live in under two minutes without thinking.

---

### Step 10 — Polish & extras (open-ended)

Pick in this order:
- [ ] A photo or an avatar (and a decent favicon)
- [ ] Refine the accent colour and spacing rhythm
- [ ] A proper 404-free resume PDF link
- [ ] SEO basics: `<meta name="description">`, Open Graph tags
- [ ] Dark mode toggle
- [ ] Custom domain (`joyal.dev` etc.) if you want to pay for one
- [ ] A simple project detail page per project

---

## Concepts log — fill this in as you go

Use this to rehearse for interviews. One sentence each, in your own words.

| Concept | My one-sentence explanation |
| --- | --- |
| `<head>` vs `<body>` | |
| `margin` vs `padding` | |
| Centring a column | |
| Why `transform` over `margin` for animation | |
| `@keyframes` | |
| `prefers-reduced-motion` | |
| IntersectionObserver | |
| What AOS actually does | |
| Commit vs push | |

---

## Do NOT start until the step says so

Fonts, colour palettes, gradients, glassmorphism, 3D, parallax, custom cursors, page
transitions, three.js. Each one is a day lost. They go in step 10 or never.

---

## Notes

- The `C:\Users\joyal\internship-tracker` folder is an unrelated app written earlier; it's not
  part of this project. Delete it or ignore it.
