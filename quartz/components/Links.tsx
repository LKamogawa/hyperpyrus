import { FullSlug, SimpleSlug, resolveRelative } from "../util/path"
import { classNames } from "../util/lang"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/links.scss"

// The site's sections: a folder in `content` with an index.md, its name and its tagline.
const sections = [
  { folder: "notes", name: "Notes", tagline: "the joy to share your discoveries" },
  { folder: "essays", name: "Essays", tagline: "take a seat, I have a lot to say" },
  { folder: "daydreams", name: "Daydreams", tagline: "introspection coming out" },
  { folder: "reviews", name: "Reviews", tagline: "my trashes and treasures" },
  { folder: "vernissage", name: "Vernissage", tagline: "you're invited to see my oeuvre" },
  { folder: "misc", name: "Misc", tagline: "where the unfittable can fit" },
]

const Links: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => (
  <nav class={classNames(displayClass, "links")} aria-label="Sections">
    <ul>
      {sections.map(({ folder, name, tagline }) => (
        <li key={folder}>
          <h3>
            <a href={resolveRelative(fileData.slug as FullSlug, `${folder}/` as SimpleSlug)}>
              {name}
            </a>
          </h3>
          <i>{tagline}</i>
        </li>
      ))}
    </ul>
  </nav>
)

Links.css = style

export default (() => Links) satisfies QuartzComponentConstructor
