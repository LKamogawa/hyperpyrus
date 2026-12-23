---
title: Archive
date: 2026-12-23
published: 2026-12-23
---

Every post, by year.

```base
filters:
  and:
    - file.ext == "md"
    - file.name != "index"
    - file.path != this.file.path
    - '!file.path.contains("quotes/")'
    - "!published.isEmpty()"
formulas:
  year: published.year
  post: link(file, title)
  day: published.format("MMM DD")
views:
  - type: list
    name: By year
    groupBy:
      property: formula.year
      direction: DESC
    order:
      - formula.post
      - formula.day
    sort:
      - property: published
        direction: DESC
```
