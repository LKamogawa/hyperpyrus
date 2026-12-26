# Hyperpyrus

Leonardo Kamogawa's digital garden, https://hyperpyrus.lkamogawa.com. A customised [Quartz](https://quartz.jzhao.xyz/) v5 site, written in Obsidian (the vault is this repository's root).

## Who does what

- **Leonardo writes everything in `content/`.** Don't write, rewrite or proofread posts, and don't edit files there unless asked. If you notice a problem in a note (broken link, wrong frontmatter), report it.
- **Claude Code works on the site itself**: configuration, layout, components, styles, hooks, upgrades.

## Branches and publishing

- `v5`: development. All work happens here, notes and site changes. Leonardo builds and checks it on their computer.
- `preview-main`: test deployment, to see that the site also builds on the host. `main`: the live site. Don't commit directly to either.
- `v4`: the old Quartz v4 site, kept as a reference; don't change it.
- Order: `git push origin v5:preview-main`, check the deployment, then `git push origin origin/preview-main:main`. A pull request or a merge is fine too, but bring its merge commit back into `v5`. Never skip `preview-main`, and never force these pushes.
- Commit, push or publish only when asked. Before amending or rewriting a commit, run `git fetch` and check that it isn't on GitHub: Leonardo and Obsidian's Git plugin also push.
- Commit messages: `feat:`, `fix:`, `refactor:`, `style:`, `post:` (for notes). Commit site changes separately from notes.
- `post_hyperpyrus` (in Leonardo's `~/.bashrc`, with a copy in `README.md`) commits `content/` (plus anything already staged) and pushes `v5`. Keep the two copies the same.

## Where things are

| What                                                                  | File                                                                                                                           |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Settings, colours, fonts, plugins and their layout                    | `quartz.config.yaml`                                                                                                           |
| Layout that YAML can't express                                        | `quartz.ts`                                                                                                                    |
| Styles                                                                | `quartz/styles/custom.scss`                                                                                                    |
| Section menu in the left sidebar (desktop only)                       | `quartz/components/Links.tsx`, `quartz/components/styles/links.scss`                                                           |
| Dates and reading time below the title                                | `quartz/components/ContentMeta.tsx`, replaces the plugin's in `quartz.ts`                                                      |
| Reader mode: off again on every new page                              | `quartz/components/ReaderModeOff.tsx`, added in `quartz.ts`; what it hides is in `custom.scss`                                 |
| Table of contents: marks the section being read                       | `quartz/components/TocCurrent.tsx`, added in `quartz.ts`; its colour is in `custom.scss`                                       |
| 404 page with the cat                                                 | `quartz/components/pages/404.tsx` (one line added to Quartz's file)                                                            |
| Automatic `published` and `modified` dates                            | `.githooks/pre-commit`                                                                                                         |
| Quotes: one note per source, embedded in posts with `![[Source#^id]]` | `content/quotes/`, `templates/new_quote_source.md`; left out of the archive (its filter) and of the recent posts (`quartz.ts`) |
| Archive: every post by year, an Obsidian Base                         | `content/archive.md`, linked in `Links.tsx`                                                                                    |
| Template for new notes                                                | `templates/new_page.md`                                                                                                        |

Everything else in `quartz/`, and all of `docs/`, is upstream Quartz. Don't edit it if an option, `custom.scss` or a component of our own can do the job: every edited upstream file can conflict in an upgrade.

## Quartz v5: read this before changing something

- `docs/` is the documentation of the installed version. Check it before relying on memory: v5 is very different from v4 (no `quartz.config.ts` or `quartz.layout.ts`), and most components are npm plugins in `node_modules/@quartz-community/`, which must not be edited.
- Prefer, in this order: plugin options, layout settings, `custom.scss`, a component of our own added in `quartz.ts`.
- Quartz's own styles are in CSS layers and `custom.scss` is not, so our rules win whatever their specificity. The exception is an unlayered `h1`–`h6` font rule that Quartz adds to every page; that is why `.page-title` sets its font again.
- Write theme colours in hex. Quartz computes the accent colour from hex only, and `rgb()` gives black.
- `folder` and `tag` pages have their own `left` slot, so a component added to the default layout in `quartz.ts` must be added there too (as is done for `Links`).
- On mobile the left sidebar is a single row. Anything tall in it should be desktop only.
- Fonts come from Google Fonts. Ask only for weights that exist: Eagle Lake (site title and section menu) and Libertinus Math (body) only have 400. Local fonts were tried and undone. With them, nothing loads from Google, and the social preview images can still only use Google Fonts.
- `@quartz-themes/core` must stay disabled: a theme overrides our colours. The explorer and the note properties panel are off on purpose.
- Use relative links in components (`resolveRelative`), not `/notes`.

## Dates of a note

- `date`: creation date, set by hand, for reference only.
- `published` and `modified`: written by the pre-commit hook. The site shows, sorts by and puts in the RSS feed the `published` date; `modified` appears as "Updated".
- Dates live in the frontmatter because Git dates are wrong on hosts that fetch only the last commit. Don't switch to Git dates.
- The hook must be enabled once per clone: `git config core.hooksPath .githooks`. It also runs inside Obsidian's Flatpak, which has bash, awk and git but no Node, so keep it a plain bash script.
- When changing notes in bulk for technical reasons, commit with `--no-verify` so they aren't marked as updated.

## Checking a change

```bash
npx tsc --noEmit --incremental false       # types
npx prettier --check <changed files>       # formatting
npx quartz build -o <temporary folder>     # build without touching public/
```

- For a refactor, build before and after into temporary folders and compare the HTML and CSS.
- A build that passes doesn't prove a change shows up: look for it in the generated HTML or CSS.
- Test the hook and other Git scripts in a throwaway repository, never in this one.
- `npm test` runs Quartz's own tests. Run it after an upgrade or a change to upstream files.
- Leonardo previews with `npx quartz build --serve`. Say what to look at, on desktop and phone.

## Upgrading Quartz

`npx quartz upgrade` merges `upstream/v5`. Do it on its own branch, with a clean working tree, and only when asked. Files likely to conflict: `README.md`, `quartz.ts`, `quartz/styles/custom.scss`, `quartz/components/pages/404.tsx`. Afterwards run all the checks above, and make sure that the dates line and the `Links` menu are still there.
