---
title: Cheat sheet
description: Every element that can be added to a page, to test styles.
date: 2026-12-26
aliases:
  - Theme page
bibliography: content/attachments/cheat-sheet/references.bib
unlisted: true
shortlink: true
published: 2026-12-26
---

This page is used to preview how changes in the settings and styles affect my posts. It is published, but nothing links to it[^1].

[^1]: So this is a secret page.

# Heading 1

## Heading 2

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

# Text

<span title="Placeholder hover text of bold text.">**Bold**</span>, <span title="Placeholder hover text of italic text.">_italic_</span>, <span title="Placeholder hover text of bold and italic text.">_**bold and italic**_</span>, <span title="Placeholder hover text of strikethrough.">~~strikethrough~~</span>, <span title="Placeholder hover text of a highlight.">==highlight==</span> and <span title="Placeholder hover text of inline code.">`inline code`</span>.

Coloured highlights: <span title="Placeholder hover text of a red highlight.">==🔴 red==</span>, <span title="Placeholder hover text of an orange highlight.">==🟠 orange==</span>, <span title="Placeholder hover text of a yellow highlight.">==🟡 yellow==</span>, <span title="Placeholder hover text of a green highlight.">==🟢 green==</span>, <span title="Placeholder hover text of a blue highlight.">==🔵 blue==</span> and <span title="Placeholder hover text of a purple highlight.">==🟣 purple==</span>.

With HTML: H<sub title="Placeholder hover text of a subscript.">2</sub>O, x<sup title="Placeholder hover text of a superscript.">2</sup>, <u title="Placeholder hover text of underlined text.">underline</u>, <small title="Placeholder hover text of small text.">small</small>, <span title="Placeholder hover text of keys."><kbd>Ctrl</kbd> + <kbd>C</kbd></span> and <abbr title="Placeholder hover text of an abbreviation.">abbr.</abbr>

Typography: "double quotes", 'single quotes', an em dash -- typed as two hyphens -- and an ellipsis...

This is the first line.
This is the second line, after a single line break.

There is a comment after this sentence, only visible in Obsidian. %%Placeholder comment.%%

<span title="Placeholder hover text of a paragraph.">This paragraph has a block id, so it can be linked and embedded.</span> ^placeholder-block

A horizontal rule:

<div title="Placeholder hover text of a horizontal rule.">

---

</div>

# Links

