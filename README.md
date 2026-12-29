# Master Your Soft Skills

A course on dealing with people: how the mind works, storytelling, what to say and
what to leave unsaid, influence, honesty and lies, speaking precisely, body language,
dressing well and looking after yourself. It is a plain static site: no server, no
tracking, and nothing to install to build it except Node.

- 3 opening pages and 100 short lessons in nine chapters
- "say this, not that" lines, exercises to do out loud, and review questions
- a speaking desk, a phrasebook, a 30-day plan and pages by occasion
- a verdict on each well-known claim (strong, mixed, weak or myth), with its source

What a reader ticks, writes or answers stays in their own browser.

The scenes are made up and say so. The chapter on looking after yourself is general
information, not medical advice, and it says when to see a professional.

## Look at it

```sh
node tools/build.mjs
```

Then open `dist/index.html` in a browser. Node 20 or newer is enough.

`node tools/build.mjs --single` also writes `dist-single/index.html`, the whole
course in one file that you can send or keep offline.

## Put it on GitHub Pages

1. Make a repository on GitHub. On a free plan it has to be public.
2. In the repository, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
3. Push this folder to the `main` branch.

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.
Every later push updates it. If
**Source** stays on "Deploy from a branch", the site shows a short "being published"
page for about a minute after each push, and then the course.
All links are relative, so it works under any
repository name and any domain.

**Anyone on the internet can open a GitHub Pages site**, also when its repository
is private. (Only GitHub Enterprise Cloud can limit who sees one.)

## Change a lesson

| Folder | What is in it |
| --- | --- |
| `content/` | The lessons, in Markdown |
| `assets/` | Style, script and fonts |
| `tools/course.mjs` | The order of the lessons |
| `tools/sources.mjs` | Every source, by its short name |
| `tools/data.mjs` | The 30-day plan and the occasions |
| `tools/fig.mjs`, `tools/wear.mjs` | The drawings |
| `index.html`, `404.html` | A "being published" page, seen only while GitHub publishes the branch itself |

The build stops if a link inside the site is broken, a source is missing or a
question does not have exactly one right answer.

Sources were read on 29 December 2026. Studies get repeated and verdicts change,
so check the page "Sources" before you lean on a number.

See `LICENSES.md` for the fonts and libraries.
