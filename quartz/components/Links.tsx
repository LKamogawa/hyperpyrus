import { FullSlug, SimpleSlug, resolveRelative } from "../util/path"
import { classNames } from "../util/lang"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/links.scss"

interface Item {
  /** Address in `content`: "notes/" for a folder with an index.md, "archive" for a note. */
  slug: string
  name: string
  tagline?: string
  /** Draw a line above the item. */
  separated?: boolean
}

const items: Item[] = [
  { slug: "notes/", name: "Notes", tagline: "the joy to share your discoveries" },
  { slug: "essays/", name: "Essays", tagline: "take a seat, I have a lot to say" },
  { slug: "daydreams/", name: "Daydreams", tagline: "introspection coming out" },
  { slug: "takes/", name: "Takes", tagline: "loved it or hated it" },
  { slug: "vernissage/", name: "Vernissage", tagline: "you're invited to see my oeuvre" },
  { slug: "misc/", name: "Misc", tagline: "where the unfittable can fit" },
  // Below the line: other ways into the site, without taglines
  { slug: "quotes/", name: "Quotes", separated: true },
  { slug: "tags/", name: "Tags" },
  { slug: "archive", name: "Archive" },
]

const Links: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => (
  <nav class={classNames(displayClass, "links")} aria-label="Sections">
    <ul>
      {items.map(({ slug, name, tagline, separated }) => (
        <li key={slug} class={separated ? "separated" : undefined}>
          <h3>
            <a href={resolveRelative(fileData.slug as FullSlug, slug as SimpleSlug)}>{name}</a>
          </h3>
          {tagline && <i>{tagline}</i>}
        </li>
      ))}
    </ul>
  </nav>
)

Links.css = style

export default (() => Links) satisfies QuartzComponentConstructor
