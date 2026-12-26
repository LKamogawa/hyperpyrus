# Hyperpyrus

Leonardo Kamogawa's digital garden, https://hyperpyrus.lkamogawa.com. A customised [Quartz](https://quartz.jzhao.xyz/) v5 site, written in Obsidian (the vault is the repository's root). `README.md` explains writing, publishing, dates and quotes.

## Who does what

- **Leonardo writes everything in `content/`.** Don't write, rewrite, proofread or edit files there unless asked. Report problems you notice (broken link, wrong frontmatter).
- **Claude Code works on the site**: configuration, layout, components, styles, hooks, upgrades.

## Branches and commits

- `v5`: development, notes and site. `preview-main`: test deployment. `main`: the live site. Don't commit directly to the last two. `v4`: the old site, for reference; don't change it.
- Publish in this order: `git push origin v5:preview-main`, check the deployment, `git push origin origin/preview-main:main`. Never skip `preview-main` or force these pushes. After a pull request or a merge, bring its merge commit back into `v5`.
- Commit, push or publish only when asked. Run `git fetch` before pushing or amending: Leonardo and Obsidian's Git plugin also push.
- Messages: `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `post:` (notes). Commit site changes separately from notes.
- `post_hyperpyrus` is in Leonardo's `~/.bashrc`, with a copy in `README.md`. Keep them the same.

## Where things are

- `quartz.config.yaml`: settings, colours, fonts, plugins and their place on the page.
- `quartz.ts`: layout that YAML can't express, and what connects the components below.
- `quartz/styles/custom.scss`: all our styles, except those of `Links`.
- `quartz/components/`, our own:
  - `Links.tsx` (with `styles/links.scss`): section menu in the left sidebar, desktop only. A new section must be added here.
  - `ContentMeta.tsx`: dates and reading time below the title, instead of the plugin's.
  - `ReaderModeOff.tsx`: turns reader mode off on every new page.
  - `TocCurrent.tsx`: marks the section being read in the table of contents.
  - `GalleryFilter.tsx`: the category buttons above the gallery of `content/vernissage/index.md`, an Obsidian Base (cards).
  - `ImageZoom.tsx`: a click on an image opens it bigger.
- `quartz/components/pages/404.tsx`: Quartz's file, with one line added (the cat).
- `.githooks/pre-commit`: writes the `published` and `modified` dates.
- `content/archive.md`: every post by year, an Obsidian Base. `content/quotes/`: one note per source; left out of the archive (its filter) and of the recent posts (`quartz.ts`).
- `content/cheat-sheet.md`: every element a note can have, unlisted. Check style changes on it, at `/cheat-sheet`.
- `templates/`: for new notes, artworks and quote sources.

The rest of `quartz/`, and all of `docs/`, is upstream. Every upstream file we edit can conflict in an upgrade, so don't, if an option, `custom.scss` or our own component can do the job.

## Before changing something

- Read `docs/`, the documentation of the installed version, instead of relying on memory: v5 is very different from v4. Most components are npm plugins in `node_modules/@quartz-community/`; never edit them.
- Prefer, in this order: plugin options, layout settings, `custom.scss`, our own component.
- Quartz's styles are in CSS layers and `custom.scss` isn't, so our rules always win. The exception is an unlayered `h1`–`h6` font rule, which is why `.page-title` sets its font again.
- Write theme colours in hex: Quartz can't read `rgb()`.
- `folder` and `tag` pages have their own `left` slot: add a component there too, as `quartz.ts` does for `Links`.
- On phones the left sidebar is a single row: tall components must be desktop only.
- Fonts come from Google Fonts; ask only for weights that exist. Eagle Lake (site title, section menu) only has 400. The body is Libertinus Serif, not Libertinus Math, which is 330 KB and has no bold or italic. Local fonts were tried and undone: the social images can't use them.
- Off on purpose: `@quartz-themes/core` (it overrides our colours), the explorer, the note properties panel, and `encrypted-pages` (a script on every page; turn it on if a note needs a password).
- Maths is written in Typst, not LaTeX: LaTeX syntax can stop the build.
- Use relative links in components (`resolveRelative`), not `/notes`.
- Dates live in the frontmatter because hosts fetch only the last commit: don't switch to Git dates. The hook also runs in Obsidian's Flatpak, without Node: keep it plain bash. For bulk technical changes to notes, commit with `--no-verify`.

## Checking a change

```bash
npx tsc --noEmit --incremental false       # types
npx prettier --check <changed files>       # formatting
npx quartz build -o <temporary folder>     # build without touching public/
npm test                                   # Quartz's tests: after an upgrade or an upstream edit
```

- A build that passes doesn't prove a change shows up: look for it in the generated pages, in light and dark mode, on desktop and phone.
- For a refactor, compare the HTML and CSS of a build before and after.
- Test the hook and other Git scripts in a throwaway repository.
- Leonardo previews with `npx quartz build --serve`. Say what to look at.

## Upgrading Quartz

Only when asked, on its own branch, with a clean working tree: `npx quartz upgrade` merges `upstream/v5`. Likely conflicts: `README.md`, `quartz.ts`, `custom.scss`, `404.tsx`.

Then run every check above. These depend on names inside the plugins and can stop working without an error, so look at them:

- The section menu is above the graph, and the full graph opens above the page.
- Posts show the "Updated" date.
- Reader mode hides the sidebars, keeps its button and the light/dark one, and turns off on the next page.
- The table of contents highlights the section being read.
- On `/vernissage`, the cards have their previews and the category buttons filter them.
- On `/cheat-sheet`, the icons show (Typst can hide them), and callouts, code and highlights have their colours.
