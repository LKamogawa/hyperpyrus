---
title: Vernissage
date: 2026-02-06
published: 2026-02-06
aliases:
  - Vernissage
modified: 2026-12-26
---
A [Vernissage](https://en.wikipedia.org/wiki/Vernissage) is an event that occurs before the grand opening of an art exhibition so invited guests can see and appreciate the artists making the final touches in their artworks, like varnishing (in French, *vernissage*) them.
I'm not an artist, but I like to think that I am a creative person. So I invite you to my own ***Vernissage***! The catch is that the grand opening will probably never happen…

```base
filters:
  and:
    - file.path.contains("vernissage/")
    - file.ext == "md"
    - file.name != "index"
formulas:
  post: link(file, title)
  made: if(note.date, note.date.format("MMM DD, YYYY"))
views:
  - type: cards
    name: Gallery
    image: note.cover
    imageAspectRatio: 0.75
    cardSize: 260
    order:
      - formula.post
      - note.category
      - note.duration
      - formula.made
      - note.excerpt
    sort:
      - property: published
        direction: DESC
```