- Internal link: <span title="Placeholder hover text of an internal link.">[[archive|Archive]]</span>
- Link to a heading of this page: <span title="Placeholder hover text of a link to a heading.">[[#Tables]]</span>
- Link to a block of this page: <span title="Placeholder hover text of a link to a block.">[[#^placeholder-block|the paragraph with an id]]</span>
- Link to a page that doesn't exist: <span title="Placeholder hover text of a link to a missing page.">[[Placeholder of a missing page]]</span>
- External link: [Quartz](https://quartz.jzhao.xyz/ "Placeholder hover text of an external link.")
- Plain address: <span title="Placeholder hover text of a plain address.">https://quartz.jzhao.xyz/</span>
- Link that opens Obsidian: [Obsidian](obsidian://open "Placeholder hover text of a link that opens Obsidian.")
- Tag: <span title="Placeholder hover text of a tag.">#placeholder</span> (it only becomes a link when its tag page exists)

# Footnotes

A regular footnote<span title="Placeholder hover text of a footnote.">[^2]</span>, one with more than one paragraph<span title="Placeholder hover text of a long footnote.">[^long]</span>, and an inline one<span title="Placeholder hover text of an inline footnote.">^[Placeholder of an inline footnote.]</span>.

[^2]: Placeholder of a footnote, with a [link](https://quartz.jzhao.xyz/).

[^long]: Placeholder of the first paragraph.

    Placeholder of the second paragraph.

# Lists

<div title="Placeholder hover text of a list.">

- One
- Two
  - Two and a half
    - Two and three quarters
- Three!

</div>

<div title="Placeholder hover text of a numbered list.">

1. First
2. Second
   1. Second and a half
3. Third

</div>

## Tasks

<div title="Placeholder hover text of a list of tasks.">

- [ ] To do
- [x] Done
- [/] In progress
- [-] Cancelled
- [>] Forwarded
- [?] Question
- [!] Important

</div>

# Quotes

<div title="Placeholder hover text of a quote inside a quote.">

> Placeholder of a simple block quote. It has a second sentence, to be longer than one line on most screens.
>
> > Placeholder of a quote inside a quote.

</div>

A quote with its source:

<div title="Placeholder hover text of a quote with its source.">

> Placeholder of a quote with its source.
>
> — Author, _Source_

</div>

A quote with a citation:

<div title="Placeholder hover text of a quote with a citation.">

> Placeholder of a quote with a citation.
>
> — Placeholder Author, _Placeholder title of a book_ [@placeholder2026, p. 10]

</div>

The quote with its source, embedded from another note by its id:

<div title="Placeholder hover text of an embedded quote.">

![[cheat-sheet-source#^placeholder-quote]]

</div>

# Citations

At the end of a sentence <span title="Placeholder hover text of a citation.">[@gorman2014]</span>. With a page <span title="Placeholder hover text of a citation with a page.">[@placeholder2026, p. 10]</span>. Two at once <span title="Placeholder hover text of two citations.">[@gorman2014; @wickham2016]</span>. Inside a sentence, <span title="Placeholder hover text of a citation in a sentence.">@wickham2016</span> is the author.

The sources are in the file set in the `bibliography` property of this page, and the list of references is at the end of the page.

# Callouts

<div title="Placeholder hover text of a note callout.">

> [!note]
> Placeholder of a note, with the default title.

</div>

<div title="Placeholder hover text of an abstract callout.">

> [!abstract] Abstract
> Also `summary` and `tldr`.

</div>

<div title="Placeholder hover text of an info callout.">

> [!info] Info
> Placeholder text.

</div>

<div title="Placeholder hover text of a todo callout.">

> [!todo] Todo
> Placeholder text.

</div>

<div title="Placeholder hover text of a tip callout.">

> [!tip] Tip
> Also `hint` and `important`.

</div>

<div title="Placeholder hover text of a success callout.">

> [!success] Success
> Also `check` and `done`.

</div>

<div title="Placeholder hover text of a question callout.">

> [!question] Question
> Also `help` and `faq`.

</div>

<div title="Placeholder hover text of a warning callout.">

> [!warning] Warning
> Also `caution` and `attention`.

</div>

<div title="Placeholder hover text of a failure callout.">

> [!failure] Failure
> Also `fail` and `missing`.

</div>

<div title="Placeholder hover text of a danger callout.">

> [!danger] Danger
> Also `error`.

</div>

<div title="Placeholder hover text of a bug callout.">

> [!bug] Bug
> Placeholder text.

</div>

<div title="Placeholder hover text of an example callout.">

> [!example] Example
> Placeholder text.

</div>

<div title="Placeholder hover text of a quote callout.">

> [!quote] Quote
> Also `cite`.

</div>

## Folded, open and nested

<div title="Placeholder hover text of a folded callout.">

> [!warning]- Do not open!
> I've warned you!

</div>

<div title="Placeholder hover text of an open callout.">

> [!tip]+ This one starts open
> And it can be closed.

</div>

<div title="Placeholder hover text of nested callouts.">

> [!question] Can callouts be nested?
>
> > [!success] Yes, they can
> >
> > > [!example] More than once
> > > Placeholder text.

</div>

<div title="Placeholder hover text of a callout with only a title.">

> [!note] Only a title

</div>

# Code

<div title="Placeholder hover text of a code block.">

```r
library(tidyverse)
library(palmerpenguins)

data <-
  penguins |>
  mutate(
    bill_ratio = bill_depth_mm / bill_length_mm,
    bill_area  = bill_depth_mm * bill_length_mm
  )
```

</div>

Inline code with colours: <span title="Placeholder hover text of inline code with colours.">`mean(c(1, 2, 3)){:r}`</span>

## Title, highlighted lines and highlighted words

<div title="Placeholder hover text of a code block with a title.">

```r title="penguins.R" {4-6} /penguin/
which_penguin <- function(data, penguin) {
  data |> filter(species == penguin)
}
adelie    <- which_penguin(data, "Adelie")
gentoo    <- which_penguin(data, "Gentoo")
chinstrap <- which_penguin(data, "Chinstrap")
```

</div>

## Line numbers from 20

<div title="Placeholder hover text of a code block with line numbers.">

```python showLineNumbers{20}
numbers = [1, 2, 3]
sum(numbers) / len(numbers)
```

</div>

## Long line

<div title="Placeholder hover text of a long line.">

```r
long_line <- c("This line is too long for most screens, so it has to scroll sideways", "instead of making the whole page wider", "on a phone or on a computer")
```

</div>

## No language

<div title="Placeholder hover text of plain text.">

```
Placeholder of plain text.
```

</div>

# Tables

<div title="Placeholder hover text of a table.">

| Left     | Center |             Right |
| :------- | :----: | ----------------: |
| One      |  Two   |               3.0 |
| Four     |  Five  |              60.5 |
| **Bold** | `code` | [[archive\|Link]] |

</div>

## Wide

<div title="Placeholder hover text of a wide table.">

| Car           |  mpg | cyl | disp |  hp | drat |    wt |  qsec |  vs |  am | gear | carb |
| :------------ | ---: | --: | ---: | --: | ---: | ----: | ----: | --: | --: | ---: | ---: |
| Mazda RX4     | 21.0 |   6 |  160 | 110 | 3.90 | 2.620 | 16.46 |   0 |   1 |    4 |    4 |
| Mazda RX4 Wag | 21.0 |   6 |  160 | 110 | 3.90 | 2.875 | 17.02 |   0 |   1 |    4 |    4 |
| Datsun 710    | 22.8 |   4 |  108 |  93 | 3.85 | 2.320 | 18.61 |   1 |   1 |    4 |    1 |

</div>

# Equations

These use [Typst](https://typst.app/docs/reference/math/) syntax, not LaTeX, so Obsidian doesn't show them as the site does.

Inline: <span title="Placeholder hover text of an inline equation.">$e^(i pi) + 1 = 0$</span>. On its own line:

<div title="Placeholder hover text of an equation.">

$$
macron(x) = 1/n sum_(i=1)^n x_i
$$

</div>

Aligned, and a matrix:

<div title="Placeholder hover text of an aligned equation.">

$$
a &= b + c \
  &= d + e
$$

</div>

<div title="Placeholder hover text of a matrix.">

$$
mat(delim: "[", 1, 2, 3; a, b, c)
$$

</div>

# Diagrams

<div title="Placeholder hover text of a flow chart.">

```mermaid
flowchart LR
  A[Idea] --> B(Draft)
  B --> C{Ready?}
  C -->|Yes| D[Published]
  C -->|No| B
```

</div>

<div title="Placeholder hover text of a sequence diagram.">

```mermaid
sequenceDiagram
  Reader->>Garden: Which page is this?
  Garden-->>Reader: A secret one.
```

</div>

# Images

<div title="Placeholder hover text of an image.">

![[business-card.png|Business card of Leonardo Kamogawa, with a round red Japanese seal of the family name.]]

</div>

With a width of 150 pixels:

<div title="Placeholder hover text of a small image.">

![[kamogawa_hanko.svg|Round red Japanese seal of the Kamogawa family name.|150]]

</div>

That is a link, so a click opens the link instead of a bigger image:

[![Round red Japanese seal of the Kamogawa family name.|150](attachments/cheat-sheet/kamogawa_hanko.svg)](https://lkamogawa.com/ "Placeholder hover text of an image with a link.")

With a caption, in HTML:

<figure title="Placeholder hover text of an image with a caption.">
  <img src="./attachments/cheat-sheet/kamogawa_hanko.svg" alt="Round red Japanese seal of the Kamogawa family name." width="150">
  <figcaption>Placeholder caption of an image.</figcaption>
</figure>

# Embedded files

## Audio

<div title="Placeholder hover text of a sound.">

![[placeholder-audio.mp3]]

</div>

## Video

<div title="Placeholder hover text of a video.">

![[placeholder-video.mp4]]

</div>

## PDF

<div title="Placeholder hover text of a document.">

![[placeholder-document.pdf]]

</div>

## YouTube

<div title="Placeholder hover text of a YouTube video.">

![](https://www.youtube.com/watch?v=mniKDlDNJnI)

</div>

## Tweet

<div title="Placeholder hover text of a tweet.">

![](https://x.com/kepano/status/1882142872826442145)

</div>

## Website

<iframe src="https://lkamogawa.com/" title="Placeholder hover text of a website." width="100%" height="400"></iframe>

# Embedded notes

## Section

<div title="Placeholder hover text of an embedded section.">

![[cheat-sheet-source#Placeholder section]]

</div>

## Block

<div title="Placeholder hover text of an embedded block.">

![[cheat-sheet-source#^placeholder-block]]

</div>

## Canvas

<div title="Placeholder hover text of a canvas.">

![[placeholder-canvas.canvas]]

</div>

## Excalidraw

<div title="Placeholder hover text of a drawing.">

![[placeholder-drawing.excalidraw]]

</div>

# Bases

<div title="Placeholder hover text of a base.">

```base
filters:
  and:
    - file.ext == "md"
    - "!published.isEmpty()"
formulas:
  post: link(file, title)
properties:
  formula.post:
    displayName: Post
  published:
    displayName: Published
views:
  - type: table
    name: Table
    order:
      - formula.post
      - published
    limit: 5
  - type: list
    name: List
    order:
      - formula.post
      - published
    limit: 5
  - type: cards
    name: Cards
    order:
      - formula.post
      - published
    limit: 5
  - type: board
    name: Board
    groupBy:
      property: published
      direction: DESC
    order:
      - formula.post
    limit: 5
```

</div>

## Gallery

The cards of [[vernissage/index|Vernissage]], in HTML, because a base doesn't list samples like these. Real ones are made from the properties of each work:

<div class="bases-cards-wrapper" title="Placeholder hover text of a gallery.">
<div class="bases-cards">
<div class="bases-card">
<div class="bases-card-cover" style="aspect-ratio: 4 / 3; background-image: url('./attachments/cheat-sheet/business-card.png'); background-size: cover;"></div>
<div class="bases-card-body">
<div class="bases-card-row" data-property="formula.post"><span class="bases-card-value"><a href="#gallery">Placeholder of a drawing</a></span></div>
<div class="bases-card-row" data-property="note.category"><span class="bases-card-value">drawing</span></div>
<div class="bases-card-row" data-property="note.duration"><span class="bases-card-value"><span class=bases-empty-value>—</span></span></div>
<div class="bases-card-row" data-property="formula.made"><span class="bases-card-value">Dec 26, 2026</span></div>
<div class="bases-card-row" data-property="note.excerpt"><span class="bases-card-value"><span class=bases-empty-value>—</span></span></div>
</div>
</div>
<div class="bases-card">
<div class="bases-card-cover" style="aspect-ratio: 4 / 3; background-image: url('./attachments/cheat-sheet/business-card.png'); background-size: cover;"></div>
<div class="bases-card-body">
<div class="bases-card-row" data-property="formula.post"><span class="bases-card-value"><a href="#gallery">Placeholder of a film</a></span></div>
<div class="bases-card-row" data-property="note.category"><span class="bases-card-value">film</span></div>
<div class="bases-card-row" data-property="note.duration"><span class="bases-card-value">2:40</span></div>
<div class="bases-card-row" data-property="formula.made"><span class="bases-card-value">Dec 26, 2026</span></div>
<div class="bases-card-row" data-property="note.excerpt"><span class="bases-card-value"><span class=bases-empty-value>—</span></span></div>
</div>
</div>
<div class="bases-card">
<div class="bases-card-cover is-empty" style="aspect-ratio: 4 / 3;"></div>
<div class="bases-card-body">
<div class="bases-card-row" data-property="formula.post"><span class="bases-card-value"><a href="#gallery">Placeholder of a poem</a></span></div>
<div class="bases-card-row" data-property="note.category"><span class="bases-card-value">poem</span></div>
<div class="bases-card-row" data-property="note.duration"><span class="bases-card-value"><span class=bases-empty-value>—</span></span></div>
<div class="bases-card-row" data-property="formula.made"><span class="bases-card-value">Dec 26, 2026</span></div>
<div class="bases-card-row" data-property="note.excerpt"><span class="bases-card-value">Placeholder of a first line,<br>and of a second line.</span></div>
</div>
</div>
<div class="bases-card">
<div class="bases-card-cover is-empty" style="aspect-ratio: 4 / 3;"></div>
<div class="bases-card-body">
<div class="bases-card-row" data-property="formula.post"><span class="bases-card-value"><a href="#gallery">Placeholder of a song</a></span></div>
<div class="bases-card-row" data-property="note.category"><span class="bases-card-value">music</span></div>
<div class="bases-card-row" data-property="note.duration"><span class="bases-card-value">3:12</span></div>
<div class="bases-card-row" data-property="formula.made"><span class="bases-card-value">Dec 26, 2026</span></div>
<div class="bases-card-row" data-property="note.excerpt"><span class="bases-card-value"><span class=bases-empty-value>—</span></span></div>
</div>
</div>
</div>
</div>

# HTML

<details title="Placeholder hover text of a folded text.">
  <summary>Placeholder of a folded text</summary>
  <p>Placeholder of the text inside.</p>
</details>

<dl title="Placeholder hover text of a definition.">
  <dt>Placeholder term</dt>
  <dd>Placeholder of its definition.</dd>
</dl>
