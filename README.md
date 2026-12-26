# Hyperpyrus

All files to build my digital garden, [Hyperpyrus](https://hyperpyrus.lkamogawa.com), are here! I've used [Quartz](https://quartz.jzhao.xyz/) to transform them into a beautiful static website.

If you want to build one too, check original Quartz README in the last section.

## Writing and publishing

1. On `v5`, write the note inside `content/` and set `draft: false` when it is ready.
2. Check it with `npx quartz build --serve`.
3. Commit and push it to `v5` with `post_hyperpyrus "post: my new note"`.
4. Send it to the test deployment: `git push origin v5:preview-main`.
5. If the deployment and the preview are fine, publish it: `git push origin origin/preview-main:main`. This publishes what is on `preview-main`, even if `v5` has newer commits.

If one of these pushes is rejected, the other branch has a commit that `v5` doesn't, such as the merge commit of a pull request. Don't force it: run `git pull --no-rebase origin <branch>` on `v5`, and start again from step 3.

### Setup on a new computer

Turn on the Git hook that sets the dates, once per clone:

```bash
git config core.hooksPath .githooks
```

### The `post_hyperpyrus` function

Then add the `post_hyperpyrus` function to `~/.bashrc` and run `source ~/.bashrc`. Change `root` if the repository is in another folder.

```bash
post_hyperpyrus() (
  root="$HOME/dev/lkamogawa/hyperpyrus"

  if [ "$(git rev-parse --show-toplevel 2>/dev/null)" != "$root" ]; then
    echo "Run this inside $root"
    exit 1
  fi

  if [ "$(git branch --show-current)" != "v5" ]; then
    echo "You're not on v5. Run: git switch v5"
    exit 1
  fi

  if [ -z "$1" ]; then
    echo 'Usage: post_hyperpyrus "post: my new note"'
    exit 1
  fi

  cd "$root" && git add content || exit 1

  if git diff --cached --quiet; then
    echo "Nothing new to commit, pushing existing commits."
  else
    git commit -m "$1" || exit 1
  fi

  git push origin v5
)
```

### The dates of a note

The hook in `.githooks/pre-commit` writes the dates in the frontmatter on every commit, from the terminal or from Obsidian:

| Property    | Set by  | Meaning                                                                                                   |
| ----------- | ------- | --------------------------------------------------------------------------------------------------------- |
| `date`      | By hand | Creation date, for reference. Only shown while the note has no `published` date.                          |
| `published` | Hook    | The day the note is first committed without `draft: true`. Shown on the page, and used in lists and RSS.  |
| `modified`  | Hook    | The day a published note is changed, from the day after it was published. Shown as "Updated" on the page. |

Drafts are left alone, and so are notes where only the dates or the file name changed. A `published` date set by hand is kept. To commit without changing any dates, use `git commit --no-verify`.

### Quotes

Quotes live in `content/quotes/`, with one note per author or source. They are listed on the Quotes page, and left out of the Archive and of "Most recent posts".

**To add a quote:**

1. Create a note for the source in `content/quotes/` with the `new_quote_source` template, or open the one it already has.
2. Write the quote, then an empty line, then an ID for it. An ID starts with `^` and can have letters, numbers and hyphens:

   ```markdown
   > What stands in the way becomes the way.
   >
   > — Marcus Aurelius, _Meditations_

   ^the-way
   ```

3. To cite a book or an article, add its entry to `content/quotes/references.bib`, which all the quotes share:

   ```bibtex
   @book{aurelius2002,
     author    = {Aurelius, Marcus},
     title     = {Meditations},
     publisher = {Modern Library},
     year      = {2002}
   }
   ```

   Then put its key after the source, with the page:

   ```markdown
   > — Marcus Aurelius, _Meditations_ [@aurelius2002, p. 10]
   ```

   It shows as "(Aurelius, 2002, p. 10)", with a link to the full reference on the page of the source. The notes that embed the quote don't need a `bibliography`. For other sources, such as films, delete the `[@key, p. 1]` of the template. A key that isn't in the file shows as typed, without a warning. Don't write comments in `references.bib`: they can stop the build.

4. Set `draft: false`. Quotes from a draft don't show in other notes.

**To embed a quote in a note**, link to its ID with a `!` in front:

```markdown
![[Meditations#^the-way]]
```

It shows on its own line, formatted as a quote. In Obsidian, type `![[Meditations#^` and choose the quote from the list; if it has no ID yet, Obsidian creates one. Without the `!`, it is a normal link to the quote.

To embed every quote of a source, leave out the ID: `![[Meditations]]`. If it has citations, its list of references comes too.

Don't change an ID that is already in use: the notes that embed it would lose the quote.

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
