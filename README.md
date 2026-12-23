# artembutusov.com

My blog: notes from a software engineer, since 2015, plus the Russian game translations from my
first site, sormy.nm.ru (2004–2007). This repo is the whole site. Feel free to look around and
borrow what's useful.

## How it works

A static site: `hugo --minify` writes plain files, and GitHub Pages serves them.

| Piece         | What does it                                                                        |
| ------------- | ----------------------------------------------------------------------------------- |
| Pages         | [Hugo](https://gohugo.io) turns `content/posts/*.md` into plain HTML                |
| Comments      | [giscus](https://giscus.app): each post's comments are a GitHub Discussion here     |
| Bug reports   | "Report a problem" under a post opens a GitHub issue here, title and link filled in |
| Big downloads | a separate file host at `files.artembutusov.com`, kept out of git                   |
| Old addresses | Hugo `aliases`, so links from the WordPress days still land on the right page       |

No theme and no JavaScript framework: the layouts are in `layouts/`, the styles in one file,
`assets/css/site.css`, and two small scripts in `assets/js/`.

- **Light and dark**: follows the system, or the ◐ button in the corner (`theme.js`).
- **Seasons**: snow in winter, petals in spring, bats at Halloween and a few more, picked by the
  visitor's date (`season.js`). Preview any of them with `?season=<name>`: `newyear`, `christmas`,
  `winter`, `valentine`, `spring`, `autumn`, `halloween`.
- **For search engines and AI**: every post has a description, structured data and a sitemap;
  `/llms.txt` lists all posts for language models.

The blog moved here from WordPress in December 2026. Post addresses didn't change.

## Notes to myself

### Writing

A post is `content/posts/<slug>.md`, served at `/<slug>/`. With images: a folder,
`content/posts/<slug>/index.md`, images beside it.

```markdown
---
title: "Post title"
description: "One sentence for Google and link previews, under 160 characters."
date: "2026-12-22T12:00:00Z"
---
```

- **Always write a `description`**; without one the first paragraph is used.
- **An edit worth telling readers about**: add `lastmod:`, and the post shows "Updated".
- **A date in the future** hides the post until that day.
- **Never rename a post's file**: its name is its URL.

### Preview

On my machine:

```sh
hugo server                  # http://localhost:1313, reloads on save
hugo --minify -d /tmp/site   # the production build, to check before pushing
```

### Settings in `hugo.toml`

| Key                  | What                                                          |
| -------------------- | ------------------------------------------------------------- |
| `params.description` | the home page intro, also its search snippet                  |
| `params.donate`      | a donation link; set it and every post gets a coffee line     |
| `params.giscus`      | comment widget ids from giscus.app; its repo also gets issues |
| `params.github`      | my profile, in the footer and the structured data             |

### Build

`.github/workflows/pages.yml` runs `hugo --minify` with Hugo 0.173.0 on every push to `master`
and publishes the result with GitHub Pages. Upgrading Hugo: bump `HUGO_VERSION` there.

Old addresses are Hugo `aliases`, small pages that forward at once, so no host setting is needed:

| Old address                                     | Alias in              | Goes to                  |
| ----------------------------------------------- | --------------------- | ------------------------ |
| `/tag/<name>/`, `/page/<n>/`, `/uncategorized/` | `content/_index.md`   | home                     |
| `/sormy.nm.ru/*.htm`                            | each sormy.nm.ru post | the post that took it in |

Posts link the old downloads straight at `https://files.artembutusov.com/sormy.nm.ru/...`.

### `backup/`, local only

Gitignored, and the only copy: keep it somewhere safe.

| Path                | What                                                          |
| ------------------- | ------------------------------------------------------------- |
| `comments.md`       | the 154 WordPress comments, by post                           |
| `drafts/`           | the two unpublished WordPress drafts                          |
| `sormy.nm.ru/`      | the whole old site as it was, pages in cp1251                 |
| `files/sormy.nm.ru` | exactly what `files.artembutusov.com` serves, to upload again |
