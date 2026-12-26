# Hyperpyrus

The files of my digital garden, [Hyperpyrus](https://hyperpyrus.lkamogawa.com), built with [Quartz](https://quartz.jzhao.xyz/). To build one too, start from the original Quartz README, in the last section.

## Writing and publishing

1. On `v5`, write the note inside `content/`, and set `draft: false` when it's ready.
2. Check it with `npx quartz build --serve`.
3. Commit and push it to `v5`: `post_hyperpyrus "post: my new note"`.
4. Send it to the test deployment: `git push origin v5:preview-main`.
5. If the deployment is fine, publish what is on `preview-main`: `git push origin origin/preview-main:main`.

If a push is rejected, the other branch has a commit that `v5` doesn't, such as a merge. Don't force it: run `git pull --no-rebase origin <branch>` on `v5` and start again from step 3.

## Setup on a new computer

```bash
npm ci                                  # install Quartz
git config core.hooksPath .githooks     # turn on the hook that sets the dates
```

Then add this function to `~/.bashrc` and run `source ~/.bashrc`. Change `root` if the repository is in another folder.

```bash
post_hyperpyrus() (
  root="$HOME/dev/lkamogawa/hyperpyrus"

  if [ "$(git rev-parse --show-toplevel 2>/dev/null)" != "$root" ]; then
    echo "Run this inside $root"
    exit 1
  fi

  cd "$root" || exit 1

  if [ "$(git branch --show-current)" != "v5" ]; then
    echo "You're not on v5. Run: git switch v5"
    exit 1
  fi

  if [ "$#" -ne 1 ] || [ -z "$1" ]; then
    echo 'Usage: post_hyperpyrus "post: my new note"'
    exit 1
  fi

  if [ "$(git config core.hooksPath)" != ".githooks" ]; then
    echo "The dates hook is off. Run: git config core.hooksPath .githooks"
    exit 1
  fi

  if ! git diff --cached --quiet -- . ':!content'; then
    echo "There are staged changes outside content/. Commit or unstage them first:"
    git diff --cached --name-only -- . ':!content'
    exit 1
  fi

  git add content || exit 1

  if git diff --cached --quiet; then
    echo "Nothing new to commit, pushing existing commits."
  else
    git commit -m "$1" || exit 1
  fi

  git push origin v5
)
```

## Writing a note

`/cheat-sheet` shows every element a note can have, and `content/cheat-sheet.md` shows how to write it. Start sections with `#`: the table of contents lists only level 1 headings, and shows up when there are at least two.

### Attachments and references

Keep the files of a note in `attachments/<name of the note>/`, next to it. To cite sources, put a `references.bib` there and set its path, from the root of the repository, in the note:

```yaml
bibliography: content/notes/attachments/my-note/references.bib
```

Then cite with `[@key]` or `[@key, p. 10]`. A wrong path, or a comment in the `.bib` file, can stop the build. A key that isn't in the file shows as typed, without a warning.

### Dates

A Git hook writes the dates in the frontmatter on every commit, from the terminal or from Obsidian:

| Property    | Set by  | Meaning                                                                               |
| ----------- | ------- | ------------------------------------------------------------------------------------- |
| `date`      | By hand | Creation date. Only shown while the note has no `published` date.                     |
| `published` | Hook    | The first commit without `draft: true`. Used on the page, in lists and in RSS.        |
| `modified`  | Hook    | The last change, from the day after it was published. Shown as "Updated" on the page. |

Drafts are left alone, and so are notes where only the dates or the file name changed. A `published` date set by hand is kept. To commit without changing dates, use `git commit --no-verify`.

### Artworks

Create each work in `content/vernissage/` with the `new_artwork` template. The gallery of the Vernissage page shows it as a card, from these properties:

| Property   | Meaning                                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| `category` | One word or more: music, poem, tale, photography... A new category gets its own filter button.               |
| `date`     | The day you made the work, shown on its card. The template writes today's date: change it if needed.         |
| `cover`    | Preview image, for any kind of work: `"[[my-song-cover.png]]"`. Cropped to 4:3. Also used on social media.   |
| `duration` | For music and videos, in quotes: `"3:12"`. Adds a play button to the cover, or a sound wave without a cover. |
| `excerpt`  | For texts: the first lines, shown when there is no `cover`.                                                  |

Give each cover a unique file name, so the link finds the right one.

### Quotes

Quotes live in `content/quotes/`, one note per author or source. They are listed on the Quotes page, not in the Archive or in "Most recent posts".

**To add a quote**, open the note of its source, or create it with the `new_quote_source` template and set `draft: false`. After the quote, leave an empty line and write an ID, with letters, numbers and hyphens:

```markdown
> What stands in the way becomes the way.
>
> — Marcus Aurelius, _Meditations_ [@aurelius2002, p. 10]

^the-way
```

The `[@key, p. 10]` is optional. Its source goes in `content/quotes/references.bib`, which all the quotes share:

```bibtex
@book{aurelius2002,
  author    = {Aurelius, Marcus},
  title     = {Meditations},
  publisher = {Modern Library},
  year      = {2002}
}
```

**To embed it in a note**, write `![[Meditations#^the-way]]` on its own line. In Obsidian, type `![[Meditations#^` and choose the quote. Without the `!` it's a normal link, and without the ID it embeds every quote of the source, with its references.

Don't change an ID in use: the notes that embed it would lose the quote.

# Quartz v5

> “[One] who works with the door open gets all kinds of interruptions, but [they] also occasionally gets clues as to what the world is and what might be important.” — Richard Hamming

Quartz is a set of tools that helps you publish your [digital garden](https://jzhao.xyz/posts/networked-thought) and notes as a website for free.

🔗 Read the documentation and get started: https://quartz.jzhao.xyz/

[Join the Discord Community](https://discord.gg/cRFFHYye7t)

## Sponsors

<p align="center">
  <a href="https://github.com/sponsors/jackyzha0">
    <img src="https://cdn.jsdelivr.net/gh/jackyzha0/jackyzha0/sponsorkit/sponsors.svg" />
  </a>
</p>
